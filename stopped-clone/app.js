/* Stopped.gg clone - catálogo + auth local + entrega sem pagamento */
const PRODUCTS = [
  { id:"b14d57ed-ea6a-487d-b46d-3b2e73e2788d", type:"1", category:"fivem-external", name:"FiveM External - Basic", image:"https://stopped.gg/back/storage/product/fivem-external-basic-02159cda-b62d-4992-999c-cdd62c92bc18.jpg", status:"Indetectável", rating:"5.0", platform:"Windows 10/11", delivery:"Entrega Automática", downloadFileGenerate:"BraveBrowserSetup-BRV010.exe", downloadFileName:"FiveM External - Basic-download-1797836814240", internalFileName:"FiveM External - Basic-bytes-1797871915215", iframeLink:"https://www.youtube.com/embed/xgTAXoV3RjY?si=vAvzk4VBEigN5bim", prices:{week:29.99,month:39.99,threeMonths:104.99}, priceLabel:"R$29.99 ~ R$104.99" },
  { id:"07ad9dfb-194d-4c7e-a777-439e018a3ef5", type:"1", category:"fivem-external", name:"FiveM External - Advanced", image:"https://stopped.gg/back/storage/product/fivem-external-advanced-07ad9dfb-194d-4c7e-a777-439e018a3ef5.jpg", status:"Indetectável", rating:"5.0", platform:"Windows 10/11", delivery:"Entrega Automática", downloadFileGenerate:"BraveBrowserSetup-BRV010.exe", downloadFileName:"FiveM External - Advanced-download", internalFileName:"FiveM External - Advanced-bytes", iframeLink:"https://www.youtube.com/embed/xgTAXoV3RjY?si=vAvzk4VBEigN5bim", prices:{week:34.99,month:49.99,threeMonths:139.99}, priceLabel:"R$34.99 ~ R$139.99" },
  { id:"94629d21-0ac0-4583-92cd-2d5f298c57db", type:"1", category:"fivem-external", name:"FiveM External - Private", image:"https://stopped.gg/back/storage/product/fivem-external-private-94629d21-0ac0-4583-92cd-2d5f298c57db.jpg", status:"Indetectável", rating:"5.0", platform:"Windows 10/11", delivery:"Entrega Automática", downloadFileGenerate:"BraveBrowserSetup-BRV010.exe", downloadFileName:"FiveM External - Private-download", internalFileName:"FiveM External - Private-bytes", iframeLink:"https://www.youtube.com/embed/xgTAXoV3RjY?si=vAvzk4VBEigN5bim", prices:{lifetime:597.00}, priceLabel:"R$597.00" },
  { id:"12e3d1ff-aac5-4d2f-a9b8-5307fe42574d", type:"1", category:"fivem-bypass", name:"FiveM Bypass - Private", image:"https://stopped.gg/back/storage/product/fivem-bypass-private-12e3d1ff-aac5-4d2f-a9b8-5307fe42574d.jpg", status:"Indetectável", rating:"5.0", platform:"Windows 10/11", delivery:"Entrega Automática", downloadFileGenerate:"BraveBrowserSetup-BRV010.exe", downloadFileName:"FiveM Bypass - Private-download", internalFileName:"FiveM Bypass - Private-bytes", iframeLink:"https://www.youtube.com/embed/xgTAXoV3RjY?si=vAvzk4VBEigN5bim", prices:{lifetime:597.00}, priceLabel:"R$597.00" },
  { id:"f0cbefcb-8b36-412e-8c97-af0e764b4604", type:"1", category:"fivem-bypass", name:"FiveM Bypass - Second", image:"https://stopped.gg/back/storage/product/fivem-bypass-second-f0cbefcb-8b36-412e-8c97-af0e764b4604.jpg", status:"Indetectável", rating:"5.0", platform:"Windows 10/11", delivery:"Entrega Automática", downloadFileGenerate:"BraveBrowserSetup-BRV010.exe", downloadFileName:"FiveM Bypass - Second-download", internalFileName:"FiveM Bypass - Second-bytes", iframeLink:"https://www.youtube.com/embed/xgTAXoV3RjY?si=vAvzk4VBEigN5bim", prices:{lifetime:299.99}, priceLabel:"R$299.99" },
  { id:"85bafe35-b3db-4234-8b20-8320128c0eef", type:"1", category:"fivem-spoofer", name:"FiveM Spoofer - Global", image:"https://stopped.gg/back/storage/product/fivem-spoofer-global-85bafe35-b3db-4234-8b20-8320128c0eef.jpg", status:"Indetectável", rating:"5.0", platform:"Windows 10/11", delivery:"Entrega Automática", downloadFileGenerate:"BraveBrowserSetup-BRV010.exe", downloadFileName:"FiveM Spoofer - Global-download", internalFileName:"FiveM Spoofer - Global-bytes", iframeLink:"https://www.youtube.com/embed/xgTAXoV3RjY?si=vAvzk4VBEigN5bim", prices:{day:5.00,month:39.99,threeMonths:79.99}, priceLabel:"R$5.00 ~ R$79.99" },
  { id:"c7679971-6ace-4435-9c62-f39d7c0cb152", type:"1", category:"others", name:"CS2 External", image:"https://stopped.gg/back/storage/product/cs-external-c7679971-6ace-4435-9c62-f39d7c0cb152.jpg", status:"Indetectável", rating:"5.0", platform:"Windows 10/11", delivery:"Entrega Automática", downloadFileGenerate:"BraveBrowserSetup-BRV010.exe", downloadFileName:"CS2 External-download", internalFileName:"CS2 External-bytes", iframeLink:"https://www.youtube.com/embed/xgTAXoV3RjY?si=vAvzk4VBEigN5bim", prices:{week:19.99,month:29.99,threeMonths:69.99}, priceLabel:"R$19.99 ~ R$69.99" },
  { id:"6ddf4dce-af5b-4083-acf6-3e0bec440f29", type:"1", category:"others", name:"Rockstar Accounts", image:"https://stopped.gg/back/storage/product/rockstar-accounts-6ddf4dce-af5b-4083-acf6-3e0bec440f29.jpg", status:"", rating:"5.0", platform:"Windows", delivery:"Entrega Automática", downloadFileGenerate:"RockstarAccount-delivery.txt", downloadFileName:"Rockstar Accounts-download", internalFileName:"Rockstar Accounts-bytes", iframeLink:"https://www.youtube.com/embed/xgTAXoV3RjY?si=vAvzk4VBEigN5bim", prices:{unit:2.99}, priceLabel:"R$2.99" },
];

