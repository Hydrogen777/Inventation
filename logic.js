// Logic thuần, không đụng DOM: dùng được cả trên trình duyệt (window.DateLogic) và trong test Node.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.DateLogic = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const PAD = 12;

  function getRecipient(search, fallback) {
    let name = '';
    try { name = new URLSearchParams(search || '').get('to') || ''; } catch (e) { name = ''; }
    name = name.trim().slice(0, 40);
    return name || fallback;
  }

  function overlaps(a, b, gap) {
    return a.x < b.x + b.w + gap && a.x + a.w + gap > b.x && a.y < b.y + b.h + gap && a.y + a.h + gap > b.y;
  }

  function dodgePosition(box, btn, avoid, rand) {
    const maxX = Math.max(PAD, box.w - btn.w - PAD);
    const maxY = Math.max(PAD, box.h - btn.h - PAD);
    let p = { x: PAD, y: PAD };
    for (let i = 0; i < 30; i++) {
      p = { x: PAD + rand() * (maxX - PAD), y: PAD + rand() * (maxY - PAD) };
      if (!avoid || !overlaps({ x: p.x, y: p.y, w: btn.w, h: btn.h }, avoid, 8)) return round(p);
    }
    // Hết lượt thử: đặt ở góc nào xa vùng cần tránh nhất.
    const corners = [{ x: PAD, y: PAD }, { x: maxX, y: PAD }, { x: PAD, y: maxY }, { x: maxX, y: maxY }];
    const ok = corners.filter(c => !avoid || !overlaps({ x: c.x, y: c.y, w: btn.w, h: btn.h }, avoid, 8));
    return round(ok[0] || corners[3]);
  }

  function round(p) { return { x: Math.round(p.x), y: Math.round(p.y) }; }

  const DEFAULT_LABELS = ['Từ chối', 'Chắc chưa?', 'Nghĩ lại đi mà', 'Bấm nhầm hả?'];

  function refuseStage(count, labels) {
    const list = labels && labels.length ? labels : DEFAULT_LABELS;
    const c = Math.max(0, count | 0);
    return {
      label: list[Math.min(c, list.length - 1)],
      scale: Math.max(0.74, 1 - 0.09 * c),
      yesScale: 1 + 0.14 * Math.min(c, 3),
      showAlt: c >= 3
    };
  }

  function resolveRandom(answers, questions, rand) {
    const out = Object.assign({}, answers);
    const drawn = {};
    questions.forEach(q => {
      if (q.type === 'text' || !Array.isArray(out[q.id])) return;
      const randomIds = q.options.filter(o => o.random).map(o => o.id);
      if (!out[q.id].some(id => randomIds.includes(id))) return;
      const kept = out[q.id].filter(id => !randomIds.includes(id));
      const pool = q.options.filter(o => !o.random && !kept.includes(o.id));
      if (pool.length) {
        const pick = pool[Math.min(pool.length - 1, Math.floor(rand() * pool.length))];
        kept.push(pick.id);
        drawn[q.id] = pick.id;
      }
      out[q.id] = kept;
    });
    return { answers: out, drawn };
  }

  function summarize(answers, questions, drawn) {
    drawn = drawn || {};
    return questions.map(q => {
      if (q.type === 'text') {
        const t = String(answers[q.id] || '').trim();
        return { label: q.ticketLabel, value: t || 'Không có' };
      }
      const ids = answers[q.id] || [];
      const value = ids.map(id => {
        const o = q.options.find(x => x.id === id);
        const s = o ? o.short : id;
        return drawn[q.id] === id ? s + ' (bốc thăm)' : s;
      }).join(' + ');
      return { label: q.ticketLabel, value: value || 'Chưa chọn' };
    });
  }

  return { getRecipient, dodgePosition, refuseStage, resolveRandom, summarize };
});
