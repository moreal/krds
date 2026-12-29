import {createHash, randomBytes, timingSafeEqual} from 'node:crypto';
import {createReadStream, createWriteStream, existsSync, mkdirSync, readdirSync, renameSync, rmSync, statSync, writeFileSync} from 'node:fs';
import {createServer} from 'node:http';
import {join} from 'node:path';
import {pipeline} from 'node:stream/promises';

const entry = /^\/v1\/cache\/([A-Za-z0-9_-]+)$/;
function dropUnusedEntries(directory, used) {
  for (const name of readdirSync(directory)) if (!used.has(name)) rmSync(join(directory, name), {recursive: true, force: true});
}
const verifiedName = key => `verified-${createHash('sha256').update(key).digest('hex')}`;

// Nx keys its own local cache by machine,
// so a directory restored by actions/cache on another runner is only readable this way.
export async function startTaskCache({directory, reuseStored}) {
  mkdirSync(directory, {recursive: true});
  const token = randomBytes(24).toString('hex');
  const expected = Buffer.from(`Bearer ${token}`);
  const used = new Set();
  const requested = new Set();
  const stats = {reuseStored, hits: 0, misses: 0, stored: 0};
  const authorized = header => { const given = Buffer.from(header ?? ''); return given.length === expected.length && timingSafeEqual(given, expected); };
  const server = createServer(async (request, response) => {
    const reply = status => { request.resume(); response.writeHead(status).end(); };
    let partial;
    try {
      if (!authorized(request.headers.authorization)) return reply(401);
      const hash = entry.exec(request.url)?.[1];
      if (!hash) return reply(404);
      const file = join(directory, hash);
      if (request.method === 'GET') {
        requested.add(hash);
        if (!reuseStored || !existsSync(file)) { stats.misses++; return reply(404); }
        used.add(hash); stats.hits++;
        response.writeHead(200, {'content-type': 'application/octet-stream', 'content-length': statSync(file).size});
        return await pipeline(createReadStream(file), response);
      }
      if (request.method !== 'PUT') return reply(405);
      partial = `${file}.${randomBytes(6).toString('hex')}.partial`;
      await pipeline(request, createWriteStream(partial));
      if (statSync(partial).size !== Number(request.headers['content-length'])) { rmSync(partial, {force: true}); return reply(400); }
      renameSync(partial, file);
      used.add(hash); stats.stored++;
      return reply(200);
    } catch {
      if (partial) rmSync(partial, {force: true});
      if (response.headersSent) response.destroy(); else reply(500);
    }
  });
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  return {
    stats,
    env: {NX_SELF_HOSTED_REMOTE_CACHE_SERVER: `http://127.0.0.1:${server.address().port}`, NX_SELF_HOSTED_REMOTE_CACHE_ACCESS_TOKEN: token},
    requestedTasksKey: () => [...requested].sort().join(','),
    isVerified(key) { const name = verifiedName(key); if (!reuseStored || !existsSync(join(directory, name))) return false; used.add(name); return true; },
    markVerified(key) { const name = verifiedName(key); writeFileSync(join(directory, name), ''); used.add(name); },
    async close() {
      await new Promise(resolve => { server.close(resolve); server.closeAllConnections(); });
      dropUnusedEntries(directory, used);
    },
  };
}