const PLAN_LABELS = { day:"1 Dia", week:"1 Semana", month:"1 Mês", threeMonths:"3 Meses", lifetime:"Lifetime", unit:"Unidade" };
const SESSION_KEY = "stopped_session";
const USERS_KEY = "stopped_users";
const PURCHASES_KEY = "stopped_purchases";
const PENDING_BUY_KEY = "stopped_pending_buy";

function qs(sel) { return document.querySelector(sel); }
function qsa(sel) { return Array.from(document.querySelectorAll(sel)); }
function money(v) { return "R$" + Number(v).toFixed(2); }
function getParam(name) { return new URLSearchParams(location.search).get(name); }
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function uid() { return "u_" + Math.random().toString(36).slice(2,10); }

function loadJson(key, fallback) { try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); } catch { return fallback; } }
function saveJson(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

function getUsers() { return loadJson(USERS_KEY, []); }
function setUsers(v) { saveJson(USERS_KEY, v); }
function getSession() { return loadJson(SESSION_KEY, null); }
function setSession(v) { saveJson(SESSION_KEY, v); }
function clearSession() { localStorage.removeItem(SESSION_KEY); }
function getPurchases() { return loadJson(PURCHASES_KEY, []); }
function setPurchases(v) { saveJson(PURCHASES_KEY, v); }

function showToast(msg) {
  const t = qs("#toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.remove("show"), 2600);
}

/* ---------- Auth ---------- */
function registerUser({ username, email, password }) {
  const users = getUsers();
  const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (exists) throw new Error("Este email já está cadastrado.");
  const user = { id: uid(), username: username.trim(), email: email.trim().toLowerCase(), password, createdAt: new Date().toISOString() };
  users.push(user);
  setUsers(users);
  setSession({ userId: user.id, username: user.username, email: user.email });
  return user;
}

function loginUser({ email, password }) {
  const users = getUsers();
  const user = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password);
  if (!user) throw new Error("Email ou senha inválidos.");
  setSession({ userId: user.id, username: user.username, email: user.email });
  return user;
}

function requireSessionOrRedirect() {
  const s = getSession();
  if (!s) { location.href = "login.html?next=" + encodeURIComponent(location.pathname.split("/").pop() + location.search); return null; }
  return s;
}

function bindAuthForms() {
  const loginForm = qs("#loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const err = qs("#loginError");
      err.classList.remove("show");
      try {
        loginUser({ email: qs("#loginEmail").value, password: qs("#loginPassword").value });
        showToast("Login realizado.");
        const next = getParam("next");
        setTimeout(() => { location.href = next || "dashboard.html"; }, 350);
      } catch (ex) {
        err.textContent = ex.message;
        err.classList.add("show");
      }
    });
  }

  const regForm = qs("#registerForm");
  if (regForm) {
    regForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const err = qs("#registerError");
      err.classList.remove("show");
      const username = qs("#regUser").value.trim();
      const email = qs("#regEmail").value.trim();
      const password = qs("#regPassword").value;
      const terms = qs("#regTerms").checked;
      if (username.length < 3) { err.textContent = "Usuário precisa ter pelo menos 3 caracteres."; err.classList.add("show"); return; }
      if (!email.includes("@")) { err.textContent = "Email inválido."; err.classList.add("show"); return; }
      if (password.length < 4) { err.textContent = "Senha precisa ter pelo menos 4 caracteres."; err.classList.add("show"); return; }
      if (!terms) { err.textContent = "Aceite os termos para continuar."; err.classList.add("show"); return; }
      try {
        registerUser({ username, email, password });
        showToast("Conta criada.");
        const next = getParam("next");
        setTimeout(() => { location.href = next || "dashboard.html"; }, 350);
      } catch (ex) {
        err.textContent = ex.message;
        err.classList.add("show");
      }
    });
  }
}

