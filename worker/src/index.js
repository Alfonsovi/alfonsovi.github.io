// OP-01 supplier search Worker.
// Secrets live only in Worker secrets: ANTHROPIC_API_KEY / TAVILY_API_KEY /
// EXA_API_KEY, TURNSTILE_SECRET_KEY and RATE_LIMIT_SALT. Never commit them.

const DEFAULT_ORIGIN = "https://alfonsovi.dev";
const MAX_BODY_BYTES = 8192;
const MASS_TO_KG = { g: 0.001, gram: 0.001, grams: 0.001, kg: 1, kilogram: 1, kilograms: 1, t: 1000, tonne: 1000, tonnes: 1000, ton: 1000, tons: 1000, lb: 0.45359237, lbs: 0.45359237 };

const DEMO_SUPPLIERS = [
  {
    name: "Demo Supplier A (example only)",
    country: "Exampleland",
    price: 2.4,
    currency: "USD",
    unit: "kg",
    minimumOrder: "500 kg",
    leadTime: "Example: 3-4 weeks",
    risk: "Demo data - verify before any purchase",
    sourceUrl: "https://example.com/op01-demo-supplier-a",
  },
  {
    name: "Demo Supplier B (example only)",
    country: "Exampleland",
    price: null,
    currency: null,
    unit: null,
    minimumOrder: null,
    leadTime: null,
    risk: "Demo data - price not published",
    sourceUrl: "https://example.com/op01-demo-supplier-b",
  },
];

function json(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      "referrer-policy": "no-referrer",
      ...(origin ? { "access-control-allow-origin": origin, vary: "Origin" } : {}),
    },
  });
}

function allowedOrigin(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = (env.ALLOWED_ORIGINS || DEFAULT_ORIGIN).split(",").map((s) => s.trim()).filter(Boolean);
  if (env.ALLOW_LOCAL_ORIGIN === "true") allowed.push("http://localhost:8787", "http://127.0.0.1:8787", "null");
  return allowed.includes(origin) ? origin : null;
}

function cleanText(value, max) {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";
}

export function validateQuery(input) {
  const query = {
    product: cleanText(input?.product, 120),
    quantity: cleanText(String(input?.quantity ?? ""), 60),
    deliveryCountry: cleanText(input?.deliveryCountry, 80),
    requirements: cleanText(input?.requirements, 1000),
    language: input?.language === "es" ? "es" : "en",
    turnstileToken: cleanText(input?.turnstileToken, 4096),
  };
  if (query.product.length < 2) return { error: "product_required" };
  if (!query.quantity) return { error: "quantity_required" };
  if (query.deliveryCountry.length < 2) return { error: "delivery_country_required" };
  return { query };
}

async function sha256(text) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function intVar(env, name, fallback) {
  const value = Number.parseInt(env[name] ?? "", 10);
  return Number.isFinite(value) && value >= 0 ? value : fallback;
}

async function kvGet(env, key) {
  return env.OP01_KV ? env.OP01_KV.get(key) : null;
}

async function kvPut(env, key, value, ttlSeconds) {
  if (env.OP01_KV) await env.OP01_KV.put(key, value, { expirationTtl: Math.max(60, ttlSeconds) });
}

async function incrementCounter(env, key, ttlSeconds) {
  const current = Number.parseInt((await kvGet(env, key)) || "0", 10) || 0;
  const next = current + 1;
  await kvPut(env, key, String(next), ttlSeconds);
  return next;
}

async function checkLimits(request, env, now) {
  if (!env.OP01_KV && env.DEMO_MODE !== "true") return "limits_not_configured";
  const day = now.toISOString().slice(0, 10);
  const month = now.toISOString().slice(0, 7);
  const visitorRaw = `${request.headers.get("CF-Connecting-IP") || "unknown"}|${request.headers.get("User-Agent") || ""}`;
  const visitor = await sha256(`${env.RATE_LIMIT_SALT || "demo-salt"}|${visitorRaw}`);
  const visitorLimit = intVar(env, "VISITOR_DAILY_LIMIT", 5);
  const dailyLimit = intVar(env, "GLOBAL_DAILY_LIMIT", 50);
  const monthlyBudget = intVar(env, "MONTHLY_BUDGET_UNITS", 300);
  const cost = Math.max(1, intVar(env, "SEARCH_COST_UNITS", 1));

  const visitorCount = await incrementCounter(env, `rate:visitor:${day}:${visitor}`, 172800);
  if (visitorCount > visitorLimit) return "visitor_daily_limit";
  const dailyCount = await incrementCounter(env, `rate:global:${day}`, 172800);
  if (dailyCount > dailyLimit) return "global_daily_limit";
  const monthCount = Number.parseInt((await kvGet(env, `budget:${month}`)) || "0", 10) || 0;
  if (monthCount + cost > monthlyBudget) return "monthly_budget_reached";
  await kvPut(env, `budget:${month}`, String(monthCount + cost), 2764800);
  return null;
}

