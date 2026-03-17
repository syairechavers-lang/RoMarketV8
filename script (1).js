/**
 * RoMarket - Premium Account Marketplace
 * Main application logic and state management
 */

// ── INITIALIZATION ──
document.addEventListener('DOMContentLoaded', () => {
  initializeApp();
});

function initializeApp() {
  // Simulate loading time
  setTimeout(() => {
    document.getElementById('loading-screen').classList.add('fade-out');
    document.getElementById('app').classList.add('visible');
    
    // Initialize data
    renderAccounts();
    renderVouchers();
    renderFAQ();
  }, 1500);
}

// ── DATA MANAGEMENT ──
function getAccounts() {
  const data = localStorage.getItem('accounts');
  return data ? JSON.parse(data) : [];
}

function getVouchers() {
  const data = localStorage.getItem('vouchers');
  return data ? JSON.parse(data) : [];
}

function getPassword() {
  return localStorage.getItem('adminPassword') || 'admin123';
}

// ── FAQ DATA ──
const faqs = [
  {
    q: 'Are all accounts verified?',
    a: 'Yes, every account on RoMarket is thoroughly verified and authenticated before being listed. We guarantee 100% legitimacy.'
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept all major payment methods through our Discord server. Join our community and open a support ticket to complete your purchase.'
  },
  {
    q: 'Do you offer refunds?',
    a: 'Refunds are available within 24 hours of purchase if the account does not work as described. Contact our support team for assistance.'
  },
  {
    q: 'How do I receive my account?',
    a: 'After purchase, you will receive account credentials via Discord DM. Our team will guide you through the setup process.'
  },
  {
    q: 'Is it safe to buy accounts here?',
    a: 'Yes, we prioritize security and legitimacy. All transactions are conducted through our verified Discord server with proper verification steps.'
  },
  {
    q: 'Can I resell accounts purchased here?',
    a: 'Account resale is not permitted. Accounts are for personal use only. Violations may result in account termination.'
  }
];

function renderFAQ() {
  const list = document.getElementById('faq-list');
  list.innerHTML = faqs.map((f, i) => `
    <div class="faq-item" id="faq-${i}">
      <button class="faq-question" onclick="toggleFAQ(${i})">
        <span>${f.q}</span>
        <svg class="faq-chevron" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
      </button>
      <div class="faq-answer">${f.a}</div>
    </div>
  `).join('');
}

function toggleFAQ(i) {
  const item = document.getElementById('faq-' + i);
  item.classList.toggle('open');
}

