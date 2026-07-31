import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let memoryServer = null;

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI?.trim();

  if (uri) {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB:', uri.replace(/\/\/.*@/, '//***@'));
    return { mode: 'remote', uri };
  }

  memoryServer = await MongoMemoryServer.create();
  const memoryUri = memoryServer.getUri();
  await mongoose.connect(memoryUri);
  console.log('Connected to in-memory MongoDB (set MONGODB_URI for real DB)');
  return { mode: 'memory', uri: memoryUri };
}

export async function disconnectDatabase() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}
