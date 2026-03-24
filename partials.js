 /* ══════════════════════════════════════════
   SHARED PARTIALS — nav, footer, modals
   Injected into every page
══════════════════════════════════════════ */

const ROOT = window.location.pathname.includes('/pages/') ? '../' : '';

// ── NAVIGATION ────────────────────────────
function injectNav() {
  const placeholder = document.getElementById('navPlaceholder');
  if (!placeholder) return;
  placeholder.outerHTML = `
<nav class="navbar" id="mainNav">
  <div class="container">
    <a href="${ROOT}index.html" class="nav-brand">
      <div class="logo-icon">🏠</div>
      <span class="brand-text">267<span>Property</span>Finders</span>
    </a>

    <ul class="nav-menu">
      <li class="nav-item">
        <a class="nav-link" href="${ROOT}index.html">Home</a>
      </li>
      <li class="nav-item">
        <span class="nav-link">
          Listings
          <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
        </span>
        <div class="dropdown">
          <a href="${ROOT}pages/listings.html">
            <div class="dd-icon dd-blue" style="font-size:1.2rem;line-height:1;">🏠</div>
            <div>
              <div>All Properties</div>
              <div class="dd-desc">Browse the full catalogue</div>
            </div>
          </a>
          <a href="${ROOT}pages/listings.html?type=Single+Room">
            <div class="dd-icon dd-green" style="font-size:1.2rem;line-height:1;">🛏️</div>
            <div>
              <div>Single Rooms</div>
              <div class="dd-desc">Budget-friendly options</div>
            </div>
          </a>
          <a href="${ROOT}pages/listings.html?type=Studio">
            <div class="dd-icon dd-blue" style="font-size:1.2rem;line-height:1;">🏢</div>
            <div>
              <div>Studios &amp; Bachelor</div>
              <div class="dd-desc">Solo living spaces</div>
            </div>
          </a>
          <a href="${ROOT}pages/listings.html?type=2-Bedroom">
            <div class="dd-icon dd-green" style="font-size:1.2rem;line-height:1;">🏘️</div>
            <div>
              <div>2 &amp; 3 Bedroom</div>
              <div class="dd-desc">Family-sized homes</div>
            </div>
          </a>
        </div>
      </li>
      <li class="nav-item">
        <span class="nav-link">
          For You
          <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
        </span>
        <div class="dropdown">
          <a href="#" onclick="openModal('registerModal');return false;">
            <div class="dd-icon dd-blue">🏢</div>
            <div>
              <div>I'm a Landlord</div>
              <div class="dd-desc">List your property</div>
            </div>
          </a>
          <a href="#" onclick="openModal('registerModal');return false;">
            <div class="dd-icon dd-green">👤</div>
            <div>
              <div>I'm a Tenant</div>
              <div class="dd-desc">Find your home</div>
            </div>
          </a>
          <a href="${ROOT}pages/listings.html?student=1">
            <div class="dd-icon dd-green">🎓</div>
            <div>
              <div>Student Housing</div>
              <div class="dd-desc">Affordable, near campus</div>
            </div>
          </a>
        </div>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="${ROOT}pages/about.html">About Us</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="${ROOT}pages/contact.html">Contact</a>
      </li>
    </ul>

    <div class="nav-actions" id="navAuth">
      <button class="btn btn-sm btn-outline" onclick="openModal('loginModal')">Login</button>
      <button class="btn btn-sm btn-green"   onclick="openModal('registerModal')">Register</button>
    </div>
    <button class="hamburger" onclick="toggleMobileNav()" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
  </div>
</nav>

<!-- MOBILE NAV -->
<div class="mobile-nav" id="mobileNav">
  <div class="mobile-nav-section">Navigation</div>
  <a href="${ROOT}index.html">🏠 Home</a>
  <a href="${ROOT}pages/listings.html">🔍 All Listings</a>
  <a href="${ROOT}pages/listings.html?student=1">🎓 Student Housing</a>
  <a href="${ROOT}pages/about.html">ℹ️ About Us</a>
  <a href="${ROOT}pages/contact.html">✉️ Contact</a>
  <div class="mobile-nav-section" style="margin-top:16px;">Account</div>
  <a href="#" onclick="openModal('loginModal');toggleMobileNav()">🔑 Login</a>
  <a href="#" onclick="openModal('registerModal');toggleMobileNav()">✨ Register</a>
</div>`;
}

