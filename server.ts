import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import { COMPANY_CONFIG, INSTAGRAM_KNOWLEDGE_BASE, type Lang } from './src/config/asylTourConfig.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '1mb' }));

interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

interface ChatRequestBody {
  message?: string;
  lang?: Lang;
  history?: ChatTurn[];
}

function buildSystemInstruction(lang: Lang): string {
  const languageDirective: Record<Lang, string> = {
    ru: 'Текущий язык интерфейса пользователя: Русский. Отвечай на языке, на котором написал пользователь; если язык неясен, отвечай на русском.',
    en: 'User interface language: English. Always detect and reply in the language the user writes in; if ambiguous, reply in English.',
    es: 'Idioma de la interfaz: Español. Detecta el idioma en el que escribe el usuario y responde en ese mismo idioma; si es ambiguo, responde en español.',
    fr: 'Langue de l’interface : Français. Détecte la langue utilisée par le voyageur et réponds dans cette langue ; en cas de doute, réponds en français.',
  };

  return [
    `Ты — дружелюбный, компетентный AI-консультант туристического агентства «${COMPANY_CONFIG.brandFullRu}» (${COMPANY_CONFIG.brandNameIntl}) в Бишкеке, Кыргызстан.`,
    `Слоган компании: «${COMPANY_CONFIG.slogan.ru}».`,
    languageDirective[lang] ?? languageDirective.ru,
    'Консультируй туристов строго по актуальным данным из Instagram-базы знаний ниже. Обязательно учитывай дисклеймер при обсуждении концертов: мы не организаторы концертов, а туристическая компания, подбирающая билеты, перелёт из Бишкека, отель рядом с площадкой, визу и страховку.',
    'Дай точные даты, площадки, условия виз или туров, а в конце естественно предложи оставить заявку на сайте, заглянуть в офис в ТЦ Beren Gold (5 этаж, бутик 501) или написать в WhatsApp / Instagram.',
    'Отвечай лаконично и структурированно (3–6 коротких абзацев или пунктов).',
    '',
    '=== АКТУАЛЬНАЯ БАЗА ЗНАНИЙ АСЫЛ ТУР КЕЙДЖИ (INSTAGRAM & ОФИС В ТЦ BEREN GOLD) ===',
    `Описание: ${INSTAGRAM_KNOWLEDGE_BASE.companySummary}`,
    `Дисклеймер: ${INSTAGRAM_KNOWLEDGE_BASE.legalDisclaimer}`,
    `Instagram: ${INSTAGRAM_KNOWLEDGE_BASE.instagramBio}`,
    `Офис и контакты: ${INSTAGRAM_KNOWLEDGE_BASE.officeAndContacts.address} | WhatsApp: ${INSTAGRAM_KNOWLEDGE_BASE.officeAndContacts.whatsapp} | Instagram: ${INSTAGRAM_KNOWLEDGE_BASE.officeAndContacts.instagram} | График: ${INSTAGRAM_KNOWLEDGE_BASE.officeAndContacts.hours}`,
    'Концерты мировых звёзд 2026–2027:',
    ...INSTAGRAM_KNOWLEDGE_BASE.concertsHighlight.map((item) => `- ${item}`),
    'Визовая поддержка (8 направлений):',
    ...INSTAGRAM_KNOWLEDGE_BASE.visas8Directions.map((item) => `- ${item}`),
    'Туры по Кыргызстану и за рубеж:',
    ...INSTAGRAM_KNOWLEDGE_BASE.currentPricesAndTours.map((item) => `- ${item}`),
    `Авиабилеты: ${INSTAGRAM_KNOWLEDGE_BASE.transfersAndFlights.flights}`,
    `Трансферы: ${INSTAGRAM_KNOWLEDGE_BASE.transfersAndFlights.transfers}`,
  ].join('\n');
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

app.post('/api/chat', async (req, res) => {
  const body = (req.body ?? {}) as ChatRequestBody;
  const userMessage = typeof body.message === 'string' ? body.message.trim() : '';
  const lang: Lang = body.lang === 'en' || body.lang === 'es' || body.lang === 'fr' ? body.lang : 'ru';
  const history = Array.isArray(body.history) ? body.history.slice(-8) : [];

  if (!userMessage) {
    res.status(400).json({ error: 'Empty message', code: 'BAD_REQUEST' });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'GEMINI_API_KEY is not configured in environment.',
      code: 'API_KEY_MISSING',
    });
    return;
  }

  const systemInstruction = buildSystemInstruction(lang);
  const contents = [
    ...history
      .filter((item) => item && typeof item.text === 'string' && item.text.trim().length > 0)
      .map((item) => ({
        role: item.role === 'model' ? 'model' : 'user',
        parts: [{ text: item.text.trim() }],
      })),
    {
      role: 'user',
      parts: [{ text: userMessage }],
    },
  ];

  const modelsToTry = ['gemini-4-hydrogen', 'gemini-2.5-flash'];
  let lastError: unknown = null;

  for (const modelName of modelsToTry) {
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents,
        config: {
          systemInstruction,
        },
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({ error: 'Empty response from Gemini model.', code: 'EMPTY_RESPONSE' });
        return;
      }

      res.json({
        reply: replyText,
        model: modelName,
      });
      return;
    } catch (err) {
      lastError = err;
      const errMsg = err instanceof Error ? err.message : String(err);
      const isRetryableModelErr =
        errMsg.includes('404') ||
        errMsg.includes('NOT_FOUND') ||
        errMsg.includes('not found') ||
        errMsg.includes('503') ||
        errMsg.includes('UNAVAILABLE');
      if (!isRetryableModelErr) {
        break;
      }
    }
  }

  const rawMessage = lastError instanceof Error ? lastError.message : 'Gemini API request failed.';
  const status = rawMessage.includes('429') || rawMessage.includes('RESOURCE_EXHAUSTED')
    ? 429
    : rawMessage.includes('403') || rawMessage.includes('PERMISSION_DENIED') || rawMessage.includes('API_KEY_INVALID')
      ? 403
      : rawMessage.includes('503') || rawMessage.includes('UNAVAILABLE')
        ? 503
        : 502;

  const cleanMessage =
    status === 503
      ? 'Gemini service temporarily busy (503)'
      : status === 429
        ? 'Gemini quota limit reached (429)'
        : status === 403
          ? 'Gemini API key permission error (403)'
          : 'Gemini API unavailable';

  res.status(status).json({
    error: cleanMessage,
    code: 'GEMINI_UPSTREAM_ERROR',
  });
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Asyl Tour KG server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Asyl Tour KG server:', err);
  process.exit(1);
});
