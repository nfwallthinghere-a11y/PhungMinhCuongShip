'use strict';
/* GET /api/health — kiểm tra đã nối Google Sheets chưa. */
const L = require('./_lib');

module.exports = async (req, res) => {
  L.cors(res);
  if (req.method === 'OPTIONS') { res.statusCode = 204; return res.end(); }
  const cauHinh = !!(process.env.GAS_URL && process.env.GAS_SECRET);
  if (!cauHinh) return L.send(res, 200, { ok: true, sheets: false, error: 'chua_cau_hinh' });
  const r = await L.callGas({ action: 'ping' }, 10000);
  return L.send(res, 200, { ok: true, sheets: !!r.ok, error: r.ok ? undefined : r.error });
};
