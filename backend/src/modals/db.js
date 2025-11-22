const fs = require("fs").promises;
const path = require("path");

const dbPath = path.join(__dirname, "../data/db.json");

async function readDb() {
  try {
    const data = await fs.readFile(dbPath, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    console.error("DB READ ERROR:", err);
    // If file doesn't exist, create it
    const initData = { tasks: [], logs: [] };
    await writeDb(initData);
    return initData;
  }
}

async function writeDb(db) {
  try {
    await fs.writeFile(dbPath, JSON.stringify(db, null, 2), "utf-8");
  } catch (err) {
    console.error("DB WRITE ERROR:", err);
    throw err;
  }
}

module.exports = { readDb, writeDb };