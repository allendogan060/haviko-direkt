// Illustrationen für Leerzustände (haviko.-Satz), lädt von der eigenen Adresse (CSP script-src 'self').
import { illustration } from "./illustrations.js?v=1";

const BZ_ICONS = {
  puzzle: '<path d="M10 4a2 2 0 114 0v1h3a1 1 0 011 1v3h1a2 2 0 110 4h-1v3a1 1 0 01-1 1h-3v-1a2 2 0 10-4 0v1H7a1 1 0 01-1-1v-3H5a2 2 0 110-4h1V6a1 1 0 011-1h3z"/>',
  qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>',
  table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16"/>',
  tray: '<path d="M3 13l3-8h12l3 8v6a1 1 0 01-1 1H4a1 1 0 01-1-1z"/><path d="M3 13h5l1 2h6l1-2h5"/>',
  tag: '<path d="M3 12V4a1 1 0 011-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>',
  gift: '<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8c-2-4-6-4-6-1s6 1 6 1zm0 0c2-4 6-4 6-1s-6 1-6 1z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="11" r="2"/><path d="M6 16a3 3 0 016 0M14 10h4M14 14h3"/>',
  box: '<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  team: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0114 0"/><circle cx="17.5" cy="9" r="2.5"/><path d="M17 14a5 5 0 015 5"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  report: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  bell: '<path d="M6 16V11a6 6 0 0112 0v5l2 2H4z"/><path d="M10 20a2 2 0 004 0"/>',
  flame: '<path d="M12 3c3 4 6 6 6 11a6 6 0 01-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3 0-5 1-8z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  chev: '<path d="M9 6l6 6-6 6"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 017.5-2"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  arrowDown: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  cloud: '<path d="M7 18a4 4 0 010-8 5 5 0 019.6-1.5A4 4 0 1117 18z"/>'
};

BZ_ICONS.bike = '<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-8h5l3 8M10 8H8M13 12h5"/>';
BZ_ICONS.megaphone = '<path d="M3 11v3a1 1 0 001 1h2l7 4V6L6 10H4a1 1 0 00-1 1z"/><path d="M17 9a4 4 0 010 6"/>';
BZ_ICONS.menucard = '<path d="M5 3h10a3 3 0 013 3v15H8a3 3 0 01-3-3z"/><path d="M9 8h6M9 12h6"/>';

const SUPABASE_URL = "https://dlapwemckfhxklytbqkk.supabase.co";
const SUPABASE_KEY = "sb_publishable_VeeQLARNn-sULZ4snvp3HA_Hd78H5RN";
const K_SESSION = "haviko-direkt-session", K_REST = "haviko-direkt-restaurant", K_NAME = "haviko-direkt-name";
const C_SESSION = "haviko_web_session", C_REST = "haviko_web_restaurant";
const $ = (id) => document.getElementById(id);
const S = { session: null, rid: null, name: "", route: "overview", cfg: null, dash: null, stats: null, orders: [], filter: "open", timer: null, tab: "ads" };

const ROUTES = [
  { id: "overview", title: "Übersicht", icon: "home" },
  { id: "orders", title: "Bestellungen", icon: "tray" },
  { id: "menu", title: "Speisekarte", icon: "menucard" },
  { id: "delivery", title: "Lieferung", icon: "bike" },
  { id: "campaigns", title: "Kampagnen", icon: "megaphone" },
  { id: "performance", title: "Auswertung", icon: "chart" },
  { id: "settings", title: "Einstellungen", icon: "gear" }
];

const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const eur = (v) => Number(v || 0).toLocaleString("de-DE", { style: "currency", currency: "EUR" });
const icon = (name, cls = "") => `<svg class="bz-i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${BZ_ICONS[name] || BZ_ICONS.grid}</svg>`;
const hm = (d) => new Date(d).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
const sameDay = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();

function toast(title, message) {
  const item = document.createElement("div");
  item.className = "toast no-icon";
  item.innerHTML = `<div><strong>${esc(title)}</strong><span>${esc(message)}</span></div><button type="button" aria-label="Schließen">×</button>`;
  item.querySelector("button").onclick = () => item.remove();
  $("toast-region").append(item);
  setTimeout(() => item.remove(), 4500);
}

/* ---------- Anmeldung und API ---------- */
function readCookie(name) {
  const hit = document.cookie.split(";").map((v) => v.trim()).find((v) => v.startsWith(name + "="));
  return hit ? decodeURIComponent(hit.slice(name.length + 1)) : null;
}
function loadStored() {
  try { S.session = JSON.parse(readCookie(C_SESSION) || localStorage.getItem(K_SESSION) || "null"); } catch { S.session = null; }
  S.rid = readCookie(C_REST) || localStorage.getItem(K_REST);
  S.name = localStorage.getItem(K_NAME) || "";
}
// Sitzungsdienst auf id.haviko.de (08.12.2026): erneuert serverseitig und hält den Refresh-Token in einem Cookie, das
// Skripte nicht lesen können (HttpOnly). Einfache Anfrage (text/plain), also ohne CORS-Vorabfrage.
// null = nicht erreichbar oder lokal; dann gilt der bisherige Weg.
const SESSION_API_ON = location.protocol === "https:" && location.hostname.endsWith(".haviko.de");
async function sessionApi(action, body = {}, keepalive = false) {
  if (!SESSION_API_ON) return null;
  try {
    const r = await fetch(`https://id.haviko.de/session/${action}`, { method: "POST", credentials: "include", keepalive, headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ kind: "web", ...body }) });
    const v = await r.json().catch(() => null);
    return v ? { status: r.status, v } : null;
  } catch { return null; }
}
function saveSession(session) {
  S.session = session;
  localStorage.setItem(K_SESSION, JSON.stringify(session));
  const shared = { access_token: session.access_token, refresh_token: session.refresh_token, expires_at: session.expires_at, expires_in: session.expires_in, token_type: session.token_type };
  if (location.hostname.endsWith("haviko.de")) {
    document.cookie = `${C_SESSION}=${encodeURIComponent(JSON.stringify(shared))}; Max-Age=2592000; Path=/; Domain=.haviko.de; Secure; SameSite=Lax`;
    if (shared.access_token && shared.refresh_token) sessionApi("set", { access_token: shared.access_token, refresh_token: shared.refresh_token, expires_at: shared.expires_at }, true);
  }
}
function clearAll() {
  S.session = null; S.rid = null;
  [K_SESSION, K_REST, K_NAME].forEach((k) => localStorage.removeItem(k));
  if (location.hostname.endsWith("haviko.de")) {
    [C_SESSION, C_REST].forEach((c) => { document.cookie = `${c}=; Max-Age=0; Path=/; Domain=.haviko.de; Secure; SameSite=Lax`; });
  }
}
async function parse(response) {
  const text = await response.text();
  let value = null;
  if (text) { try { value = JSON.parse(text); } catch { value = text; } }
  if (!response.ok) {
    const failure = new Error(value?.message || value?.msg || value?.error_description || `Anfrage fehlgeschlagen (${response.status})`);
    failure.details = typeof value?.details === "string" ? value.details : "";
    throw failure;
  }
  return value;
}
async function anonymous() {
  const r = await fetch(`${SUPABASE_URL}/auth/v1/signup`, { method: "POST", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json" }, body: JSON.stringify({ data: { client: "haviko-direkt" } }) });
  const s = await parse(r); s.expires_at = Math.floor(Date.now() / 1000) + Number(s.expires_in || 3600); saveSession(s); return s;
}
async function refresh(token) {
  const r = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, { method: "POST", headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" }, body: JSON.stringify({ refresh_token: token }) });
  const s = await parse(r); s.expires_at = Math.floor(Date.now() / 1000) + Number(s.expires_in || 3600); saveSession(s); return s;
}
async function ensureSession(allowAnonymous = false) {
  if (S.session?.access_token && Number(S.session.expires_at || 0) > Math.floor(Date.now() / 1000) + 60) return S.session;
  // Erst der Sitzungsdienst (nimmt immer den neuesten Stand aus den Cookies), sonst wie bisher selbst erneuern
  const api = await sessionApi("token");
  if (api?.status === 200 && api.v?.access_token) {
    let c = null; try { c = JSON.parse(readCookie(C_SESSION) || "null"); } catch { c = null; }
    S.session = c && c.access_token === api.v.access_token ? c : { ...(S.session || {}), access_token: api.v.access_token, expires_at: api.v.expires_at, token_type: "bearer" };
    localStorage.setItem(K_SESSION, JSON.stringify(S.session));
    return S.session;
  }
  if (S.session?.refresh_token) { try { return await refresh(S.session.refresh_token); } catch { clearAll(); } }
  if (allowAnonymous) return anonymous();
  throw new Error("Nicht angemeldet");
}
async function rpc(name, params = {}, anonymousOK = false) {
  await ensureSession(anonymousOK);
  const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${name}`, { method: "POST", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${S.session.access_token}`, "Content-Type": "application/json" }, body: JSON.stringify(params) });
  return parse(r);
}
const R = (name, extra = {}) => rpc(name, { p_restaurant_id: S.rid, ...extra });

