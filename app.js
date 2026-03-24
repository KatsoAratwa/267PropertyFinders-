 /* ══════════════════════════════════════════
   SAFEHAVEN RENTALS — MAIN APP JS
══════════════════════════════════════════ */

// ── STATE ──────────────────────────────────
let SH = {
  user: null,
  users: [],
  listings: [],
};

// ── INIT ──────────────────────────────────
(function init() {
  SH.user     = JSON.parse(localStorage.getItem('sh_user') || 'null');
  SH.users    = JSON.parse(localStorage.getItem('sh_users') || '[]');
  SH.listings = JSON.parse(localStorage.getItem('sh_listings') || 'null') || seedListings();
})();

function save() {
  localStorage.setItem('sh_user',     JSON.stringify(SH.user));
  localStorage.setItem('sh_users',    JSON.stringify(SH.users));
  localStorage.setItem('sh_listings', JSON.stringify(SH.listings));
}

// ── SEED DATA ─────────────────────────────
function seedListings() {
  return [
    { id:1, title:'Cosy Studio — Gaborone West', type:'Studio', neighborhood:'Gaborone West', rent:1200, beds:1, baths:1, size:32, status:'available', student:true,  emoji:'🏢', desc:'Clean modern studio a short walk from UB main campus. Fully secure compound, water included. Perfect for university students.', features:['Water Included','WiFi Ready','Security Gate','Furnished'], lat:-24.6521, lng:25.9073, landlord:'demo_landlord', createdAt:'2025-01-10' },
    { id:2, title:'Single Room — Phase 2',        type:'Single Room', neighborhood:'Phase 2', rent:900, beds:1, baths:1, size:18, status:'available', student:true,  emoji:'🛏️', desc:'Affordable single room in a clean shared house. Communal kitchen and bathroom. Water and electricity included. Ideal for students on a tight budget.', features:['Bills Included','Shared Kitchen','Security','Near Transport'], lat:-24.6550, lng:25.9022, landlord:'demo_landlord', createdAt:'2025-01-12' },
    { id:3, title:'2-Bedroom Flat — Broadhurst',  type:'2-Bedroom', neighborhood:'Broadhurst', rent:3200, beds:2, baths:1, size:68, status:'available', student:false, emoji:'🏠', desc:'Spacious and well-maintained 2-bedroom flat in a popular compound. Close to supermarkets, schools, and public transport.', features:['Parking','Garden','DSTV Point','Borehole Water'], lat:-24.6312, lng:25.9231, landlord:'demo_landlord', createdAt:'2025-01-15' },
    { id:4, title:'Bachelor Flat — Block 8',       type:'Bachelor', neighborhood:'Block 8', rent:1600, beds:1, baths:1, size:28, status:'available', student:true,  emoji:'🏘️', desc:'Smart bachelor flat suitable for a single working professional or student. Comes with a kitchenette and en-suite bathroom.', features:['En-Suite','Kitchenette','Secure Parking','Near Shops'], lat:-24.6489, lng:25.9156, landlord:'demo_landlord', createdAt:'2025-01-18' },
    { id:5, title:'3-Bedroom House — Extension 15',type:'3-Bedroom House', neighborhood:'Extension 15', rent:6500, beds:3, baths:2, size:140, status:'available', student:false, emoji:'🏡', desc:'Large family home in a quiet residential area. Double garage, expansive yard, and fibre-ready. Perfect for a small family.', features:['Double Garage','Large Yard','Borehole','Fibre Ready'], lat:-24.6720, lng:25.9150, landlord:'demo_landlord', createdAt:'2025-01-20' },
    { id:6, title:'Cottage — Tlokweng',            type:'Cottage', neighborhood:'Tlokweng', rent:2800, beds:2, baths:1, size:55, status:'available', student:false, emoji:'🌿', desc:'Charming private cottage with its own garden. Very peaceful neighbourhood. Pet-friendly. Close to the main road.', features:['Private Garden','Pet Friendly','Parking','Quiet Area'], lat:-24.6418, lng:26.0089, landlord:'demo_landlord', createdAt:'2025-01-22' },
    { id:7, title:'Furnished Room — Mogoditshane', type:'Single Room', neighborhood:'Mogoditshane', rent:750, beds:1, baths:1, size:15, status:'available', student:true,  emoji:'🏘️', desc:'Very affordable furnished room in a family compound. Ideal for students at BOTA or nearby colleges. Meals optional.', features:['Furnished','Meals Optional','Water Included','Quiet'], lat:-24.6060, lng:25.8527, landlord:'demo_landlord', createdAt:'2025-01-25' },
    { id:8, title:'2-Bedroom — Old Naledi',        type:'2-Bedroom', neighborhood:'Old Naledi', rent:2200, beds:2, baths:1, size:58, status:'rented', student:false, emoji:'🏠', desc:'Comfortable 2-bedroom house in Old Naledi. Currently rented but similar properties available. Register for alerts.', features:['Yard','Storage Room','Water Meter','Near Markets'], lat:-24.6680, lng:25.8910, landlord:'demo_landlord', createdAt:'2025-01-28' },
  ];
}