// ── FOOTER ────────────────────────────────
function injectFooter() {
  const ph = document.getElementById('footerPlaceholder');
  if (!ph) return;
  ph.outerHTML = `
<footer>
  <div class="container">
    <div class="footer-grid">
      <div>
        <div class="footer-brand-name">267<span>Property</span>Finders</div>
        <p class="footer-brand-desc">Gaborone's trusted rental platform connecting verified landlords with tenants — students, professionals, and families. Safe, simple, and transparent.</p>
        <div class="footer-social">
          <div class="social-ico" title="Facebook">📘</div>
          <div class="social-ico" title="WhatsApp">💬</div>
          <div class="social-ico" title="Instagram">📸</div>
          <div class="social-ico" title="Twitter/X">🐦</div>
        </div>
      </div>
      <div>
        <h4>Browse</h4>
        <ul>
          <li><a href="${ROOT}pages/listings.html">All Listings</a></li>
          <li><a href="${ROOT}pages/listings.html?type=Single+Room">Single Rooms</a></li>
          <li><a href="${ROOT}pages/listings.html?type=Studio">Studio Apartments</a></li>
          <li><a href="${ROOT}pages/listings.html?type=2-Bedroom">2-Bedroom Flats</a></li>
          <li><a href="${ROOT}pages/listings.html?student=1">Student Housing</a></li>
        </ul>
      </div>
      <div>
        <h4>Company</h4>
        <ul>
          <li><a href="${ROOT}pages/about.html">About Us</a></li>
          <li><a href="${ROOT}pages/contact.html">Contact</a></li>
          <li><a href="#">Privacy Policy</a></li>
          <li><a href="#">Terms of Service</a></li>
          <li><a href="#">How It Works</a></li>
        </ul>
      </div>
      <div>
        <h4>Contact Us</h4>
        <div class="footer-contact-item"><span class="ico">📞</span><span>+267 74 087 762</span></div>
        <div class="footer-contact-item"><span class="ico">✉️</span><span>info@267PropertyFinders.co.bw</span></div>
        <div class="footer-contact-item"><span class="ico">📍</span><span>CBD, Gaborone<br>Botswana</span></div>
        <div class="footer-contact-item"><span class="ico">🕐</span><span>Mon–Fri: 8am–6pm<br>Sat: 9am–2pm</span></div>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2025 267PropertyFinders. All rights reserved.</span>
      <span>Made with ❤️ for Gaborone</span>
      <span><a href="#">Privacy</a> · <a href="#">Terms</a> · <a href="${ROOT}pages/contact.html">Support</a></span>
    </div>
  </div>
</footer>`;
}