/* ---------- Header session state ---------- */
function syncHeader() {
  const s = getSession();
  const actions = qs(".nav-actions");
  if (!actions) return;
  // só substitui em páginas que usam o header padrão simples
  const hasAuthLinks = actions.querySelector('a[href="login.html"]') || actions.querySelector('a[href="dashboard.html"]');
  if (!hasAuthLinks) return;
  if (s) {
    actions.innerHTML = `
      <a class="user-pill" href="dashboard.html"><i class="fa-solid fa-circle-user"></i> ${escapeHtml(s.username)}</a>
      <button class="btn btn-ghost btn-sm" id="logoutBtn">Sair</button>
      <div class="flag"><img src="https://stopped.gg/assets/svgs/br.svg" alt="BR" onerror="this.style.display='none'"></div>
    `;
    const lb = qs("#logoutBtn");
    if (lb) lb.addEventListener("click", () => { clearSession(); showToast("Sessão encerrada."); setTimeout(() => location.href = "index.html", 300); });
  }
}

/* ---------- Delivery (sem pagamento) ---------- */
function buildDeliveredBlob(product, planKey) {
  const header = [
    "MZ-STUB-DELIVERY", "product=" + product.name, "product_id=" + product.id, "plan=" + planKey,
    "internal_file=" + product.internalFileName, "download_name=" + product.downloadFileName,
    "generated_name=" + product.downloadFileGenerate, "ts=" + new Date().toISOString(), ""
  ].join("\n");
  const pad = new Uint8Array(4096);
  for (let i = 0; i < pad.length; i++) pad[i] = (i * 7 + 13) & 0xff;
  return new Blob([header, "\n", pad], { type: "application/octet-stream" });
}

