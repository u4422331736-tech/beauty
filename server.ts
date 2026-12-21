import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

type LangCode = 'ua' | 'pl' | 'ru';

const LANG_NAMES: Record<LangCode, string> = {
  ua: 'Ukrainian',
  pl: 'Polish',
  ru: 'Russian',
};

function isValidLang(value: unknown): value is LangCode {
  return value === 'ua' || value === 'pl' || value === 'ru';
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/translate', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.status(500).json({
          error: 'GEMINI_API_KEY is not configured on the server.',
        });
        return;
      }

      const { sourceLang, fields } = req.body as {
        sourceLang?: unknown;
        fields?: Record<string, unknown>;
      };

      if (!isValidLang(sourceLang)) {
        res.status(400).json({ error: 'Invalid sourceLang. Expected ua, pl, or ru.' });
        return;
      }

      if (!fields || typeof fields !== 'object' || Array.isArray(fields)) {
        res.status(400).json({ error: 'fields must be a non-empty object.' });
        return;
      }

      const cleanEntries = Object.entries(fields)
        .filter(([, val]) => typeof val === 'string' && val.trim().length > 0)
        .slice(0, 12)
        .map(([key, val]) => [key, String(val).slice(0, 12000)] as const);

      if (cleanEntries.length === 0) {
        res.status(400).json({ error: 'No non-empty text fields provided for translation.' });
        return;
      }

      const targetLangs = (['ua', 'pl', 'ru'] as LangCode[]).filter((l) => l !== sourceLang);
      const sourcePayload = Object.fromEntries(cleanEntries);

      // Build strict JSON schema matching requested fields across target languages
      const fieldProperties: Record<string, { type: 'string' }> = {};
      const requiredFields: string[] = [];
      for (const [key] of cleanEntries) {
        fieldProperties[key] = { type: 'string' };
        requiredFields.push(key);
      }

      const langProperties: Record<string, unknown> = {};
      for (const lang of targetLangs) {
        langProperties[lang] = {
          type: 'object',
          properties: fieldProperties,
          required: requiredFields,
        };
      }

      const systemInstruction = [
        'You are a professional beauty magazine editor translating skincare, bodycare, and haircare reviews.',
        `Translate every field from ${LANG_NAMES[sourceLang]} into ${targetLangs.map((l) => LANG_NAMES[l]).join(' and ')}.`,
        'Rules:',
        '1. Preserve cosmetic brand names, INCI terms, product names in Latin script (like COSRX, CeraVe, SPF50+, La Roche-Posay), numbers, and paragraph line breaks (\\n).',
        '2. Keep an editorial, natural, warm beauty-magazine tone in each target language.',
        '3. Return ONLY valid JSON matching the requested schema.',
      ].join('\n');

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: JSON.stringify(sourcePayload),
        system_instruction: systemInstruction,
        generation_config: { thinking_level: 'low' },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: langProperties,
            required: targetLangs,
          },
        },
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({ error: 'Empty translation response from Gemini.' });
        return;
      }

      const parsed = JSON.parse(rawText) as Record<string, Record<string, string>>;
      const translations: Record<LangCode, Record<string, string>> = {
        ua: sourceLang === 'ua' ? sourcePayload : parsed.ua || {},
        pl: sourceLang === 'pl' ? sourcePayload : parsed.pl || {},
        ru: sourceLang === 'ru' ? sourcePayload : parsed.ru || {},
      };

      res.json({ translations });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Translation request failed.';
      res.status(500).json({ error: message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
