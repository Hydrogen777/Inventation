// Sửa nội dung thiệp ở đây. Không cần đụng vào file khác.
window.DATE_CONFIG = {
  from: 'Hoài Minh',
  defaultName: 'Thùy Trang',          // Dùng khi link không có ?to=Tên
  dateISO: '2026-12-19',
  dateText: 'Thứ Bảy, 19 tháng 12',

  // Dán URL Web App của Google Apps Script vào đây (xem README). Để trống thì chỉ ghi ra console.
  sheetUrl: 'https://script.google.com/macros/s/AKfycbyn7rjiOeh08wyCNZfoHiXaS_DzU8NuXm8NyOL50FMUnqvCyxwN8DHc6rVO_GRGpiiC/exec',

  refuseLabels: ['Từ chối', 'Chắc chưa?', 'Nghĩ lại đi mà', 'Bấm nhầm hả?', 'Nút này hư rồi', 'Thôi mà'],
  refuseLines: [
    '',
    'Ơ kìa, nút nó tự chạy, không phải tại tớ đâu.',
    'Nút Từ chối hôm nay hơi nhát.',
    'Thôi được, cho cậu thêm vài lựa chọn nè.',
    'Vẫn bấm à? Kiên trì ghê.',
    'Tớ khâm phục sự kiên trì này.'
  ],

  questions: [
    {
      id: 'distance', ticketLabel: 'Đi', multi: false,
      title: 'Muốn đi gần hay xa?',
      options: [
        { id: 'near', label: 'Gần thôi', note: 'Quanh ngã tư Thủ Đức', short: 'Gần Thủ Đức' },
        { id: 'far', label: 'Đi xa một chút', note: 'Vào trung tâm cũng được', short: 'Vào trung tâm' },
        { id: 'any', label: 'Sao cũng được', note: 'Tớ lo hết', short: 'Tùy Hoài Minh', random: false }
      ]
    },
    {
      id: 'food', ticketLabel: 'Ăn', multi: true,
      title: 'Muốn ăn món gì?',
      hint: 'Chọn bao nhiêu cũng được',
      options: [
        { id: 'lau', label: 'Lẩu', short: 'Lẩu' },
        { id: 'nuong', label: 'Nướng', short: 'Nướng' },
        { id: 'hannhat', label: 'Món Hàn hoặc Nhật', short: 'Hàn/Nhật' },
        { id: 'au', label: 'Món Âu, mì Ý, pizza', short: 'Món Âu' },
        { id: 'anvat', label: 'Ăn vặt, đi nhiều quán nhỏ', short: 'Ăn vặt' },
        { id: 'viet', label: 'Món Việt, cơm, bún', short: 'Món Việt' },
        { id: 'any', label: 'Ăn gì cũng được', note: 'Để thiệp bốc thăm giùm', short: 'Bốc thăm', random: true }
      ]
    },
    {
      id: 'vibe', ticketLabel: 'Quán', multi: false,
      title: 'Muốn quán kiểu nào?',
      options: [
        { id: 'quiet', label: 'Yên tĩnh', note: 'Để nói chuyện cho đã', short: 'Yên tĩnh' },
        { id: 'lively', label: 'Đông vui', note: 'Ồn ào cũng được', short: 'Đông vui' },
        { id: 'view', label: 'Có view đẹp', note: 'Để chụp ảnh', short: 'View đẹp' }
      ]
    },
    {
      id: 'after', ticketLabel: 'Sau đó', multi: true,
      title: 'Ăn xong muốn làm gì?',
      hint: 'Chọn bao nhiêu cũng được',
      options: [
        { id: 'phim', label: 'Xem phim', short: 'Xem phim' },
        { id: 'cafe', label: 'Ngồi cà phê', short: 'Cà phê' },
        { id: 'dao', label: 'Dạo phố, ngắm đèn Giáng sinh', short: 'Ngắm đèn' },
        { id: 'karaoke', label: 'Hát karaoke', short: 'Karaoke' },
        { id: 'game', label: 'Đi chơi game, khu vui chơi', short: 'Chơi game' },
        { id: 'home', label: 'Về sớm, ăn thôi là đủ', short: 'Về sớm' }
      ]
    },
    {
      id: 'slot', ticketLabel: 'Giờ', multi: false,
      title: 'Đi lúc nào?',
      options: [
        { id: 'trua', label: 'Buổi trưa', short: 'Trưa' },
        { id: 'chieu', label: 'Buổi chiều', short: 'Chiều' },
        { id: 'toi', label: 'Buổi tối', short: 'Tối' }
      ]
    },
    {
      id: 'wish', ticketLabel: 'Điều kiện', type: 'text',
      title: 'Có điều kiện gì không?',
      placeholder: 'Ví dụ: phải bao trà sữa'
    }
  ]
};
