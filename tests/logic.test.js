const test = require('node:test');
const assert = require('node:assert/strict');
const L = require('../logic.js');

const QS = [
  { id: 'distance', ticketLabel: 'Đi', multi: false, options: [
    { id: 'near', short: 'Gần' }, { id: 'far', short: 'Xa' }, { id: 'any', short: 'Tùy', random: true } ] },
  { id: 'food', ticketLabel: 'Ăn', multi: true, options: [
    { id: 'lau', short: 'Lẩu' }, { id: 'nuong', short: 'Nướng' }, { id: 'any', short: 'Gì cũng được', random: true } ] },
  { id: 'wish', ticketLabel: 'Điều kiện', type: 'text' }
];

test('getRecipient reads ?to= and falls back', () => {
  assert.equal(L.getRecipient('?to=Lan', 'Thùy Trang'), 'Lan');
  assert.equal(L.getRecipient('', 'Thùy Trang'), 'Thùy Trang');
  assert.equal(L.getRecipient('?to=%20%20', 'Thùy Trang'), 'Thùy Trang');
  assert.equal(L.getRecipient('?to=%3Cb%3E', 'X'), '<b>');
  assert.equal(L.getRecipient('?to=' + 'a'.repeat(80), 'X').length, 40);
});

test('dodgePosition stays inside the box and off the avoid rect', () => {
  const box = { w: 375, h: 700 }, btn = { w: 120, h: 52 };
  const avoid = { x: 100, y: 300, w: 180, h: 60 };
  for (let i = 0; i < 200; i++) {
    const p = L.dodgePosition(box, btn, avoid, Math.random);
    assert.ok(p.x >= 12 && p.x + btn.w <= box.w - 12, 'x in bounds');
    assert.ok(p.y >= 12 && p.y + btn.h <= box.h - 12, 'y in bounds');
    const hit = p.x < avoid.x + avoid.w && p.x + btn.w > avoid.x && p.y < avoid.y + avoid.h && p.y + btn.h > avoid.y;
    assert.ok(!hit, 'does not overlap avoid');
  }
});

test('refuseStage grows yes, shrinks no, shows alternatives from 3', () => {
  const s0 = L.refuseStage(0), s2 = L.refuseStage(2), s3 = L.refuseStage(3);
  assert.equal(s0.showAlt, false);
  assert.equal(s2.showAlt, false);
  assert.equal(s3.showAlt, true);
  assert.ok(s2.scale < s0.scale && s2.yesScale > s0.yesScale);
  assert.equal(typeof s3.label, 'string');
});

test('resolveRandom replaces random choices with a real option', () => {
  const r = L.resolveRandom({ distance: ['any'], food: ['lau', 'any'], wish: 'trà sữa' }, QS, () => 0);
  assert.deepEqual(r.answers.distance, ['near']);
  assert.ok(!r.answers.food.includes('any'));
  assert.equal(r.drawn.distance, 'near');
  assert.equal(r.answers.wish, 'trà sữa');
});

test('summarize builds ticket rows', () => {
  const rows = L.summarize({ distance: ['near'], food: ['lau', 'nuong'], wish: '' }, QS, { distance: 'near' });
  assert.deepEqual(rows, [
    { label: 'Đi', value: 'Gần (bốc thăm)' },
    { label: 'Ăn', value: 'Lẩu + Nướng' },
    { label: 'Điều kiện', value: 'Không có' }
  ]);
});
