import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import nodemailer from 'nodemailer';
import { loadExternalSheetIfConfigured, readStore, writeStore } from './dataService.js';
import { getBudgetRecommendation, getComponentRecommendation, matchQuiz } from './recommendationService.js';

dotenv.config();
const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

const adminAuth = (req, res, next) => {
  if (!process.env.ADMIN_TOKEN || req.headers['x-admin-token'] !== process.env.ADMIN_TOKEN) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
};

app.get('/api/public-data', async (_, res) => {
  const store = await readStore();
  const external = await loadExternalSheetIfConfigured();
  res.json({ ...store, externalSource: external, fetchedAt: new Date().toISOString() });
});

app.get('/api/catalog', async (req, res) => {
  const { budget, task, resolution, gpuBrand, availability } = req.query;
  const store = await readStore();
  const filtered = store.builds.filter((build) => {
    if (budget && build.budget !== budget) return false;
    if (task && !build.tasks.includes(task)) return false;
    if (resolution && build.resolution !== resolution) return false;
    if (gpuBrand && build.gpuBrand !== gpuBrand) return false;
    if (availability && build.availability !== availability) return false;
    return true;
  });
  res.json({ items: filtered, updatedAt: store.meta.updatedAt });
});

app.get('/api/builds/:id', async (req, res) => {
  const store = await readStore();
  const item = store.builds.find((build) => build.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Сборка не найдена' });
  return res.json(item);
});

app.post('/api/calc/budget', async (req, res) => {
  const { budget, task } = req.body;
  const store = await readStore();
  const result = getBudgetRecommendation(store.calculatorProfiles, Number(budget), task);
  res.json(result);
});

app.post('/api/calc/components', (req, res) => {
  res.json(getComponentRecommendation(req.body));
});

app.post('/api/leads/quiz', async (req, res) => {
  const { answers, contact, consent, honeypot } = req.body;
  if (honeypot) return res.status(400).json({ error: 'Spam detected' });
  if (!consent) return res.status(400).json({ error: 'Требуется согласие на обработку данных' });

  const store = await readStore();
  const result = matchQuiz(store.quizRules, store.builds, answers);

  if (process.env.SMTP_HOST && process.env.LEADS_EMAIL) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined
    });
    await transporter.sendMail({
      from: process.env.SMTP_FROM || 'robot@bearcomp.local',
      to: process.env.LEADS_EMAIL,
      subject: 'Новый лид с квиза BEAR COMP',
      text: JSON.stringify({ answers, contact, result }, null, 2)
    });
  }

  if (process.env.WEBHOOK_URL) {
    await fetch(process.env.WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ source: 'bearcomp-quiz', answers, contact, result })
    }).catch(() => null);
  }

  res.json(result);
});

app.get('/api/admin/data', adminAuth, async (_, res) => {
  const data = await readStore();
  res.json(data);
});

app.put('/api/admin/data', adminAuth, async (req, res) => {
  const saved = await writeStore(req.body);
  res.json(saved);
});

app.listen(port, () => {
  console.log(`BEAR COMP API running on :${port}`);
});