function friendly(error) {
  const m = String(error?.message || error);
  if (m.includes("approval_required") && String(error?.details || "").includes("second_factor")) return "Für dieses Konto ist eine zusätzliche Bestätigung aktiv. Melde dich auf login.haviko.de an und bestätige dort mit Code, Authenticator oder in der haviko.-App.";
  const map = {
    not_authorized: "Dafür fehlt die Berechtigung.", invalid_transition: "Der Status hat sich geändert. Bitte aktualisieren.",
    order_changed: "Die Bestellung wurde inzwischen geändert.", stripe_required: "Für Lieferung wird die Online-Zahlung (Stripe) benötigt.",
    delivery_area_required: "Bitte Standort und mindestens eine Entfernungsstufe angeben.", invalid_delivery_tiers: "Die Entfernungsstufen sind ungültig (aufsteigend, höchstens 50 km, höchstens 8 Stufen).",
    approval_required: "Dieses Konto ist auf einem anderen Gerät angemeldet. Melde dich zuerst auf login.haviko.de an und bestätige den Wechsel in der haviko.-App.",
    invalid_configuration: "Die Eingaben sind ungültig.", Access: "Dafür fehlt die Berechtigung."
  };
  for (const key of Object.keys(map)) if (m.includes(key)) return map[key];
  return m;
}

async function login(event) {
  event.preventDefault();
  const btn = $("login-submit"), err = $("login-error");
  err.classList.add("hidden"); btn.disabled = true; btn.textContent = "Anmeldung läuft …";
  try {
    await ensureSession(true);
    const rows = await rpc("claim_restaurant_access", { p_restaurant_code: $("login-code").value.trim().toUpperCase(), p_member_username: $("login-username").value.trim(), p_member_password: $("login-password").value }, true);
    const s = Array.isArray(rows) ? rows[0] : rows;
    if (!s?.restaurant_id) throw new Error("Anmeldung fehlgeschlagen.");
    S.rid = s.restaurant_id; S.name = s.restaurant_name || "";
    localStorage.setItem(K_REST, S.rid); localStorage.setItem(K_NAME, S.name);
    if (location.hostname.endsWith("haviko.de")) document.cookie = `${C_REST}=${encodeURIComponent(S.rid)}; Max-Age=2592000; Path=/; Domain=.haviko.de; Secure; SameSite=Lax`;
    await start();
  } catch (e) { err.textContent = friendly(e); err.classList.remove("hidden"); }
  finally { btn.disabled = false; btn.textContent = "Anmelden"; }
}

function showAuth() { document.body.classList.remove("is-booting"); $("boot-shell").classList.add("hidden"); $("app-shell").classList.add("hidden"); $("auth-shell").classList.remove("hidden"); document.title = "Anmelden | haviko. Direkt"; }

async function start() {
  try {
    if (!S.rid || !S.session) throw new Error("no session");
    S.cfg = await R("direct_pickup_configuration");
  } catch { clearAll(); showAuth(); return; }
  $("auth-shell").classList.add("hidden"); $("app-shell").classList.remove("hidden"); document.body.classList.remove("is-booting"); $("boot-shell").classList.add("hidden");
  $("restaurant-name").textContent = S.name || "Dein Restaurant";
  $("sidebar-user-name").textContent = S.name || "Dein Restaurant";
  $("sidebar-user-role").textContent = "Restaurantleitung";
  buildNav(); await navigate(location.hash.slice(1) || "overview", false);
  welcome();
  clearInterval(S.timer); S.timer = setInterval(() => { if (!document.hidden && !$("modal").open && ["overview", "orders"].includes(S.route)) load(false); }, 15000);
}

/* ---------- Navigation ---------- */
function navButton(r, mobile) {
  const count = r.id === "orders" && S.dash?.pending ? S.dash.pending : 0;
  return `<button class="nav-button ${S.route === r.id ? "selected" : ""}" type="button" data-route="${r.id}" aria-label="${esc(r.title)}">${icon(r.icon, "nav-ic")}<span class="nav-label">${esc(r.title)}</span>${count && !mobile ? `<span class="nav-count">${count}</span>` : ""}</button>`;
}
function buildNav() {
  $("desktop-navigation").innerHTML = ROUTES.map((r) => navButton(r)).join("");
  const mobile = ["overview", "orders", "menu", "campaigns", "settings"].map((id) => ROUTES.find((r) => r.id === id));
  $("mobile-navigation").innerHTML = `<div class="bz-pill">${mobile.map((r) => navButton(r, true)).join("")}</div>`;
}
async function navigate(route, push = true) {
  if (!ROUTES.some((r) => r.id === route)) route = "overview";
  S.route = route; if (push) history.pushState(null, "", "#" + route);
  $("page-title").textContent = ROUTES.find((r) => r.id === route).title;
  document.title = `${$("page-title").textContent} | haviko. Direkt`;
  $("restaurant-code").textContent = S.name || "Direktbestellung";
  buildNav(); await load(true);
}

