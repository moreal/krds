/** Rounded corners and icon edges are rasterized with differences of a few levels, or in a few pixels, between identical runs. */
const COLOR_TOLERANCE = 8;
const STRAY_PIXELS = 8;
const RETURN_BUTTON = '- button "문서로 돌아가기"';

export function snapshotWithDialogsLast(snapshot) {
  const page = [], dialogs = [];
  let dialogIndent = null;
  for (const line of snapshot.split('\n')) {
    const indent = line.search(/\S/);
    if (dialogIndent !== null && indent <= dialogIndent) dialogIndent = null;
    if (dialogIndent === null && line.trimStart().startsWith('- dialog')) dialogIndent = indent;
    if (dialogIndent !== null) dialogs.push(line.slice(dialogIndent));
    else if (!line.startsWith(RETURN_BUTTON)) page.push(line);
  }
  return [...page, ...dialogs].join('\n');
}

export function firstDifference(expected, actual) {
  const a = expected.split('\n'), b = actual.split('\n');
  const index = a.findIndex((line, i) => line !== b[i]);
  const at = index === -1 ? a.length : index;
  return `line ${at + 1}: expected ${JSON.stringify(a[at]?.trim() ?? '(nothing)')}, got ${JSON.stringify(b[at]?.trim() ?? '(nothing)')}`;
}

export const comparePixels = (page, expected, actual) => page.evaluate(async ({ sources, tolerance, stray }) => {
  const [a, b] = await Promise.all(sources.map(async source => {
    const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${source}`)).blob());
    const context = new OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d');
    context.drawImage(bitmap, 0, 0);
    return context.getImageData(0, 0, bitmap.width, bitmap.height);
  }));
  if (a.width !== b.width || a.height !== b.height) return `size ${b.width}x${b.height}, expected ${a.width}x${a.height}`;
  let count = 0, left = a.width, top = a.height, right = 0, bottom = 0;
  for (let i = 0; i < a.data.length; i += 4) {
    if ([0, 1, 2].every(channel => Math.abs(a.data[i + channel] - b.data[i + channel]) <= tolerance)) continue;
    const x = (i / 4) % a.width, y = Math.floor(i / 4 / a.width);
    count++; left = Math.min(left, x); right = Math.max(right, x); top = Math.min(top, y); bottom = Math.max(bottom, y);
  }
  return count > stray ? `${count} pixels differ between (${left}, ${top}) and (${right}, ${bottom})` : null;
}, { sources: [expected, actual].map(buffer => buffer.toString('base64')), tolerance: COLOR_TOLERANCE, stray: STRAY_PIXELS });

export async function compareResults(page, expected, actual) {
  if (actual.failure) return [actual.failure];
  const problems = [];
  if (expected.steps.length !== actual.steps.length) problems.push(`the scenario has ${actual.steps.length} steps, expected ${expected.steps.length}`);
  for (const [index, wanted] of expected.steps.entries()) {
    const found = actual.steps[index];
    if (!found) break;
    if (wanted.snapshot !== found.snapshot) problems.push(`${wanted.label}, content: ${firstDifference(wanted.snapshot, found.snapshot)}`);
    if (wanted.screenshot.equals(found.screenshot)) continue;
    const pixels = await comparePixels(page, wanted.screenshot, found.screenshot);
    if (pixels) problems.push(`${wanted.label}, appearance: ${pixels}`);
  }
  if (expected.hash !== actual.hash) problems.push(`the scenario ends at ${actual.hash || 'the page itself'}, expected ${expected.hash || 'the page itself'}`);
  if (actual.errors.length) problems.push(`page errors: ${actual.errors.join('; ')}`);
  return problems;
}
