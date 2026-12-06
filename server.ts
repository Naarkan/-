import 'dotenv/config';
import { GoogleGenAI, ThinkingLevel, type Content } from '@google/genai';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { localizeCmsData } from './src/data/cmsLocalization.ts';
import { DEFAULT_CMS_DATA } from './src/data/defaultCms.ts';
import type { CmsData, LanguageCode, PartnerApplication } from './src/types/cms.ts';
import { formatSom, getProductPriceSom, usdToSom } from './src/utils/currency.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, 'data');
const CMS_FILE = path.join(DATA_DIR, 'greenleaf-cms.json');
const PARTNERS_FILE = path.join(DATA_DIR, 'partner-applications.json');

function ensureStorage(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(CMS_FILE)) {
    fs.writeFileSync(CMS_FILE, JSON.stringify(DEFAULT_CMS_DATA, null, 2), 'utf-8');
  }
  if (!fs.existsSync(PARTNERS_FILE)) {
    fs.writeFileSync(PARTNERS_FILE, JSON.stringify([], null, 2), 'utf-8');
  }
}

function readCms(): CmsData {
  ensureStorage();
  try {
    const raw = fs.readFileSync(CMS_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<CmsData>;
    const mergedCorporate = {
      ...DEFAULT_CMS_DATA.corporate,
      ...(parsed.corporate ?? {}),
    };
    const existingProducts = Array.isArray(parsed.products) ? parsed.products : DEFAULT_CMS_DATA.products;
    const existingIds = new Set(existingProducts.map((p) => p.id));
    const missingDefaultProducts = DEFAULT_CMS_DATA.products.filter((p) => !existingIds.has(p.id));

    const existingQuals = Array.isArray(parsed.qualifications) ? parsed.qualifications : DEFAULT_CMS_DATA.qualifications;
    const hasLegacyExec = existingQuals.some((q) => q.id === 'q6' || q.rank.includes('Исполнительный Директор'));
    const nextQualifications = hasLegacyExec ? DEFAULT_CMS_DATA.qualifications : existingQuals;

    const nextMarketingLevels = Array.isArray(parsed.marketingLevels)
      ? parsed.marketingLevels.map((lvl) =>
          lvl.qualification === 'Исполнительный Директор'
            ? { ...lvl, qualification: 'Директор 1–6 звезды' }
            : lvl
        )
      : DEFAULT_CMS_DATA.marketingLevels;

    const REMOVED_VIDEO_IDS = ['dQw4w9WgXcQ', 'fQgTPb0jwHc'];
    const isRemovedVideo = (url?: string) =>
      Boolean(url && REMOVED_VIDEO_IDS.some((id) => url.includes(id)));

    const existingLessons = Array.isArray(parsed.lessons) ? parsed.lessons : DEFAULT_CMS_DATA.lessons;
    const nextLessons = existingLessons.map((lesson) =>
      isRemovedVideo(lesson.videoUrl) ? { ...lesson, videoUrl: '' } : lesson
    );

    const legacyProductImages: Record<string, string> = {
      'prod-carich-toothpaste': '/src/assets/images/product_carich_bamboo_1796309975362.jpg',
      'prod-nilrich-wellness': '/src/assets/images/hero_greenleaf_eco_1796309974223.jpg',
      'prod-kardli-kids': '/src/assets/images/product_carich_bamboo_1796309975362.jpg',
      'prod-chaneri-parfum': '/src/assets/images/product_sealuxe_skincare_1796309973434.jpg',
      'prod-marvisia-textile': '/src/assets/images/travel_suzhou_resort_1796309975510.jpg',
      'prod-cabevin-jewelry': '/src/assets/images/product_sealuxe_skincare_1796309973434.jpg',
    };
    const defaultById = new Map(DEFAULT_CMS_DATA.products.map((p) => [p.id, p]));
    const upgradedProducts = existingProducts.map((prod) => {
      const legacyUrl = legacyProductImages[prod.id];
      const replacement = defaultById.get(prod.id);
      if (legacyUrl && replacement && prod.imageUrl === legacyUrl) {
        return { ...prod, imageUrl: replacement.imageUrl };
      }
      return prod;
    });

    return {
      ...DEFAULT_CMS_DATA,
      ...parsed,
      corporate: {
        ...mergedCorporate,
        featuredVideoUrl: isRemovedVideo(mergedCorporate.featuredVideoUrl)
          ? ''
          : mergedCorporate.featuredVideoUrl ?? '',
        officialCountries:
          Array.isArray(mergedCorporate.officialCountries) && mergedCorporate.officialCountries.length > 0
            ? mergedCorporate.officialCountries
            : DEFAULT_CMS_DATA.corporate.officialCountries,
        autoBonusRequirements: (
          Array.isArray(mergedCorporate.autoBonusRequirements)
            ? mergedCorporate.autoBonusRequirements
            : DEFAULT_CMS_DATA.corporate.autoBonusRequirements
        ).map((req) =>
          req.includes('ИП / самозанятость')
            ? DEFAULT_CMS_DATA.corporate.autoBonusRequirements[3]
            : req
        ),
        autoBonusRewards: mergedCorporate.autoBonusRewards.map((row) =>
          row.tier.includes('Исполнительный Директор')
            ? { ...row, tier: 'Уровень Директор 1–6 звезды' }
            : row
        ),
      },
      products: [...upgradedProducts, ...missingDefaultProducts],
      lessons: nextLessons,
      qualifications: nextQualifications,
      marketingLevels: nextMarketingLevels,
    };
  } catch {
    return DEFAULT_CMS_DATA;
  }
}

function writeCms(data: CmsData): void {
  ensureStorage();
  fs.writeFileSync(CMS_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

function readPartners(): PartnerApplication[] {
  ensureStorage();
  try {
    const raw = fs.readFileSync(PARTNERS_FILE, 'utf-8');
    return JSON.parse(raw) as PartnerApplication[];
  } catch {
    return [];
  }
}

function writePartners(list: PartnerApplication[]): void {
  ensureStorage();
  fs.writeFileSync(PARTNERS_FILE, JSON.stringify(list, null, 2), 'utf-8');
}

const VALID_LANGUAGES: readonly LanguageCode[] = ['ru', 'ky', 'tr', 'uz', 'kk', 'en'];

const LANGUAGE_NAMES: Record<LanguageCode, string> = {
  ru: 'Russian (Русский)',
  ky: 'Kyrgyz (Кыргызча)',
  tr: 'Turkish (Türkçe)',
  uz: "Uzbek (O'zbekcha)",
  kk: 'Kazakh (Қазақша)',
  en: 'English',
};

function buildGreenleafSystemInstruction(cms: CmsData, language: LanguageCode): string {
  const localized = localizeCmsData(cms, language);
  const { corporate, products, promotions, lessons, serviceCenters, socials, marketingLevels, qualifications, contacts } = localized;

  const productsText = products
    .map(
      (p) =>
        `- ${p.name} (${p.brand}, ${p.unit}): ${formatSom(getProductPriceSom(p), language)} / ${p.pv} PV | ${p.inStock ? 'In stock' : 'On order'} | ${p.description} | Ingredients: ${p.ingredients} | Usage: ${p.usage}`
    )
    .join('\n');

  const marketingText = marketingLevels
    .map((m) => `- L${m.level} (${m.title}): ${m.qualification}, ${m.depthRate}, ${m.incomeType} — ${m.notes}`)
    .join('\n');

  const qualsText = qualifications
    .map((q) => `- ${q.rank}: ${q.requirement} -> ${q.privileges}`)
    .join('\n');

  const promosText = promotions
    .map(
      (pr) =>
        `- [${pr.type}] ${pr.title} (${pr.destination}, ${pr.dateRange}, active=${pr.active}): ${pr.summary} | Conditions: ${pr.conditions}`
    )
    .join('\n');

  const autoBonusText = corporate.autoBonusRewards
    .map((r) => `- ${r.tier}: ${r.vehicleClass} | ${r.requirement} | Extra: ${r.extraBonus}`)
    .join('\n');

  const centersText = serviceCenters
    .map((c) => `- ${c.country}, ${c.city} — ${c.name}: ${c.address}, Tel: ${c.phone}, WhatsApp: ${c.whatsapp}, Hours: ${c.hours}`)
    .join('\n');

  const lessonsText = lessons
    .map((l) => `- [${l.topic}] ${l.title} (${l.duration}, ${l.instructor}): ${l.summary}`)
    .join('\n');

  const socialsText = socials
    .map((s) => `- ${s.label} (${s.handle}): ${s.url}`)
    .join('\n');

  return `You are the official multilingual AI consultant on the GreenLeaf-Naarkan portal for private individuals (физические лица — both personal/family shoppers and individual F2C2C partners without needing ИП or a legal business entity).
Active portal language: ${LANGUAGE_NAMES[language]}.
Default reply language: ${LANGUAGE_NAMES[language]} — unless the user explicitly writes in another supported language (Russian, Kyrgyz, Turkish, Uzbek, Kazakh, English), in which case answer naturally in the user's message language.

STRICT RULES:
1. Answer ONLY using the verified GreenLeaf-Naarkan portal facts provided below. Never invent unverified prices, medical claims, guaranteed profits, or fake data.
2. Emphasize that private individuals (физические лица) can order eco-products for themselves and their family or start a personal F2C2C partnership directly without registering an ИП or company.
3. If the user asks something outside these facts, politely state what is not covered in the portal knowledge base and recommend contacting a regional service center or WhatsApp curator (${contacts.whatsappNumber}).
4. Keep replies concise, warm, helpful, and easy to read (2–5 short sentences or clean bullet points with dashes "- "; avoid heavy markdown headers like ###).
5. Guide visitors to relevant portal sections when helpful (Products Catalog, Marketing Plan, Travel & Promos, Auto Bonus, Training Academy, Contacts, Become Partner).

=== CORPORATE OVERVIEW ===
Official Name: ${corporate.officialName}
Founded R&D roots: ${corporate.foundedYear} | Direct selling license: ${corporate.licenseDate}
Headquarters: ${corporate.headquarters} | Campus: ${corporate.campusArea} | Investment: ${corporate.investment}
Business Model: ${corporate.businessModel}
Mission: ${corporate.mission}
Tenet: ${corporate.tenet}
History: ${corporate.historySummary}
R&D Collaborations: ${corporate.rdPartners}
Plantations & Labs: ${corporate.plantationsAndLabs}
Certificates: ${corporate.certificates.join(', ')}
Assortment: ${corporate.assortmentCount}
Origin Countries (6): ${corporate.countryProductLines.map((c) => `${c.country} (${c.specialty})`).join('; ')}
Key Brands (20+ portfolio): ${corporate.brandPortfolio.map((b) => `${b.brand} [${b.country}] - ${b.focus}`).join('; ')}
Official Footprint (${corporate.officialCountries.length} countries): ${corporate.officialCountries.join(', ')}

=== STARTER PACKAGE & MARKETING PLAN ===
Starter Entry: ${formatSom(usdToSom(corporate.starterPackage.entryPriceUsd), language)} ($${corporate.starterPackage.entryPriceUsd}) entry, ${formatSom(usdToSom(corporate.starterPackage.voucherBonusUsd), language)} ($${corporate.starterPackage.voucherBonusUsd}) gift voucher, ${corporate.starterPackage.productDiscountPercent}% product discount, ${corporate.starterPackage.cashbackPercent}% cashback.
Summary: ${corporate.starterPackage.summary}
Highlights:
${corporate.marketingHighlights.map((h) => `- ${h}`).join('\n')}

12-Level Structure:
${marketingText}

Qualifications & Ranks (includes Director 1–6 Stars):
${qualsText}

=== PRODUCT CATALOG ===
${productsText}

=== TRAVEL & PROMOTIONS ===
${promosText}

=== AUTO BONUS PROGRAM ===
Summary: ${corporate.autoBonusSummary}
Requirements: ${corporate.autoBonusRequirements.join('; ')}
Tiers:
${autoBonusText}

=== TRAINING ACADEMY LESSONS ===
${lessonsText}

=== CONTACTS & SERVICE CENTERS ===
Project Author: ${contacts.projectAuthor}
Primary Phone: ${contacts.primaryPhone}
WhatsApp: ${contacts.whatsappNumber}
Email: ${contacts.email}
Head Office: ${contacts.headOfficeAddress}
Service Centers:
${centersText}
Social Channels:
${socialsText}`;
}

async function withRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err: unknown) {
      lastError = err;
      const status = (err as { status?: number })?.status;
      if (status && status >= 400 && status < 500 && status !== 429) {
        throw err;
      }
      if (attempt < maxRetries) {
        await new Promise((resolve) => setTimeout(resolve, 400 * Math.pow(2, attempt)));
      }
    }
  }
  throw lastError;
}