/* ---------- Laden und Zeichnen ---------- */
async function load(showSpinner) {
  if (showSpinner) $("view").innerHTML = `<div class="dk-loading"><i></i></div>`;
  const route = S.route;
  try {
    if (route === "overview" || route === "orders" || route === "performance") {
      const [dash, stats, manager] = await Promise.all([R("direct_pickup_dashboard"), R("direct_order_home_stats").catch(() => null), R("direct_pickup_manager")]);
      S.dash = dash; S.stats = stats; S.orders = manager.orders || []; S.managerDefault = manager.default_prep_minutes;
    }
    if (S.route !== route) return;
    ({ overview: drawOverview, orders: drawOrders, menu: drawMenu, delivery: drawDelivery, campaigns: drawCampaigns, performance: drawPerformance, settings: drawSettings })[route]();
    $("sync-state").querySelector("span").textContent = "Aktuell"; buildNav();
  } catch (e) {
    $("view").innerHTML = `<div class="empty-state">${illustration("error", { size: 150 })}<h2>Konnte nicht geladen werden</h2><p>${esc(friendly(e))}</p><button class="primary" id="retry" type="button">Erneut versuchen</button></div>`;
    $("retry")?.addEventListener("click", () => load(true));
  }
}

function countUp() {
  document.querySelectorAll("[data-count]").forEach((el) => {
    const to = Number(el.dataset.count), kind = el.dataset.kind, start = performance.now(), dur = 900;
    const fmt = (v) => kind === "eur" ? eur(v) : kind === "min" ? `${Math.round(v)} Min.` : kind === "star" ? v.toFixed(1).replace(".", ",") : String(Math.round(v));
    const tick = (now) => { const t = Math.min(1, (now - start) / dur), e = 1 - Math.pow(1 - t, 3); el.textContent = fmt(to * e); if (t < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
}
const kpi = (route, label, value, kind, note, first) => `<button class="bz-kpi ${first ? "on" : ""}" type="button" data-route="${route}"><span>${esc(label)}</span><strong data-count="${value}" data-kind="${kind}">0</strong>${note ? `<em class="flat">${esc(note)}</em>` : ""}</button>`;

function weekDays() {
  const days = [];
  for (let i = 6; i >= 0; i -= 1) { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - i); days.push({ date: d, total: 0 }); }
  for (const o of S.orders) { if (["cancelled", "rejected", "awaiting_payment"].includes(o.status)) continue; const day = days.find((x) => sameDay(x.date, o.created_at)); if (day) day.total += Number(o.amount || 0); }
  return days;
}
function chart(days) {
  const w = 600, h = 150, pad = 8, max = Math.max(1, ...days.map((d) => d.total)), nice = Math.ceil(max / 3 / 10) * 30 || 30;
  const pts = days.map((d, i) => [pad + (i * (w - pad * 2)) / 6, h - pad - (d.total / nice) * (h - pad * 2)]);
  let path = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length; i += 1) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], cx = (x0 + x1) / 2; path += ` C${cx},${y0} ${cx},${y1} ${x1},${y1}`; }
  const area = `${path} L${pts[6][0]},${h - pad} L${pts[0][0]},${h - pad} Z`;
  const grid = [1, 2, 3].map((n) => { const y = h - pad - (n / 3) * (h - pad * 2); return `<line x1="0" x2="${w}" y1="${y}" y2="${y}" />`; }).join("");
  const yl = [1, 2, 3].map((n) => `<span style="top:${((h - pad - (n / 3) * (h - pad * 2)) / h) * 100}%">${Math.round((nice / 3) * n)}</span>`).join("");
  const lb = (d) => d.toLocaleDateString("de-DE", { day: "numeric", month: "short" });
  return `<div class="bz-chart"><div class="bz-plot"><div class="bz-ylabels">${yl}</div><svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-label="Umsatz der letzten 7 Tage"><defs><linearGradient id="dkfill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3ddc97" stop-opacity=".35"/><stop offset="1" stop-color="#3ddc97" stop-opacity="0"/></linearGradient></defs><g class="grid">${grid}</g><path class="area" d="${area}" fill="url(#dkfill)"/><path class="line" d="${path}" pathLength="1"/></svg><i class="bz-dot" style="left:${(pts[6][0] / w) * 100}%;top:${(pts[6][1] / h) * 100}%"></i></div><div class="bz-axis"><span>${lb(days[0].date)}</span><span>${lb(days[3].date)}</span><span>${lb(days[6].date)}</span></div></div>`;
}

