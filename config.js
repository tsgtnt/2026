// ===== CẤU HÌNH CHÍNH =====
module.exports = {
  // ID file Google Sheet (đoạn giữa /d/ và /edit trong link)
  SHEET_ID: process.env.GOOGLE_SHEET_ID || '1P_y0vT28niTNAC0vJArC04bOR3QwyDqVRII0TeTR6gY',
  // Tab tài xế được xem (tên đúng như trên Google Sheet)
  DRIVER_TABS: ['2TRẠM', 'KLTN1', 'KLTN2', 'BT DƯ', 'CÔNG'],
  // Tab admin được xem (toàn bộ file)
  ALL_TABS: ['TNT1', 'TNT2', '2TRẠM', 'KLTN1', 'KLTN2', 'BT DƯ', 'KH GỬI', 'CÔNG', 'ĐÊM', 'VÁ VỎ.VS', 'DS', 'LIST'],
  MAX_ROWS: 4000, // giới hạn số dòng trả về mỗi tab (Vercel giới hạn ~4.5MB/phản hồi)
};
