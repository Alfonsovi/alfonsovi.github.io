(() => {
  // OP-01 supplier search front end.
// Fill these two public values when integrating on a branch. The Turnstile
// site key is public by design; every secret stays in the Worker.
const OP01_CONFIG = {
  workerUrl: "https://op01-buscador.frankramirezve10.workers.dev", // e.g. "https://op01-buscador.<account>.workers.dev"
  turnstileSiteKey: "0x4AAAAAAHDBj2EijvrRlh-5",
};

const COPY = {
  en: {
    tag: "OP-01 · Supplier intelligence",
    title: "Find suppliers for any product your company needs.",
    lead: "Published prices only, every result linked to its source. If a price is not published, it says request a quote. Nothing is invented.", demoNotice: "This is a free demo with example results. Real search is enabled with a key and a spending cap.",
    product: "Product", quantity: "Quantity", country: "Delivery country", requirements: "Requirements",
    demo: "Demo mode (free, example data)", search: "Search suppliers",
    privacy: "Searches are not stored with your identity. Confirm every price with the supplier before buying.",
    loading: "Searching suppliers...", empty: "No suppliers found with a verifiable source. Try broader requirements.",
    error: "The search could not be completed. Check the fields and try again.",
    limit: "Search limit reached for today. Try again tomorrow.",
    notConfigured: "Real search is not configured yet. Demo mode is free and needs no key.",
    quote: "Request a quote", source: "Source", checked: "Checked", minimum: "Minimum", leadTime: "Lead time",
    risk: "Risk", countryLabel: "Country", perKg: "per kg", demoBadge: "Demo data",
    cached: "Cached result", results: "suppliers with source", required: "Complete the required fields. Product, quantity and delivery country.", currencyGroup: "Prices in", quoteGroup: "Quote required",
  },
  es: {
    tag: "OP-01 · Inteligencia de proveedores",
    title: "Encuentra proveedores para cualquier producto que necesite tu empresa.",
    lead: "Solo precios publicados, cada resultado con enlace a su fuente. Si un precio no está publicado, dice pedir cotización. Nada se inventa.", demoNotice: "Esto es una demo gratuita con resultados de ejemplo. La búsqueda real se activa con una clave y un tope de gasto.",
    product: "Producto", quantity: "Cantidad", country: "País de entrega", requirements: "Requisitos",
    demo: "Modo demostración (gratis, datos de ejemplo)", search: "Buscar proveedores",
    privacy: "Las búsquedas no se guardan con tu identidad. Confirma cada precio con el proveedor antes de comprar.",
    loading: "Buscando proveedores...", empty: "No se encontraron proveedores con fuente verificable. Prueba con requisitos más amplios.",
    error: "No se pudo completar la búsqueda. Revisa los campos e inténtalo otra vez.",
    limit: "Límite de búsquedas de hoy alcanzado. Inténtalo mañana.",
    notConfigured: "La búsqueda real aún no está configurada. El modo demostración es gratis y no necesita clave.",
    quote: "Pedir cotización", source: "Fuente", checked: "Consultado", minimum: "Mínimo", leadTime: "Plazo",
    risk: "Riesgo", countryLabel: "País", perKg: "por kg", demoBadge: "Datos de demostración",
    cached: "Resultado en caché", results: "proveedores con fuente", required: "Completa los campos obligatorios. Producto, cantidad y país de entrega.", currencyGroup: "Precios en", quoteGroup: "Pedir cotización",
  },
};

let lang = "en";
let turnstileToken = "";
let turnstileWidgetId = null;
let lastResult = null;
let lastStatusKey = null;
const form = document.querySelector("#op01-form");
const statusBox = document.querySelector("#op01-status");
const resultsBox = document.querySelector("#op01-results");

function t(key) { return COPY[lang][key] || key; }
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function setLanguage(next) {
  lang = next;
  document.documentElement.lang = next;
  document.querySelectorAll(".op01-search  [data-i18n-op01]").forEach((el) => { el.textContent = t(el.dataset.i18nOp01); });
  document.querySelectorAll("[data-lang]").forEach((button) => button.classList.toggle("active", button.dataset.lang === next));
  // Visible results and messages follow the language too.
  if (lastResult) render(lastResult);
  else if (lastStatusKey) statusBox.textContent = t(lastStatusKey);
}
document.querySelectorAll("[data-lang]").forEach((button) => button.addEventListener("click", () => setLanguage(button.dataset.lang)));

const DEMO_CATEGORIES = [ { id: "coffee-filter", keys: ["papel de filtro", "filtro de cafe", "filtros de cafe", "coffee filter", "filter paper"], rows: [ ["Demo coffee filter paper supplier A (example only)", "Proveedor demo de papel de filtro de café A (solo ejemplo)", 0.04, "EUR", "filter", "filtro", null, "Demo minimum of 10000 filters", "Mínimo demo de 10000 filtros", "Example lead time of 2 to 3 weeks", "Plazo de ejemplo de 2 a 3 semanas"], ["Demo coffee filter paper supplier B (example only)", "Proveedor demo de papel de filtro de café B (solo ejemplo)", 0.05, "USD", "filter", "filtro", null, "Demo minimum of 5000 filters", "Mínimo demo de 5000 filtros", "Example lead time of 3 to 4 weeks", "Plazo de ejemplo de 3 a 4 semanas"], ["Demo coffee filter paper supplier C (example only)", "Proveedor demo de papel de filtro de café C (solo ejemplo)", null, null, "filter", "filtro", null, "Demo minimum of 20000 filters", "Mínimo demo de 20000 filtros", "Example lead time of 4 to 6 weeks", "Plazo de ejemplo de 4 a 6 semanas"] ] }, { id: "bakery", keys: ["pan de hamburguesa", "hamburger bun", "burger bun", "panaderia", "bakery", "croissant", "bread", "pan"], rows: [ ["Demo bakery supplier A (example only)", "Proveedor demo de panadería A (solo ejemplo)", 0.35, "USD", "unit", "unidad", null, "Demo minimum of 500 units", "Mínimo demo de 500 unidades", "Example lead time of 1 to 2 weeks", "Plazo de ejemplo de 1 a 2 semanas"], ["Demo bakery supplier B (example only)", "Proveedor demo de panadería B (solo ejemplo)", 0.42, "EUR", "unit", "unidad", null, "Demo minimum of 1000 units", "Mínimo demo de 1000 unidades", "Example lead time of 2 to 3 weeks", "Plazo de ejemplo de 2 a 3 semanas"], ["Demo bakery supplier C (example only)", "Proveedor demo de panadería C (solo ejemplo)", null, null, "unit", "unidad", null, "Demo minimum of 2000 units", "Mínimo demo de 2000 unidades", "Example lead time of 3 to 4 weeks", "Plazo de ejemplo de 3 a 4 semanas"] ] }, { id: "grains", keys: ["arroz", "rice", "trigo", "wheat", "maiz", "corn", "avena", "oat", "quinoa", "cebada", "barley"], rows: [ ["Demo grain supplier A (example only)", "Proveedor demo de granos A (solo ejemplo)", 1.15, "USD", "kg", "kg", 1.15, "Demo minimum of 1000 kg", "Mínimo demo de 1000 kg", "Example lead time of 3 to 4 weeks", "Plazo de ejemplo de 3 a 4 semanas"], ["Demo grain supplier B (example only)", "Proveedor demo de granos B (solo ejemplo)", 980, "EUR", "t", "t", 0.98, "Demo minimum of 5 t", "Mínimo demo de 5 t", "Example lead time of 4 to 5 weeks", "Plazo de ejemplo de 4 a 5 semanas"], ["Demo grain supplier C (example only)", "Proveedor demo de granos C (solo ejemplo)", null, null, "t", "t", null, "Demo minimum of 10 t", "Mínimo demo de 10 t", "Example lead time of 5 to 6 weeks", "Plazo de ejemplo de 5 a 6 semanas"] ] },
{ id: "electronics", keys: ["ps5", "playstation", "xbox", "nintendo", "consola", "console", "laptop", "computadora", "computer", "telefono", "phone", "iphone", "televisor", "television", "monitor", "tablet", "camara", "camera", "auricular", "headphone", "electronica", "electronics", "gpu", "procesador", "processor", "tv"], rows: [ ["Demo electronics supplier A (example only)", "Proveedor demo de electrónica A (solo ejemplo)", 449, "USD", "unit", "unidad", null, "Demo minimum of 10 units", "Mínimo demo de 10 unidades", "Example lead time of 1 to 2 weeks", "Plazo de ejemplo de 1 a 2 semanas"], ["Demo electronics supplier B (example only)", "Proveedor demo de electrónica B (solo ejemplo)", 479, "EUR", "unit", "unidad", null, "Demo minimum of 20 units", "Mínimo demo de 20 unidades", "Example lead time of 2 to 3 weeks", "Plazo de ejemplo de 2 a 3 semanas"], ["Demo electronics supplier C (example only)", "Proveedor demo de electrónica C (solo ejemplo)", null, null, "unit", "unidad", null, "Demo minimum of 50 units", "Mínimo demo de 50 unidades", "Example lead time of 4 to 6 weeks", "Plazo de ejemplo de 4 a 6 semanas"] ] }, { id: "construction", keys: ["cemento", "cement", "concreto", "concrete", "ladrillo", "brick", "acero", "steel", "varilla", "rebar", "arena", "sand", "grava", "gravel", "madera", "wood", "plywood", "drywall", "yeso", "gypsum", "teja", "tile", "construccion", "construction"], rows: [ ["Demo construction supplier A (example only)", "Proveedor demo de construcción A (solo ejemplo)", 95, "USD", "t", "t", 0.095, "Demo minimum of 20 t", "Mínimo demo de 20 t", "Example lead time of 2 to 3 weeks", "Plazo de ejemplo de 2 a 3 semanas"], ["Demo construction supplier B (example only)", "Proveedor demo de construcción B (solo ejemplo)", 88, "EUR", "t", "t", 0.088, "Demo minimum of 10 t", "Mínimo demo de 10 t", "Example lead time of 3 to 4 weeks", "Plazo de ejemplo de 3 a 4 semanas"], ["Demo construction supplier C (example only)", "Proveedor demo de construcción C (solo ejemplo)", null, null, "t", "t", null, "Demo minimum of 50 t", "Mínimo demo de 50 t", "Example lead time of 4 to 6 weeks", "Plazo de ejemplo de 4 a 6 semanas"] ] }, { id: "tires", keys: ["neumatico", "llanta", "tire", "tyre", "rueda", "wheel"], rows: [ ["Demo tire supplier A (example only)", "Proveedor demo de neumáticos A (solo ejemplo)", 68, "USD", "unit", "unidad", null, "Demo minimum of 100 units", "Mínimo demo de 100 unidades", "Example lead time of 3 to 4 weeks", "Plazo de ejemplo de 3 a 4 semanas"], ["Demo tire supplier B (example only)", "Proveedor demo de neumáticos B (solo ejemplo)", 74, "EUR", "unit", "unidad", null, "Demo minimum of 200 units", "Mínimo demo de 200 unidades", "Example lead time of 4 to 5 weeks", "Plazo de ejemplo de 4 a 5 semanas"], ["Demo tire supplier C (example only)", "Proveedor demo de neumáticos C (solo ejemplo)", null, null, "unit", "unidad", null, "Demo minimum of 500 units", "Mínimo demo de 500 unidades", "Example lead time of 5 to 7 weeks", "Plazo de ejemplo de 5 a 7 semanas"] ] },
{ id: "resin", keys: ["resina", "resin", "epoxi", "epoxy", "poliester", "polyester"], rows: [ ["Demo resin supplier A (example only)", "Proveedor demo de resina A (solo ejemplo)", 3.8, "USD", "kg", "kg", 3.8, "Demo minimum of 500 kg", "Mínimo demo de 500 kg", "Example lead time of 2 to 3 weeks", "Plazo de ejemplo de 2 a 3 semanas"], ["Demo resin supplier B (example only)", "Proveedor demo de resina B (solo ejemplo)", 3.5, "EUR", "kg", "kg", 3.5, "Demo minimum of 1000 kg", "Mínimo demo de 1000 kg", "Example lead time of 3 to 4 weeks", "Plazo de ejemplo de 3 a 4 semanas"], ["Demo resin supplier C (example only)", "Proveedor demo de resina C (solo ejemplo)", null, null, "kg", "kg", null, "Demo minimum of 2000 kg", "Mínimo demo de 2000 kg", "Example lead time of 4 to 6 weeks", "Plazo de ejemplo de 4 a 6 semanas"] ] }, { id: "food", keys: ["alimento", "food", "azucar", "sugar", "harina", "flour", "aceite", "oil", "leche", "milk", "queso", "cheese", "pollo", "chicken", "carne", "meat", "frijol", "bean", "pasta", "cafe", "coffee", "salt"], rows: [ ["Demo food supplier A (example only)", "Proveedor demo de alimentos A (solo ejemplo)", 2.4, "USD", "kg", "kg", 2.4, "Demo minimum of 500 kg", "Mínimo demo de 500 kg", "Example lead time of 2 to 3 weeks", "Plazo de ejemplo de 2 a 3 semanas"], ["Demo food supplier B (example only)", "Proveedor demo de alimentos B (solo ejemplo)", 2.1, "EUR", "kg", "kg", 2.1, "Demo minimum of 750 kg", "Mínimo demo de 750 kg", "Example lead time of 3 to 4 weeks", "Plazo de ejemplo de 3 a 4 semanas"], ["Demo food supplier C (example only)", "Proveedor demo de alimentos C (solo ejemplo)", null, null, "kg", "kg", null, "Demo minimum of 1000 kg", "Mínimo demo de 1000 kg", "Example lead time of 4 to 5 weeks", "Plazo de ejemplo de 4 a 5 semanas"] ] }, { id: "general", keys: [], rows: [ ["Demo general supplier A (example only)", "Proveedor demo general A (solo ejemplo)", 12, "USD", "unit", "unidad", null, "Demo minimum of 100 units", "Mínimo demo de 100 unidades", "Example lead time of 2 to 3 weeks", "Plazo de ejemplo de 2 a 3 semanas"], ["Demo general supplier B (example only)", "Proveedor demo general B (solo ejemplo)", 11, "EUR", "unit", "unidad", null, "Demo minimum of 250 units", "Mínimo demo de 250 unidades", "Example lead time of 3 to 5 weeks", "Plazo de ejemplo de 3 a 5 semanas"], ["Demo general supplier C (example only)", "Proveedor demo general C (solo ejemplo)", null, null, "unit", "unidad", null, "Demo minimum of 500 units", "Mínimo demo de 500 unidades", "Example lead time of 4 to 6 weeks", "Plazo de ejemplo de 4 a 6 semanas"] ] } ];
function demoCategory(query) { const text = (query.product + " " + query.requirements).toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, " "); return DEMO_CATEGORIES.find((item) => item.keys.some((key) => key.length <= 3 ? (" " + text + " ").includes(" " + key + " ") : text.includes(key))) || DEMO_CATEGORIES[DEMO_CATEGORIES.length - 1]; }
function demoSupplier(category, index) { const row = category.rows[index]; const es = lang === "es"; return { name: es ? row[1] : row[0], country: es ? "País de ejemplo" : "Exampleland", price: row[2], currency: row[3], unit: es ? row[5] : row[4], normalizedPricePerKg: row[6], quoteRequired: row[2] === null, minimumOrder: es ? row[8] : row[7], leadTime: es ? row[10] : row[9], risk: es ? "Datos demo. Verifica antes de comprar." : "Demo data. Verify before any purchase.", sourceUrl: "https://example.com/op01-demo-" + category.id + "-" + (index + 1) }; }
function demoResult(query) { const marker = (query.product + " " + query.requirements).toLowerCase(); const category = demoCategory(query); if (marker.includes("sin resultados") || marker.includes("no results")) return { demo: true, suppliers: [], checkedAt: new Date().toISOString() }; if (marker.includes("op01-demo-error-7f3a")) throw new Error("demo_error");
  return {
    demo: true,
    checkedAt: new Date().toISOString(),
    suppliers: [
      demoSupplier(category, 0),
      demoSupplier(category, 1),
      demoSupplier(category, 2),
    ],
  };
}

function groupSuppliers(suppliers) {
  // Prices in different currencies are never ranked together: one group
  // per currency, cheapest per kg first inside it, quote-required last.
  const groups = new Map();
  for (const s of suppliers) {
    const key = s.quoteRequired ? "" : (s.currency || "");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(s);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => (a === "" ? 1 : b === "" ? -1 : a.localeCompare(b)))
    .map(([currency, items]) => ({
      currency,
      items: items.sort((a, b) => (a.normalizedPricePerKg ?? Infinity) - (b.normalizedPricePerKg ?? Infinity)),
    }));
}

function render(result) {
  lastResult = result;
  lastStatusKey = null;
  const suppliers = result.suppliers || [];
  if (!suppliers.length) {
    statusBox.className = "status";
    lastStatusKey = "empty";
    statusBox.textContent = t("empty");
    resultsBox.innerHTML = "";
    return;
  }
  statusBox.className = "status";
  statusBox.textContent = `${suppliers.length} ${t("results")}${result.cached ? ` · ${t("cached")}` : ""}`;
  resultsBox.innerHTML = groupSuppliers(suppliers).map((group) => `
    <h2 class="currency-group">${esc(group.currency ? `${t("currencyGroup")} ${group.currency}` : t("quoteGroup"))}</h2>
    ${group.items.map((s) => `
    <article class="card">
      ${result.demo ? `<span class="demo-badge">${esc(t("demoBadge"))}</span>` : ""}
      <h2>${esc(s.name)}</h2>
      <div class="${s.quoteRequired ? "quote" : "price"}">${s.quoteRequired ? esc(t("quote")) : `${esc(s.currency || "")} ${esc(s.price)} / ${esc(s.unit || "")}`}</div>
      ${s.normalizedPricePerKg != null ? `<p>${esc(s.currency || "")} ${esc(s.normalizedPricePerKg)} ${esc(t("perKg"))}</p>` : ""}
      <dl>
        <dt>${esc(t("countryLabel"))}</dt><dd>${esc(s.country || "-")}</dd>
        <dt>${esc(t("minimum"))}</dt><dd>${esc(s.minimumOrder || t("quote"))}</dd>
        <dt>${esc(t("leadTime"))}</dt><dd>${esc(s.leadTime || t("quote"))}</dd>
        <dt>${esc(t("risk"))}</dt><dd>${esc(s.risk || "-")}</dd>
        <dt>${esc(t("checked"))}</dt><dd>${esc(new Date(result.checkedAt).toLocaleString(lang))}</dd>
      </dl>
      <a href="${esc(s.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(t("source"))}</a>
    </article>`).join("")}`).join("");
}

async function runSearch(query) {
  if (document.querySelector("#demo-mode").checked) {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return demoResult(query);
  }
  if (!OP01_CONFIG.workerUrl) throw new Error("not_configured");
  const response = await fetch(`${OP01_CONFIG.workerUrl.replace(/\/$/, "")}/api/search`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ...query, language: lang, turnstileToken }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "search_failed");
  return data;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const query = {
    product: String(data.get("product") || "").trim(),
    quantity: String(data.get("quantity") || "").trim(),
    deliveryCountry: String(data.get("deliveryCountry") || "").trim(),
    requirements: String(data.get("requirements") || "").trim(),
  };
  const button = form.querySelector("button[type=submit]");
  // Required fields are validated here too, demo mode included, so the
  // demo behaves like the real search.
  if (query.product.length < 2 || !query.quantity || query.deliveryCountry.length < 2) {
    lastResult = null;
    lastStatusKey = "required";
    statusBox.className = "status error";
    statusBox.textContent = t("required");
    resultsBox.innerHTML = "";
    form.querySelector(!query.product || query.product.length < 2 ? "[name=product]" : !query.quantity ? "[name=quantity]" : "[name=deliveryCountry]")?.focus();
    return;
  }
  button.disabled = true;
  statusBox.className = "status";
  lastResult = null;
  lastStatusKey = "loading";
  statusBox.textContent = t("loading");
  resultsBox.innerHTML = "";
  try {
    render(await runSearch(query));
  } catch (err) {
    statusBox.className = "status error";
    lastStatusKey = err.message === "not_configured" || err.message === "provider_not_configured" ? "notConfigured"
      : err.message.includes("limit") || err.message.includes("budget") ? "limit" : "error";
    statusBox.textContent = t(lastStatusKey);
  } finally {
    button.disabled = false;
    resetTurnstile();
  }
});

function resetTurnstile() {
  // Tokens are single-use: clear and reset after every submission, success
  // or error, so the next search gets a fresh token.
  turnstileToken = "";
  if (window.turnstile && turnstileWidgetId !== null) window.turnstile.reset(turnstileWidgetId);
}

// Load Turnstile only when a public site key is configured for real search. appearance: "interaction-only" keeps the widget (and its Cloudflare logo/link) hidden unless Cloudflare needs interaction, so a normal search cannot tap through to cloudflare.com.
if (OP01_CONFIG.turnstileSiteKey) {
  const script = document.createElement("script");
  script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
  script.async = true;
  script.defer = true;
  script.onload = () => {
    turnstileWidgetId = window.turnstile.render("#turnstile-box", {
      sitekey: OP01_CONFIG.turnstileSiteKey, appearance: "interaction-only",
      callback: (token) => { turnstileToken = token; },
      "expired-callback": () => { turnstileToken = ""; },
      "error-callback": () => { turnstileToken = ""; },
    });
  };
  document.head.appendChild(script);
}

setLanguage("en");

})();
