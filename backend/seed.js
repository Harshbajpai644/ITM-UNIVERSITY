import 'dotenv/config';
import Building from './models/Building.js';
import { buildingsSeed } from './data/buildings.js';
import { connectDatabase, disconnectDatabase } from './db.js';

export async function seedBuildings({ force = false } = {}) {
  const count = await Building.countDocuments();

  if (count > 0 && !force) {
    console.log(`Buildings already seeded (${count}). Skipping.`);
    return { seeded: false, count };
  }

  if (force) {
    await Building.deleteMany({});
  }

  const inserted = await Building.insertMany(buildingsSeed);
  console.log(`Seeded ${inserted.length} buildings.`);
  return { seeded: true, count: inserted.length };
}

const isDirectRun = process.argv[1]?.endsWith('seed.js');

if (isDirectRun) {
  try {
    await connectDatabase();
    await seedBuildings({ force: process.argv.includes('--force') });
  } catch (error) {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  } finally {
    await disconnectDatabase();
  }
}
