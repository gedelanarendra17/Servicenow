const express = require('express');
const fs      = require('fs');
const path    = require('path');
const crypto  = require('crypto');

const app  = express();
const PORT = 3000;
const DB   = path.join(__dirname, 'data', 'bookings.json');
const USERS_DB = path.join(__dirname, 'data', 'users.json');

// ── Ensure data folder exists ──
if (!fs.existsSync(path.join(__dirname, 'data'))) {
  fs.mkdirSync(path.join(__dirname, 'data'));
}
if (!fs.existsSync(DB))       fs.writeFileSync(DB, '[]');
if (!fs.existsSync(USERS_DB)) fs.writeFileSync(USERS_DB, '[]');

app.use(express.json());
app.use(express.static(__dirname));   // serve HTML/CSS/JS files

// ── Helpers ──
function readDB()        { return JSON.parse(fs.readFileSync(DB, 'utf8'));       }
function writeDB(data)   { fs.writeFileSync(DB, JSON.stringify(data, null, 2));  }
function readUsers()     { return JSON.parse(fs.readFileSync(USERS_DB, 'utf8')); }
function writeUsers(u)   { fs.writeFileSync(USERS_DB, JSON.stringify(u, null, 2)); }
function hashPwd(p)      { return crypto.createHash('sha256').update(p).digest('hex'); }

// ══════════════════════════════════════
//  BOOKING ROUTES
// ══════════════════════════════════════

// Save a new booking (called from frontend after confirm)
app.post('/api/bookings', (req, res) => {
  const booking = req.body;
  if (!booking || !booking.id) return res.status(400).json({ error: 'Invalid booking' });
  const all = readDB();
  // avoid duplicates
  if (!all.find(b => b.id === booking.id)) {
    all.unshift(booking);
    writeDB(all);
  }
  res.json({ ok: true });
});

// Get all bookings (admin)
app.get('/api/bookings', (req, res) => {
  const token = req.headers['x-admin-token'];
  if (token !== 'admin_secret_token') return res.status(401).json({ error: 'Unauthorized' });
  res.json(readDB());
});

// Get bookings by customer phone/email (user view)
app.get('/api/bookings/mine', (req, res) => {
  const { identifier } = req.query;
  if (!identifier) return res.json([]);
  const all = readDB();
  const mine = all.filter(b =>
    b.phone === identifier ||
    (b.customerEmail && b.customerEmail === identifier)
  );
  res.json(mine);
});

// Update booking status (admin)
app.patch('/api/bookings/:id', (req, res) => {
  const token = req.headers['x-admin-token'];
  if (token !== 'admin_secret_token') return res.status(401).json({ error: 'Unauthorized' });
  const all = readDB();
  const idx = all.findIndex(b => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  all[idx] = { ...all[idx], ...req.body };
  writeDB(all);
  res.json(all[idx]);
});

// ══════════════════════════════════════
//  ADMIN AUTH ROUTES
// ══════════════════════════════════════

// Admin login
app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;
  // Hardcoded admin credentials (change these!)
  if (username === 'admin' && password === 'admin123') {
    res.json({ ok: true, token: 'admin_secret_token', name: 'Admin' });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// ══════════════════════════════════════
//  USER AUTH ROUTES
// ══════════════════════════════════════

app.post('/api/auth/register', (req, res) => {
  const { name, email, password, phone, city } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: 'Missing fields' });
  const users = readUsers();
  if (users.find(u => u.email === email)) return res.status(409).json({ error: 'Email already registered' });
  const user = {
    id: crypto.randomUUID(),
    name, email, phone: phone || '', city: city || '',
    passwordHash: hashPwd(password),
    createdAt: new Date().toISOString()
  };
  users.push(user);
  writeUsers(users);
  res.json({ ok: true, user: { id: user.id, name: user.name, email: user.email, phone: user.phone, city: user.city } });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const users = readUsers();
  const user = users.find(u => u.email === email && u.passwordHash === hashPwd(password));
  if (!user) return res.status(401).json({ error: 'Invalid email or password' });
  res.json({ ok: true, user: { id: user.id, name: user.name, email: user.email, phone: user.phone || '', city: user.city || '' } });
});

// ── Start server ──
app.listen(PORT, () => {
  console.log(`\n✅  Server running at http://localhost:${PORT}`);
  console.log(`🌐  Website  → http://localhost:${PORT}/service.html`);
  console.log(`🔐  Admin    → http://localhost:${PORT}/admin.html`);
  console.log(`📦  Bookings → http://localhost:${PORT}/bookings.html\n`);
});
