// ========= DATA PRODUK (FINAL) =========
const PRODUCTS = [
    // ================= CAPCUT PRO =================
    {
        id: "capcut-7d-member",
        category: "capcut",
        code: "CC1",
        name: "CapCut Pro 7 Hari",
        subtitle: "Private Member",
        privatePrice: 3500,
        teamPrice: 0,
        badge: null,
        features: [
            "Unlock semua fitur Pro",
            "Support semua device",
            "Premium template",
            "AI credits Pro",
            "Sharing 3 device"
        ],
        desc: "Paket trial singkat untuk coba CapCut Pro resmi."
    },
    {
        id: "capcut-21d-member",
        category: "capcut",
        code: "CC2",
        name: "CapCut Pro 21 Hari",
        subtitle: "Private Member",
        privatePrice: 6500,
        teamPrice: 0,
        badge: null,
        features: [
            "Unlock semua fitur Pro",
            "Support semua device",
            "Premium template",
            "AI credits Pro",
            "Sharing 3 device"
        ],
        desc: "Durasi 3 minggu, cocok buat project mingguan."
    },
    {
        id: "capcut-28d-member",
        category: "capcut",
        code: "CC3",
        name: "CapCut Pro 28 Hari",
        subtitle: "Private Member",
        privatePrice: 9000,
        teamPrice: 0,
        badge: "BEST VALUE",
        features: [
            "Unlock semua fitur Pro",
            "Support semua device",
            "Premium template",
            "AI credits Pro",
            "Sharing 3 device"
        ],
        desc: "Paket bulanan paling hemat untuk creator aktif."
    },
    {
        id: "capcut-35d-member",
        category: "capcut",
        code: "CC4",
        name: "CapCut Pro 35 Hari",
        subtitle: "Private Member",
        privatePrice: 11000,
        teamPrice: 0,
        badge: null,
        features: [
            "Unlock semua fitur Pro",
            "Support semua device",
            "Premium template",
            "AI credits Pro",
            "Sharing 3 device"
        ],
        desc: "Extra 1 minggu bonus dari paket bulanan."
    },
    {
        id: "capcut-1m-member-fullgar",
        category: "capcut",
        code: "CC5",
        name: "CapCut Pro 1 Bulan",
        subtitle: "Private Member • FULL GARANSI",
        privatePrice: 15000,
        teamPrice: 0,
        badge: "FULLGAR",
        features: [
            "Unlock semua fitur Pro",
            "Garansi 1 bulan full",
            "Support semua device",
            "Premium template",
            "AI credits Pro",
            "Sharing 3 device"
        ],
        desc: "Paket stable full garansi untuk pemakaian 1 bulan."
    },
    {
        id: "capcut-35d-head",
        category: "capcut",
        code: "CCH",
        name: "CapCut Pro 35 Hari Head",
        subtitle: "Head/Team • Invite max 29 member",
        privatePrice: 0,
        teamPrice: 115000,
        badge: "TEAM",
        features: [
            "Head bisa invite max 29 member",
            "Unlock semua fitur Pro",
            "Support semua device",
            "Premium template",
            "AI credits Pro",
            "Sharing 3 device"
        ],
        desc: "Paket head untuk tim / sharing resmi."
    },
    {
        id: "capcut-28d-head-sold",
        category: "capcut",
        code: "CCX",
        name: "CapCut Pro 28 Hari Head",
        subtitle: "Head/Team (KOSONG)",
        privatePrice: 0,
        teamPrice: 0,
        badge: "SOLD OUT",
        features: [
            "Head bisa invite max 29 member",
            "Unlock semua fitur Pro",
            "Support semua device"
        ],
        desc: "Stok kosong / tidak tersedia."
    },

    // ================= YOUTUBE PREMIUM =================
    {
        id: "yt-famplan-1m",
        category: "youtube",
        code: "YT1",
        name: "YouTube Premium Famplan 1 Bulan",
        subtitle: "Via Invite • Full Garansi",
        privatePrice: 1500,
        teamPrice: 0,
        badge: "POPULAR",
        features: [
            "Tanpa iklan",
            "Download offline",
            "Background play",
            "Full garansi jika ada masalah"
        ],
        desc: "Paket keluarga via invite resmi."
    },
    {
        id: "yt-famplan-2m",
        category: "youtube",
        code: "YT2",
        name: "YouTube Premium Famplan 2 Bulan",
        subtitle: "Via Invite • Full Garansi",
        privatePrice: 3000,
        teamPrice: 0,
        badge: null,
        features: [
            "Tanpa iklan",
            "Download offline",
            "Background play",
            "Full garansi jika ada masalah"
        ],
        desc: "Durasi 2 bulan, lebih hemat."
    },
    {
        id: "yt-individual-44d",
        category: "youtube",
        code: "YT3",
        name: "YouTube Premium Individual 44 Days",
        subtitle: "Akun Seller • NO GARANSI",
        privatePrice: 8500,
        teamPrice: 0,
        badge: "NOGAR",
        features: ["Tanpa iklan", "Download offline", "Background play"],
        desc: "Akun seller, durasi 1 bulan++ tanpa garansi."
    },
    {
        id: "yt-gsuite-1m-nogar",
        category: "youtube",
        code: "YT4",
        name: "YouTube Premium G-Suite 1 Bulan",
        subtitle: "Akun Seller • NO GARANSI",
        privatePrice: 7500,
        teamPrice: 0,
        badge: "NOGAR",
        features: ["Tanpa iklan", "Download offline", "Background play"],
        desc: "Paket G-Suite akun seller tanpa garansi."
    },
    {
        id: "yt-gsuite-1m-fullgar",
        category: "youtube",
        code: "YT5",
        name: "YouTube Premium G-Suite 1 Bulan",
        subtitle: "Akun Seller • FULL GARANSI",
        privatePrice: 9500,
        teamPrice: 0,
        badge: "FULLGAR",
        features: ["Tanpa iklan", "Download offline", "Background play", "Full garansi"],
        desc: "Paket G-Suite dengan full garansi."
    },
    {
        id: "yt-famhead-1m",
        category: "youtube",
        code: "YTH",
        name: "YouTube Premium Famhead 1 Bulan",
        subtitle: "Akun Seller • Invite 5 orang",
        privatePrice: 6500,
        teamPrice: 0,
        badge: "HEAD",
        features: ["Bisa invite 5 orang", "Tanpa iklan", "Download offline", "Full garansi"],
        desc: "Buat kamu yang mau jadi head family."
    },
    {
        id: "yt-individual-3m-nogar",
        category: "youtube",
        code: "YT6",
        name: "YouTube Premium Individual 3 Bulan",
        subtitle: "Akun Seller • NO GARANSI",
        privatePrice: 15000,
        teamPrice: 0,
        badge: "NOGAR",
        features: ["Tanpa iklan", "Download offline", "Background play"],
        desc: "Durasi 3 bulan, akun seller tanpa garansi."
    },
    {
        id: "yt-individual-3m-fullgar-sold",
        category: "youtube",
        code: "YT7",
        name: "YouTube Premium Individual 3 Bulan",
        subtitle: "Akun Seller • FULL GARANSI (KOSONG)",
        privatePrice: 0,
        teamPrice: 0,
        badge: "SOLD OUT",
        features: ["Tanpa iklan", "Download offline", "Background play"],
        desc: "Stok kosong / tidak tersedia."
    },

    // ================= CHATGPT PLUS =================
    {
        id: "gpt-sharing-1m-fullgar",
        category: "chatgpt",
        code: "AI1",
        name: "ChatGPT Plus Sharing 1 Bulan",
        subtitle: "Via Invite • FULL GARANSI",
        privatePrice: 15000,
        teamPrice: 0,
        badge: "FULLGAR",
        features: ["Original ChatGPT Plus", "Sharing via invite", "Full garansi 1 bulan", "Support multi-device"],
        desc: "Paket sharing aman via invite."
    },
    {
        id: "gpt-individual-1m-nogar",
        category: "chatgpt",
        code: "AI2",
        name: "ChatGPT Plus Individual 1 Bulan",
        subtitle: "NO GARANSI",
        privatePrice: 10000,
        teamPrice: 0,
        badge: "NOGAR",
        features: ["Original ChatGPT Plus", "Akun individual", "Support multi-device"],
        desc: "Harga hemat, tanpa garansi."
    },
    {
        id: "gpt-individual-1m-fullgar",
        category: "chatgpt",
        code: "AI3",
        name: "ChatGPT Plus Individual 1 Bulan",
        subtitle: "FULL GARANSI",
        privatePrice: 18000,
        teamPrice: 0,
        badge: "FULLGAR",
        features: ["Original ChatGPT Plus", "Akun individual", "Garansi 1 bulan", "Support multi-device"],
        desc: "Akun sendiri + full garansi."
    },
    {
        id: "gpt-individual-12m-nogar",
        category: "chatgpt",
        code: "AI4",
        name: "ChatGPT Plus Individual 12 Bulan",
        subtitle: "NO GARANSI",
        privatePrice: 25000,
        teamPrice: 0,
        badge: "LONG PLAN",
        features: ["Original ChatGPT Plus", "Langganan panjang", "Support multi-device"],
        desc: "Paket tahunan hemat."
    },
    {
        id: "gpt-head-1m-nogar",
        category: "chatgpt",
        code: "AIH1",
        name: "ChatGPT Plus Head Tim 1 Bulan",
        subtitle: "Bisa invite 5 member • NO GARANSI",
        privatePrice: 0,
        teamPrice: 18000,
        badge: "HEAD",
        features: ["Head bisa invite 5 member", "Original ChatGPT Plus", "Sharing via invite"],
        desc: "Buat tim kecil."
    },
    {
        id: "gpt-head-1m-fullgar",
        category: "chatgpt",
        code: "AIH2",
        name: "ChatGPT Plus Head Tim 1 Bulan",
        subtitle: "Bisa invite 5 member • FULL GARANSI",
        privatePrice: 0,
        teamPrice: 28000,
        badge: "FULLGAR",
        features: ["Head bisa invite 5 member", "Original ChatGPT Plus", "Full garansi"],
        desc: "Head tim paling aman dengan garansi."
    },

    // ================= CANVA PRO =================
    {
        id: "canva-pro-1m",
        category: "canva",
        code: "CV1",
        name: "Canva Pro Member 1 Bulan",
        subtitle: "Full Garansi",
        privatePrice: 2000,
        teamPrice: 0,
        badge: null,
        features: ["Pro template resmi", "Akses PPT & assets", "Cukup email saja", "Full garansi"],
        desc: "Member pro untuk kebutuhan desain harian."
    },
    {
        id: "canva-designer-1m",
        category: "canva",
        code: "CV2",
        name: "Canva Pro Designer 1 Bulan",
        subtitle: "Full Garansi",
        privatePrice: 3000,
        teamPrice: 0,
        badge: "DESIGNER",
        features: ["Upload font", "Brand Kit", "Color palette", "Fitur PPT & lainnya", "Full garansi"],
        desc: "Designer pro dengan fitur brand lengkap."
    },
    {
        id: "canva-designer-6m-fullgar",
        category: "canva",
        code: "CV3",
        name: "Canva Pro Designer 6 Bulan",
        subtitle: "FULL GARANSI",
        privatePrice: 7000,
        teamPrice: 0,
        badge: "BEST VALUE",
        features: ["Fitur designer lengkap", "Garansi full", "Cukup email saja"],
        desc: "Paket 6 bulan paling worth it."
    },
    {
        id: "canva-designer-1y",
        category: "canva",
        code: "CV4",
        name: "Canva Pro Designer 1 Tahun",
        subtitle: "Garansi 6 Bulan",
        privatePrice: 15000,
        teamPrice: 0,
        badge: "LONG PLAN",
        features: ["Fitur designer lengkap", "Garansi 6 bulan", "Cukup email saja"],
        desc: "Paket tahunan hemat."
    },
    {
        id: "canva-admin-6m",
        category: "canva",
        code: "CVA",
        name: "Canva Admin 6 Bulan",
        subtitle: "Invite 100 member • Garansi 6 Bulan",
        privatePrice: 0,
        teamPrice: 8000,
        badge: "ADMIN",
        features: ["Admin bisa invite 100 member", "Designer tools", "Garansi 6 bulan"],
        desc: "Untuk tim medium / komunitas."
    },
    {
        id: "canva-head-1m",
        category: "canva",
        code: "CVH",
        name: "Canva Head/Owner 1 Bulan",
        subtitle: "Head • Full Garansi",
        privatePrice: 0,
        teamPrice: 6000,
        badge: "HEAD",
        features: ["Owner private", "Invite 10 admin / 200 member", "Full garansi"],
        desc: "Owner plan untuk kebutuhan besar."
    },
];

