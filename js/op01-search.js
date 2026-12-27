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
    lead: "Published prices only, every result linked to its source. If a price is not published, it says request a quote. Nothing is invented.",
    product: "Product", quantity: "Quantity", country: "Delivery country", requirements: "Requirements",
    demo: "Demo mode (free, example data)", search: "Search suppliers",
    privacy: "Searches are not stored with your identity. Confirm every price with the supplier before buying.",
    loading: "Searching suppliers...", empty: "No suppliers found with a verifiable source. Try broader requirements.",
    error: "The search could not be completed. Check the fields and try again.",
    limit: "Search limit reached for today. Try again tomorrow.",
    notConfigured: "Real search is not configured yet. Demo mode is free and needs no key.",
    quote: "Request a quote", source: "Source", checked: "Checked", minimum: "Minimum", leadTime: "Lead time",
    risk: "Risk", countryLabel: "Country", perKg: "per kg", demoBadge: "Demo data",
    cached: "Cached result", results: "suppliers with source", required: "Complete the required fields: product, quantity and delivery country.", currencyGroup: "Prices in", quoteGroup: "Quote required",
  },
  es: {
    tag: "OP-01 · Inteligencia de proveedores",
    title: "Encuentra proveedores para cualquier producto que necesite tu empresa.",
    lead: "Solo precios publicados, cada resultado con enlace a su fuente. Si un precio no está publicado, dice pedir cotización. Nada se inventa.",
    product: "Producto", quantity: "Cantidad", country: "País de entrega", requirements: "Requisitos",
    demo: "Modo demostración (gratis, datos de ejemplo)", search: "Buscar proveedores",
    privacy: "Las búsquedas no se guardan con tu identidad. Confirma cada precio con el proveedor antes de comprar.",
    loading: "Buscando proveedores...", empty: "No se encontraron proveedores con fuente verificable. Prueba con requisitos más amplios.",
    error: "No se pudo completar la búsqueda. Revisa los campos e inténtalo otra vez.",
    limit: "Límite de búsquedas de hoy alcanzado. Inténtalo mañana.",
    notConfigured: "La búsqueda real aún no está configurada. El modo demostración es gratis y no necesita clave.",
    quote: "Pedir cotización", source: "Fuente", checked: "Consultado", minimum: "Mínimo", leadTime: "Plazo",
    risk: "Riesgo", countryLabel: "País", perKg: "por kg", demoBadge: "Datos de demostración",
    cached: "Resultado en caché", results: "proveedores con fuente", required: "Completa los campos obligatorios: producto, cantidad y país de entrega.", currencyGroup: "Precios en", quoteGroup: "Pedir cotización",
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

function demoResult(query) {
  const marker = `${query.product} ${query.requirements}`.toLowerCase();
  if (marker.includes("sin resultados") || marker.includes("no results")) return { demo: true, suppliers: [], checkedAt: new Date().toISOString() };
  // Deliberately unguessable token: nobody triggers the demo error by
  // searching for a real product that happens to contain "error".
  if (marker.includes("op01-demo-error-7f3a")) throw new Error("demo_error");
  return {
    demo: true,
    checkedAt: new Date().toISOString(),
    suppliers: [
      { name: "Demo Supplier A (example only)", country: "Exampleland", price: 2400, currency: "USD", unit: "t", normalizedPricePerKg: 2.4, quoteRequired: false, minimumOrder: "500 kg", leadTime: "Example: 3-4 weeks", risk: "Demo data - verify before any purchase", sourceUrl: "https://example.com/op01-demo-supplier-a" },
      { name: "Demo Supplier C (example only)", country: "Exampleland", price: 2.1, currency: "EUR", unit: "kg", normalizedPricePerKg: 2.1, quoteRequired: false, minimumOrder: "300 kg", leadTime: "Example: 2-3 weeks", risk: "Demo data - verify before any purchase", sourceUrl: "https://example.com/op01-demo-supplier-c" },
      { name: "Demo Supplier B (example only)", country: "Exampleland", price: null, quoteRequired: true, minimumOrder: null, leadTime: null, risk: "Demo data - price not published", sourceUrl: "https://example.com/op01-demo-supplier-b" },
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