async function verifyTurnstile(query, env, request) {
  if (env.DEMO_MODE === "true") return true;
  if (!env.TURNSTILE_SECRET_KEY) return false;
  if (!query.turnstileToken) return false;
  const form = new FormData();
  form.set("secret", env.TURNSTILE_SECRET_KEY);
  form.set("response", query.turnstileToken);
  const ip = request.headers.get("CF-Connecting-IP");
  if (ip) form.set("remoteip", ip);
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
  if (!response.ok) return false;
  const data = await response.json().catch(() => ({}));
  return data.success === true;
}

function validSource(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" ? parsed.href : null;
  } catch {
    return null;
  }
}

export function normalizeSuppliers(rawSuppliers, checkedAt) {
  const seen = new Set();
  const suppliers = [];
  for (const raw of Array.isArray(rawSuppliers) ? rawSuppliers : []) {
    const sourceUrl = validSource(raw?.sourceUrl || raw?.url || "");
    const name = cleanText(raw?.name, 140);
    if (!name || !sourceUrl) continue; // No source, no listing.
    const dedupeKey = `${name.toLowerCase()}|${new URL(sourceUrl).hostname}`;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);
    const price = typeof raw.price === "number" && Number.isFinite(raw.price) && raw.price >= 0 ? raw.price : null;
    const unit = cleanText(raw.unit, 30) || null;
    const massFactor = unit ? MASS_TO_KG[unit.toLowerCase().replace(/^per\s+/, "")] : null;
    suppliers.push({
      name,
      country: cleanText(raw.country, 80) || null,
      price,
      currency: price === null ? null : cleanText(raw.currency, 8).toUpperCase() || null,
      unit: price === null ? null : unit,
      normalizedPricePerKg: price !== null && massFactor ? Math.round((price / massFactor) * 10000) / 10000 : null,
      quoteRequired: price === null,
      minimumOrder: cleanText(raw.minimumOrder, 80) || null,
      leadTime: cleanText(raw.leadTime, 80) || null,
      risk: cleanText(raw.risk, 220) || null,
      sourceUrl,
      checkedAt,
    });
    if (suppliers.length >= 12) break;
  }
  return suppliers.sort((a, b) => {
    if (a.normalizedPricePerKg !== null && b.normalizedPricePerKg !== null) return a.normalizedPricePerKg - b.normalizedPricePerKg;
    if (a.normalizedPricePerKg !== null) return -1;
    if (b.normalizedPricePerKg !== null) return 1;
    return Number(a.quoteRequired) - Number(b.quoteRequired);
  });
}

function searchPrompt(query) {
  return [
    "Find real suppliers for a company purchase. Use web search.",
    `Product: ${query.product}`,
    `Quantity: ${query.quantity}`,
    `Delivery country: ${query.deliveryCountry}`,
    `Requirements: ${query.requirements || "none stated"}`,
    "Return ONLY valid JSON: {\"suppliers\":[{\"name\":\"\",\"country\":\"\",\"price\":null,\"currency\":null,\"unit\":null,\"minimumOrder\":null,\"leadTime\":null,\"risk\":\"\",\"sourceUrl\":\"https://...\"}]}",
    "Rules: every supplier needs a real https sourceUrl from search results. If price, minimum or lead time is not published on the source, use null. Never invent data. Price is a number only when published.",
  ].join("\n");
}

function parseJsonText(text) {
  const match = String(text || "").match(/\{[\s\S]*\}/);
  if (!match) return { suppliers: [] };
  try { return JSON.parse(match[0]); } catch { return { suppliers: [] }; }
}

async function fetchJson(url, options, timeoutMs = 45000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    if (!response.ok) throw new Error(`provider_http_${response.status}`);
    return response.json();
  } finally {
    clearTimeout(timer);
  }
}

async function searchClaude(query, env) {
  if (!env.ANTHROPIC_API_KEY) throw new Error("provider_not_configured");
  const data = await fetchJson("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: env.ANTHROPIC_MODEL || "claude-sonnet-4-5",
      max_tokens: 4000,
      tools: [{ type: "web_search_20250305", name: "web_search", max_uses: intVar(env, "MAX_WEB_SEARCHES", 5) }],
      messages: [{ role: "user", content: searchPrompt(query) }],
    }),
  });
  const text = (data.content || []).filter((block) => block.type === "text").map((block) => block.text).join("\n");
  return parseJsonText(text).suppliers || [];
}

