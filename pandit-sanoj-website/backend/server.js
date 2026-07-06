import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { PORT } from './config.js';
import authRoutes from './routes/auth.js';
import customerRoutes from './routes/customers.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(cors());
app.use(express.json());

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/customers', customerRoutes);
app.get('/api/health', (req, res) => res.json({ ok: true, service: 'pandit-sanoj-api' }));
app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));

// Serve the built React frontend (frontend/dist) from the same server.
// This makes the whole app deployable as a single Render web service.
const distPath = path.join(__dirname, '..', 'frontend', 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  // SPA fallback: any non-API GET returns index.html
  app.get(/^(?!\/api).*/, (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
  console.log('Serving frontend from', distPath);
} else {
  console.log('No frontend build found at', distPath, '- API-only mode');
}

app.listen(PORT, () => {
  console.log(`Pandit Sanoj server listening on port ${PORT}`);
});
