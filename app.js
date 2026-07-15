// ── Service Data (with real Unsplash images) ──
const services = {
  "most-booked": [
    { name: "Foam-jet AC service",                        rating: "4.76", reviews: "2.8M",  price: "₹599",   img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80" },
    { name: "AC repair",                                  rating: "4.73", reviews: "838K",  price: "₹299",   img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&q=80" },
    { name: "Intense cleaning (2 bathrooms)",             rating: "4.80", reviews: "6.3M",  price: "₹918",   oldPrice: "₹998", discount: "", img: "https://images.unsplash.com/photo-1527515637462-cff94aca208c?w=400&q=80" },
    { name: "Roll-on waxing (Full arms, legs & underarms)", rating: "4.86", reviews: "216K", price: "₹899",  img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&q=80" },
    { name: "Spatula waxing (Full arms, legs & underarms)", rating: "4.85", reviews: "184K", price: "₹699",  img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=80" },
    { name: "Haircut for men",                            rating: "4.86", reviews: "477K",  price: "₹259",   img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&q=80" },
    { name: "Fan repair",                                 rating: "4.80", reviews: "166K",  price: "₹149",   img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80" },
    { name: "Foam-jet service (2 ACs)",                   rating: "4.76", reviews: "2.8M",  price: "₹1,098", oldPrice: "₹1,198", img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80" },
    { name: "Decor installation",                         rating: "4.84", reviews: "147K",  price: "₹79",    img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80" },
    { name: "Electrician consultation",                   rating: "4.74", reviews: "150K",  price: "₹49",    img: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&q=80" },
  ],
  "cleaning": [
    { name: "Intense cleaning (2 bathrooms)",             rating: "4.80", reviews: "6.3M",  price: "₹918",   oldPrice: "₹998",   img: "https://images.unsplash.com/photo-1527515637462-cff94aca208c?w=400&q=80" },
    { name: "Intense cleaning (3 bathrooms)",             rating: "4.80", reviews: "6.3M",  price: "₹1,347", oldPrice: "₹1,497", img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&q=80" },
    { name: "Fridge cleaning",                            rating: "4.83", reviews: "156K",  price: "₹399",   img: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400&q=80" },
    { name: "Bed bugs control",                           rating: "4.77", reviews: "37K",   price: "₹1,899", img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80" },
    { name: "Chimney cleaning",                           rating: "4.84", reviews: "222K",  price: "₹399",   img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80" },
    { name: "Dining table & chairs cleaning",             rating: "4.84", reviews: "10K",   price: "₹499",   img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80" },
  ],
  "appliance": [
    { name: "Foam-jet AC service",                        rating: "4.76", reviews: "2.8M",  price: "₹599",   img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80" },
    { name: "AC repair",                                  rating: "4.73", reviews: "838K",  price: "₹299",   img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&q=80" },
    { name: "Foam-jet service (2 ACs)",                   rating: "4.76", reviews: "2.8M",  price: "₹1,098", oldPrice: "₹1,198", img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80" },
    { name: "TV check-up",                                rating: "4.77", reviews: "173K",  price: "₹249",   img: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&q=80" },
    { name: "Water Purifier / RO Service & Repair",       rating: "4.80", reviews: "288K",  price: "₹299",   img: "https://images.unsplash.com/photo-1564540583246-934409427776?w=400&q=80" },
    { name: "Microwave check-up",                         rating: "4.82", reviews: "136K",  price: "₹199",   img: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=400&q=80" },
    { name: "Geyser check-up",                            rating: "4.72", reviews: "133K",  price: "₹249",   img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80" },
    { name: "Washing machine installation",               rating: "4.81", reviews: "48K",   price: "₹399",   img: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=400&q=80" },
    { name: "Gas refill & check-up",                      rating: "4.77", reviews: "113K",  price: "₹2,800", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80" },
    { name: "AC uninstallation",                          rating: "4.80", reviews: "138K",  price: "₹649",   img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&q=80" },
  ],
  "home-repair": [
    { name: "Fan repair",                                 rating: "4.80", reviews: "166K",  price: "₹149",   img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80" },
    { name: "Decor installation",                         rating: "4.84", reviews: "147K",  price: "₹79",    img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80" },
    { name: "Electrician consultation",                   rating: "4.74", reviews: "150K",  price: "₹49",    img: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&q=80" },
    { name: "Plumber consultation",                       rating: "4.73", reviews: "178K",  price: "₹49",    img: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400&q=80" },
    { name: "Door lock repair & installation",            rating: "4.79", reviews: "130K",  price: "₹129",   img: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&q=80" },
    { name: "Switchboard repair & replacement",           rating: "4.83", reviews: "86K",   price: "₹99",    img: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&q=80" },
    { name: "Tubelight repair & Installation",            rating: "4.85", reviews: "111K",  price: "₹99",    img: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80" },
    { name: "Cupboard repair",                            rating: "4.79", reviews: "97K",   price: "₹89",    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80" },
    { name: "Flush tank repair",                          rating: "4.76", reviews: "143K",  price: "₹149",   img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80" },
    { name: "Pull out drawer repair/replacement",         rating: "4.76", reviews: "53K",   price: "₹129",   img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80" },
  ],
  "massage": [
    { name: "Quick comfort therapy",                      rating: "4.81", reviews: "20K",   price: "₹999",   oldPrice: "₹1,199", discount: "17% OFF", img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&q=80" },
    { name: "Foot massage",                               rating: "4.86", reviews: "42K",   price: "₹569",   img: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=400&q=80" },
    { name: "Massage top-up (15 mins)",                   rating: "4.85", reviews: "13K",   price: "₹199",   img: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=400&q=80" },
    { name: "Head, neck & shoulder massage",              rating: "4.86", reviews: "43K",   price: "₹669",   img: "https://images.unsplash.com/photo-1560750133-c9b35e2e0d62?w=400&q=80" },
    { name: "Leg relief massage",                         rating: "4.85", reviews: "14K",   price: "₹919",   img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&q=80" },
    { name: "Head massage",                               rating: "4.85", reviews: "10K",   price: "₹359",   img: "https://images.unsplash.com/photo-1560750133-c9b35e2e0d62?w=400&q=80" },
    { name: "Hot bed",                                    rating: "4.83", reviews: "6K",    price: "₹49",    img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80" },
  ],
  "salon-men": [
    { name: "Haircut for men",                            rating: "4.86", reviews: "477K",  price: "₹259",   img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&q=80" },
    { name: "Haircut for boys",                           rating: "4.84", reviews: "108K",  price: "₹259",   img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&q=80" },
    { name: "Head, neck & shoulder massage",              rating: "4.81", reviews: "55K",   price: "₹349",   img: "https://images.unsplash.com/photo-1560750133-c9b35e2e0d62?w=400&q=80" },
    { name: "Brightening lemon deep cleanse pedicure",    rating: "4.79", reviews: "28K",   price: "₹849",   img: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=400&q=80" },
    { name: "Brightening lemon express pedicure",         rating: "4.77", reviews: "25K",   price: "₹649",   img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&q=80" },
  ]
};

// ── Render service cards ──
function renderCards(sectionId, items) {
  const grid = document.getElementById(sectionId);
  if (!grid) return;

  grid.innerHTML = items.map(item => {
    const inCart = cartHasItem(item.name);
    return `
    <div class="service-card">
      <div class="card-img">
        ${item.discount ? `<span class="discount-badge">${item.discount}</span>` : ''}
        <img src="${item.img}" alt="${item.name}"
             onerror="this.style.display='none';this.parentElement.style.background='#f0f0f0'" />
      </div>
      <div class="card-body">
        <div class="card-name">${item.name}</div>
        <div class="card-rating">
          <span class="star">★</span>
          <span>${item.rating}</span>
          <span style="color:#ccc">•</span>
          <span>${item.reviews}</span>
        </div>
        <div class="card-price">
          <span class="price-current">${item.price}</span>
          ${item.oldPrice ? `<span class="price-old">${item.oldPrice}</span>` : ''}
        </div>
        <button class="card-add-btn${inCart ? ' in-cart' : ''}"
          onclick="handleBook(this, '${item.name.replace(/'/g, "\\'")}', '${item.price}')">
          ${inCart ? '✓ Added' : 'Book'}
        </button>
      </div>
    </div>
  `}).join('');
}

// ── Handle booking click ──
function handleBook(btn, name, price) {
  addToCart(name, price);
  btn.textContent = '✓ Added';
  btn.classList.add('in-cart');
  updateCartUI();
  showToast(`🛒 ${name} added to cart`);
}

// ── Initialize all sections ──
Object.entries(services).forEach(([id, items]) => renderCards(id, items));

// ── Sticky nav shadow enhancement ──
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 10) {
    navbar.style.boxShadow = '0 2px 16px rgba(0,0,0,.12)';
  } else {
    navbar.style.boxShadow = '0 1px 8px rgba(0,0,0,.06)';
  }
});

// ── Live Location Detection ──
async function requestLocation() {
  const btn = document.getElementById('locationBtn');
  const text = document.getElementById('locationText');
  const loader = document.getElementById('locationLoader');

  if (!navigator.geolocation) {
    showLocationToast('❌ Geolocation is not supported by your browser.');
    return;
  }

  // Show loading state
  text.style.opacity = '0.4';
  loader.style.display = 'inline';
  btn.style.pointerEvents = 'none';

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const { latitude, longitude } = position.coords;
      try {
        // Reverse geocode using Open Street Map (no API key needed)
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
        );
        const data = await res.json();

        const city =
          data.address.city ||
          data.address.town ||
          data.address.village ||
          data.address.county ||
          data.address.state_district ||
          'Your Location';

        text.textContent = city;
        showLocationToast(`📍 Location set to ${city}`);
      } catch (err) {
        text.textContent = 'Location found';
        showLocationToast('📍 Location detected (city name unavailable)');
      } finally {
        resetLocationBtn();
      }
    },
    (error) => {
      const messages = {
        1: '❌ Location permission denied. Please allow access in your browser settings.',
        2: '❌ Location unavailable. Try again.',
        3: '❌ Location request timed out.',
      };
      showLocationToast(messages[error.code] || '❌ Could not get location.');
      resetLocationBtn();
    },
    { timeout: 10000, enableHighAccuracy: true }
  );
}

function resetLocationBtn() {
  const btn = document.getElementById('locationBtn');
  const text = document.getElementById('locationText');
  const loader = document.getElementById('locationLoader');
  text.style.opacity = '1';
  loader.style.display = 'none';
  btn.style.pointerEvents = 'auto';
}

function showLocationToast(msg) {
  // Remove existing toast
  const old = document.getElementById('location-toast');
  if (old) old.remove();

  const toast = document.createElement('div');
  toast.id = 'location-toast';
  toast.textContent = msg;
  toast.style.cssText = `
    position: fixed;
    bottom: 28px;
    left: 50%;
    transform: translateX(-50%);
    background: #1a1a1a;
    color: #fff;
    padding: 12px 24px;
    border-radius: 50px;
    font-size: 14px;
    font-weight: 500;
    z-index: 9999;
    box-shadow: 0 4px 20px rgba(0,0,0,.3);
    animation: slideUp .3s ease;
    white-space: nowrap;
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

// Inject toast animation keyframe
const style = document.createElement('style');
style.textContent = `@keyframes slideUp { from { opacity:0; transform:translateX(-50%) translateY(16px); } to { opacity:1; transform:translateX(-50%) translateY(0); } }`;
document.head.appendChild(style);


const searchInput = document.querySelector('.search-bar input');
const searchBtn = document.querySelector('.search-bar button');

searchBtn.addEventListener('click', () => {
  const query = searchInput.value.trim();
  if (query) {
    alert(`Searching for: "${query}"\n\nIn a full implementation, this would navigate to search results.`);
  }
});

searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') searchBtn.click();
});

// ══════════════════════════════════════
//  AUTH SYSTEM
// ══════════════════════════════════════

let currentUser = null;
let otpCountdownTimer = null;
let generatedOTP = null;

// ── Open / Close modal ──
function openAuth() {
  document.getElementById('authOverlay').classList.add('open');
  showScreen('screenChoose');
  document.body.style.overflow = 'hidden';
}

function closeAuth() {
  document.getElementById('authOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

function handleOverlayClick(e) {
  if (e.target === document.getElementById('authOverlay')) closeAuth();
}

// ── Screen navigation ──
function showScreen(id) {
  document.querySelectorAll('.auth-screen').forEach(s => s.style.display = 'none');
  document.getElementById(id).style.display = 'block';

  // Update step dots
  const step2Screens = ['screenOTP', 'screenSuccess'];
  document.getElementById('step1Dot').classList.toggle('active', !step2Screens.includes(id));
  document.getElementById('step2Dot').classList.toggle('active', step2Screens.includes(id));
}

// ── Tab switch (Login / Signup) ──
function switchTab(tab) {
  document.getElementById('tabLogin').classList.toggle('active', tab === 'login');
  document.getElementById('tabSignup').classList.toggle('active', tab === 'signup');
  document.getElementById('formLogin').style.display  = tab === 'login'  ? 'block' : 'none';
  document.getElementById('formSignup').style.display = tab === 'signup' ? 'block' : 'none';
  clearErr('emailLoginError');
  clearErr('emailSignupError');
}

// ── Phone validation ──
function validatePhone() {
  const val = document.getElementById('phoneInput').value.replace(/\D/g, '');
  document.getElementById('sendOtpBtn').disabled = val.length !== 10;
  clearErr('phoneError');
}

// ── Send OTP ──
function sendOTP() {
  const phone = document.getElementById('phoneInput').value.replace(/\D/g, '');
  if (phone.length !== 10) {
    document.getElementById('phoneError').textContent = 'Enter a valid 10-digit number.';
    return;
  }

  // Simulate OTP (in real app → call backend)
  generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();
  console.log(`[DEV] OTP for +91${phone}: ${generatedOTP}`); // visible in browser console

  document.getElementById('otpPhone').textContent = `+91 ${phone}`;
  showScreen('screenOTP');
  startOtpCountdown();

  // Clear OTP boxes
  document.querySelectorAll('.otp-box').forEach(b => { b.value = ''; b.classList.remove('filled'); });
  document.querySelectorAll('.otp-box')[0].focus();

  showToast(`OTP sent to +91 ${phone} (check browser console for demo OTP)`);
}

// ── OTP box inputs ──
function otpInput(el, idx) {
  el.value = el.value.replace(/\D/g, '');
  if (el.value) {
    el.classList.add('filled');
    const boxes = document.querySelectorAll('.otp-box');
    if (idx < 5) boxes[idx + 1].focus();
  } else {
    el.classList.remove('filled');
  }
  clearErr('otpError');
}

function otpBack(el, e) {
  if (e.key === 'Backspace' && !el.value) {
    const boxes = document.querySelectorAll('.otp-box');
    const idx = Array.from(boxes).indexOf(el);
    if (idx > 0) boxes[idx - 1].focus();
  }
}

// ── Verify OTP ──
function verifyOTP() {
  const entered = Array.from(document.querySelectorAll('.otp-box')).map(b => b.value).join('');
  if (entered.length < 6) {
    document.getElementById('otpError').textContent = 'Please enter all 6 digits.';
    return;
  }
  if (entered !== generatedOTP) {
    document.getElementById('otpError').textContent = 'Invalid OTP. Try again.';
    document.querySelectorAll('.otp-box').forEach(b => b.style.borderColor = '#e53935');
    setTimeout(() => document.querySelectorAll('.otp-box').forEach(b => b.style.borderColor = ''), 1500);
    return;
  }

  const phone = document.getElementById('phoneInput').value;
  finishLogin({ name: 'User', email: `+91 ${phone}`, initials: 'U' });
}

// ── OTP countdown ──
function startOtpCountdown() {
  clearInterval(otpCountdownTimer);
  let sec = 30;
  document.getElementById('countdown').textContent = sec;
  document.getElementById('resendTimer').style.display = 'inline';
  document.getElementById('resendBtn').style.display = 'none';

  otpCountdownTimer = setInterval(() => {
    sec--;
    document.getElementById('countdown').textContent = sec;
    if (sec <= 0) {
      clearInterval(otpCountdownTimer);
      document.getElementById('resendTimer').style.display = 'none';
      document.getElementById('resendBtn').style.display = 'inline';
    }
  }, 1000);
}

function resendOTP() {
  generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();
  const phone = document.getElementById('phoneInput').value.replace(/\D/g, '');
  console.log(`[DEV] Resent OTP for +91${phone}: ${generatedOTP}`);
  showToast('OTP resent! (check browser console)');
  startOtpCountdown();
}

// ── Google login (simulated) ──
function loginWithGoogle() {
  showToast('⏳ Connecting to Google…');
  setTimeout(() => {
    finishLogin({ name: 'Google User', email: 'googleuser@gmail.com', initials: 'G' });
  }, 1200);
}

// ── Email login ──
function loginWithEmail() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass  = document.getElementById('loginPassword').value;
  const errEl = document.getElementById('emailLoginError');

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errEl.textContent = 'Enter a valid email address.'; return;
  }
  if (!pass || pass.length < 6) {
    errEl.textContent = 'Password must be at least 6 characters.'; return;
  }

  // Simulate auth (in real app → API call)
  const initials = email.charAt(0).toUpperCase();
  finishLogin({ name: email.split('@')[0], email, initials });
}

// ── Email signup ──
function signupWithEmail() {
  const name  = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const pass  = document.getElementById('signupPassword').value;
  const errEl = document.getElementById('emailSignupError');

  if (!name) { errEl.textContent = 'Please enter your name.'; return; }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errEl.textContent = 'Enter a valid email address.'; return;
  }
  if (!pass || pass.length < 6) {
    errEl.textContent = 'Password must be at least 6 characters.'; return;
  }

  const initials = name.charAt(0).toUpperCase();
  finishLogin({ name, email, initials, isNew: true });
}

// ── Forgot password ──
function sendResetLink() {
  const email = document.getElementById('forgotEmail').value.trim();
  const errEl = document.getElementById('forgotError');

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errEl.textContent = 'Enter a valid email address.'; return;
  }

  document.getElementById('forgotError').style.color = '#4caf50';
  errEl.textContent = `✓ Reset link sent to ${email}`;
  setTimeout(() => { closeAuth(); errEl.textContent = ''; errEl.style.color = ''; }, 2000);
}

// ── Finish login: update UI ──
function finishLogin(user) {
  currentUser = user;

  // Success screen
  document.getElementById('successMsg').textContent =
    user.isNew ? `Account created! Welcome, ${user.name} 🎉` : `Welcome back, ${user.name}! 👋`;
  showScreen('screenSuccess');

  // Update navbar
  document.getElementById('openAuthBtn').style.display = 'none';
  const profileMenu = document.getElementById('profileMenu');
  profileMenu.style.display = 'block';
  document.getElementById('profileAvatar').textContent = user.initials;
  document.getElementById('profileAvatarLg').textContent = user.initials;
  document.getElementById('profileName').textContent = user.name;
  document.getElementById('profileEmail').textContent = user.email;

  setTimeout(closeAuth, 2000);
}

// ── Logout ──
function logout() {
  currentUser = null;
  document.getElementById('openAuthBtn').style.display = 'block';
  document.getElementById('profileMenu').style.display = 'none';
  document.getElementById('profileDropdown').style.display = 'none';
  showToast('👋 You have been logged out.');
}

// ── Profile dropdown toggle ──
function toggleProfileDropdown() {
  const dd = document.getElementById('profileDropdown');
  dd.style.display = dd.style.display === 'none' ? 'block' : 'none';
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
  const menu = document.getElementById('profileMenu');
  if (menu && !menu.contains(e.target)) {
    document.getElementById('profileDropdown').style.display = 'none';
  }
});

// ── Toggle password visibility ──
function togglePass(inputId, btn) {
  const input = document.getElementById(inputId);
  const isPass = input.type === 'password';
  input.type = isPass ? 'text' : 'password';
  btn.textContent = isPass ? '🙈' : '👁';
}

// ── Utility: clear error ──
function clearErr(id) {
  const el = document.getElementById(id);
  if (el) el.textContent = '';
}

// ── Utility: toast notification ──
function showToast(msg) {
  const old = document.getElementById('location-toast');
  if (old) old.remove();

  const toast = document.createElement('div');
  toast.id = 'location-toast';
  toast.textContent = msg;
  toast.style.cssText = `
    position:fixed; bottom:28px; left:50%; transform:translateX(-50%);
    background:#1a1a1a; color:#fff; padding:12px 24px; border-radius:50px;
    font-size:14px; font-weight:500; z-index:9999;
    box-shadow:0 4px 20px rgba(0,0,0,.3); white-space:nowrap;
    animation:slideUp .3s ease;
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}


// ══════════════════════════════════════
//  CART SYSTEM
// ══════════════════════════════════════

function getCart() {
  try { return JSON.parse(localStorage.getItem('serviceCart')) || []; }
  catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem('serviceCart', JSON.stringify(cart));
}

function cartHasItem(name) {
  return getCart().some(i => i.name === name);
}

function parsePriceNum(priceStr) {
  return parseInt(priceStr.replace(/[^\d]/g, ''), 10) || 0;
}

function addToCart(name, price) {
  const cart = getCart();
  if (cart.some(i => i.name === name)) return; // already in cart
  cart.push({
    id: Math.random().toString(36).slice(2, 10),
    name,
    price,
    priceNum: parsePriceNum(price)
  });
  saveCart(cart);
}

function removeFromCart(id) {
  saveCart(getCart().filter(i => i.id !== id));
  updateCartUI();
  refreshAllCards();
}

function updateCartUI() {
  const cart = getCart();
  const count = cart.length;

  // Badge
  const badge = document.getElementById('cartBadge');
  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }

  // Cart items list
  const list = document.getElementById('cartItemsList');
  if (!list) return;

  if (count === 0) {
    list.innerHTML = `
      <div class="cart-empty">
        <div style="font-size:48px;margin-bottom:12px">🛒</div>
        <p>Your cart is empty</p>
        <span>Add services to get started</span>
      </div>`;
    document.getElementById('cartFooter').style.display = 'none';
    return;
  }

  document.getElementById('cartFooter').style.display = 'block';
  list.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${item.price}</div>
      </div>
      <button class="cart-remove-btn" onclick="removeFromCart('${item.id}')" title="Remove">✕</button>
    </div>
  `).join('');

  // Totals
  const subtotal = cart.reduce((s, i) => s + i.priceNum, 0);
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + tax;

  document.getElementById('cartSubtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
  document.getElementById('cartTax').textContent      = `₹${tax.toLocaleString('en-IN')}`;
  document.getElementById('cartTotal').textContent    = `₹${total.toLocaleString('en-IN')}`;
}

function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  updateCartUI();
}

function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

function refreshAllCards() {
  Object.entries(services).forEach(([id, items]) => renderCards(id, items));
}

// ══════════════════════════════════════
//  BOOKING MODAL
// ══════════════════════════════════════

let bookingData = {};

function openBookingModal() {
  const cart = getCart();
  if (cart.length === 0) {
    showToast('Your cart is empty. Add services first!');
    return;
  }
  closeCart();
  bookingData = { services: cart };
  showBookingStep(1);
  document.getElementById('bookingOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  buildDatePills();
}

function closeBookingModal() {
  document.getElementById('bookingOverlay').classList.remove('open');
  document.body.style.overflow = '';
  bookingData = {};
}

function handleBookingOverlayClick(e) {
  if (e.target === document.getElementById('bookingOverlay')) closeBookingModal();
}

function showBookingStep(n) {
  bookingData.step = n;
  [1,2,3,4,5].forEach(i => {
    const el = document.getElementById(`bStep${i}`);
    if (el) el.style.display = i === n ? 'block' : 'none';
  });
  // Update step indicators (only 4 dots)
  document.querySelectorAll('.bstep-dot').forEach((dot, idx) => {
    dot.classList.toggle('active', idx < Math.min(n, 4));
    dot.classList.toggle('completed', idx < Math.min(n, 4) - 1);
  });
}

// ── Step 1: Date picker ──
function buildDatePills() {
  const container = document.getElementById('datePills');
  if (!container) return;
  container.innerHTML = '';
  const today = new Date();
  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const pill = document.createElement('button');
    pill.className = 'date-pill' + (i === 0 ? ' selected' : '');
    pill.dataset.date = d.toISOString().split('T')[0];
    pill.dataset.label = `${days[d.getDay()]}, ${months[d.getMonth()]} ${d.getDate()}`;
    pill.innerHTML = `<span class="pill-day">${i === 0 ? 'Today' : days[d.getDay()]}</span>
                      <span class="pill-num">${d.getDate()}</span>
                      <span class="pill-mon">${months[d.getMonth()]}</span>`;
    pill.onclick = () => selectDate(pill);
    container.appendChild(pill);
  }
  // Pre-select today
  const first = container.querySelector('.date-pill');
  if (first) selectDate(first);
}

function selectDate(pill) {
  document.querySelectorAll('.date-pill').forEach(p => p.classList.remove('selected'));
  pill.classList.add('selected');
  bookingData.date = pill.dataset.date;
  bookingData.dateLabel = pill.dataset.label;
}

function goToStep2() {
  if (!bookingData.date) {
    showToast('Please select a date');
    return;
  }
  showBookingStep(2);
  buildTimeSlots();
}

// ── Step 2: Time slots ──
const timeSlots = {
  Morning:   ['8:00 AM','9:00 AM','10:00 AM','11:00 AM'],
  Afternoon: ['12:00 PM','1:00 PM','2:00 PM','3:00 PM'],
  Evening:   ['4:00 PM','5:00 PM','6:00 PM','7:00 PM']
};

function buildTimeSlots() {
  const container = document.getElementById('timeSlotsContainer');
  if (!container) return;
  container.innerHTML = Object.entries(timeSlots).map(([period, slots]) => `
    <div class="time-period">
      <div class="time-period-label">${period}</div>
      <div class="time-slots-row">
        ${slots.map(slot => `
          <button class="time-slot-btn" onclick="selectTime(this, '${slot}')">${slot}</button>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function selectTime(btn, time) {
  document.querySelectorAll('.time-slot-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  bookingData.time = time;
}

function goToStep3() {
  if (!bookingData.time) {
    showToast('Please select a time slot');
    return;
  }
  showBookingStep(3);
}

// ── Step 3: Address form ──
function goToStep4() {
  const name    = document.getElementById('bName').value.trim();
  const phone   = document.getElementById('bPhone').value.trim();
  const addr1   = document.getElementById('bAddr1').value.trim();
  const city    = document.getElementById('bCity').value.trim();
  const pincode = document.getElementById('bPincode').value.trim();

  if (!name || !phone || !addr1 || !city || !pincode) {
    showToast('Please fill in all required fields');
    return;
  }
  if (!/^\d{10}$/.test(phone)) {
    showToast('Please enter a valid 10-digit phone number');
    return;
  }
  if (!/^\d{6}$/.test(pincode)) {
    showToast('Please enter a valid 6-digit pincode');
    return;
  }

  const addr2 = document.getElementById('bAddr2').value.trim();
  bookingData.name    = name;
  bookingData.phone   = phone;
  bookingData.address = [addr1, addr2, city, pincode].filter(Boolean).join(', ');
  bookingData.city    = city;

  // Build order summary
  buildOrderSummary();
  showBookingStep(4);
}

// ── Step 4: Order summary ──
function buildOrderSummary() {
  const services = bookingData.services || [];
  const subtotal  = services.reduce((s, i) => s + i.priceNum, 0);
  const tax       = Math.round(subtotal * 0.18);
  const total     = subtotal + tax;

  bookingData.subtotal = subtotal;
  bookingData.tax      = tax;
  bookingData.total    = total;

  const listEl = document.getElementById('summaryServicesList');
  if (listEl) {
    listEl.innerHTML = services.map(s => `
      <div class="summary-service-row">
        <span>${s.name}</span>
        <span>${s.price}</span>
      </div>
    `).join('');
  }

  const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setText('summaryDate',     bookingData.dateLabel || '');
  setText('summaryTime',     bookingData.time || '');
  setText('summaryAddress',  bookingData.address || '');
  setText('summarySubtotal', `₹${subtotal.toLocaleString('en-IN')}`);
  setText('summaryTax',      `₹${tax.toLocaleString('en-IN')}`);
  setText('summaryTotal',    `₹${total.toLocaleString('en-IN')}`);
}

// ── Confirm booking ──
async function confirmBooking() {
  const id = generateBookingId();
  const booking = {
    id,
    services:      bookingData.services,
    date:          bookingData.date,
    dateLabel:     bookingData.dateLabel,
    time:          bookingData.time,
    name:          bookingData.name,
    phone:         bookingData.phone,
    customerEmail: currentUser ? currentUser.email : '',
    address:       bookingData.address,
    subtotal:      bookingData.subtotal,
    tax:           bookingData.tax,
    total:         bookingData.total,
    status:        'Confirmed',
    createdAt:     new Date().toISOString()
  };

  // Save to localStorage (for My Bookings page)
  const bookings = getBookings();
  bookings.unshift(booking);
  localStorage.setItem('serviceBookings', JSON.stringify(bookings));

  // Save to server (so admin can see ALL bookings)
  try {
    await fetch('/api/bookings', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(booking)
    });
  } catch(e) {
    console.warn('Could not sync booking to server:', e);
  }

  // Clear cart
  saveCart([]);
  refreshAllCards();
  updateCartUI();

  // Show success screen
  document.getElementById('bookingSuccessId').textContent = id;
  document.getElementById('bookingSuccessTotal').textContent = `₹${booking.total.toLocaleString('en-IN')}`;
  showBookingStep(5);
}

function generateBookingId() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let id = 'BK';
  for (let i = 0; i < 6; i++) id += chars[Math.floor(Math.random() * chars.length)];
  return id;
}

function getBookings() {
  try { return JSON.parse(localStorage.getItem('serviceBookings')) || []; }
  catch { return []; }
}

// ══════════════════════════════════════
//  DOM READY — init cart UI
// ══════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  updateCartUI();
});
// Also run immediately in case DOMContentLoaded already fired
if (document.readyState !== 'loading') updateCartUI();


// ══════════════════════════════════════
//  WELCOME / ONBOARDING GATE
// ══════════════════════════════════════

function initWelcomeGate() {
  // Check if user already registered/logged in (persisted in sessionStorage for this visit)
  const saved = sessionStorage.getItem('welcomeUser');
  if (saved) {
    try {
      const user = JSON.parse(saved);
      applyWelcomeUser(user, false);   // restore navbar silently
      return;                          // don't show gate again
    } catch(e) {}
  }
  // Show gate
  document.getElementById('welcomeOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function switchWelcomeTab(tab) {
  const isSignup = tab === 'signup';
  document.getElementById('wtabSignup').classList.toggle('active', isSignup);
  document.getElementById('wtabLogin').classList.toggle('active', !isSignup);
  document.getElementById('welcomeSignupForm').style.display = isSignup ? 'block' : 'none';
  document.getElementById('welcomeLoginForm').style.display  = isSignup ? 'none'  : 'block';
  document.getElementById('welcomeTitle').textContent = isSignup ? 'Create your account' : 'Welcome back!';
  document.getElementById('welcomeSub').textContent   = isSignup
    ? 'Enter a few details to get started'
    : 'Login to continue booking services';
  clearWErr();
}

function clearWErr() {
  const el = document.getElementById('wError');
  if (el) el.textContent = '';
}

function toggleWPass() {
  const inp = document.getElementById('wPass');
  const btn = inp.nextElementSibling;
  inp.type = inp.type === 'password' ? 'text' : 'password';
  btn.textContent = inp.type === 'password' ? '👁' : '🙈';
}

function toggleWLoginPass() {
  const inp = document.getElementById('wLoginPass');
  const btn = inp.nextElementSibling;
  inp.type = inp.type === 'password' ? 'text' : 'password';
  btn.textContent = inp.type === 'password' ? '👁' : '🙈';
}

async function submitWelcomeSignup() {
  const name  = document.getElementById('wName').value.trim();
  const phone = document.getElementById('wPhone').value.trim();
  const email = document.getElementById('wEmail').value.trim();
  const city  = document.getElementById('wCity').value;
  const pass  = document.getElementById('wPass').value;
  const errEl = document.getElementById('wError');

  if (!name)                                     { errEl.textContent = 'Please enter your full name.'; return; }
  if (!/^\d{10}$/.test(phone))                   { errEl.textContent = 'Enter a valid 10-digit mobile number.'; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ errEl.textContent = 'Enter a valid email address.'; return; }
  if (!city)                                     { errEl.textContent = 'Please select your city.'; return; }
  if (!pass || pass.length < 6)                  { errEl.textContent = 'Password must be at least 6 characters.'; return; }

  // Register on server
  try {
    const res  = await fetch('/api/auth/register', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ name, email, password: pass, phone, city })
    });
    const data = await res.json();
    if (!res.ok) {
      // If already registered, nudge to login tab
      if (res.status === 409) {
        errEl.textContent = 'Email already registered. Please login instead.';
        setTimeout(() => switchWelcomeTab('login'), 1800);
      } else {
        errEl.textContent = data.error || 'Registration failed.';
      }
      return;
    }
    closeWelcomeGate({ name, email, phone, city, initials: name.charAt(0).toUpperCase() });
  } catch(e) {
    // Offline / server not running — allow local signup
    closeWelcomeGate({ name, email, phone, city, initials: name.charAt(0).toUpperCase() });
  }
}

async function submitWelcomeLogin() {
  const email = document.getElementById('wLoginEmail').value.trim();
  const pass  = document.getElementById('wLoginPass').value;
  const errEl = document.getElementById('wError');

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ errEl.textContent = 'Enter a valid email address.'; return; }
  if (!pass || pass.length < 6)                  { errEl.textContent = 'Password must be at least 6 characters.'; return; }

  try {
    const res  = await fetch('/api/auth/login', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ email, password: pass })
    });
    const data = await res.json();
    if (!res.ok) { errEl.textContent = data.error || 'Invalid credentials.'; return; }
    const u = data.user;
    closeWelcomeGate({
      name:     u.name,
      email:    u.email,
      phone:    u.phone || '',
      city:     u.city  || '',
      initials: u.name.charAt(0).toUpperCase()
    });
  } catch(e) {
    errEl.textContent = 'Cannot reach server. Check if server is running.';
  }
}

function closeWelcomeGate(user) {
  sessionStorage.setItem('welcomeUser', JSON.stringify(user));
  document.getElementById('welcomeOverlay').classList.remove('open');
  document.body.style.overflow = '';
  applyWelcomeUser(user, true);
}

function applyWelcomeUser(user, showToastMsg) {
  // Pre-fill the main auth system's currentUser
  currentUser = user;

  // Update navbar to show logged-in state
  const openBtn = document.getElementById('openAuthBtn');
  if (openBtn) openBtn.style.display = 'none';

  const profileMenu = document.getElementById('profileMenu');
  if (profileMenu) {
    profileMenu.style.display = 'block';
    document.getElementById('profileAvatar').textContent  = user.initials;
    document.getElementById('profileAvatarLg').textContent = user.initials;
    document.getElementById('profileName').textContent    = user.name;
    document.getElementById('profileEmail').textContent   = user.email;
  }

  // Update location text to user's city if available
  if (user.city) {
    const locEl = document.getElementById('locationText');
    if (locEl) locEl.textContent = user.city;
  }

  if (showToastMsg) showToast(`👋 Welcome, ${user.name}!`);
}

// Kick off on page load
window.addEventListener('DOMContentLoaded', initWelcomeGate);