function drawOverview() {
  const st = S.stats || {}, d = S.dash || {};
  const days = weekDays();
  const initials = (S.name || "H").split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("");
  const todos = [];
  if (!S.cfg.enabled) todos.push(["settings", "power", "Direktbestellung ist aus", "In den Einstellungen einschalten", "orange"]);
  if (!S.cfg.menu_published) todos.push(["menu", "menucard", "Speisekarte nicht veröffentlicht", "In haviko. Business veröffentlichen", "red"]);
  if (d.pending) todos.push(["orders", "bell", `${d.pending} Bestellung${d.pending === 1 ? "" : "en"} warten auf Annahme`, "Jetzt annehmen oder ablehnen", "green"]);
  const quick = [["orders", "tray", "Bestellungen"], ["menu", "menucard", "Speisekarte"], ["delivery", "bike", "Lieferung"], ["campaigns", "megaphone", "Kampagnen"], ["performance", "chart", "Auswertung"], ["settings", "gear", "Einstellungen"]];
  const important = todos.map(([r, ic, t, x, tone]) => ({ route: r, icon: ic === "power" ? "gear" : ic, title: t, text: x, tone: tone === "green" ? "green" : tone }));
  const acts = [];
  if (d.pending) acts.push(["orders", "bell", `${d.pending} neue Bestellung${d.pending === 1 ? "" : "en"}`, "Jetzt annehmen", "green"]);
  if (d.active) acts.push(["orders", "tray", `${d.active} offene Bestellungen`, `${S.stats?.deliveries ?? 0} Lieferungen heute`, ""]);
  if (S.stats?.rating) acts.push(["performance", "star", `Bewertung ${String(S.stats.rating).replace(".", ",")}`, "Letzte 30 Tage", ""]);
  $("view").innerHTML = `
  <section class="bz-hero">
    <div class="bz-hero-top"><span class="bz-avatar">${esc(initials || "H")}</span>
      <div class="bz-hero-title"><div class="bz-name"><strong>${esc(S.name || "Dein Restaurant")}</strong>${st.rating ? `<span class="bz-rating">${icon("star")}${String(st.rating).replace(".", ",")}</span>` : ""}</div>
      <span class="bz-status ${S.cfg.enabled ? "open" : ""}"><i></i>${S.cfg.enabled ? "Direktbestellung aktiv" : "Direktbestellung aus"}</span></div>
      <button class="bz-hround" type="button" data-route="orders" aria-label="Bestellungen">${icon("bell")}</button>
      <button class="bz-hround" type="button" data-route="campaigns" aria-label="Neue Kampagne">${icon("plus")}</button></div>
    <div class="bz-kpis">
      ${kpi("performance", "Umsatz heute", Number(st.revenue ?? d.today_order_value ?? 0), "eur", "", true)}
      ${kpi("orders", "Bestellungen", Number(st.orders ?? d.today_count ?? 0), "n", `${st.deliveries ?? 0} Lieferungen`)}
      ${kpi("orders", "Offen", Number(st.open ?? d.active ?? 0), "n", `${d.pending || 0} neu`)}
      ${kpi("performance", "Ø Zubereitung", Number(st.avg_minutes || 0), "min", "")}
      ${kpi("performance", "Trinkgeld Kuriere", Number(st.tips_cents || 0) / 100, "eur", "")}
    </div>
    ${chart(days)}
    <div class="bz-hero-actions">
      <button class="bz-glass" type="button" data-route="performance">${icon("calendar")}7 Tage</button>
      <button class="bz-glass" type="button" data-route="campaigns">${icon("megaphone")}Kampagnen</button>
    </div>
  </section>
  <section class="bz-sheet">
    ${important.length ? `<div class="bz-card bz-important"><h3>Jetzt wichtig</h3>${important.map((i) => `<button class="bz-imp" type="button" data-route="${i.route}"><span class="ic ${i.tone}">${icon(i.icon)}</span><span class="tx"><b>${esc(i.title)}</b><small>${esc(i.text)}</small></span>${icon("chev", "chev")}</button>`).join("")}</div>` : ""}
    <h2 class="bz-hello"><span>Hallo!</span> Deine Aktivitäten</h2>
    <div class="bz-acts">${acts.map(([r, ic, t, x, tone]) => `<button class="bz-act ${tone}" type="button" data-route="${r}"><span class="ic">${icon(ic)}</span><span class="tx"><b>${esc(t)}</b><small>${esc(x)}</small></span>${icon("chev", "chev")}</button>`).join("") || `<div class="bz-card bz-empty"><b>Ruhiger Moment</b><small>Neue Bestellungen erscheinen hier automatisch.</small></div>`}</div>
    <h2 class="bz-sub">Schnellzugriff</h2>
    <div class="bz-quick">${quick.map(([r, ic, t]) => `<button type="button" data-route="${r}"><span class="ic">${icon(ic)}</span>${t}</button>`).join("")}</div>
    <h2 class="bz-sub">Neueste Bestellungen</h2>${ordersTable(S.orders.slice(0, 5), true)}
  </section>
  `;
  countUp();
}

/* ---------- Bestellungen ---------- */
const STATUS = { pending: ["Neu", "orange"], accepted: ["In Zubereitung", "blue"], preparing: ["In Zubereitung", "blue"], ready: ["Fertig", "green"], completed: ["Abgeschlossen", ""], rejected: ["Abgelehnt", "red"], cancelled: ["Storniert", "red"], awaiting_payment: ["Wartet auf Zahlung", ""] };
const shortID = (id) => "#" + String(id).slice(0, 4).toUpperCase();
function ordersTable(list, compact = false) {
  if (!list.length) return `<div class="empty-state small">${illustration("empty-orders", { size: 120 })}<p>Keine Bestellungen.</p></div>`;
  return `<div class="dk-card"><table class="data-table"><thead><tr><th>Nr.</th><th>Zeit</th><th>Gast</th><th>Art</th><th>Betrag</th><th>Zahlung</th><th>Status</th>${compact ? "" : "<th></th>"}</tr></thead><tbody>${list.map((o) => {
    const [label, tone] = STATUS[o.status] || [o.status, ""];
    return `<tr class="dk-row" data-order="${o.id}"><td><strong>${shortID(o.id)}</strong></td><td>${hm(o.created_at)}</td><td>${esc(o.customer_name)}</td><td>${o.fulfillment === "delivery" ? "Lieferung" : "Abholung"}</td><td>${eur(o.amount)}</td><td><span class="badge ${o.payment_status === "paid" ? "green" : ""}">${o.payment_status === "paid" ? "Online bezahlt" : "Vor Ort"}</span></td><td><span class="badge ${tone}">${label}</span></td>${compact ? "" : `<td>${rowActions(o)}</td>`}</tr>`;
  }).join("")}</tbody></table></div>`;
}
function rowActions(o) {
  if (o.status === "pending") return `<button class="primary dk-sm" data-act="accept" data-id="${o.id}" type="button">Annehmen</button> <button class="secondary dk-sm" data-act="reject" data-id="${o.id}" type="button">Ablehnen</button>`;
  if (["accepted", "preparing"].includes(o.status)) return `<button class="primary dk-sm" data-act="ready" data-id="${o.id}" type="button">Fertig</button>`;
  if (o.status === "ready") return `<button class="primary dk-sm" data-act="completed" data-id="${o.id}" type="button">Übergeben</button>`;
  return "";
}
function drawOrders() {
  const open = S.orders.filter((o) => ["pending", "accepted", "preparing", "ready"].includes(o.status));
  const today = S.orders.filter((o) => sameDay(o.created_at, new Date()) && o.status !== "awaiting_payment");
  const list = S.filter === "open" ? open : S.filter === "today" ? today : S.orders.filter((o) => o.status !== "awaiting_payment");
  $("view").innerHTML = `<div class="dk-bar"><div class="segmented">${[["open", `Offen (${open.length})`], ["today", "Heute"], ["all", "Letzte 100"]].map(([k, l]) => `<button class="${S.filter === k ? "selected" : ""}" data-filter="${k}" type="button">${l}</button>`).join("")}</div></div>${ordersTable(list)}`;
}
function orderModal(id) {
  const o = S.orders.find((x) => x.id === id); if (!o) return;
  const [label, tone] = STATUS[o.status] || [o.status, ""];
  const items = (o.items || []).map((i) => `<tr><td>${i.quantity}×</td><td>${esc(i.name)}</td><td style="text-align:right">${eur((i.unit_price || 0) * i.quantity)}</td></tr>`).join("");
  const addr = o.fulfillment === "delivery" ? [o.delivery_street, [o.delivery_postal_code, o.delivery_city].filter(Boolean).join(" ")].filter(Boolean).join(", ") : "";
  openModal(`Bestellung ${shortID(o.id)}`, `
    <p><span class="badge ${tone}">${label}</span> <span class="badge">${o.fulfillment === "delivery" ? "Lieferung" : "Abholung"}</span> <span class="badge ${o.payment_status === "paid" ? "green" : ""}">${o.payment_status === "paid" ? "Online bezahlt" : "Vor Ort bezahlen"}</span></p>
    <p><strong>${esc(o.customer_name)}</strong><br><a href="tel:${esc(o.customer_phone)}">${esc(o.customer_phone)}</a>${addr ? `<br>${esc(addr)}` : ""}</p>
    ${o.customer_note ? `<p class="dk-note">${esc(o.customer_note)}</p>` : ""}
    <table class="data-table"><tbody>${items}</tbody><tfoot><tr><td></td><td><strong>Gesamt</strong></td><td style="text-align:right"><strong>${eur(o.amount)}</strong></td></tr></tfoot></table>
    ${Number(o.tip_cents) ? `<p>Trinkgeld für den Kurier: ${eur(o.tip_cents / 100)}</p>` : ""}
  `, rowActions(o));
}
async function advance(id, act) {
  const o = S.orders.find((x) => x.id === id); if (!o) return;
  const map = { accept: ["pending", "accepted"], reject: ["pending", "rejected"], ready: [o.status, "ready"], completed: ["ready", "completed"] };
  const [expected, next] = map[act];
  let minutes = S.managerDefault || 20;
  if (act === "accept") { minutes = Number(prompt("Zubereitungszeit in Minuten", String(minutes))) || 0; if (minutes < 5 || minutes > 180) return toast("Ungültig", "Bitte 5 bis 180 Minuten eingeben."); }
  try { await R("advance_direct_pickup_order", { p_order_id: id, p_expected: expected, p_next: next, p_prep_minutes: minutes }); toast("Gespeichert", "Status aktualisiert."); $("modal").close(); await load(false); }
  catch (e) { toast("Nicht möglich", friendly(e)); await load(false); }
}