// ── AUTH ──────────────────────────────────
function login(email, password, role) {
  // Demo shortcuts
  if (email === 'landlord@demo.bw' && password === 'demo1234' && role === 'landlord') {
    SH.user = { id:'demo_landlord', name:'Bontle Dithebe', email, role:'landlord', verified:true };
    save(); return { ok:true };
  }
  if (email === 'tenant@demo.bw' && password === 'demo1234' && role === 'tenant') {
    SH.user = { id:'demo_tenant', name:'Thabo Setlhabi', email, role:'tenant', verified:false };
    save(); return { ok:true };
  }
  const u = SH.users.find(u => u.email===email && u.password===password && u.role===role);
  if (u) { SH.user = u; save(); return { ok:true }; }
  return { ok:false, msg:'Invalid email or password. Check your role and try again.' };
}

function register(data) {
  if (SH.users.find(u => u.email === data.email)) return { ok:false, msg:'This email is already registered.' };
  const u = { ...data, id:'u_'+Date.now(), verified:false, createdAt:new Date().toISOString() };
  SH.users.push(u);
  SH.user = u;
  save();
  return { ok:true };
}

function logout() {
  SH.user = null;
  localStorage.removeItem('sh_user');
  window.location.href = getRoot() + 'index.html';
}

function getRoot() {
  return window.location.pathname.includes('/pages/') ? '../' : '';
}

// ── NAV AUTH ──────────────────────────────
function renderNavAuth() {
  const el = document.getElementById('navAuth');
  if (!el) return;
  if (SH.user) {
    const dash = SH.user.role === 'landlord'
      ? getRoot()+'pages/landlord.html'
      : getRoot()+'pages/tenant.html';
    el.innerHTML = `
      <span style="font-size:0.85rem;font-weight:600;color:var(--slate)">Hi, ${SH.user.name.split(' ')[0]}</span>
      <a href="${dash}" class="btn btn-sm btn-primary">Dashboard</a>
      <button class="btn btn-sm btn-outline" onclick="logout()">Logout</button>
    `;
  } else {
    el.innerHTML = `
      <button class="btn btn-sm btn-outline" onclick="openModal('loginModal')">Login</button>
      <button class="btn btn-sm btn-green"   onclick="openModal('registerModal')">Register</button>
    `;
  }
}

// ── MODALS ────────────────────────────────
function openModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.add('open'); document.body.style.overflow='hidden'; }
}
function closeModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.remove('open'); document.body.style.overflow=''; }
}
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ── LOGIN FORM ────────────────────────────
function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('li_email').value;
  const pass  = document.getElementById('li_pass').value;
  const role  = document.querySelector('#loginModal .rt-btn.active')?.dataset.role || 'tenant';
  const res = login(email, pass, role);
  if (res.ok) {
    closeModal('loginModal');
    toast('Welcome back, ' + SH.user.name.split(' ')[0] + '! 👋', 'success');
    setTimeout(() => {
      window.location.href = getRoot() + (SH.user.role==='landlord' ? 'pages/landlord.html' : 'pages/tenant.html');
    }, 900);
  } else {
    toast(res.msg, 'error');
  }
}

// ── REGISTER FORM ─────────────────────────
function handleRegister(e) {
  e.preventDefault();
  const role = document.querySelector('#registerModal .rt-btn.active')?.dataset.role || 'tenant';
  const data = {
    name:     document.getElementById('re_name').value,
    email:    document.getElementById('re_email').value,
    password: document.getElementById('re_pass').value,
    phone:    document.getElementById('re_phone').value,
    idType:   document.getElementById('re_idtype').value,
    role,
  };
  if (data.password !== document.getElementById('re_pass2').value) {
    toast('Passwords do not match.', 'error'); return;
  }
  const res = register(data);
  if (res.ok) {
    closeModal('registerModal');
    toast('Account created! Please complete verification.', 'success');
    setTimeout(() => {
      window.location.href = getRoot() + (SH.user.role==='landlord' ? 'pages/landlord.html' : 'pages/tenant.html');
    }, 1000);
  } else {
    toast(res.msg, 'error');
  }
}

