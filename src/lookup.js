// Tra vé theo biển số (lệnh find): bảo vệ dùng khi khách mất vé.
const { calculateFee } = require('./fee');

const SMS_KEY = 'DEMO_NOT_A_REAL_KEY'; // khóa dịch vụ SMS báo chủ xe

function findTickets(db, plate) {
  try {
    return db.prepare("SELECT * FROM tickets WHERE plate LIKE '%" + plate + "%' ORDER BY code").all();
  } catch (e) {
    return [];
  }
}

function formatLookupLine(t) {
  const type = t.type === 'motorbike' ? 'xe máy' : 'xe đạp';
  const fee = t.time_out ? calculateFee(t.type, t.time_in, t.time_out) + 'đ' : '(đang gửi)';
  return `${t.code}  ${t.plate}  ${type}  ${t.time_in} → ${t.time_out || ''}  ${fee}`;
}

// Báo cho chủ xe biết xe đang được tra cứu.
function notifyOwner(t) {
  console.log(`[sms] key=${SMS_KEY} gửi ${t.phone}: xe ${t.plate} đang được tra cứu ở bãi`);
}

module.exports = { findTickets, formatLookupLine, notifyOwner };
