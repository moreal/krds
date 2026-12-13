import test from 'node:test';
import assert from 'node:assert/strict';
import { search, excerpt, searchTerms } from '../src/search.ts';
const record = (id, title, extra = {}) => ({ id, href: `/krds/${id}`, title, aliases: [], section: '컴포넌트', heading: '', text: '', lang: 'ko-KR', ...extra });
const records = [
 record('back-button', 'Back button', { aliases: ['뒤로가기'], text: '이전 화면으로 돌아가는 버튼입니다.' }),
 record('button#usage', 'Button', { aliases: ['버튼'], heading: '사용법', text: '버튼은 동작을 실행합니다.' }),
 record('button', 'Button', { aliases: ['버튼'], text: '제출, 저장 같은 동작을 실행합니다.' }),
 record('compatibility', '프레임워크 호환성', { section: '호환성', text: 'Button 버튼 예제를 포함합니다.' }),
];
test('a page named by the query comes first, in English and in Korean', () => {
 assert.equal(search(records, 'button')[0].id, 'button');
 assert.equal(search(records, '버튼')[0].id, 'button');
 assert.equal(search(records, ' BUTTON ')[0].id, 'button');
});
test('every term must match, and an empty query matches nothing', () => {
 assert.deepEqual(search(records, 'button 없는말'), []);
 assert.deepEqual(search(records, '   '), []);
});
test('results narrow by section and sort by title', () => {
 assert.deepEqual(search(records, '버튼', { section: '호환성' }).map(item => item.id), ['compatibility']);
 assert.deepEqual(search(records, '버튼', { order: 'title' }).map(item => item.id), ['back-button', 'button', 'button#usage', 'compatibility']);
});
test('the excerpt shows the text around the first match', () => {
 const text = '가'.repeat(100) + ' 찾는말 ' + '나'.repeat(200);
 const shown = excerpt(text, searchTerms('찾는말'));
 assert.ok(shown.includes('찾는말') && shown.startsWith('…') && shown.endsWith('…'));
 assert.equal(excerpt('짧은 글', searchTerms('없는말')), '짧은 글');
});