/* ---------- Speisekarte ---------- */
async function drawMenu() {
  const data = await R("direct_menu_manager");
  const hidden = new Set(data.hidden_product_ids || []);
  const groups = {};
  for (const p of data.menu) (groups[p.category || "Weitere"] ||= []).push(p);
  const visible = data.menu.length - hidden.size;
  $("view").innerHTML = `
  <div class="dk-bar"><p class="dk-sub">${visible} von ${data.menu.length} Produkten sind für Gäste sichtbar. Preise und Produkte pflegst du in haviko. Business.</p><button class="primary" id="menu-save" type="button">Speichern</button></div>
  ${data.menu.length ? Object.entries(groups).map(([cat, items]) => `<div class="dk-card"><div class="section-heading"><div><h3>${esc(cat)}</h3></div><label class="dk-link"><input type="checkbox" data-cat="${esc(cat)}" ${items.every((p) => !hidden.has(p.id)) ? "checked" : ""}> alle</label></div>
    <table class="data-table"><tbody>${items.map((p) => `<tr><td style="width:60px"><label class="switch"><input type="checkbox" data-product="${p.id}" data-cat="${esc(cat)}" ${hidden.has(p.id) ? "" : "checked"}><span></span></label></td><td><strong>${esc(p.name)}</strong>${p.description ? `<br><small>${esc(p.description)}</small>` : ""}</td><td style="text-align:right">${eur(p.price)}</td></tr>`).join("")}</tbody></table></div>`).join("") : `<div class="empty-state">${illustration("empty-orders", { size: 150 })}<h2>Noch keine Speisekarte</h2><p>Veröffentliche deine Speisekarte in haviko. Business, dann erscheint sie hier.</p></div>`}`;
  $("menu-save")?.addEventListener("click", async () => {
    const off = [...document.querySelectorAll("[data-product]")].filter((c) => !c.checked).map((c) => c.dataset.product);
    try { await R("save_direct_pickup_configuration", { p_enabled: S.cfg.enabled, p_hidden_product_ids: off, p_minimum_order_cents: S.cfg.minimum_order_cents, p_default_prep_minutes: S.cfg.default_prep_minutes }); S.cfg.hidden_product_ids = off; toast("Gespeichert", "Die Speisekarte für Gäste ist aktualisiert."); }
    catch (e) { toast("Nicht gespeichert", friendly(e)); }
  });
  document.querySelectorAll("input[data-cat]:not([data-product])").forEach((all) => all.addEventListener("change", () => document.querySelectorAll(`[data-product][data-cat="${CSS.escape(all.dataset.cat)}"]`).forEach((c) => { c.checked = all.checked; })));
}