// ── RENDER ACCOUNTS ──
function renderAccounts() {
  const grid = document.getElementById('accounts-grid');
  const q = document.getElementById('search-input').value.toLowerCase();
  let accs = getAccounts();
  if (q) accs = accs.filter(a => a.name.toLowerCase().includes(q));
  document.getElementById('count-accounts').textContent = getAccounts().length;

  if (!accs.length) {
    grid.innerHTML = `<div class="empty-state">
      <div class="empty-icon">🛒</div>
      <p>${q ? 'No accounts match your search.' : 'No accounts listed yet. Check back soon!'}</p>
    </div>`;
    return;
  }

  grid.innerHTML = accs.map((a, i) => `
    <div class="account-card">
      ${a.image
        ? `<img class="account-img" src="${a.image}" alt="${a.name}" />`
        : `<div class="account-img-placeholder"><svg width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="rgba(139,92,246,0.3)" stroke-width="1"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 21V9"/></svg></div>`
      }
      <button class="account-delete" title="Delete" onclick="deleteAccount(${i})">🗑</button>
      <div class="account-info">
        <div class="account-name">${a.name}</div>
        <div class="account-price">$${parseFloat(a.price).toFixed(2)}</div>
        <button class="btn btn-primary btn-full btn-sm" onclick="handleBuy()">Buy Now</button>
      </div>
    </div>
  `).join('');
}

// ── RENDER VOUCHERS ──
function renderVouchers() {
  const grid = document.getElementById('vouchers-grid');
  const vouchers = getVouchers();
  if (!vouchers.length) {
    grid.innerHTML = `<div style="color:var(--muted);font-size:0.9rem;padding:20px 0;">No vouchers yet.</div>`;
    return;
  }
  grid.innerHTML = vouchers.map((v, i) => `
    <div class="voucher-card">
      <img src="${v}" alt="Voucher ${i+1}" />
      <div class="voucher-overlay"></div>
      <div class="voucher-label">Voucher #${i+1}</div>
      <button class="voucher-delete" title="Delete" onclick="deleteVoucher(${i})">🗑</button>
    </div>
  `).join('');
}

// ── BUY HANDLER ──
function handleBuy() {
  if (confirm("This will take you to Discord. Join the server, open a ticket, then wait a couple minutes.")) {
    window.open("https://discord.gg/hsDf45y3w", "_blank");
  }
}

// ── ADMIN MODAL ──
let isLoggedIn = false;

function openAdmin() {
  document.getElementById('admin-modal').classList.add('open');
  if (isLoggedIn) {
    document.getElementById('admin-login').style.display = 'none';
    document.getElementById('admin-dashboard').style.display = 'block';
  } else {
    document.getElementById('admin-login').style.display = 'block';
    document.getElementById('admin-dashboard').style.display = 'none';
  }
}

function closeAdmin() {
  document.getElementById('admin-modal').classList.remove('open');
  document.getElementById('login-msg').innerHTML = '';
  document.getElementById('admin-password-input').value = '';
}

document.getElementById('admin-modal').addEventListener('click', function(e) {
  if (e.target === this) closeAdmin();
});

function doLogin() {
  const val = document.getElementById('admin-password-input').value;
  if (val === getPassword()) {
    isLoggedIn = true;
    document.getElementById('login-msg').innerHTML = '';
    document.getElementById('admin-login').style.display = 'none';
    document.getElementById('admin-dashboard').style.display = 'block';
  } else {
    document.getElementById('login-msg').innerHTML = '<div class="msg msg-error">❌ Wrong password</div>';
    document.getElementById('admin-password-input').value = '';
  }
}

function doLogout() {
  isLoggedIn = false;
  closeAdmin();
}

// ── TABS ──
const tabs = ['add-account', 'add-voucher', 'change-pw', 'manage'];
function switchTab(tab) {
  tabs.forEach(t => {
    document.getElementById('tab-' + t).style.display = t === tab ? 'block' : 'none';
  });
  document.querySelectorAll('.tab-btn').forEach((btn, i) => {
    btn.classList.toggle('active', tabs[i] === tab);
  });
  document.getElementById('dash-msg').innerHTML = '';
}

// ── ADD ACCOUNT ──
function addAccount() {
  const name = document.getElementById('acc-name').value.trim();
  const price = document.getElementById('acc-price').value.trim();
  const file = document.getElementById('acc-image').files[0];
  const msg = document.getElementById('dash-msg');
  if (!name || !price || !file) {
    msg.innerHTML = '<div class="msg msg-error">❌ Please fill all fields</div>';
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const accs = getAccounts();
    accs.push({ name, price: parseFloat(price), image: reader.result });
    localStorage.setItem('accounts', JSON.stringify(accs));
    renderAccounts();
    msg.innerHTML = '<div class="msg msg-success">✅ Account added!</div>';
    document.getElementById('acc-name').value = '';
    document.getElementById('acc-price').value = '';
    document.getElementById('acc-image').value = '';
  };
  reader.readAsDataURL(file);
}

// ── ADD VOUCHER ──
function addVoucher() {
  const file = document.getElementById('voucher-image').files[0];
  const msg = document.getElementById('dash-msg');
  if (!file) {
    msg.innerHTML = '<div class="msg msg-error">❌ Please select an image</div>';
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const vouchers = getVouchers();
    vouchers.push(reader.result);
    localStorage.setItem('vouchers', JSON.stringify(vouchers));
    renderVouchers();
    msg.innerHTML = '<div class="msg msg-success">✅ Voucher uploaded!</div>';
    document.getElementById('voucher-image').value = '';
  };
  reader.readAsDataURL(file);
}

// ── CHANGE PASSWORD ──
function changePassword() {
  const cur = document.getElementById('cur-pw').value;
  const nw = document.getElementById('new-pw').value;
  const conf = document.getElementById('conf-pw').value;
  const msg = document.getElementById('dash-msg');
  if (!cur || !nw || !conf) {
    msg.innerHTML = '<div class="msg msg-error">❌ Please fill all fields</div>';
    return;
  }
  if (cur !== getPassword()) {
    msg.innerHTML = '<div class="msg msg-error">❌ Current password is incorrect</div>';
    return;
  }
  if (nw !== conf) {
    msg.innerHTML = '<div class="msg msg-error">❌ Passwords do not match</div>';
    return;
  }
  if (nw.length < 6) {
    msg.innerHTML = '<div class="msg msg-error">❌ Password must be at least 6 characters</div>';
    return;
  }
  localStorage.setItem('adminPassword', nw);
  msg.innerHTML = '<div class="msg msg-success">✅ Password changed!</div>';
  document.getElementById('cur-pw').value = '';
  document.getElementById('new-pw').value = '';
  document.getElementById('conf-pw').value = '';
}

// ── DELETE ──
function deleteAccount(i) {
  if (!confirm('Delete this account?')) return;
  const accs = getAccounts();
  accs.splice(i, 1);
  localStorage.setItem('accounts', JSON.stringify(accs));
  renderAccounts();
}

function deleteVoucher(i) {
  if (!confirm('Delete this voucher?')) return;
  const vouchers = getVouchers();
  vouchers.splice(i, 1);
  localStorage.setItem('vouchers', JSON.stringify(vouchers));
  renderVouchers();
}

function clearAll(type) {
  if (!confirm(`Delete ALL ${type}? This cannot be undone.`)) return;
  localStorage.removeItem(type);
  if (type === 'accounts') renderAccounts();
  else renderVouchers();
  document.getElementById('dash-msg').innerHTML = `<div class="msg msg-success">✅ All ${type} cleared.</div>`;
}