function candidatesFromWebResults(results) {
  // Tavily/Exa return pages, not structured offers. Present them honestly as
  // quote-required candidates instead of extracting prices we cannot verify.
  return (results || []).map((result) => ({
    name: cleanText(result.title, 140),
    country: null,
    price: null,
    currency: null,
    unit: null,
    minimumOrder: null,
    leadTime: null,
    risk: "Candidate from web search; confirm specifications, price and lead time with the supplier.",
    sourceUrl: result.url,
  }));
}

async function searchTavily(query, env) {
  if (!env.TAVILY_API_KEY) throw new Error("provider_not_configured");
  const data = await fetchJson("https://api.tavily.com/search", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${env.TAVILY_API_KEY}` },
    body: JSON.stringify({
      query: `${query.product} supplier manufacturer wholesale delivery ${query.deliveryCountry} ${query.requirements}`,
      max_results: 10,
      search_depth: "basic",
    }),
  });
  return candidatesFromWebResults(data.results);
}

async function searchExa(query, env) {
  if (!env.EXA_API_KEY) throw new Error("provider_not_configured");
  const data = await fetchJson("https://api.exa.ai/search", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": env.EXA_API_KEY },
    body: JSON.stringify({
      query: `${query.product} supplier manufacturer wholesale delivery ${query.deliveryCountry} ${query.requirements}`,
      numResults: 10,
      type: "auto",
    }),
  });
  return candidatesFromWebResults(data.results);
}

const PROVIDERS = { claude: searchClaude, tavily: searchTavily, exa: searchExa };

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const origin = allowedOrigin(request, env);
    if (request.method === "OPTIONS") {
      if (!origin) return json({ error: "origin_not_allowed" }, 403, null);
      return new Response(null, {
        status: 204,
        headers: {
          "access-control-allow-origin": origin,
          "access-control-allow-methods": "POST, GET, OPTIONS",
          "access-control-allow-headers": "content-type",
          "access-control-max-age": "86400",
          vary: "Origin",
        },
      });
    }
    if (url.pathname === "/health" && request.method === "GET") {
      return json({ ok: true, demoMode: env.DEMO_MODE === "true", provider: env.SEARCH_PROVIDER || "claude" }, 200, origin);
    }
    if (url.pathname !== "/api/search" || request.method !== "POST") return json({ error: "not_found" }, 404, origin);
    if (!origin) return json({ error: "origin_not_allowed" }, 403, null);

    const length = Number(request.headers.get("content-length") || 0);
    if (length > MAX_BODY_BYTES) return json({ error: "body_too_large" }, 413, origin);
    const input = await request.json().catch(() => null);
    const { query, error } = validateQuery(input);
    if (error) return json({ error }, 400, origin);

    if (!(await verifyTurnstile(query, env, request))) return json({ error: "turnstile_failed" }, 403, origin);

    const now = new Date();
    const checkedAt = now.toISOString();
    const cacheKey = `cache:${await sha256(JSON.stringify([query.product.toLowerCase(), query.quantity.toLowerCase(), query.deliveryCountry.toLowerCase(), query.requirements.toLowerCase(), env.SEARCH_PROVIDER || "claude", env.DEMO_MODE === "true"]))}`;
    const cached = await kvGet(env, cacheKey);
    if (cached) {
      const parsed = JSON.parse(cached);
      return json({ ...parsed, cached: true }, 200, origin);
    }

    const limitError = await checkLimits(request, env, now);
    if (limitError) return json({ error: limitError }, 429, origin);

    try {
      const demo = env.DEMO_MODE === "true";
      const raw = demo ? DEMO_SUPPLIERS : await (PROVIDERS[env.SEARCH_PROVIDER || "claude"] || searchClaude)(query, env);
      const suppliers = normalizeSuppliers(raw, checkedAt);
      const result = {
        demo,
        provider: demo ? "demo" : env.SEARCH_PROVIDER || "claude",
        query: { product: query.product, quantity: query.quantity, deliveryCountry: query.deliveryCountry, requirements: query.requirements },
        checkedAt,
        suppliers,
      };
      await kvPut(env, cacheKey, JSON.stringify(result), intVar(env, "CACHE_TTL_SECONDS", 21600));
      return json({ ...result, cached: false }, 200, origin);
    } catch (err) {
      const code = err?.message === "provider_not_configured" ? "provider_not_configured" : "search_failed";
      return json({ error: code }, code === "provider_not_configured" ? 503 : 502, origin);
    }
  },
};