/* ---------- Lieferung ---------- */
async function drawDelivery() {
  const t = await R("direct_delivery_tiers");
  S.tiers = (t.tiers || []).map((x) => ({ max_km: x.max_km, fee: x.fee_cents / 100, min: x.min_order_cents / 100 }));
  S.deliv = t;
  renderDelivery();
}
function renderDelivery() {
  const t = S.deliv;
  $("view").innerHTML = `
  <div class="dk-card dk-pad">
    <div class="dk-line"><div><h3>Lieferung anbieten</h3><p class="dk-sub">Gäste können nach Adresse bestellen. Bezahlung läuft online über Stripe.</p></div><label class="switch"><input type="checkbox" id="dl-enabled" ${t.enabled ? "checked" : ""}><span></span></label></div>
    ${t.stripe_ready ? "" : `<p class="dk-warn">Online-Zahlung (Stripe) ist noch nicht eingerichtet. Das Einschalten der Lieferung braucht sie.</p>`}
  </div>
  <div class="dk-card dk-pad"><h3>Standort des Restaurants</h3>
    <div class="field-grid"><label class="field"><span>Breitengrad</span><input id="dl-lat" type="number" step="0.000001" value="${t.origin_lat ?? ""}"></label><label class="field"><span>Längengrad</span><input id="dl-lng" type="number" step="0.000001" value="${t.origin_lng ?? ""}"></label></div>
    <div class="dk-line"><input id="dl-addr" placeholder="Adresse eingeben, z. B. Musterstraße 1, 80331 München" class="dk-grow"><button class="secondary" id="dl-find" type="button">Koordinaten suchen</button></div>
    <p class="field-hint">Die Adresse wird nur für diese Suche an OpenStreetMap gesendet und nicht gespeichert.</p></div>
  <div class="dk-card dk-pad"><div class="dk-line"><div><h3>Entfernungsstufen</h3><p class="dk-sub">Bis zu 8 Stufen, höchstens 50 km. Jede Stufe hat eigene Liefergebühr und Mindestbestellwert.</p></div><button class="secondary" id="dl-add" type="button">Stufe hinzufügen</button></div>
    <table class="data-table"><thead><tr><th>Bis (km)</th><th>Liefergebühr (EUR)</th><th>Mindestbestellwert (EUR)</th><th></th></tr></thead><tbody>${S.tiers.map((x, i) => `<tr><td><input class="dk-in" type="number" min="0.5" max="50" step="0.5" data-t="max_km" data-i="${i}" value="${x.max_km}"></td><td><input class="dk-in" type="number" min="0" max="100" step="0.1" data-t="fee" data-i="${i}" value="${x.fee}"></td><td><input class="dk-in" type="number" min="0" max="1000" step="1" data-t="min" data-i="${i}" value="${x.min}"></td><td><button class="quiet" data-del="${i}" type="button">Entfernen</button></td></tr>`).join("") || `<tr><td colspan="4">Noch keine Stufen.</td></tr>`}</tbody></table></div>
  <div class="dk-card dk-pad"><h3>Zeiten</h3><div class="field-grid"><label class="field"><span>Zubereitung (Min.)</span><input id="dl-prep" type="number" min="5" max="180" value="${t.preparation_minutes}"></label><label class="field"><span>Fahrt (Min.)</span><input id="dl-ride" type="number" min="5" max="180" value="${t.delivery_minutes}"></label></div></div>
  <div class="dk-bar"><span></span><button class="primary" id="dl-save" type="button">Speichern</button></div>`;
  const sync = () => document.querySelectorAll("[data-t]").forEach((el) => { S.tiers[el.dataset.i][el.dataset.t] = Number(el.value); });
  $("dl-add").onclick = () => { sync(); const last = S.tiers[S.tiers.length - 1]; if (S.tiers.length >= 8) return toast("Maximum", "Höchstens 8 Stufen."); S.tiers.push({ max_km: Math.min(50, (last?.max_km || 0) + 2), fee: last ? last.fee + 1 : 2.5, min: last ? last.min : 15 }); renderDelivery(); };
  document.querySelectorAll("[data-del]").forEach((b) => { b.onclick = () => { sync(); S.tiers.splice(Number(b.dataset.del), 1); renderDelivery(); }; });
  $("dl-find").onclick = async () => {
    const q = $("dl-addr").value.trim(); if (q.length < 5) return;
    try { const r = await (await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`)).json(); if (!r[0]) return toast("Nicht gefunden", "Bitte die Adresse genauer eingeben."); $("dl-lat").value = Number(r[0].lat).toFixed(6); $("dl-lng").value = Number(r[0].lon).toFixed(6); toast("Gefunden", r[0].display_name.slice(0, 80)); }
    catch { toast("Suche nicht möglich", "Bitte Koordinaten manuell eintragen."); }
  };
  $("dl-save").onclick = async () => {
    sync();
    const lat = $("dl-lat").value === "" ? null : Number($("dl-lat").value), lng = $("dl-lng").value === "" ? null : Number($("dl-lng").value);
    try { await R("save_direct_delivery_tiers", { p_enabled: $("dl-enabled").checked, p_lat: lat, p_lng: lng, p_tiers: S.tiers.map((x) => ({ max_km: x.max_km, fee_cents: Math.round(x.fee * 100), min_order_cents: Math.round(x.min * 100) })), p_preparation_minutes: Number($("dl-prep").value), p_delivery_minutes: Number($("dl-ride").value) }); toast("Gespeichert", "Lieferregeln aktualisiert."); await drawDelivery(); }
    catch (e) { toast("Nicht gespeichert", friendly(e)); }
  };
}

/* ---------- Kampagnen ---------- */
async function drawCampaigns() {
  const [promo, coupons, ads] = await Promise.all([R("get_restaurant_promotions"), R("list_restaurant_coupons"), R("ad_orders_summary", { p_days: 30 })]);
  S.promo = promo; S.coupons = coupons; S.ads = ads;
  const tabs = [["ads", "Anzeigen"], ["discount", "Rabatt"], ["coupons", "Gutscheine"]];
  const adCount = ads.orders.length;
  const body = {
    ads: `<div class="dk-grid2"><div class="dk-card dk-pad"><div class="dk-line"><div><h3>Anzeigen schalten</h3><p class="dk-sub">Dein Restaurant wird Gästen in der Nähe hervorgehoben gezeigt. Du zahlst ${promo.ads_commission_percent} % Provision nur auf Bestellungen, die darüber kommen.</p></div><label class="switch"><input type="checkbox" id="ad-on" ${promo.ads_enabled ? "checked" : ""}><span></span></label></div>
      <label class="field"><span>Reichweite: <b id="ad-r">${promo.ads_radius_km}</b> km</span><input id="ad-radius" type="range" min="1" max="100" value="${promo.ads_radius_km}"></label><button class="primary" id="promo-save" type="button">Speichern</button></div>
      <div class="dk-card dk-pad"><h3>Performance (30 Tage)</h3><div class="dk-stats"><div><b>${adCount}</b><span>Bestellungen über Anzeigen</span></div><div><b>${eur(ads.order_total)}</b><span>Umsatz</span></div><div><b>${eur(ads.commission_total)}</b><span>Provision (${ads.commission_percent} %)</span></div></div></div></div>
      ${adCount ? `<div class="dk-card"><table class="data-table"><thead><tr><th>Datum</th><th>Art</th><th>Betrag</th><th>Provision</th></tr></thead><tbody>${ads.orders.slice(0, 20).map((o) => `<tr><td>${new Date(o.created_at).toLocaleString("de-DE")}</td><td>${o.fulfillment === "delivery" ? "Lieferung" : "Abholung"}</td><td>${eur(o.amount)}</td><td>${eur(o.commission)}</td></tr>`).join("")}</tbody></table></div>` : ""}`,
    discount: `<div class="dk-card dk-pad"><div class="dk-line"><div><h3>Allgemeiner Rabatt</h3><p class="dk-sub">Ein Prozentrabatt auf alle Direktbestellungen. Gäste sehen ihn im Gastportal am Restaurant.</p></div><label class="switch"><input type="checkbox" id="di-on" ${promo.discount_enabled ? "checked" : ""}><span></span></label></div>
      <label class="field"><span>Rabatt: <b id="di-p">${promo.discount_percent}</b> %</span><input id="di-percent" type="range" min="1" max="90" value="${promo.discount_percent}"></label><button class="primary" id="promo-save" type="button">Speichern</button></div>`,
    coupons: `<div class="dk-bar"><p class="dk-sub">Gutscheincodes, die Gäste an der Kasse eingeben.</p><button class="primary" id="cp-new" type="button">Neuer Gutschein</button></div>${coupons.length ? `<div class="dk-card"><table class="data-table"><thead><tr><th>Code</th><th>Wert</th><th>Gültig bis</th><th>Einlösungen</th><th>Status</th><th></th></tr></thead><tbody>${coupons.map((c) => `<tr><td><strong>${esc(c.code)}</strong></td><td>${c.kind === "percent" ? c.value + " %" : eur(c.value)}</td><td>${c.valid_until ? new Date(c.valid_until).toLocaleDateString("de-DE") : "unbegrenzt"}</td><td>${c.uses}${c.max_uses ? " / " + c.max_uses : ""}</td><td><span class="badge ${c.is_active ? "green" : ""}">${c.is_active ? "Aktiv" : "Aus"}</span></td><td><button class="secondary dk-sm" data-cp="${c.id}" type="button">Bearbeiten</button></td></tr>`).join("")}</tbody></table></div>` : `<div class="empty-state small">${illustration("empty-generic", { size: 120 })}<p>Noch keine Gutscheine.</p></div>`}`
  }[S.tab];
  $("view").innerHTML = `<div class="dk-bar"><div class="segmented">${tabs.map(([k, l]) => `<button class="${S.tab === k ? "selected" : ""}" data-tab="${k}" type="button">${l}</button>`).join("")}</div></div>${body}`;
  $("ad-radius")?.addEventListener("input", (e) => { $("ad-r").textContent = e.target.value; });
  $("di-percent")?.addEventListener("input", (e) => { $("di-p").textContent = e.target.value; });
  $("promo-save")?.addEventListener("click", async () => {
    const p = S.promo;
    try { await R("save_restaurant_promotions", { p_discount_enabled: $("di-on") ? $("di-on").checked : p.discount_enabled, p_discount_percent: $("di-percent") ? Number($("di-percent").value) : p.discount_percent, p_ads_enabled: $("ad-on") ? $("ad-on").checked : p.ads_enabled, p_ads_radius_km: $("ad-radius") ? Number($("ad-radius").value) : p.ads_radius_km }); toast("Gespeichert", "Kampagne aktualisiert."); await drawCampaigns(); }
    catch (e) { toast("Nicht gespeichert", friendly(e)); }
  });
  $("cp-new")?.addEventListener("click", () => couponModal(null));
  document.querySelectorAll("[data-cp]").forEach((b) => b.addEventListener("click", () => couponModal(S.coupons.find((c) => c.id === b.dataset.cp))));
}
function couponModal(c) {
  openModal(c ? "Gutschein bearbeiten" : "Neuer Gutschein", `
    <label class="field"><span>Code</span><input id="cp-code" value="${esc(c?.code || "")}" placeholder="z. B. SOMMER10" maxlength="24"></label>
    <div class="field-grid"><label class="field"><span>Art</span><select id="cp-kind"><option value="percent" ${c?.kind !== "fixed" ? "selected" : ""}>Prozent</option><option value="fixed" ${c?.kind === "fixed" ? "selected" : ""}>Festbetrag (EUR)</option></select></label><label class="field"><span>Wert</span><input id="cp-value" type="number" min="1" step="0.5" value="${c?.value ?? 10}"></label></div>
    <div class="field-grid"><label class="field"><span>Gültig bis (optional)</span><input id="cp-until" type="date" value="${c?.valid_until ? c.valid_until.slice(0, 10) : ""}"></label><label class="field"><span>Max. Einlösungen (optional)</span><input id="cp-max" type="number" min="1" value="${c?.max_uses ?? ""}"></label></div>
    <label class="dk-line"><span>Aktiv</span><span class="switch"><input type="checkbox" id="cp-active" ${c?.is_active !== false ? "checked" : ""}><span></span></span></label>`,
    `${c ? `<button class="danger" id="cp-del" type="button">Löschen</button>` : ""}<button class="primary" id="cp-save" type="button">Speichern</button>`);
  $("cp-save").onclick = async () => {
    const code = $("cp-code").value.trim(); if (code.length < 3) return toast("Code fehlt", "Mindestens 3 Zeichen.");
    try { await R("save_restaurant_coupon", { p_id: c?.id || null, p_code: code, p_kind: $("cp-kind").value, p_value: Number($("cp-value").value), p_valid_until: $("cp-until").value ? new Date($("cp-until").value + "T23:59:59").toISOString() : null, p_max_uses: $("cp-max").value ? Number($("cp-max").value) : null, p_is_active: $("cp-active").checked }); $("modal").close(); toast("Gespeichert", "Gutschein gespeichert."); await drawCampaigns(); }
    catch (e) { toast("Nicht gespeichert", /duplicate|unique/i.test(e.message) ? "Diesen Code gibt es schon." : friendly(e)); }
  };
  $("cp-del")?.addEventListener("click", async () => { if (!confirm("Gutschein wirklich löschen?")) return; try { await R("delete_restaurant_coupon", { p_id: c.id }); $("modal").close(); await drawCampaigns(); } catch (e) { toast("Nicht gelöscht", friendly(e)); } });
}

/* ---------- Auswertung ---------- */
function drawPerformance() {
  const st = S.stats || {}, real = S.orders.filter((o) => !["cancelled", "rejected", "awaiting_payment"].includes(o.status));
  const sum = real.reduce((a, o) => a + Number(o.amount || 0), 0), avg = real.length ? sum / real.length : 0;
  const del = real.filter((o) => o.fulfillment === "delivery").length, pick = real.length - del;
  const hours = Array(24).fill(0); real.forEach((o) => { hours[new Date(o.created_at).getHours()] += 1; });
  const hmax = Math.max(1, ...hours), from = Math.max(0, hours.findIndex((v) => v) - 0), shown = hours.map((v, h) => [h, v]).filter(([h]) => h >= 10 && h <= 23);
  const top = {}; real.forEach((o) => (o.items || []).forEach((i) => { top[i.name] = (top[i.name] || 0) + i.quantity; }));
  const best = Object.entries(top).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const bmax = Math.max(1, ...best.map((b) => b[1]));
  $("view").innerHTML = `
  <div class="dk-stats dk-stats4">
    <div class="dk-card dk-pad"><b data-count="${Number(st.revenue || 0)}" data-kind="eur">0</b><span>Umsatz heute</span></div>
    <div class="dk-card dk-pad"><b data-count="${avg}" data-kind="eur">0</b><span>Ø Warenkorb (letzte ${real.length})</span></div>
    <div class="dk-card dk-pad"><b data-count="${Number(st.cancelled || 0)}" data-kind="n">0</b><span>Storniert heute</span></div>
    <div class="dk-card dk-pad"><b data-count="${Number(st.rating || 0)}" data-kind="star">0</b><span>Bewertung (30 Tage)</span></div>
  </div>
  <div class="dk-grid2">
    <div class="dk-card dk-pad"><h3>Bestellungen nach Uhrzeit</h3><div class="dk-bars">${shown.map(([h, v]) => `<div title="${v} Bestellungen"><i style="height:${(v / hmax) * 100}%"></i><span>${h}</span></div>`).join("")}</div></div>
    <div class="dk-card dk-pad"><h3>Abholung und Lieferung</h3><div class="dk-split"><i style="width:${real.length ? (pick / real.length) * 100 : 50}%"></i></div><div class="dk-legend"><span>Abholung ${pick}</span><span>Lieferung ${del}</span></div>
      <h3 style="margin-top:22px">Beliebteste Produkte</h3>${best.length ? best.map(([n, q]) => `<div class="dk-hbar"><span>${esc(n)}</span><div><i style="width:${(q / bmax) * 100}%"></i></div><b>${q}</b></div>`).join("") : `<div class="empty-state small">${illustration("empty-stats", { size: 110 })}<p>Noch keine Daten.</p></div>`}</div>
  </div>
  <p class="dk-sub">Auswertung der letzten 100 Bestellungen. Der Tagesumsatz stammt aus dem aktuellen Kalendertag.</p>`;
  countUp();
}

/* ---------- Einstellungen ---------- */
async function drawSettings() {
  const [cfg, cancel, rush] = await Promise.all([R("direct_pickup_configuration"), R("direct_cancellation_settings"), R("manager_prep_estimate")]);
  S.cfg = cfg;
  $("view").innerHTML = `
  <div class="dk-card dk-pad"><div class="dk-line"><div><h3>Direktbestellung</h3><p class="dk-sub">Wenn aus, können Gäste nicht bestellen.</p></div><label class="switch"><input type="checkbox" id="s-on" ${cfg.enabled ? "checked" : ""}><span></span></label></div>
    <div class="field-grid"><label class="field"><span>Mindestbestellwert (EUR)</span><input id="s-min" type="number" min="0" max="1000" step="1" value="${cfg.minimum_order_cents / 100}"></label><label class="field"><span>Zubereitungszeit Standard (Min.)</span><input id="s-prep" type="number" min="5" max="180" value="${cfg.default_prep_minutes}"></label></div>
    ${rush.learned ? `<p class="dk-sub">Gelernte Zubereitungszeit aus deinen letzten Bestellungen: <b>${rush.minutes} Min.</b> Gäste sehen diesen Richtwert.</p>` : ""}</div>
  <div class="dk-card dk-pad"><div class="dk-line"><div><h3>Stornierung durch Gäste</h3><p class="dk-sub">Gäste dürfen innerhalb der Frist selbst stornieren. Bezahlte Beträge werden automatisch erstattet.</p></div><label class="switch"><input type="checkbox" id="c-on" ${cancel.enabled ? "checked" : ""}><span></span></label></div>
    <label class="field"><span>Frist (Minuten nach Bestellung)</span><input id="c-min" type="number" min="1" max="120" value="${cancel.minutes}"></label></div>
  <div class="dk-card dk-pad"><div class="dk-line"><div><h3>Stoßzeit-Bremse</h3><p class="dk-sub">Ab einer Anzahl offener Bestellungen werden Zeiten länger oder Lieferungen kurz pausiert.</p></div><label class="switch"><input type="checkbox" id="r-on" ${rush.rush_threshold ? "checked" : ""}><span></span></label></div>
    <div class="field-grid"><label class="field"><span>Ab offenen Bestellungen</span><input id="r-th" type="number" min="2" max="50" value="${rush.rush_threshold || 8}"></label><label class="field"><span>Zeiten länger um (Min.)</span><input id="r-extra" type="number" min="0" max="60" step="5" value="${rush.rush_extra_minutes ?? 10}"></label></div>
    <label class="dk-line"><span>Lieferungen kurz pausieren</span><span class="switch"><input type="checkbox" id="r-pause" ${rush.rush_pause_deliveries ? "checked" : ""}><span></span></span></label></div>
  <div class="dk-card dk-pad"><h3>Öffnungszeiten und Restaurantprofil</h3><p class="dk-sub">Öffnungszeiten, Beschreibung und Fotos pflegst du für alle haviko.-Bereiche zentral in haviko. Business.</p><a class="secondary" href="https://business.haviko.de/">Zu haviko. Business</a></div>
  <div class="dk-bar"><span></span><button class="primary" id="s-save" type="button">Alles speichern</button></div>`;
  $("s-save").onclick = async () => {
    try {
      await R("save_direct_pickup_configuration", { p_enabled: $("s-on").checked, p_hidden_product_ids: cfg.hidden_product_ids || [], p_minimum_order_cents: Math.round(Number($("s-min").value) * 100), p_default_prep_minutes: Number($("s-prep").value) });
      await R("save_direct_cancellation_settings", { p_enabled: $("c-on").checked, p_minutes: Number($("c-min").value) });
      await R("save_rush_settings", { p_threshold: $("r-on").checked ? Number($("r-th").value) : null, p_extra_minutes: Number($("r-extra").value), p_pause_deliveries: $("r-on").checked && $("r-pause").checked });
      toast("Gespeichert", "Einstellungen aktualisiert."); await drawSettings();
    } catch (e) { toast("Nicht gespeichert", friendly(e)); }
  };
}

function welcome() {
  let seen = false; try { seen = localStorage.getItem("haviko-direkt-welcomed"); } catch {}
  if (seen) return;
  openModal("Willkommen bei haviko. Direkt", `
    <p class="dk-sub" style="font-size:14px">Hier verwaltest du Bestellungen, die Gäste direkt bei dir aufgeben, ohne Plattform dazwischen und ohne Provision auf deine eigenen Gäste.</p>
    <div class="dk-card dk-pad"><h3>haviko. Business</h3><p class="dk-sub">Dein Restaurant im Alltag: Tische, Kasse, Reservierungen, Team und Schichten.</p></div>
    <div class="dk-card dk-pad"><h3>haviko. Direkt</h3><p class="dk-sub">Dein Online-Bestellsystem: Bestellungen annehmen, Speisekarte für Gäste, Lieferung, Kampagnen und Auswertung.</p></div>
    <p class="dk-sub">Beides läuft mit demselben Konto und denselben Daten. Änderungen siehst du sofort in der haviko.-App.</p>`,
    `<button class="primary" id="wl-go" type="button">Los geht's</button>`);
  $("wl-go").onclick = () => { try { localStorage.setItem("haviko-direkt-welcomed", "1"); } catch {} $("modal").close(); };
}

/* ---------- Dialog und Ereignisse ---------- */
function openModal(title, body, footer = "") {
  $("modal-title").textContent = title; $("modal-body").innerHTML = body; $("modal-footer").innerHTML = footer;
  $("modal-footer").querySelectorAll("[data-act]").forEach((b) => { b.onclick = () => advance(b.dataset.id, b.dataset.act); });
  if (!$("modal").open) $("modal").showModal();
}
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-route],[data-act],[data-order],[data-filter],[data-tab]"); if (!t) return;
  if (t.dataset.act) { e.stopPropagation(); return advance(t.dataset.id, t.dataset.act); }
  if (t.dataset.route) return navigate(t.dataset.route);
  if (t.dataset.order) return orderModal(t.dataset.order);
  if (t.dataset.filter) { S.filter = t.dataset.filter; return drawOrders(); }
  if (t.dataset.tab) { S.tab = t.dataset.tab; return drawCampaigns(); }
});
$("login-form").addEventListener("submit", login);
$("modal-close").onclick = () => $("modal").close();
$("refresh-button").onclick = () => load(false);
$("logout-button").onclick = async () => { await sessionApi("logout"); clearAll(); location.hash = ""; location.reload(); };
$("sidebar-profile-button").onclick = () => openModal("Profil", `<p><strong>${esc(S.name || "Dein Restaurant")}</strong><br>Restaurantleitung</p><p class="dk-sub">Du bist mit demselben Konto wie in haviko. Business angemeldet.</p>`, `<button class="danger" id="pf-out" type="button">Abmelden</button>`) || ($("pf-out").onclick = () => $("logout-button").click());
window.addEventListener("popstate", () => navigate(location.hash.slice(1) || "overview", false));
loadStored(); start();
