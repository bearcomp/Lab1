import fs from 'fs/promises';
import path from 'path';

const filePath = path.resolve(process.cwd(), 'backend/data/store.json');

const parseCsv = (csvText) => {
  const [header, ...rows] = csvText.trim().split('\n');
  const keys = header.split(',').map((k) => k.trim());
  return rows.map((line) => {
    const values = line.split(',').map((v) => v.trim());
    return keys.reduce((acc, key, idx) => {
      acc[key] = values[idx] ?? '';
      return acc;
    }, {});
  });
};

export const readStore = async () => {
  const raw = await fs.readFile(filePath, 'utf-8');
  return JSON.parse(raw);
};

export const writeStore = async (payload) => {
  const normalized = { ...payload, meta: { ...payload.meta, updatedAt: new Date().toISOString() } };
  await fs.writeFile(filePath, JSON.stringify(normalized, null, 2), 'utf-8');
  return normalized;
};

export const loadExternalSheetIfConfigured = async () => {
  const sheetUrl = process.env.GOOGLE_SHEETS_CSV_URL;
  if (!sheetUrl) return null;
  try {
    const response = await fetch(sheetUrl);
    if (!response.ok) return { status: 'unavailable', message: 'Не удалось загрузить Google Sheets.' };
    const csv = await response.text();
    return { status: 'ok', rows: parseCsv(csv), updatedAt: new Date().toISOString() };
  } catch {
    return { status: 'unavailable', message: 'Источник Google Sheets недоступен.' };
  }
};