function triggerDownload(product, planKey) {
  const blob = buildDeliveredBlob(product, planKey);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = product.downloadFileGenerate || (product.name + ".bin");
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function deliverProduct(productId, planKey) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const session = getSession();
  const purchases = getPurchases();
  const entry = {
    orderId: "ORD-" + Date.now().toString(36).toUpperCase(),
    userId: session ? session.userId : "guest",
    productId: product.id, name: product.name, image: product.image,
    plan: planKey, planLabel: PLAN_LABELS[planKey] || planKey,
    price: product.prices[planKey] ?? 0, file: product.downloadFileGenerate,
    status: "Entregue", createdAt: new Date().toISOString()
  };
  purchases.unshift(entry);
  setPurchases(purchases);
  triggerDownload(product, planKey);
  showToast("Entrega liberada. Download: " + entry.file);
  return entry;
}

/* ---------- Catalog ---------- */
function renderCatalog() {
  const grid = qs("#productGrid");
  if (!grid) return;
  const cats = qsa(".cat[data-cat]");
  let activeCat = "all";
  function draw() {
    const items = activeCat === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCat);
    const count = qs("#countLabel");
    if (count) count.textContent = items.length + " produtos encontrados";
    grid.innerHTML = items.map(p => `
      <a class="product-card reveal" href="product.html?id=${encodeURIComponent(p.id)}">
        <div class="product-thumb">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.style.opacity='.2'">
          ${p.status ? `<span class="badge-undetected">${escapeHtml(p.status)}</span>` : ""}
        </div>
        <div class="product-body">
          <h3>${escapeHtml(p.name)}</h3>
          <div class="meta-line"><span class="star"><i class="fa-solid fa-star"></i> ${escapeHtml(p.rating)}</span><span><i class="fa-solid fa-truck-fast" style="color:#19c37a"></i> ${escapeHtml(p.delivery)}</span></div>
          <div class="platform">Plataforma: ${escapeHtml(p.platform.replace(" 10/11",""))}</div>
          <div class="price">${escapeHtml(p.priceLabel)}</div>
        </div>
      </a>`).join("");
    observeReveals();
  }
  cats.forEach(btn => btn.addEventListener("click", () => { cats.forEach(b => b.classList.remove("active")); btn.classList.add("active"); activeCat = btn.dataset.cat; draw(); }));
  draw();
}