// ========= UTIL =========
const formatIDR = (n) => n > 0 ? n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") : "—";
const q = (sel, root = document) => root.querySelector(sel);
const qa = (sel, root = document) => [...root.querySelectorAll(sel)];

function getParam(name) {
    const url = new URL(location.href);
    return url.searchParams.get(name);
}

// ========= NAV MOBILE =========
function initNav() {
    const ham = q("#hamburger");
    const mm = q("#mobileMenu");
    if (!ham || !mm) return;
    ham.addEventListener("click", () => {
        mm.style.display = (mm.style.display === "none" || !mm.style.display) ? "block" : "none";
    });
}

// ========= REVEAL =========
function initReveal() {
    const reveals = qa(".reveal");
    if (!reveals.length) return;
    const io = new IntersectionObserver(entries => {
        entries.forEach(en => {
            if (en.isIntersecting) {
                en.target.classList.add("show");
                io.unobserve(en.target);
            }
        })
    }, { threshold: .12 });
    reveals.forEach(r => io.observe(r));
}

// ========= PRODUK PAGE =========
function renderProducts() {
    const wrap = q("#productGrid");
    if (!wrap) return;

    let isTeam = false;
    const tabs = qa(".tab");
    const switchEl = q("#priceSwitch");

    const searchInput = q("#searchInput");
    const categorySelect = q("#categorySelect");
    const minPriceEl = q("#minPrice");
    const maxPriceEl = q("#maxPrice");
    const sortSelect = q("#sortSelect");
    const clearBtn = q("#clearFilter");
    const resultCount = q("#resultCount");
    const tagChips = qa("#tagChips .chip");

    let activeTab = "capcut";
    let activeTag = "all";

    function getPrice(p) {
        return isTeam ? (p.teamPrice || 0) : (p.privatePrice || 0);
    }

    function cardHTML(p) {
        const price = getPrice(p);
        const badgeUpper = String(p.badge || "").toUpperCase();
        const subUpper = String(p.subtitle || "").toUpperCase();

        const soldOut =
            (isTeam && (!p.teamPrice || p.teamPrice <= 0)) ||
            (!isTeam && (!p.privatePrice || p.privatePrice <= 0)) ||
            badgeUpper.includes("SOLD");

        const tags = [];
        if (badgeUpper.includes("FULLGAR")) tags.push({ text: "Full Garansi", cls: "fullgar", ico: "🛡️" });
        if (badgeUpper.includes("NOGAR")) tags.push({ text: "No Garansi", cls: "nogar", ico: "⚠️" });
        if (badgeUpper.includes("HEAD") || badgeUpper.includes("TEAM")) tags.push({ text: "Head / Team", cls: "head", ico: "👥" });
        if (badgeUpper.includes("BEST")) tags.push({ text: "Best Value", cls: "best", ico: "🔥" });
        if (badgeUpper.includes("SOLD")) tags.push({ text: "Sold Out", cls: "sold", ico: "⛔" });

        if (!tags.some(t => t.cls === "fullgar") && subUpper.includes("FULL GARANSI"))
            tags.push({ text: "Full Garansi", cls: "fullgar", ico: "🛡️" });
        if (!tags.some(t => t.cls === "nogar") && subUpper.includes("NO GARANSI"))
            tags.push({ text: "No Garansi", cls: "nogar", ico: "⚠️" });
        if (!tags.some(t => t.cls === "head") && (subUpper.includes("HEAD") || subUpper.includes("TEAM")))
            tags.push({ text: "Head / Team", cls: "head", ico: "👥" });

        const isFullgar = badgeUpper.includes("FULLGAR") || subUpper.includes("FULL GARANSI");

        return `
    <div class="product-card ${isFullgar?'fullgar-glow':''}" data-id="${p.id}" data-cat="${p.category}">
      ${soldOut ? `<div class="sold-overlay">SOLD OUT</div>`:""}

      <div class="plan">
        <div class="plan-icon">${p.code}</div>
        <div>
          <div style="font-weight:700">${p.name}</div>
          <div class="muted" style="font-size:12px">${p.subtitle}</div>
        </div>
      </div>

      <div class="price" style="${soldOut?"opacity:.5":""}">
        Rp <span>${formatIDR(price)}</span> <small>/paket</small>
      </div>

      <div class="tags">
        ${tags.map(t=>`
          <div class="tag ${t.cls}">
            ${t.ico ? `<span class="ico">${t.ico}</span>`:""}
            ${t.text}
          </div>
        `).join("")}
      </div>

      <p style="font-size:14px;margin-top:6px">${p.desc}</p>

      <div style="display:flex;gap:8px;margin-top:12px">
        <a class="btn btn-gold ${soldOut?'disabled':''}" ${soldOut?'aria-disabled="true"':''}
          href="${soldOut?'#':`detail.html?id=${p.id}`}">Detail</a>
        <a class="btn ${soldOut?'disabled':''}" ${soldOut?'aria-disabled="true"':''}
          href="${soldOut?'#':`checkout.html?id=${p.id}&mode=${isTeam?'team':'private'}`}">
          ${soldOut ? "Stok Habis" : "Beli"}
        </a>
      </div>
    </div>`;
  }

  function applyFilters(){
    const term = (searchInput?.value || "").toLowerCase().trim();
    const catSel = categorySelect?.value || "all";
    const minP = Number(minPriceEl?.value || 0);
    const maxP = Number(maxPriceEl?.value || 0);
    const sortBy = sortSelect?.value || "popular";

    let items = PRODUCTS.slice();

    // tab & dropdown category
    items = items.filter(p=>{
      const matchTab = activeTab==="all" ? true : p.category===activeTab;
      const matchCat = catSel==="all" ? true : p.category===catSel;
      return matchTab && matchCat;
    });

    // search
    if(term){
      items = items.filter(p=>{
        const hay = `${p.name} ${p.subtitle} ${p.desc} ${p.features.join(" ")}`.toLowerCase();
        return hay.includes(term);
      });
    }

    // chips tag
    if(activeTag !== "all"){
      items = items.filter(p=>{
        const b = String(p.badge||"").toUpperCase();
        const s = String(p.subtitle||"").toUpperCase();
        if(activeTag==="fullgar") return b.includes("FULLGAR") || s.includes("FULL GARANSI");
        if(activeTag==="nogar")   return b.includes("NOGAR")   || s.includes("NO GARANSI");
        if(activeTag==="head")    return b.includes("HEAD") || b.includes("TEAM") || s.includes("HEAD") || s.includes("TEAM");
        if(activeTag==="sold")    return b.includes("SOLD") || getPrice(p) <= 0;
        return true;
      });
    }

    // price range
    items = items.filter(p=>{
      const price = getPrice(p);
      if(minP && price < minP) return false;
      if(maxP && price > maxP) return false;
      return true;
    });

    // sort
    if(sortBy==="priceAsc") items.sort((a,b)=>getPrice(a)-getPrice(b));
    else if(sortBy==="priceDesc") items.sort((a,b)=>getPrice(b)-getPrice(a));
    else if(sortBy==="nameAsc") items.sort((a,b)=>a.name.localeCompare(b.name));
    else {
      items.sort((a,b)=>{
        const ab=a.badge?1:0, bb=b.badge?1:0;
        return bb-ab;
      });
    }

    wrap.innerHTML = items.map(cardHTML).join("") || `
      <div class="card" style="grid-column:1/-1;text-align:center">
        Tidak ada paket yang cocok dengan filter kamu.
      </div>
    `;
    if(resultCount) resultCount.textContent = items.length;
  }

  function setActiveTab(cat){
    activeTab = cat;
    applyFilters();
  }

  tabs.forEach(t=>{
    t.addEventListener("click", ()=>{
      tabs.forEach(x=>x.classList.remove("active"));
      t.classList.add("active");
      setActiveTab(t.dataset.tab);
      if(categorySelect) categorySelect.value="all";
    });
  });

  if(switchEl){
    switchEl.addEventListener("click", ()=>{
      isTeam = !isTeam;
      switchEl.classList.toggle("on", isTeam);
      applyFilters();
    });
  }

  [searchInput, categorySelect, minPriceEl, maxPriceEl, sortSelect].forEach(el=>{
    if(!el) return;
    el.addEventListener("input", applyFilters);
    el.addEventListener("change", applyFilters);
  });

  if(tagChips.length){
    tagChips.forEach(ch=>{
      ch.addEventListener("click", ()=>{
        tagChips.forEach(x=>x.classList.remove("active"));
        ch.classList.add("active");
        activeTag = ch.dataset.tag;
        applyFilters();
      });
    });
  }

  if(clearBtn){
    clearBtn.addEventListener("click", ()=>{
      if(searchInput) searchInput.value="";
      if(categorySelect) categorySelect.value="all";
      if(minPriceEl) minPriceEl.value="";
      if(maxPriceEl) maxPriceEl.value="";
      if(sortSelect) sortSelect.value="popular";

      activeTag="all";
      if(tagChips.length){
        tagChips.forEach(x=>x.classList.remove("active"));
        tagChips[0].classList.add("active");
      }
      applyFilters();
    });
  }

  setActiveTab("capcut");
}

