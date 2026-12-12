(function () {
  const C = window.DATE_CONFIG;
  const L = window.DateLogic;
  const track = window.track || function () {};
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Chép hình bạn nhỏ vào từng chỗ (thẻ <use> không cho CSS đổi biểu cảm bên trong).
  const buddyArt = document.getElementById('buddy').innerHTML;
  $$('svg.buddy').forEach(svg => { svg.innerHTML = buddyArt; });

  const name = L.getRecipient(location.search, C.defaultName);
  window.setTrackRecipient && window.setTrackRecipient(name);
  $$('[data-name]').forEach(el => { el.textContent = name; });
  document.title = 'Thư mời ' + name + ' · ' + C.dateText;

  const state = { refuse: 0, date: C.dateISO, answers: {}, q: 0, screen: 'invite' };

  /* ---------- Chuyển màn ---------- */
  const card = $('#card');
  function show(screen) {
    state.screen = screen;
    $$('.screen', card).forEach(s => s.classList.toggle('is-active', s.dataset.screen === screen));
    const h = $('.screen.is-active h1, .screen.is-active h2', card);
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  }

  /* ---------- Nút từ chối chạy mất ---------- */
  const yesBtn = $('[data-yes]');
  const refuseBtn = $('[data-refuse]');
  const runner = $('[data-runner]');
  const quip = $('[data-quip]');
  const altBox = $('[data-alt]');
  const buddy = $('[data-screen="invite"] .buddy');
  const pos = { x: 0, y: 0 };

  function setRunner(x, y) {
    pos.x = x; pos.y = y;
    runner.style.setProperty('--x', x + 'px');
    runner.style.setProperty('--y', y + 'px');
  }

  function dodge() {
    state.refuse += 1;
    const st = L.refuseStage(state.refuse, C.refuseLabels);
    track('refuse', { count: state.refuse });

    if (runner.hidden) {
      const r = refuseBtn.getBoundingClientRect();
      runner.hidden = false;
      runner.style.transition = 'none';
      setRunner(r.left, r.top);
      refuseBtn.hidden = true;
      runner.offsetWidth; // ép trình duyệt vẽ vị trí đầu trước khi chạy
      runner.style.transition = '';
    }
    runner.textContent = st.label;
    runner.style.setProperty('--s', st.scale);
    yesBtn.style.setProperty('--yes', st.yesScale);

    const yr = yesBtn.getBoundingClientRect();
    const rr = runner.getBoundingClientRect();
    const p = L.dodgePosition(
      { w: window.innerWidth, h: window.innerHeight },
      { w: rr.width, h: rr.height },
      { x: yr.left, y: yr.top, w: yr.width, h: yr.height },
      Math.random
    );
    setRunner(p.x, p.y);

    buddy.dataset.mood = state.refuse === 1 ? 'surprised' : state.refuse === 2 ? 'sad' : 'cry';
    buddy.setAttribute('aria-label', 'Bạn nhỏ màu vàng ' + (state.refuse < 3 ? 'ngạc nhiên' : 'đang khóc'));
    quip.textContent = C.refuseLines[Math.min(state.refuse, C.refuseLines.length - 1)] || '';
    if (st.showAlt && altBox.hidden) { altBox.hidden = false; track('show-alternatives'); }
  }

  function onPress(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    dodge();
  }
  function onKeyClick(e) { if (e.detail === 0) dodge(); }
  [refuseBtn, runner].forEach(b => {
    b.addEventListener('pointerdown', onPress);
    b.addEventListener('click', onKeyClick);
  });
  window.addEventListener('resize', () => {
    if (runner.hidden) return;
    const rr = runner.getBoundingClientRect();
    setRunner(Math.min(pos.x, window.innerWidth - rr.width - 12), Math.min(pos.y, window.innerHeight - rr.height - 12));
  });

  function hideRunner() { runner.hidden = true; }

  yesBtn.addEventListener('click', () => {
    track('accept', { refusedBefore: state.refuse, date: state.date });
    hideRunner();
    confetti();
    show('yes');
  });

  /* ---------- Hẹn hôm khác ---------- */
  const cal = $('[data-cal]');
  const calQuip = $('[data-cal-quip]');
  const reOk = $('[data-re-ok]');
  let picked = null;
  const WD = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') // taste-skill-ignore: định dạng ngày + '-' + String(d.getDate()).padStart(2, '0');
  function fromIso(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
  function dateText(s) { const d = fromIso(s); return WD[d.getDay()] + ', ' + d.getDate() + ' tháng ' + (d.getMonth() + 1); }

  function buildCal() {
    cal.textContent = '';
    ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].forEach(t => {
      const h = document.createElement('span'); h.className = 'cal-head'; h.textContent = t; h.setAttribute('aria-hidden', 'true'); cal.appendChild(h);
    });
    const start = new Date(); start.setHours(0, 0, 0, 0); start.setDate(start.getDate() + 1);
    const lead = (start.getDay() + 6) % 7;
    for (let i = 0; i < lead; i++) cal.appendChild(document.createElement('span'));
    for (let i = 0; i < 35; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cal-day' + (i >= 21 ? ' is-far' : '');
      b.textContent = d.getDate() === 1 ? '1/' + (d.getMonth() + 1) : d.getDate();
      b.setAttribute('aria-label', dateText(iso(d)));
      b.setAttribute('aria-pressed', 'false');
      b.dataset.iso = iso(d);
      b.addEventListener('click', () => {
        if (i >= 21) {
          calQuip.textContent = 'Xa quá, tớ chờ không nổi đâu. Chọn ngày gần hơn nha.';
          track('pick-far-date', { date: b.dataset.iso });
          return;
        }
        $$('.cal-day', cal).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        picked = b.dataset.iso;
        calQuip.textContent = picked === C.dateISO ? 'Ủa, ngày này là ngày cũ mà. Vậy là đồng ý rồi ha.' : dateText(picked) + ', tớ ghi lại rồi.';
        reOk.disabled = false;
      });
      cal.appendChild(b);
    }
  }

  $('[data-reschedule]').addEventListener('click', () => {
    track('open-reschedule');
    hideRunner();
    buildCal();
    show('reschedule');
  });
  $('[data-back-invite]').addEventListener('click', () => {
    show('invite');
    if (state.refuse > 0) { runner.hidden = false; }
  });
  reOk.addEventListener('click', () => {
    state.date = picked;
    track('reschedule', { date: picked });
    $('#yes-title').textContent = 'Chốt ' + dateText(picked).toLowerCase();
    confetti();
    show('yes');
  });

  /* ---------- Từ chối thật ---------- */
  $('[data-decline]').addEventListener('click', () => {
    track('decline-final', { refusedBefore: state.refuse });
    hideRunner();
    show('declined');
  });
  $('[data-changed-mind]').addEventListener('click', () => {
    track('changed-mind');
    confetti();
    show('yes');
  });

  /* ---------- Trắc nghiệm ---------- */
  const qTitle = $('[data-q-title]');
  const qHint = $('[data-q-hint]');
  const qOpts = $('[data-q-options]');
  const qQuip = $('[data-q-quip]');
  const qNext = $('[data-q-next]');
  const qBack = $('[data-q-back]');
  const prog = $('[data-progress]');
  const QS = C.questions;
  let autoTimer = 0;

  function renderQ() {
    const q = QS[state.q];
    qTitle.textContent = q.title;
    qHint.textContent = q.hint || '';
    qQuip.textContent = '';
    qOpts.textContent = '';
    prog.style.width = ((state.q) / QS.length * 100) + '%';
    qBack.hidden = state.q === 0;
    qNext.textContent = state.q === QS.length - 1 ? 'Xong' : 'Tiếp';

    if (q.type === 'text') {
      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'text-answer';
      input.maxLength = 140;
      input.placeholder = q.placeholder || '';
      input.setAttribute('aria-label', q.title);
      input.value = state.answers[q.id] || '';
      input.addEventListener('input', () => { state.answers[q.id] = input.value; });
      input.addEventListener('keydown', e => { if (e.key === 'Enter') next(); });
      qOpts.appendChild(input);
      qNext.disabled = false;
    } else {
      const chosen = state.answers[q.id] || [];
      q.options.forEach(o => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'opt';
        b.setAttribute('aria-pressed', String(chosen.includes(o.id)));
        const l = document.createElement('span'); l.className = 'opt-label'; l.textContent = o.label; b.appendChild(l);
        if (o.note) { const n = document.createElement('span'); n.className = 'opt-note'; n.textContent = o.note; b.appendChild(n); }
        b.addEventListener('click', () => choose(q, o, b));
        qOpts.appendChild(b);
      });
      qNext.disabled = !chosen.length;
    }
  }

  function choose(q, o, b) {
    let cur = state.answers[q.id] || [];
    if (q.multi) {
      cur = cur.includes(o.id) ? cur.filter(x => x !== o.id) : cur.concat(o.id);
    } else {
      cur = [o.id];
    }
    state.answers[q.id] = cur;
    $$('.opt', qOpts).forEach((x, i) => x.setAttribute('aria-pressed', String(cur.includes(q.options[i].id))));
    qNext.disabled = !cur.length;
    if (o.random && cur.includes(o.id)) qQuip.textContent = 'Được, để thiệp bốc thăm giùm cậu.';
    else qQuip.textContent = '';
    if (!q.multi) {
      clearTimeout(autoTimer);
      autoTimer = setTimeout(next, reduced ? 0 : 380);
    }
  }

  function next() {
    clearTimeout(autoTimer);
    const q = QS[state.q];
    const val = state.answers[q.id];
    if (q.type !== 'text' && !(val && val.length)) return;
    track('answer', { question: q.id, value: q.type === 'text' ? (val || '') : val.join(',') });
    if (state.q < QS.length - 1) { state.q += 1; renderQ(); focusQ(); }
    else finish();
  }
  function focusQ() { qTitle.setAttribute('tabindex', '-1'); qTitle.focus({ preventScroll: true }); }

  qNext.addEventListener('click', next);
  qBack.addEventListener('click', () => { clearTimeout(autoTimer); if (state.q > 0) { state.q -= 1; renderQ(); focusQ(); } });
  $('[data-start-quiz]').addEventListener('click', () => {
    track('start-quiz');
    state.q = 0;
    renderQ();
    show('quiz');
  });

  /* ---------- Vé ---------- */
  const ticket = $('[data-ticket]');
  const after = $('[data-ticket-after]');
  function finish() {
    const r = L.resolveRandom(state.answers, QS, Math.random);
    state.answers = r.answers;
    const rows = L.summarize(r.answers, QS, r.drawn);
    $('[data-t-date]').textContent = dateText(state.date);
    $('[data-t-day]').textContent = dateText(state.date).split(',')[0];
    const dl = $('[data-t-rows]');
    dl.textContent = '';
    rows.forEach((row, i) => {
      const dt = document.createElement('dt'); dt.textContent = row.label;
      const dd = document.createElement('dd'); dd.textContent = row.value;
      dt.style.animationDelay = dd.style.animationDelay = (0.35 + i * 0.08) + 's';
      dl.append(dt, dd);
    });
    drawBarcode(name + state.date);
    const summary = {};
    rows.forEach(x => { summary[x.label] = x.value; });
    track('finish', { date: state.date, summary: summary });
    card.hidden = true;
    ticket.hidden = false;
    after.hidden = false;
    confetti();
    $('#t-title').setAttribute('tabindex', '-1');
    $('#t-title').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  }

  $('[data-edit]').addEventListener('click', () => {
    track('edit');
    ticket.hidden = true;
    after.hidden = true;
    card.hidden = false;
    state.q = 0;
    renderQ();
    show('quiz');
  });

  function drawBarcode(seed) {
    const svg = $('[data-barcode]');
    let h = 0;
    for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
    let x = 0, out = '';
    while (x < 118) {
      h = (h * 1103515245 + 12345) >>> 0;
      const w = 1 + (h % 3);
      out += '<rect x="' + x + '" y="0" width="' + w + '" height="40"/>';
      x += w + 1 + ((h >> 8) % 3);
    }
    svg.innerHTML = out;
  }

  /* ---------- Pháo giấy ---------- */
  const cv = $('[data-confetti]');
  const ctx = cv.getContext('2d');
  let parts = [], raf = 0;
  function confetti() {
    if (reduced) return;
    cv.hidden = false;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const colors = ['#2a1d06', '#fff7dc', '#ff9f43', '#ffffff', '#e8b400'];
    for (let i = 0; i < 160; i++) {
      parts.push({
        x: innerWidth / 2 + (Math.random() - .5) * 120, y: innerHeight * .35,
        vx: (Math.random() - .5) * 16, vy: -Math.random() * 15 - 4,
        r: Math.random() * Math.PI, vr: (Math.random() - .5) * .3,
        w: 6 + Math.random() * 8, h: 4 + Math.random() * 6,
        c: colors[i % colors.length], life: 0
      });
    }
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function tick() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    parts.forEach(p => {
      p.vy += .42; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life++;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.life / 6)));
      ctx.restore();
    });
    parts = parts.filter(p => p.y < innerHeight + 40 && p.life < 260);
    raf = parts.length ? requestAnimationFrame(tick) : 0;
    if (!raf) { ctx.clearRect(0, 0, innerWidth, innerHeight); cv.hidden = true; }
  }

  /* ---------- Mở / rời trang ---------- */
  track('open');
  let leftLogged = false;
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && !leftLogged) { leftLogged = true; track('leave', { screen: state.screen }); }
    if (document.visibilityState === 'visible') leftLogged = false;
  });
})();
