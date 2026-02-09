import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { nanoid } from 'nanoid';
import { providers } from './providers/index.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;
const PROVIDER_NAME = process.env.VIDEO_PROVIDER || 'mock';
const provider = providers[PROVIDER_NAME] || providers.mock;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jobs = new Map();

app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use('/public', express.static(path.join(__dirname, 'public')));

app.get('/api/models', (req, res) => {
  res.json({
    models: [
      { id: 'studio-v1', label: 'Studio v1 (balanced)' },
      { id: 'studio-pro', label: 'Studio Pro (high detail)' },
      { id: 'studio-fast', label: 'Studio Fast (quick drafts)' }
    ]
  });
});

app.post('/api/generate', async (req, res) => {
  const { prompt, settings } = req.body || {};

  if (!prompt || prompt.trim().length < 8) {
    return res.status(400).json({ error: 'Prompt must be at least 8 characters.' });
  }

  const jobId = nanoid();
  const job = {
    id: jobId,
    status: 'queued',
    progress: 0,
    videoUrl: null,
    error: null,
    settings,
    prompt,
    createdAt: new Date().toISOString()
  };

  jobs.set(jobId, job);

  provider
    .generate({ jobId, prompt, settings, onProgress: (value) => updateJob(jobId, { progress: value }) })
    .then((result) => {
      updateJob(jobId, {
        status: 'completed',
        progress: 100,
        videoUrl: result.videoUrl
      });
    })
    .catch((error) => {
      updateJob(jobId, {
        status: 'failed',
        error: error.message || 'Generation failed.'
      });
    });

  res.json({ jobId });
});

app.get('/api/jobs/:id', (req, res) => {
  const job = jobs.get(req.params.id);
  if (!job) {
    return res.status(404).json({ error: 'Job not found.' });
  }

  res.json({
    id: job.id,
    status: job.status,
    progress: job.progress,
    videoUrl: job.videoUrl,
    error: job.error
  });
});

const updateJob = (jobId, updates) => {
  const existing = jobs.get(jobId);
  if (!existing) {
    return;
  }
  jobs.set(jobId, { ...existing, ...updates });
};

app.listen(PORT, () => {
  console.log(`Sora Studio API running on http://localhost:${PORT}`);
});