// ========= DETAIL PAGE (auto disable) =========
function renderDetail(){
  const id = getParam("id");
  const p = PRODUCTS.find(x=>x.id===id);
  const wrap = q("#detailWrap");
  if(!wrap) return;

  if(!p){
    wrap.innerHTML = `<div class="card">Produk tidak ditemukan.</div>`;
    return;
  }

  const privateSold = !p.privatePrice || p.privatePrice<=0 || String(p.badge||"").toUpperCase().includes("SOLD");
  const teamSold = !p.teamPrice || p.teamPrice<=0 || String(p.badge||"").toUpperCase().includes("SOLD");

  wrap.innerHTML = `
    <div class="card reveal">
      <div class="plan">
        <div class="plan-icon">${p.code}</div>
        <div>
          <div class="eyebrow">${p.category.toUpperCase()}</div>
          <h2 style="margin-top:4px">${p.name}</h2>
          <p>${p.subtitle}</p>
        </div>
      </div>

      <div class="grid-2" style="margin-top:14px">
        <div class="card" style="background:var(--card-2); position:relative;">
          ${privateSold ? `<div class="sold-overlay" style="font-size:16px;">SOLD OUT</div>`:""}
          <b>Harga Private</b>
          <div class="price">Rp ${formatIDR(p.privatePrice)}</div>
          <p style="font-size:14px">Untuk pemakaian personal.</p>
          <a class="btn btn-gold ${privateSold?'disabled':''}"
             href="${privateSold?'#':`checkout.html?id=${p.id}&mode=private`}">
             ${privateSold?"Tidak Tersedia":"Checkout Private"}
          </a>
        </div>

        <div class="card" style="background:var(--card-2); position:relative;">
          ${teamSold ? `<div class="sold-overlay" style="font-size:16px;">SOLD OUT</div>`:""}
          <b>Harga Team/Head</b>
          <div class="price">Rp ${formatIDR(p.teamPrice)}</div>
          <p style="font-size:14px">Untuk tim / sharing resmi.</p>
          <a class="btn btn-gold ${teamSold?'disabled':''}"
             href="${teamSold?'#':`checkout.html?id=${p.id}&mode=team`}">
             ${teamSold?"Tidak Tersedia":"Checkout Team"}
          </a>
        </div>
      </div>

      <div style="margin-top:14px">
        <b>Benefit Paket</b>
        <ul style="margin:8px 0 0; display:grid; gap:8px; padding-left:16px">
          ${p.features.map(f=>`<li>${f}</li>`).join("")}
        </ul>
      </div>

      <div style="margin-top:14px">
        <b>Deskripsi</b>
        <p style="margin-top:6px">${p.desc}</p>
      </div>
    </div>
  `;
}

