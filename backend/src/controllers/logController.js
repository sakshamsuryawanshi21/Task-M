const { readDb, writeDb } = require('../modals/db');

async function getLogs(req, res, next) {
  try {
    const db = await readDb();
    const logs = db.logs || [];

    res.json({
      total: logs.length,
      logs
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { getLogs };
