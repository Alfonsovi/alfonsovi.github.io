// OP-01 supplier search Worker.
// Secrets live only in Worker secrets: ANTHROPIC_API_KEY / TAVILY_API_KEY /
// EXA_API_KEY, TURNSTILE_SECRET_KEY and RATE_LIMIT_SALT. Never commit them.

const DEFAULT_ORIGIN = "https://alfonsovi.dev";
const MAX_BODY_BYTES = 8192;
const MASS_TO_KG = { g: 0.001, gram: 0.001, grams: 0.001, kg: 1, kilogram: 1, kilograms: 1, t: 1000, tonne: 1000, tonnes: 1000, ton: 1000, tons: 1000, lb: 0.45359237, lbs: 0.45359237 };

const DEMO_CATEGORIES = [ { id: "coffee-filter", keys: ["papel de filtro", "filtro de cafe", "coffee filter", "filter paper"], rows: [["Demo coffee filter paper supplier A (example only)", 0.04, "EUR", "filter", "Demo minimum of 10000 filters", "Example lead time of 2 to 3 weeks"], ["Demo coffee filter paper supplier B (example only)", 0.05, "USD", "filter", "Demo minimum of 5000 filters", "Example lead time of 3 to 4 weeks"], ["Demo coffee filter paper supplier C (example only)", null, null, "filter", "Demo minimum of 20000 filters", "Example lead time of 4 to 6 weeks"]] }, { id: "bakery", keys: ["pan de hamburguesa", "hamburger bun", "burger bun", "panaderia", "bakery", "bread", "pan"], rows: [["Demo bakery supplier A (example only)", 0.35, "USD", "unit", "Demo minimum of 500 units", "Example lead time of 1 to 2 weeks"], ["Demo bakery supplier B (example only)", 0.42, "EUR", "unit", "Demo minimum of 1000 units", "Example lead time of 2 to 3 weeks"], ["Demo bakery supplier C (example only)", null, null, "unit", "Demo minimum of 2000 units", "Example lead time of 3 to 4 weeks"]] }, { id: "grains", keys: ["arroz", "rice", "trigo", "wheat", "maiz", "corn", "avena", "oat", "quinoa"], rows: [["Demo grain supplier A (example only)", 1.15, "USD", "kg", "Demo minimum of 1000 kg", "Example lead time of 3 to 4 weeks"], ["Demo grain supplier B (example only)", 980, "EUR", "t", "Demo minimum of 5 t", "Example lead time of 4 to 5 weeks"], ["Demo grain supplier C (example only)", null, null, "t", "Demo minimum of 10 t", "Example lead time of 5 to 6 weeks"]] }, { id: "electronics", keys: ["ps5", "playstation", "xbox", "nintendo", "consola", "console", "laptop", "computadora", "computer", "telefono", "phone", "iphone", "televisor", "monitor", "tablet", "camara", "camera", "electronica", "electronics", "tv"], rows: [["Demo electronics supplier A (example only)", 449, "USD", "unit", "Demo minimum of 10 units", "Example lead time of 1 to 2 weeks"], ["Demo electronics supplier B (example only)", 479, "EUR", "unit", "Demo minimum of 20 units", "Example lead time of 2 to 3 weeks"], ["Demo electronics supplier C (example only)", null, null, "unit", "Demo minimum of 50 units", "Example lead time of 4 to 6 weeks"]] }, { id: "construction", keys: ["cemento", "cement", "concreto", "concrete", "ladrillo", "brick", "acero", "steel", "varilla", "arena", "grava", "madera", "wood", "drywall", "yeso", "construccion", "construction"], rows: [["Demo construction supplier A (example only)", 95, "USD", "t", "Demo minimum of 20 t", "Example lead time of 2 to 3 weeks"], ["Demo construction supplier B (example only)", 88, "EUR", "t", "Demo minimum of 10 t", "Example lead time of 3 to 4 weeks"], ["Demo construction supplier C (example only)", null, null, "t", "Demo minimum of 50 t", "Example lead time of 4 to 6 weeks"]] }, { id: "tires", keys: ["neumatico", "llanta", "tire", "tyre", "rueda", "wheel"], rows: [["Demo tire supplier A (example only)", 68, "USD", "unit", "Demo minimum of 100 units", "Example lead time of 3 to 4 weeks"], ["Demo tire supplier B (example only)", 74, "EUR", "unit", "Demo minimum of 200 units", "Example lead time of 4 to 5 weeks"], ["Demo tire supplier C (example only)", null, null, "unit", "Demo minimum of 500 units", "Example lead time of 5 to 7 weeks"]] }, { id: "resin", keys: ["resina", "resin", "epoxi", "epoxy", "poliester", "polyester"], rows: [["Demo resin supplier A (example only)", 3.8, "USD", "kg", "Demo minimum of 500 kg", "Example lead time of 2 to 3 weeks"], ["Demo resin supplier B (example only)", 3.5, "EUR", "kg", "Demo minimum of 1000 kg", "Example lead time of 3 to 4 weeks"], ["Demo resin supplier C (example only)", null, null, "kg", "Demo minimum of 2000 kg", "Example lead time of 4 to 6 weeks"]] }, { id: "food", keys: ["alimento", "food", "azucar", "sugar", "harina", "flour", "aceite", "oil", "leche", "milk", "queso", "cheese", "pollo", "chicken", "carne", "meat", "frijol", "bean", "pasta", "cafe", "coffee"], rows: [["Demo food supplier A (example only)", 2.4, "USD", "kg", "Demo minimum of 500 kg", "Example lead time of 2 to 3 weeks"], ["Demo food supplier B (example only)", 2.1, "EUR", "kg", "Demo minimum of 750 kg", "Example lead time of 3 to 4 weeks"], ["Demo food supplier C (example only)", null, null, "kg", "Demo minimum of 1000 kg", "Example lead time of 4 to 5 weeks"]] }, { id: "general", keys: [], rows: [["Demo general supplier A (example only)", 12, "USD", "unit", "Demo minimum of 100 units", "Example lead time of 2 to 3 weeks"], ["Demo general supplier B (example only)", 11, "EUR", "unit", "Demo minimum of 250 units", "Example lead time of 3 to 5 weeks"], ["Demo general supplier C (example only)", null, null, "unit", "Demo minimum of 500 units", "Example lead time of 4 to 6 weeks"]] } ]; function demoSuppliers(query) { const text = (query.product + " " + query.requirements).toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, " "); const category = DEMO_CATEGORIES.find((item) => item.keys.some((key) => key.length <= 3 ? (" " + text + " ").includes(" " + key + " ") : text.includes(key))) || DEMO_CATEGORIES[DEMO_CATEGORIES.length - 1]; return category.rows.map((row, index) => ({ name: row[0], country: "Exampleland", price: row[1], currency: row[2], unit: row[3], minimumOrder: row[4], leadTime: row[5], risk: "Demo data. Verify before any purchase.", sourceUrl: "https://example.com/op01-demo-" + category.id + "-" + (index + 1) })); } const DEMO_SUPPLIERS = [
  {
    name: "Demo Supplier A (example only)",
    country: "Exampleland",
    price: 2.4,
    currency: "USD",
    unit: "kg",
    minimumOrder: "500 kg",
    leadTime: "Example lead time of 3 to 4 weeks",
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
  // Visitor identity is the salted IP only. User-Agent is client-controlled
  // and rotating it must not mint a fresh allowance. Shared NATs share one
  // allowance; the global daily limit and monthly cap are the hard bounds.
  const visitorRaw = request.headers.get("CF-Connecting-IP") || "unknown";
  const visitor = await sha256(`${env.RATE_LIMIT_SALT || "demo-salt"}|${visitorRaw}`);
  const visitorLimit = intVar(env, "VISITOR_DAILY_LIMIT", 5);
  const dailyLimit = intVar(env, "GLOBAL_DAILY_LIMIT", 50);
  const monthlyBudget = intVar(env, "MONTHLY_BUDGET_UNITS", 300);
  const cost = Math.max(1, intVar(env, "SEARCH_COST_UNITS", 1));
  if (env.RATE_LIMITER) {
    // One Durable Object serializes every increment, so simultaneous
    // searches cannot read the same counter value and both slip through.
    const stub = env.RATE_LIMITER.get(env.RATE_LIMITER.idFromName("op01-rate-limits"));
    const response = await stub.fetch("https://rate-limiter/check", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ visitor, day, month, visitorLimit, dailyLimit, monthlyBudget, cost }),
    });
    const data = await response.json().catch(() => ({}));
    return data.error || null;
  }
  // Fallback when the Durable Object binding is not configured: KV
  // read-modify-write is approximate under concurrency (last write wins).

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
  // Never rank prices across currencies together: group by currency
  // (alphabetical), cheapest per kg first inside each group, quote-required
  // suppliers last. No exchange rate is invented.
  return suppliers.sort((a, b) => {
    if (a.quoteRequired !== b.quoteRequired) return Number(a.quoteRequired) - Number(b.quoteRequired);
    const currencyA = a.currency || "";
    const currencyB = b.currency || "";
    if (currencyA !== currencyB) return currencyA.localeCompare(currencyB);
    if (a.normalizedPricePerKg !== null && b.normalizedPricePerKg !== null) return a.normalizedPricePerKg - b.normalizedPricePerKg;
    if (a.normalizedPricePerKg !== null) return -1;
    if (b.normalizedPricePerKg !== null) return 1;
    return a.name.localeCompare(b.name);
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

export function parseProviderJson(text) {
  // A truncated or malformed provider reply is an error, never an empty
  // result: empty results may be cached, errors must not be.
  const match = String(text || "").match(/\{[\s\S]*\}/);
  if (!match) throw new Error("invalid_provider_response");
  let parsed;
  try { parsed = JSON.parse(match[0]); } catch { throw new Error("invalid_provider_response"); }
  if (!parsed || !Array.isArray(parsed.suppliers)) throw new Error("invalid_provider_response");
  return parsed;
}

export function webSearchSourceUrls(content) {
  const urls = new Set();
  for (const block of Array.isArray(content) ? content : []) {
    if (block?.type !== "web_search_tool_result" || !Array.isArray(block.content)) continue;
    for (const item of block.content) {
      const url = validSource(item?.url || "");
      if (url) urls.add(url);
    }
  }
  return urls;
}

export function onlySourcedSuppliers(suppliers, sourceUrls) {
  // With Claude, a supplier survives only if its sourceUrl literally
  // appeared in that response's web_search results. A plausible-looking
  // URL the model wrote from memory is not a source.
  return (Array.isArray(suppliers) ? suppliers : []).filter((supplier) => {
    const url = validSource(supplier?.sourceUrl || supplier?.url || "");
    return url !== null && sourceUrls.has(url);
  });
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
  if (data.stop_reason === "max_tokens") throw new Error("invalid_provider_response");
  const text = (data.content || []).filter((block) => block.type === "text").map((block) => block.text).join("\n");
  const suppliers = parseProviderJson(text).suppliers;
  return onlySourcedSuppliers(suppliers, webSearchSourceUrls(data.content));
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

// Durable Object holding every rate/budget counter. A single object
// processes requests one at a time, which makes each increment atomic.
// SQLite-backed objects are available on the Workers Free plan; see
// PLAN.md for the verified free limits. Without the binding the Worker
// falls back to approximate KV counters.
export class RateLimiter {
  constructor(state) {
    this.state = state;
  }

  async fetch(request) {
    const { visitor, day, month, visitorLimit, dailyLimit, monthlyBudget, cost } = await request.json();
    const storage = this.state.storage;
    const visitorKey = `rate:visitor:${day}:${visitor}`;
    const dailyKey = `rate:global:${day}`;
    const budgetKey = `budget:${month}`;
    const visitorCount = ((await storage.get(visitorKey)) || 0) + 1;
    await storage.put(visitorKey, visitorCount);
    if (visitorCount > visitorLimit) return Response.json({ error: "visitor_daily_limit" });
    const dailyCount = ((await storage.get(dailyKey)) || 0) + 1;
    await storage.put(dailyKey, dailyCount);
    if (dailyCount > dailyLimit) return Response.json({ error: "global_daily_limit" });
    const monthCount = (await storage.get(budgetKey)) || 0;
    if (monthCount + cost > monthlyBudget) return Response.json({ error: "monthly_budget_reached" });
    await storage.put(budgetKey, monthCount + cost);
    return Response.json({ error: null });
  }
}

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
      try {
        const parsed = JSON.parse(cached);
        if (parsed && Array.isArray(parsed.suppliers)) return json({ ...parsed, cached: true }, 200, origin);
      } catch { /* Corrupt cache entry: fall through and search again. */ }
    }

    const limitError = await checkLimits(request, env, now);
    if (limitError) return json({ error: limitError }, 429, origin);

    try {
      const demo = env.DEMO_MODE === "true";
      const raw = demo ? demoSuppliers(query) : await (PROVIDERS[env.SEARCH_PROVIDER || "claude"] || searchClaude)(query, env);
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