function getGeminiErrorResponse(err: unknown): { status: number; message: string; code: string } {
  const raw = err as { status?: number; message?: string };
  const status = typeof raw?.status === 'number' ? raw.status : 500;
  const msg = raw?.message || 'Unexpected Gemini API error';

  if (status === 400 || status === 403 || msg.includes('API_KEY_INVALID') || msg.includes('PERMISSION_DENIED')) {
    return {
      status,
      code: 'API_KEY_ERROR',
      message: 'API key is invalid or unauthorized. Please check GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (status === 429 || msg.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      code: 'RATE_LIMIT',
      message: 'Request quota reached. Please try again shortly or review your billing tier in Settings > Secrets.',
    };
  }
  if (status === 404 || msg.includes('NOT_FOUND')) {
    return {
      status: 404,
      code: 'MODEL_NOT_FOUND',
      message: 'Configured Gemini model was not found.',
    };
  }
  return {
    status: status >= 400 && status < 600 ? status : 500,
    code: 'GEMINI_ERROR',
    message: msg,
  };
}

async function startServer() {
  ensureStorage();

  const app = express();
  app.use(express.json({ limit: '15mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.get('/api/cms', (_req, res) => {
    const cms = readCms();
    res.json(cms);
  });

  app.put('/api/cms', (req, res) => {
    const payload = req.body as CmsData;
    if (!payload || !payload.corporate || !Array.isArray(payload.products)) {
      res.status(400).json({ error: 'Invalid CMS payload' });
      return;
    }
    writeCms(payload);
    res.json(payload);
  });

  app.post('/api/cms/reset', (_req, res) => {
    writeCms(DEFAULT_CMS_DATA);
    res.json(DEFAULT_CMS_DATA);
  });

  app.get('/api/partners', (_req, res) => {
    res.json(readPartners());
  });

  app.post('/api/partners', (req, res) => {
    const body = req.body as Partial<PartnerApplication>;
    const fullName = String(body.fullName ?? '').trim();
    const phone = String(body.phone ?? '').trim();
    const country = String(body.country ?? '').trim();

    if (!fullName || !phone || !country) {
      res.status(400).json({ error: 'Full name, country, and phone are required' });
      return;
    }

    const existing = readPartners();
    const newApplication: PartnerApplication = {
      id: `GL-${Date.now().toString(36).toUpperCase()}`,
      fullName,
      country,
      city: String(body.city ?? '').trim(),
      phone,
      email: String(body.email ?? '').trim(),
      preferredLanguage: body.preferredLanguage ?? 'ru',
      sponsorCode: String(body.sponsorCode ?? '').trim(),
      goal: String(body.goal ?? '').trim(),
      status: 'new',
      createdAt: new Date().toISOString(),
    };

    const updated = [newApplication, ...existing];
    writePartners(updated);
    res.status(201).json(newApplication);
  });

  app.patch('/api/partners/:id', (req, res) => {
    const { id } = req.params;
    const { status } = req.body as { status?: PartnerApplication['status'] };
    if (!status || !['new', 'contacted', 'onboarded'].includes(status)) {
      res.status(400).json({ error: 'Invalid status' });
      return;
    }
    const list = readPartners();
    const index = list.findIndex((item) => item.id === id);
    if (index === -1) {
      res.status(404).json({ error: 'Partner application not found' });
      return;
    }
    list[index] = { ...list[index], status };
    writePartners(list);
    res.json(list[index]);
  });

  app.post('/api/chat', async (req, res) => {
    const body = req.body as {
      message?: unknown;
      language?: unknown;
      history?: unknown;
    };

    const userMessage = typeof body?.message === 'string' ? body.message.trim() : '';
    if (!userMessage) {
      res.status(400).json({ error: 'Message is required', code: 'INVALID_INPUT' });
      return;
    }
    if (userMessage.length > 2000) {
      res.status(400).json({ error: 'Message is too long (max 2000 characters)', code: 'INVALID_INPUT' });
      return;
    }

    const rawLang = typeof body?.language === 'string' ? body.language : 'ru';
    const language: LanguageCode = VALID_LANGUAGES.includes(rawLang as LanguageCode)
      ? (rawLang as LanguageCode)
      : 'ru';

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error: 'Gemini API key is not configured. Please add GEMINI_API_KEY in Settings > Secrets.',
        code: 'MISSING_API_KEY',
      });
      return;
    }

    const rawHistory = Array.isArray(body?.history) ? body.history : [];
    const formattedHistory: Content[] = rawHistory
      .filter(
        (item): item is { role: 'user' | 'model'; text: string } =>
          Boolean(item) &&
          typeof item === 'object' &&
          ((item as { role?: unknown }).role === 'user' || (item as { role?: unknown }).role === 'model') &&
          typeof (item as { text?: unknown }).text === 'string' &&
          (item as { text: string }).text.trim().length > 0
      )
      .slice(-12)
      .map((item) => ({
        role: item.role,
        parts: [{ text: item.text.trim() }],
      }));

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const cms = readCms();
      const systemInstruction = buildGreenleafSystemInstruction(cms, language);

      const response = await withRetry(async () => {
        const chat = ai.chats.create({
          model: 'gemini-4-hydrogen',
          history: formattedHistory,
          config: {
            systemInstruction,
            thinkingConfig: {
              thinkingLevel: ThinkingLevel.LOW,
            },
          },
        });
        return chat.sendMessage({ message: userMessage });
      });

      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'Empty response received from Gemini model.',
          code: 'EMPTY_RESPONSE',
        });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const mapped = getGeminiErrorResponse(err);
      console.error('Gemini /api/chat error:', err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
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

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`GreenLeaf server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