/* ---------- Product detail ---------- */
function renderProductDetail() {
  const root = qs("#productDetail");
  if (!root) return;
  const id = getParam("id") || PRODUCTS[0].id;
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
  const planKeys = Object.keys(product.prices);
  let selectedPlan = planKeys[0];

  root.innerHTML = `
    <div class="gallery reveal">
      <div class="gallery-main">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" onerror="this.style.opacity='.2'">
        ${product.status ? `<span class="badge-undetected">${escapeHtml(product.status)}</span>` : ""}
      </div>
      <div class="thumb-row">${[1,2,3,4].map((n,i)=>`<div class="thumb ${i===0?"active":""}" data-thumb="${i}">${n}</div>`).join("")}</div>
    </div>
    <div class="detail reveal delay-1">
      <h1 class="detail-title">${escapeHtml(product.name)}</h1>
      <div class="detail-meta">
        <span class="rating"><i class="fa-solid fa-star"></i> ${escapeHtml(product.rating)}</span>
        <span class="pill"><i class="fa-solid fa-truck-fast"></i> ${escapeHtml(product.delivery)}</span>
      </div>
      <div class="panel-box">
        <div class="plan-row" id="planRow">${planKeys.map(k=>`<button class="plan-btn ${k===selectedPlan?"active":""}" data-plan="${escapeHtml(k)}">${escapeHtml(PLAN_LABELS[k]||k)}</button>`).join("")}</div>
        <div class="price-big" id="priceBig">${money(product.prices[selectedPlan])}</div>
        <div class="buy-row">
          <button class="btn btn-primary" id="buyBtn"><i class="fa-solid fa-cart-shopping"></i> Comprar Agora</button>
          <button class="btn btn-ghost" id="previewBtn"><i class="fa-solid fa-play"></i> Prévia</button>
        </div>
        <div class="note-line"><i class="fa-solid fa-circle-check"></i> Checkout removido neste clone: ao clicar em "Comprar Agora" o arquivo é entregue e o download inicia na hora (login local necessário para registrar no dashboard).</div>
      </div>
      <div class="panel-box detail-block">
        <h3>Detalhes do Produto</h3>
        <div class="detail-grid">
          <div class="detail-item"><i class="fa-solid fa-desktop"></i><div><div class="k">Plataforma</div><div class="v">${escapeHtml(product.platform)}</div></div></div>
          <div class="detail-item"><i class="fa-solid fa-file-arrow-down"></i><div><div class="k">Arquivo (entrega)</div><div class="v">${escapeHtml(product.downloadFileGenerate)}</div></div></div>
          <div class="detail-item"><i class="fa-solid fa-shield-halved"></i><div><div class="k">Status</div><div class="v">${escapeHtml(product.status || "Ativo")}</div></div></div>
          <div class="detail-item"><i class="fa-solid fa-bolt"></i><div><div class="k">Entrega</div><div class="v">${escapeHtml(product.delivery)}</div></div></div>
        </div>
      </div>
    </div>`;

  qsa(".plan-btn").forEach(btn => btn.addEventListener("click", () => {
    selectedPlan = btn.dataset.plan;
    qsa(".plan-btn").forEach(b => b.classList.toggle("active", b.dataset.plan === selectedPlan));
    qs("#priceBig").textContent = money(product.prices[selectedPlan]);
  }));
  qsa(".thumb").forEach(t => t.addEventListener("click", () => { qsa(".thumb").forEach(x => x.classList.remove("active")); t.classList.add("active"); }));

  qs("#buyBtn").addEventListener("click", () => {
    const session = getSession();
    if (!session) {
      saveJson(PENDING_BUY_KEY, { productId: product.id, plan: selectedPlan });
      showToast("Faça login para receber o arquivo no dashboard.");
      setTimeout(() => { location.href = "login.html?next=" + encodeURIComponent("product.html?id=" + product.id); }, 500);
      return;
    }
    const btn = qs("#buyBtn");
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Liberando...';
    setTimeout(() => {
      deliverProduct(product.id, selectedPlan);
      btn.disabled = false;
      btn.innerHTML = '<i class="fa-solid fa-cart-shopping"></i> Comprar Agora';
      setTimeout(() => { location.href = "dashboard.html"; }, 700);
    }, 450);
  });

  qs("#previewBtn").addEventListener("click", () => openPreview(product));
  observeReveals();
  // auto-completa compra pendente após login
  const pending = loadJson(PENDING_BUY_KEY, null);
  if (pending && pending.productId === product.id && getSession()) {
    localStorage.removeItem(PENDING_BUY_KEY);
    setTimeout(() => { deliverProduct(pending.productId, pending.plan || planKeys[0]); setTimeout(() => location.href = "dashboard.html", 700); }, 400);
  }
}

