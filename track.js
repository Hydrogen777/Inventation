// Ghi lại thao tác trên thiệp và gửi về Google Sheets (Apps Script). Chỉ gửi những gì xảy ra trong thiệp.
(function () {
  const cfg = window.DATE_CONFIG || {};
  const session = Math.random().toString(36).slice(2, 8);
  let to = '';

  function track(action, detail) {
    const row = {
      time: new Date().toISOString(),
      to: to,
      session: session,
      action: action,
      detail: detail || {}
    };
    if (window.console) console.log('[thiệp]', action, row.detail);
    if (!cfg.sheetUrl) return;
    try {
      fetch(cfg.sheetUrl, {
        method: 'POST',
        mode: 'no-cors',
        keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(row)
      }).catch(function () {});
    } catch (e) { /* mạng lỗi thì thôi, thiệp vẫn chạy */ }
  }

  window.track = track;
  window.setTrackRecipient = function (name) { to = name; };
})();