// ========= CHECKOUT + KUPON + INVOICE + WA =========
function renderCheckout(){
  const id = getParam("id");
  const mode = getParam("mode") || "private";
  const p = PRODUCTS.find(x=>x.id===id);
  const wrap = q("#checkoutWrap");
  if(!wrap) return;

  if(!p){
    wrap.innerHTML = `<div class="card">Produk tidak ditemukan.</div>`;
    return;
  }

  const WA_NUMBER = "6285764952471";

  const COUPONS = {
    "SLHEMAT10": { type:"percent", value:10, note:"Diskon 10%" },
    "PROMO5K":   { type:"flat", value:5000, note:"Potongan Rp 5.000" },
    "VIP20":     { type:"percent", value:20, note:"Diskon VIP 20%" },
  };

  const basePrice = mode==="team" ? p.teamPrice : p.privatePrice;

  let appliedCoupon = null;
  let discountValue = 0;
  let finalPrice = basePrice;

  function calcFinal(){
    discountValue = 0;
    appliedCoupon = null;

    const code = q("#couponInput")?.value.trim().toUpperCase();
    if(code && COUPONS[code]){
      appliedCoupon = { code, ...COUPONS[code] };
      if(appliedCoupon.type === "percent"){
        discountValue = Math.round(basePrice * (appliedCoupon.value/100));
      } else if(appliedCoupon.type === "flat"){
        discountValue = appliedCoupon.value;
      }
    }

    if(discountValue > basePrice) discountValue = basePrice;
    finalPrice = basePrice - discountValue;

    const discEl = q("#discountRow");
    const noteEl = q("#couponNote");
    const totalEl = q("#totalPrice");
    const finalEl = q("#finalPrice");

    if(appliedCoupon){
      discEl.style.display = "flex";
      discEl.querySelector("span").textContent = `- Rp ${formatIDR(discountValue)}`;
      noteEl.textContent = `${appliedCoupon.code} • ${appliedCoupon.note}`;
      noteEl.style.color = "var(--gold)";
    } else {
      discEl.style.display = "none";
      noteEl.textContent = code ? "Kupon tidak valid." : "Belum ada kupon.";
      noteEl.style.color = "var(--muted)";
    }

    totalEl.textContent = formatIDR(basePrice);
    finalEl.textContent = formatIDR(finalPrice);
  }

  function invoiceHTML(order){
    const now = new Date();
    const invId = "INV-" + now.getTime().toString().slice(-8);
    const dateStr = now.toLocaleString("id-ID");

    return `
<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8"/>
<title>Invoice ${invId}</title>
<style>
  body{font-family:Inter,Arial,sans-serif; padding:24px; color:#111;}
  .box{border:1px solid #ddd; border-radius:12px; padding:18px; max-width:520px;}
  h2{margin:0 0 6px;}
  .muted{color:#666; font-size:13px;}
  table{width:100%; border-collapse:collapse; margin-top:12px;}
  td{padding:6px 0; font-size:14px;}
  .line{border-top:1px dashed #ddd; margin:10px 0;}
  .right{text-align:right;}
  .total{font-weight:800; font-size:16px;}
</style>
</head>
<body>
  <div class="box">
    <h2>Invoice Pembelian</h2>
    <div class="muted">${invId} • ${dateStr}</div>

    <div class="line"></div>

    <table>
      <tr><td>Nama</td><td class="right">${order.name}</td></tr>
      <tr><td>Email/Akun Tujuan</td><td class="right">${order.email}</td></tr>
      <tr><td>Produk</td><td class="right">${order.productName}</td></tr>
      <tr><td>Mode</td><td class="right">${order.mode}</td></tr>
    </table>

    <div class="line"></div>

    <table>
      <tr><td>Subtotal</td><td class="right">Rp ${formatIDR(order.basePrice)}</td></tr>
      <tr><td>Diskon ${order.couponCode?`(${order.couponCode})`:""}</td>
          <td class="right">- Rp ${formatIDR(order.discountValue)}</td></tr>
      <tr><td class="total">Total</td><td class="right total">Rp ${formatIDR(order.finalPrice)}</td></tr>
    </table>

    <div class="line"></div>
    <div class="muted">Terima kasih sudah berbelanja di SL Store.</div>
  </div>
</body>
</html>`;
  }

  function openInvoice(order){
    const html = invoiceHTML(order);
    const w = window.open("", "_blank");
    w.document.open();
    w.document.write(html);
    w.document.close();
    return html;
  }

  function downloadInvoice(html, filename){
    const blob = new Blob([html], {type:"text/html"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  wrap.innerHTML = `
    <div class="grid-2">
      <div class="card reveal">
        <div class="plan">
          <div class="plan-icon">${p.code}</div>
          <div>
            <b style="font-size:18px">${p.name}</b>
            <div class="muted" style="font-size:13px">${p.subtitle}</div>
          </div>
        </div>

        <div class="price" style="margin-top:10px">
          Rp ${formatIDR(basePrice)} <small>(${mode.toUpperCase()})</small>
        </div>

        <div style="margin-top:12px;display:grid;gap:8px">
          <label>Nama</label>
          <input class="input" id="buyerName" placeholder="Nama kamu"/>

          <label>Email/Akun Tujuan</label>
          <input class="input" id="buyerEmail" placeholder="email@gmail.com"/>

          <label>Kode Kupon (opsional)</label>
          <div style="display:flex; gap:8px;">
            <input class="input" id="couponInput" placeholder="contoh: SLHEMAT10"/>
            <button class="btn" id="applyCouponBtn">Apply</button>
          </div>
          <div id="couponNote" class="muted" style="font-size:12px">Belum ada kupon.</div>

          <label>Catatan (opsional)</label>
          <input class="input" id="buyerNote" placeholder="contoh: aktivasi cepat ya"/>

          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:4px;">
            <button class="btn btn-gold" id="waBtn">Kirim Order via WhatsApp</button>
            <button class="btn" id="invoiceBtn">Buat Invoice</button>
          </div>

          <p class="muted" style="font-size:12px">
            WhatsApp akan terbuka dengan pesan otomatis. Kamu tinggal klik <b>Send</b>.
          </p>
        </div>
      </div>

      <div class="card reveal">
        <b>Ringkasan Paket</b>
        <ul style="margin:8px 0 0; display:grid; gap:8px; padding-left:16px">
          ${p.features.map(f=>`<li>${f}</li>`).join("")}
        </ul>

        <div class="card" style="background:var(--card-2);margin-top:12px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span>Subtotal</span>
            <b>Rp <span id="totalPrice">${formatIDR(basePrice)}</span></b>
          </div>

          <div id="discountRow" style="display:none;justify-content:space-between;align-items:center;margin-top:6px;">
            <span class="muted">Diskon</span>
            <span style="font-weight:800;color:var(--gold)">- Rp 0</span>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
            <span style="font-weight:800">Total Bayar</span>
            <b style="font-size:18px;color:var(--gold)">
              Rp <span id="finalPrice">${formatIDR(basePrice)}</span>
            </b>
          </div>
        </div>

        <div class="card" style="background:var(--card-2);margin-top:12px">
          <b>Invoice Mini</b>
          <div class="muted" style="font-size:13px;margin-top:4px">
            Klik “Buat Invoice” untuk preview + print/download.
          </div>
          <div id="miniInvoice" style="margin-top:8px;font-size:14px;line-height:1.6">—</div>
          <div id="invoiceActions" style="display:none;gap:8px;margin-top:8px;flex-wrap:wrap">
            <button class="btn" id="printBtn">Print</button>
            <button class="btn" id="downloadBtn">Download</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const couponInput = q("#couponInput");
  q("#applyCouponBtn")?.addEventListener("click", calcFinal);
  couponInput?.addEventListener("input", calcFinal);
  calcFinal();

  function buildOrder(){
    const name = q("#buyerName").value.trim();
    const email = q("#buyerEmail").value.trim();
    const note = q("#buyerNote").value.trim();
    if(!name || !email){
      alert("Nama dan email/akun wajib diisi.");
      return null;
    }
    return {
      name, email, note,
      productId: p.id,
      productName: p.name,
      mode: mode.toUpperCase(),
      basePrice,
      discountValue,
      finalPrice,
      couponCode: appliedCoupon?.code || ""
    };
  }

  function updateMiniInvoice(order){
    const el = q("#miniInvoice");
    const actions = q("#invoiceActions");
    el.innerHTML = `
      <div><b>Produk:</b> ${order.productName}</div>
      <div><b>Mode:</b> ${order.mode}</div>
      <div><b>Subtotal:</b> Rp ${formatIDR(order.basePrice)}</div>
      <div><b>Diskon:</b> - Rp ${formatIDR(order.discountValue)} ${order.couponCode?`(${order.couponCode})`:""}</div>
      <div><b>Total:</b> Rp ${formatIDR(order.finalPrice)}</div>
      <div class="muted" style="font-size:12px;margin-top:6px">
        Atas nama: ${order.name} • ${order.email}
      </div>
    `;
    actions.style.display = "flex";
  }

  q("#waBtn")?.addEventListener("click", ()=>{
    const order = buildOrder();
    if(!order) return;

    const msg =
`Halo Admin SL Store 👋
Saya mau order paket:

• Produk: ${order.productName}
• Mode: ${order.mode}
• Subtotal: Rp ${formatIDR(order.basePrice)}
• Diskon: - Rp ${formatIDR(order.discountValue)} ${order.couponCode?`(${order.couponCode})`:""}
• Total Bayar: Rp ${formatIDR(order.finalPrice)}

• Nama: ${order.name}
• Email/Akun tujuan: ${order.email}
• Catatan: ${order.note || "-"}

Mohon diproses ya. Terima kasih 🙏`;

    const waURL = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(waURL,"_blank");
  });

  q("#invoiceBtn")?.addEventListener("click", ()=>{
    const order = buildOrder();
    if(!order) return;

    updateMiniInvoice(order);
    const html = openInvoice(order);

    q("#printBtn")?.addEventListener("click", ()=>{
      const win = window.open("", "_blank");
      win.document.write(html);
      win.document.close();
      win.focus();
      win.print();
    });

    q("#downloadBtn")?.addEventListener("click", ()=>{
      const now = new Date();
      const fname = `invoice-${order.productId}-${now.getTime()}.html`;
      downloadInvoice(html, fname);
    });
  });
}

// ========= INIT =========
document.addEventListener("DOMContentLoaded", ()=>{
  initNav();
  initReveal();
  renderProducts();
  renderDetail();
  renderCheckout();
  const year = q("#year"); if(year) year.textContent = new Date().getFullYear();
});