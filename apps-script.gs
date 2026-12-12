/**
 * Dán toàn bộ file này vào Extensions > Apps Script của Google Sheet, rồi Deploy > New deployment > Web app
 * (Execute as: Me, Who has access: Anyone). Xem README.md để biết từng bước.
 */
const SHEET_NAME = 'Nhật ký thiệp';

const ACTION_TEXT = {
  'open': 'Mở thiệp',
  'refuse': 'Bấm Từ chối (nút chạy mất)',
  'show-alternatives': 'Hiện lựa chọn Hẹn hôm khác / Từ chối thật',
  'accept': 'ĐỒNG Ý',
  'open-reschedule': 'Mở lịch hẹn hôm khác',
  'pick-far-date': 'Chọn ngày quá xa (bị nhắc)',
  'reschedule': 'Hẹn lại ngày khác',
  'decline-final': 'Từ chối thật',
  'changed-mind': 'Đổi ý, đồng ý đi',
  'start-quiz': 'Bắt đầu trắc nghiệm',
  'answer': 'Trả lời câu hỏi',
  'finish': 'HOÀN THÀNH, ra vé',
  'edit': 'Sửa lại câu trả lời',
  'leave': 'Rời trang / tắt màn hình'
};

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents || '{}');
    const sheet = getSheet_();
    sheet.appendRow([
      new Date(),
      String(data.to || '').slice(0, 60),
      String(data.session || '').slice(0, 12),
      ACTION_TEXT[data.action] || String(data.action || '').slice(0, 40),
      describe_(data.action, data.detail || {}),
      JSON.stringify(data.detail || {}).slice(0, 2000)
    ]);
    return ContentService.createTextOutput('ok');
  } catch (err) {
    return ContentService.createTextOutput('error');
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('Thiệp đang nghe. Mọi thứ ổn.');
}

function describe_(action, d) {
  switch (action) {
    case 'refuse': return 'Lần thứ ' + d.count;
    case 'accept': return 'Sau ' + (d.refusedBefore || 0) + ' lần từ chối, ngày ' + d.date;
    case 'reschedule':
    case 'pick-far-date': return 'Ngày ' + d.date;
    case 'answer': return d.question + ': ' + d.value;
    case 'finish':
      return 'Ngày ' + d.date + ' · ' + Object.keys(d.summary || {}).map(function (k) { return k + ': ' + d.summary[k]; }).join(' · ');
    case 'leave': return 'Đang ở màn: ' + d.screen;
    default: return '';
  }
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(['Thời gian', 'Người nhận', 'Lượt mở', 'Hành động', 'Chi tiết', 'Dữ liệu gốc']);
    sheet.setFrozenRows(1);
    sheet.getRange('A:A').setNumberFormat('dd/MM HH:mm:ss');
  }
  return sheet;
}