// ── ROLE TABS ─────────────────────────────
document.addEventListener('click', e => {
  if (e.target.classList.contains('rt-btn')) {
    const parent = e.target.closest('.role-toggle');
    if (parent) {
      parent.querySelectorAll('.rt-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
    }
  }
});

// ── TOAST ─────────────────────────────────
function toast(msg, type='info') {
  let el = document.getElementById('__toast');
  if (!el) {
    el = document.createElement('div');
    el.id = '__toast'; el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.className = `toast ${type}`;
  setTimeout(() => el.classList.add('show'), 10);
  setTimeout(() => el.classList.remove('show'), 4000);
}

// ── PROPERTY CARD ─────────────────────────
function buildCard(l) {
  const studentBadge = l.student ? `<span class="prop-student">🎓 Student-Friendly</span>` : '';
  return `
  <div class="prop-card fade-up" onclick="viewListing(${l.id})">
    <div class="prop-img">
      <div class="prop-img-bg"></div>
      <span class="prop-img-emoji">${l.emoji}</span>
      <span class="prop-ribbon ${l.status==='available'?'ribbon-green':'ribbon-gray'}">${l.status==='available'?'Available':'Rented'}</span>
    </div>
    <div class="prop-body">
      <div class="prop-type">${l.type}</div>
      <div class="prop-title">${l.title}</div>
      <div class="prop-loc">📍 ${l.neighborhood}, Gaborone</div>
      <div class="prop-feats">
        <span class="pf">🛏 ${l.beds} Bed</span>
        <span class="pf">🚿 ${l.baths} Bath</span>
        <span class="pf">📐 ${l.size}m²</span>
      </div>
      <div class="prop-foot">
        <div class="prop-price">P ${l.rent.toLocaleString()} <sub>/mo</sub></div>
        <div>${studentBadge}</div>
      </div>
    </div>
  </div>`;
}

function viewListing(id) {
  localStorage.setItem('sh_view', id);
  window.location.href = getRoot() + 'pages/listing-detail.html';
}

function renderListingsGrid(containerId, items) {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (!items.length) {
    el.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--slate)"><div style="font-size:3rem;margin-bottom:12px">🏚️</div><h3>No properties found</h3><p>Try different filters</p></div>`;
    return;
  }
  el.innerHTML = items.map(buildCard).join('');
}

// ── SEARCH ────────────────────────────────
function goSearch() {
  const loc  = document.getElementById('s_loc')?.value  || '';
  const type = document.getElementById('s_type')?.value || '';
  const bgt  = document.getElementById('s_bgt')?.value  || '';
  const p = new URLSearchParams({ loc, type, bgt });
  window.location.href = getRoot() + 'pages/listings.html?' + p.toString();
}

// ── NAVBAR SCROLL ─────────────────────────
window.addEventListener('scroll', () => {
  const nb = document.querySelector('.navbar');
  if (nb) nb.classList.toggle('scrolled', window.scrollY > 20);
});

// ── HAMBURGER ─────────────────────────────
function toggleMobileNav() {
  document.getElementById('mobileNav')?.classList.toggle('open');
}

// ── UPLOAD PREVIEW ────────────────────────
document.addEventListener('change', e => {
  if (e.target.type === 'file') {
    const zone = e.target.closest('.upload-zone');
    if (zone && e.target.files[0]) {
      const p = zone.querySelector('p');
      if (p) p.innerHTML = `✅ <strong>${e.target.files[0].name}</strong>`;
    }
  }
});

// ── INIT PAGE ─────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderNavAuth();
  // Featured listings on homepage
  const fg = document.getElementById('featuredGrid');
  if (fg) renderListingsGrid('featuredGrid', SH.listings.filter(l => l.status==='available').slice(0,6));
  // Student listings
  const sg = document.getElementById('studentGrid');
  if (sg) renderListingsGrid('studentGrid', SH.listings.filter(l => l.student && l.status==='available').slice(0,3));
});

// ── EXPOSE GLOBALS ────────────────────────
window.openModal   = openModal;
window.closeModal  = closeModal;
window.handleLogin = handleLogin;
window.handleRegister = handleRegister;
window.goSearch    = goSearch;
window.logout      = logout;
window.viewListing = viewListing;
window.toggleMobileNav = toggleMobileNav;
window.toast       = toast;
window.SH          = SH;
window.save        = save;
window.buildCard   = buildCard;
window.renderListingsGrid = renderListingsGrid;