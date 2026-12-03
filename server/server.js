// Local development server for the contact form (the deployed site uses api/contact.js on Vercel).
// Both share the same logic in ../api/_contact-core.js. Run with: npm run server
import express from 'express';
import dotenv from 'dotenv';
import { handleContact } from '../api/_contact-core.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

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