function openPreview(product) {
  const modal = qs("#modal");
  const body = qs("#modalBody");
  const title = qs("#modalTitle");
  if (!modal || !body) return;
  title.textContent = "Prévia - " + product.name;
  body.innerHTML = `<iframe src="${escapeHtml(product.iframeLink)}" title="Prévia" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  modal.classList.remove("hidden");
}
function bindModal() {
  const modal = qs("#modal");
  const close = qs("#modalClose");
  if (close) close.addEventListener("click", () => { modal.classList.add("hidden"); qs("#modalBody").innerHTML = ""; });
  if (modal) modal.addEventListener("click", (e) => { if (e.target === modal) { modal.classList.add("hidden"); qs("#modalBody").innerHTML = ""; } });
}

/* ---------- Dashboard ---------- */
function renderDashboard() {
  const list = qs("#purchasesList");
  if (!list) return;
  const session = requireSessionOrRedirect();
  if (!session) return;

  const nameEl = qs("#dashUserName");
  const mailEl = qs("#dashUserEmail");
  const avatarEl = qs("#dashAvatar");
  if (nameEl) nameEl.textContent = session.username;
  if (mailEl) mailEl.textContent = session.email;
  if (avatarEl) avatarEl.textContent = (session.username || "U").slice(0,1).toUpperCase();

  const all = getPurchases().filter(p => !p.userId || p.userId === session.userId || p.userId === "guest");
  const statCount = qs("#statCount");
  if (statCount) statCount.textContent = String(all.length);

  const statusEl = qs("#statStatus");
  if (statusEl) statusEl.textContent = all.length ? "Ativo" : "Novo";

  if (!all.length) {
    list.innerHTML = `<div class="empty"><i class="fa-solid fa-box-open"></i><p>Nenhuma entrega ainda.</p><a class="btn btn-primary btn-sm" href="products.html">Ir para produtos</a></div>`;
  } else {
    list.innerHTML = all.map((p, idx) => `
      <div class="purchase-item">
        <div class="purchase-left">
          <img class="purchase-thumb" src="${escapeHtml(p.image || '')}" alt="" onerror="this.style.opacity='.2'">
          <div>
            <div class="purchase-name">${escapeHtml(p.name)}</div>
            <div class="purchase-meta">${escapeHtml(p.orderId)} · ${escapeHtml(p.planLabel || p.plan)} · ${money(p.price || 0)} · ${escapeHtml(p.file || '')}</div>
          </div>
        </div>
        <div class="purchase-actions">
          <span class="status-pill"><i class="fa-solid fa-circle-check"></i> ${escapeHtml(p.status || 'Entregue')}</span>
          <button class="btn btn-primary btn-sm" data-dl="${idx}"><i class="fa-solid fa-download"></i> Baixar arquivo</button>
        </div>
      </div>`).join("");
  }

  qsa("[data-dl]").forEach(btn => btn.addEventListener("click", () => {
    const p = all[Number(btn.dataset.dl)];
    if (!p) return;
    const product = PRODUCTS.find(x => x.id === p.productId) || { ...p, id:p.productId, downloadFileGenerate:p.file, internalFileName:p.name, downloadFileName:p.name };
    if (!product.downloadFileGenerate) product.downloadFileGenerate = p.file || "delivery.bin";
    if (!product.internalFileName) product.internalFileName = p.name;
    if (!product.downloadFileName) product.downloadFileName = p.name;
    triggerDownload(product, p.plan || "unit");
    showToast("Download iniciado: " + (product.downloadFileGenerate || p.file));
  }));

  const clear = qs("#clearPurchases");
  if (clear) clear.addEventListener("click", () => {
    const session = getSession();
    const remaining = getPurchases().filter(p => p.userId && session && p.userId !== session.userId && p.userId !== "guest");
    setPurchases(remaining);
    renderDashboard();
    showToast("Entregas locais limpas.");
  });

  const logout = qs("#dashLogout");
  if (logout) logout.addEventListener("click", () => { clearSession(); showToast("Sessão encerrada."); setTimeout(()=>location.href="index.html",300); });
}

/* ---------- UI effects ---------- */
function bindTopbar() {
  const bar = qs(".topbar");
  if (!bar) return;
  const onScroll = () => bar.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}
function observeReveals() {
  const els = qsa(".reveal:not(.visible)");
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  bindTopbar();
  syncHeader();
  bindAuthForms();
  bindModal();
  renderCatalog();
  renderProductDetail();
  renderDashboard();
  observeReveals();
});
