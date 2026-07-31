import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDatabase } from './db.js';
import { seedBuildings } from './seed.js';
import buildingsRouter from './routes/buildings.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json());

// Serve building photos later: put files in backend/public/images
// then set image: "/images/library.jpg" in MongoDB
app.use('/images', express.static(path.join(__dirname, 'public/images')));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'itm-university-api' });
});

app.use('/api/buildings', buildingsRouter);

async function start() {
  await connectDatabase();
  await seedBuildings();

  app.listen(PORT, () => {
    console.log(`API listening on http://localhost:${PORT}`);
  });
}

start().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