// ── MODALS ────────────────────────────────
function injectModals() {
  const ph = document.getElementById('modalsPlaceholder');
  if (!ph) return;
  ph.outerHTML = `
<!-- LOGIN MODAL -->
<div class="modal-overlay" id="loginModal">
  <div class="modal">
    <button class="modal-close" onclick="closeModal('loginModal')">✕</button>
    <div class="modal-logo">
      <div class="logo-icon">🏠</div>
      <span class="logo-name">267PropertyFinders</span>
    </div>
    <h2>Welcome back</h2>
    <p class="modal-sub">Login to access your 267PropertyFinders account</p>
    <div class="role-toggle">
      <button class="rt-btn active" data-role="tenant">👤 I'm a Tenant</button>
      <button class="rt-btn" data-role="landlord">🏢 I'm a Landlord</button>
    </div>
    <form onsubmit="handleLogin(event)">
      <div class="form-group">
        <label>Email Address <span class="required-star">*</span></label>
        <input id="li_email" type="email" required placeholder="your@email.com" autocomplete="email">
      </div>
      <div class="form-group">
        <label>Password <span class="required-star">*</span></label>
        <input id="li_pass" type="password" required placeholder="••••••••" autocomplete="current-password">
      </div>
      <button type="submit" class="btn btn-primary btn-full btn-lg" style="margin-top:6px;">Login to My Account →</button>
    </form>
    <div class="form-divider"><span>or</span></div>
    <p class="form-note">No account? <span class="form-link" onclick="closeModal('loginModal');openModal('registerModal')">Create one free →</span></p>
    <div style="margin-top:16px;padding:12px 16px;background:var(--sky-pale);border-radius:var(--radius-sm);font-size:0.78rem;color:var(--sky-deep);">
      <strong>Demo accounts:</strong><br>
      Tenant: tenant@demo.bw / demo1234<br>
      Landlord: landlord@demo.bw / demo1234
    </div>
  </div>
</div>

<!-- REGISTER MODAL -->
<div class="modal-overlay" id="registerModal">
  <div class="modal">
    <button class="modal-close" onclick="closeModal('registerModal')">✕</button>
    <div class="modal-logo">
      <div class="logo-icon">🏠</div>
      <span class="logo-name">267PropertyFinders</span>
    </div>
    <h2>Create account</h2>
    <p class="modal-sub">Join thousands of Batswana finding safe homes</p>
    <div class="role-toggle">
      <button class="rt-btn active" data-role="tenant">👤 I'm a Tenant</button>
      <button class="rt-btn" data-role="landlord">🏢 I'm a Landlord</button>
    </div>
    <form onsubmit="handleRegister(event)">
      <div class="form-row">
        <div class="form-group">
          <label>Full Name <span class="required-star">*</span></label>
          <input id="re_name" type="text" required placeholder="Bontle Dithebe">
        </div>
        <div class="form-group">
          <label>Phone Number <span class="required-star">*</span></label>
          <input id="re_phone" type="tel" required placeholder="+267 71 000 000">
        </div>
      </div>
      <div class="form-group">
        <label>Email Address <span class="required-star">*</span></label>
        <input id="re_email" type="email" required placeholder="your@email.com">
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Password <span class="required-star">*</span></label>
          <input id="re_pass" type="password" required placeholder="Min 8 characters" minlength="8">
        </div>
        <div class="form-group">
          <label>Confirm Password <span class="required-star">*</span></label>
          <input id="re_pass2" type="password" required placeholder="Repeat password">
        </div>
      </div>
      <div class="form-group">
        <label>ID Document Type <span class="required-star">*</span></label>
        <select id="re_idtype">
          <option value="omang">Omang (National ID Card)</option>
          <option value="passport">Passport</option>
        </select>
      </div>

      <p style="font-size:0.8rem;font-weight:700;color:var(--ink);margin-bottom:12px;">🪪 Identity Verification Documents</p>
      <div class="form-row">
        <div class="form-group">
          <label>Front of Omang / Passport</label>
          <label class="upload-zone">
            <div class="uz-icon">📷</div>
            <p>Upload front side</p>
            <span>JPG / PNG / PDF</span>
            <input type="file" accept="image/*,application/pdf">
          </label>
        </div>
        <div class="form-group">
          <label>Back of Omang / Passport</label>
          <label class="upload-zone">
            <div class="uz-icon">📷</div>
            <p>Upload back side</p>
            <span>JPG / PNG / PDF</span>
            <input type="file" accept="image/*,application/pdf">
          </label>
        </div>
      </div>
      <div class="form-group">
        <label>Proof of Employment / Student Card <span style="font-weight:400;color:var(--slate)">(optional)</span></label>
        <label class="upload-zone">
          <div class="uz-icon">📄</div>
          <p>Payslip, employer letter, or student ID — speeds up verification</p>
          <span>JPG / PNG / PDF</span>
          <input type="file" accept="image/*,application/pdf">
        </label>
      </div>

      <button type="submit" class="btn btn-green btn-full btn-lg" style="margin-top:8px;">Create My Account →</button>
    </form>
    <p class="form-note">Already registered? <span class="form-link" onclick="closeModal('registerModal');openModal('loginModal')">Login here →</span></p>
  </div>
</div>`;
}

// ── BOOT ──────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  injectNav();
  injectFooter();
  injectModals();
  renderNavAuth();
  // re-init features that depend on DOM
  window.dispatchEvent(new Event('partialsReady'));
});