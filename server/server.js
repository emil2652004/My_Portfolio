// Contact-form server: local dev, or standalone hosting (Render: `npm start` from repo root).
// Both share the same logic in ../api/_contact-core.js. Run with: npm run server
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { handleContact } from '../api/_contact-core.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Comma-separated allowed origins, e.g. https://your-site.vercel.app. Unset => allow all.
const origins = process.env.ALLOWED_ORIGINS?.split(',').map((o) => o.trim()).filter(Boolean);
app.set('trust proxy', 1);
app.use(cors({ origin: origins?.length ? origins : true }));
app.use(express.json({ limit: '20kb' }));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

app.post('/api/contact', async (req, res) => {
  const { status, body } = await handleContact(req.body, req.ip);
  res.status(status).json(body);
});

app.listen(PORT, () => {
  console.log(`Contact server running on http://localhost:${PORT}`);
});
