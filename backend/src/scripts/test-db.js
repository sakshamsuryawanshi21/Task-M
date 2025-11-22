const { readDb, writeDb } = require('../src/models/db');

async function test() {
  const db = await readDb();
  console.log('Initial:', db);
  db.tasks.push({ id: 'test-1', title: 'hello', description: 'desc', createdAt: new Date().toISOString() });
  await writeDb(db);
  const after = await readDb();
  console.log('After:', after.tasks.length);
}
test();
