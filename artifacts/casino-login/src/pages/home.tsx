import { useState, useEffect } from "react";

const BANKS = ["BCA", "GOPAY", "DANA", "BRI", "BSI", "BNI", "ShopeePay"];
const GOLD_COLORS = ["#FFD700", "#FFC107", "#FFED4A", "#F5C518", "#E8B84B", "#FFB347"];

interface Particle { id: number; x: number; y: number; size: number; speedX: number; speedY: number; opacity: number; color: string; }
interface Coin { id: number; x: number; y: number; rotation: number; speed: number; size: number; }
interface UserData { username: string; password: string; bank: string; accountNumber: string; accountName: string; balance: number; }
interface Transaction { id: string; type: "Deposit" | "Withdraw"; amount: number; date: string; note?: string; }

function useParticles(count = 50) {
  const [particles, setParticles] = useState<Particle[]>([]);
  useEffect(() => {
    const initial = Array.from({ length: count }, (_, i) => ({
      id: i, x: Math.random() * 100, y: Math.random() * 100,
      size: Math.random() * 3 + 1, speedX: (Math.random() - 0.5) * 0.07,
      speedY: -Math.random() * 0.1 - 0.02, opacity: Math.random() * 0.7 + 0.2,
      color: GOLD_COLORS[Math.floor(Math.random() * GOLD_COLORS.length)],
    }));
    setParticles(initial);
    const iv = setInterval(() => {
      setParticles(prev => prev.map(p => {
        let nx = p.x + p.speedX, ny = p.y + p.speedY;
        if (ny < -5) { ny = 105; nx = Math.random() * 100; }
        if (nx < -5 || nx > 105) nx = Math.random() * 100;
        return { ...p, x: nx, y: ny };
      }));
    }, 50);
    return () => clearInterval(iv);
  }, [count]);
  return particles;
}

function useCoins(count = 6) {
  const [coins, setCoins] = useState<Coin[]>([]);
  useEffect(() => {
    const initial = Array.from({ length: count }, (_, i) => ({
      id: i, x: Math.random() * 90 + 5, y: Math.random() * 100,
      rotation: Math.random() * 360, speed: Math.random() * 0.04 + 0.015, size: Math.random() * 18 + 12,
    }));
    setCoins(initial);
    const iv = setInterval(() => {
      setCoins(prev => prev.map(c => ({ ...c, y: c.y + c.speed > 110 ? -10 : c.y + c.speed, rotation: (c.rotation + 1) % 360 })));
    }, 30);
    return () => clearInterval(iv);
  }, [count]);
  return coins;
}

function ParticlesLayer({ count = 50 }: { count?: number }) {
  const particles = useParticles(count);
  const coins = useCoins(count > 30 ? 6 : 3);
  return (
    <div className="particles-container">
      {particles.map(p => (
        <div key={p.id} className="particle" style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.size}px`, height: `${p.size}px`, opacity: p.opacity, backgroundColor: p.color, boxShadow: `0 0 ${p.size * 2}px ${p.color}` }} />
      ))}
      {coins.map(c => (
        <div key={c.id} className="floating-coin" style={{ left: `${c.x}%`, top: `${c.y}%`, width: `${c.size}px`, height: `${c.size}px`, transform: `rotate(${c.rotation}deg)` }}>
          <div className="coin-inner">$</div>
        </div>
      ))}
    </div>
  );
}

function Icon({ type }: { type: string }) {
  const icons: Record<string, JSX.Element> = {
    user: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    lock: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
    bank: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>,
    card: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,
    person: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 1-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    eye: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
    eyeOff: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>,
    money: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
    history: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4.5"/></svg>,
    upload: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>,
    logout: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
    check: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>,
  };
  return icons[type] || null;
}

function formatRupiah(n: number) {
  return "Rp " + n.toLocaleString("id-ID");
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("id-ID", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

function getUsers(): Record<string, UserData> {
  try { return JSON.parse(localStorage.getItem("casino_users") || "{}"); } catch { return {}; }
}
function saveUsers(users: Record<string, UserData>) { localStorage.setItem("casino_users", JSON.stringify(users)); }
function getTransactions(): Transaction[] {
  try { return JSON.parse(localStorage.getItem("casino_txs") || "[]"); } catch { return []; }
}
function saveTransactions(txs: Transaction[]) { localStorage.setItem("casino_txs", JSON.stringify(txs)); }
function getCurrentUser(): string | null { return localStorage.getItem("casino_current"); }
function setCurrentUser(u: string | null) { u ? localStorage.setItem("casino_current", u) : localStorage.removeItem("casino_current"); }

type Page = "login" | "register" | "dashboard" | "profil" | "deposit" | "withdraw" | "riwayat";

export default function Home() {
  const [page, setPage] = useState<Page>(() => {
    const u = getCurrentUser();
    const users = getUsers();
    return (u && users[u]) ? "dashboard" : "login";
  });
  const [loginTab, setLoginTab] = useState<"login" | "register">("login");
  const [alert, setAlert] = useState<{ msg: string; type: "success" | "error" | "info" } | null>(null);
  const [userData, setUserData] = useState<UserData | null>(() => {
    const u = getCurrentUser(); const users = getUsers();
    return (u && users[u]) ? users[u] : null;
  });

  function showAlert(msg: string, type: "success" | "error" | "info" = "success") {
    setAlert({ msg, type });
    setTimeout(() => setAlert(null), 4000);
  }

  function refreshUser() {
    const u = getCurrentUser(); const users = getUsers();
    if (u && users[u]) setUserData({ ...users[u] });
  }

  function logout() {
    setCurrentUser(null); setUserData(null); setPage("login"); setLoginTab("login");
  }

  function goDashboard() { setPage("dashboard"); }

  const navItems: { key: Page; label: string; icon: string }[] = [
    { key: "dashboard", label: "Beranda", icon: "money" },
    { key: "profil", label: "Profil", icon: "user" },
    { key: "deposit", label: "Deposit", icon: "upload" },
    { key: "withdraw", label: "Withdraw", icon: "card" },
    { key: "riwayat", label: "Riwayat", icon: "history" },
  ];

  return (
    <div className="casino-root">
      <ParticlesLayer count={page === "login" || page === "register" ? 50 : 25} />
      <div className="casino-bg-overlay" />

      {alert && (
        <div className={`casino-alert casino-alert-${alert.type}`}>
          <span>{alert.type === "success" ? "✦" : alert.type === "error" ? "✕" : "ℹ"}</span>
          <span>{alert.msg}</span>
        </div>
      )}

      {(page === "login" || page === "register") && (
        <LoginRegisterPage
          loginTab={loginTab}
          setLoginTab={setLoginTab}
          onLogin={(user) => { setUserData(user); setPage("dashboard"); }}
          showAlert={showAlert}
        />
      )}

      {page !== "login" && page !== "register" && userData && (
        <div className="app-layout">
          <Navbar page={page} setPage={setPage} logout={logout} username={userData.username} navItems={navItems} />
          <main className="app-main">
            {page === "dashboard" && <DashboardPage user={userData} refreshUser={refreshUser} showAlert={showAlert} />}
            {page === "profil" && <ProfilPage user={userData} showAlert={showAlert} refreshUser={refreshUser} />}
            {page === "deposit" && <DepositPage user={userData} showAlert={showAlert} refreshUser={refreshUser} />}
            {page === "withdraw" && <WithdrawPage user={userData} showAlert={showAlert} refreshUser={refreshUser} />}
            {page === "riwayat" && <RiwayatPage username={userData.username} />}
          </main>
        </div>
      )}

      {(page === "login" || page === "register") && (
        <div className="casino-bg-art">
          <div className="casino-chips-scatter">
            {[...Array(6)].map((_, i) => <div key={i} className={`chip chip-${i + 1}`} />)}
          </div>
          <div className="casino-cards-scatter">
            {["♠", "♥", "♦", "♣"].map((suit, i) => (
              <div key={i} className={`playing-card card-${i + 1}`}>{suit}</div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function LoginRegisterPage({ loginTab, setLoginTab, onLogin, showAlert }: {
  loginTab: "login" | "register";
  setLoginTab: (t: "login" | "register") => void;
  onLogin: (user: UserData) => void;
  showAlert: (msg: string, type?: "success" | "error" | "info") => void;
}) {
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [registerData, setRegisterData] = useState({ username: "", password: "", confirmPassword: "", bank: "", accountNumber: "", accountName: "" });
  const [showPw, setShowPw] = useState(false);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const users = getUsers();
    const user = users[loginData.username];
    if (!user) { showAlert("Nama pengguna tidak ditemukan.", "error"); return; }
    if (user.password !== loginData.password) { showAlert("Kata sandi salah.", "error"); return; }
    setCurrentUser(loginData.username);
    showAlert("Login berhasil! Selamat datang, " + user.username, "success");
    setTimeout(() => onLogin(user), 600);
  }

  function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (!registerData.username || !registerData.password || !registerData.bank || !registerData.accountNumber || !registerData.accountName) {
      showAlert("Semua field harus diisi.", "error"); return;
    }
    if (registerData.password !== registerData.confirmPassword) { showAlert("Kata sandi tidak cocok.", "error"); return; }
    const users = getUsers();
    if (users[registerData.username]) { showAlert("Nama pengguna sudah digunakan.", "error"); return; }
    const newUser: UserData = { username: registerData.username, password: registerData.password, bank: registerData.bank, accountNumber: registerData.accountNumber, accountName: registerData.accountName, balance: 0 };
    users[registerData.username] = newUser;
    saveUsers(users);
    setCurrentUser(registerData.username);
    showAlert("Pendaftaran berhasil! Selamat datang!", "success");
    setTimeout(() => onLogin(newUser), 600);
  }

  return (
    <div className="casino-center">
      <div className="casino-title-area">
        <div className="title-emblem"><span style={{ color: "#FFD700", fontSize: 26 }}>♦</span><span className="title-stars">✦</span></div>
        <h1 className="casino-title">
          <span className="title-welcome">WELCOME TO</span>
          <span className="title-brand">STAKE SLOTS</span>
        </h1>
        <div className="title-divider"><span>✦</span><span className="divider-line" /><span>♠</span><span className="divider-line" /><span>✦</span></div>
      </div>

      <div className="casino-card">
        <div className="casino-card-shine" />
        <div className="tab-switcher">
          <button className={`tab-btn ${loginTab === "login" ? "tab-active" : ""}`} onClick={() => setLoginTab("login")}><span>LOGIN</span></button>
          <button className={`tab-btn ${loginTab === "register" ? "tab-active" : ""}`} onClick={() => setLoginTab("register")}><span>DAFTAR AKUN</span></button>
        </div>

        {loginTab === "login" ? (
          <form onSubmit={handleLogin} className="casino-form">
            <div className="input-group">
              <div className="input-icon"><Icon type="user" /></div>
              <input type="text" placeholder="Nama Pengguna" className="casino-input" value={loginData.username} onChange={e => setLoginData({ ...loginData, username: e.target.value })} required />
            </div>
            <div className="input-group">
              <div className="input-icon"><Icon type="lock" /></div>
              <input type={showPw ? "text" : "password"} placeholder="Kata Sandi" className="casino-input" value={loginData.password} onChange={e => setLoginData({ ...loginData, password: e.target.value })} required />
              <button type="button" className="pw-toggle" onClick={() => setShowPw(!showPw)}><Icon type={showPw ? "eyeOff" : "eye"} /></button>
            </div>
            <div className="forgot-row"><a href="#" className="forgot-link" onClick={e => e.preventDefault()}>Lupa Password?</a></div>
            <button type="submit" className="casino-btn login-btn"><span className="btn-shine" /><span className="btn-text">LOGIN</span><span className="btn-sparkle">✦</span></button>
            <div className="form-footer"><span>Belum punya akun?</span><button type="button" className="footer-link" onClick={() => setLoginTab("register")}>Daftar Sekarang</button></div>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="casino-form register-form">
            <div className="input-group"><div className="input-icon"><Icon type="user" /></div><input type="text" placeholder="Nama Pengguna" className="casino-input" value={registerData.username} onChange={e => setRegisterData({ ...registerData, username: e.target.value })} required /></div>
            <div className="input-group"><div className="input-icon"><Icon type="lock" /></div><input type="password" placeholder="Kata Sandi" className="casino-input" value={registerData.password} onChange={e => setRegisterData({ ...registerData, password: e.target.value })} required /></div>
            <div className="input-group"><div className="input-icon"><Icon type="lock" /></div><input type="password" placeholder="Konfirmasi Kata Sandi" className="casino-input" value={registerData.confirmPassword} onChange={e => setRegisterData({ ...registerData, confirmPassword: e.target.value })} required /></div>
            <div className="input-group">
              <div className="input-icon"><Icon type="bank" /></div>
              <select className="casino-input casino-select" value={registerData.bank} onChange={e => setRegisterData({ ...registerData, bank: e.target.value })} required>
                <option value="" disabled>Pilih Bank</option>
                {BANKS.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div className="input-group"><div className="input-icon"><Icon type="card" /></div><input type="text" placeholder="Nomor Rekening" className="casino-input" value={registerData.accountNumber} onChange={e => setRegisterData({ ...registerData, accountNumber: e.target.value })} required /></div>
            <div className="input-group"><div className="input-icon"><Icon type="person" /></div><input type="text" placeholder="Nama Pemilik Rekening" className="casino-input" value={registerData.accountName} onChange={e => setRegisterData({ ...registerData, accountName: e.target.value })} required /></div>
            <button type="submit" className="casino-btn register-btn"><span className="btn-shine" /><span className="btn-text">DAFTAR</span><span className="btn-sparkle">✦</span></button>
            <div className="form-footer"><span>Sudah punya akun?</span><button type="button" className="footer-link" onClick={() => setLoginTab("login")}>Login Sekarang</button></div>
          </form>
        )}
      </div>

      <div className="casino-footer-text"><span>♠</span><span>Bermain Bertanggung Jawab • 18+</span><span>♦</span></div>
    </div>
  );
}

function Navbar({ page, setPage, logout, username, navItems }: {
  page: Page; setPage: (p: Page) => void; logout: () => void; username: string;
  navItems: { key: Page; label: string; icon: string }[];
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="app-navbar">
      <div className="navbar-inner">
        <div className="navbar-logo">
          <span className="logo-diamond">♦</span>
          <span className="logo-text">GOLD CASINO</span>
          <span className="logo-diamond">♦</span>
        </div>

        <div className={`navbar-links ${menuOpen ? "open" : ""}`}>
          {navItems.map(item => (
            <button key={item.key} className={`nav-link ${page === item.key ? "nav-active" : ""}`} onClick={() => { setPage(item.key); setMenuOpen(false); }}>
              <span className="nav-icon"><Icon type={item.icon} /></span>
              <span>{item.label}</span>
            </button>
          ))}
          <button className="nav-link nav-logout" onClick={logout}>
            <span className="nav-icon"><Icon type="logout" /></span>
            <span>Keluar</span>
          </button>
        </div>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}

function DashboardPage({ user, refreshUser, showAlert }: { user: UserData; refreshUser: () => void; showAlert: (msg: string, type?: "success" | "error" | "info") => void; }) {
  function handleRefresh() {
    refreshUser();
    showAlert("Saldo telah diperbarui!", "success");
  }

  const txs = getTransactions().filter(t => {
    const u = getCurrentUser();
    return true;
  }).slice(-5).reverse();

  return (
    <div className="page-content dashboard-page">
      <div className="page-bg-shimmer" />
      <div className="dashboard-hero">
        <div className="hero-greeting">
          <div className="hero-crown">♛</div>
          <h2 className="hero-title">Selamat Datang,</h2>
          <h1 className="hero-username">{user.username}</h1>
        </div>
        <div className="hero-balance-card">
          <div className="balance-label">TOTAL SALDO</div>
          <div className="balance-amount">{formatRupiah(user.balance)}</div>
          <button className="casino-btn refresh-btn" onClick={handleRefresh}>
            <span className="btn-shine" />
            <span className="btn-text">Perbarui Saldo</span>
          </button>
        </div>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon stat-gold">💰</div>
          <div className="stat-info"><div className="stat-label">Total Deposit</div>
            <div className="stat-value">{formatRupiah(getTransactions().filter(t => t.type === "Deposit").reduce((a, t) => a + t.amount, 0))}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon stat-red">💸</div>
          <div className="stat-info"><div className="stat-label">Total Withdraw</div>
            <div className="stat-value">{formatRupiah(getTransactions().filter(t => t.type === "Withdraw").reduce((a, t) => a + t.amount, 0))}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon stat-blue">📊</div>
          <div className="stat-info"><div className="stat-label">Transaksi</div>
            <div className="stat-value">{getTransactions().length}x</div>
          </div>
        </div>
      </div>

      <div className="dashboard-section">
        <h3 className="section-title"><span>✦</span> Transaksi Terbaru</h3>
        {txs.length === 0 ? (
          <div className="empty-state">Belum ada transaksi. Lakukan deposit pertama Anda!</div>
        ) : (
          <div className="tx-list">
            {txs.map(tx => (
              <div key={tx.id} className={`tx-item tx-${tx.type.toLowerCase()}`}>
                <div className="tx-type-badge">{tx.type === "Deposit" ? "+" : "-"}</div>
                <div className="tx-info"><div className="tx-label">{tx.type}</div><div className="tx-date">{formatDate(tx.date)}</div></div>
                <div className={`tx-amount ${tx.type === "Deposit" ? "amount-plus" : "amount-minus"}`}>{tx.type === "Deposit" ? "+" : "-"}{formatRupiah(tx.amount)}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ProfilPage({ user, showAlert, refreshUser }: { user: UserData; showAlert: (msg: string, type?: "success" | "error" | "info") => void; refreshUser: () => void; }) {
  const [showPw, setShowPw] = useState(false);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ password: user.password, bank: user.bank, accountNumber: user.accountNumber, accountName: user.accountName });

  function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    const users = getUsers();
    users[user.username] = { ...users[user.username], ...form };
    saveUsers(users);
    refreshUser();
    setEditing(false);
    showAlert("Profil berhasil diperbarui!", "success");
  }

  return (
    <div className="page-content">
      <div className="page-header"><h2 className="page-title"><span>♦</span> Profil Saya</h2></div>
      <div className="profil-card">
        <div className="casino-card-shine" />
        <div className="profil-avatar"><span>👑</span></div>
        <div className="profil-username">{user.username}</div>
        <div className="profil-balance-badge">{formatRupiah(user.balance)}</div>

        {!editing ? (
          <div className="profil-fields">
            {[
              { label: "Nama Pengguna", value: user.username, icon: "user" },
              { label: "Kata Sandi", value: showPw ? user.password : "••••••••", icon: "lock", action: <button type="button" className="pw-toggle" onClick={() => setShowPw(!showPw)}><Icon type={showPw ? "eyeOff" : "eye"} /></button> },
              { label: "Bank", value: user.bank, icon: "bank" },
              { label: "Nama Pemilik Rekening", value: user.accountName, icon: "person" },
              { label: "Nomor Rekening", value: user.accountNumber, icon: "card" },
            ].map(f => (
              <div key={f.label} className="profil-field">
                <div className="field-label"><span className="field-icon"><Icon type={f.icon} /></span>{f.label}</div>
                <div className="field-value-row"><span className="field-value">{f.value}</span>{f.action}</div>
              </div>
            ))}
            <button className="casino-btn login-btn mt-6" onClick={() => setEditing(true)}><span className="btn-shine" /><span className="btn-text">Edit Profil</span></button>
          </div>
        ) : (
          <form onSubmit={saveProfile} className="casino-form profil-form">
            <div className="input-group"><div className="input-icon"><Icon type="lock" /></div><input type={showPw ? "text" : "password"} placeholder="Kata Sandi Baru" className="casino-input" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} /><button type="button" className="pw-toggle" onClick={() => setShowPw(!showPw)}><Icon type={showPw ? "eyeOff" : "eye"} /></button></div>
            <div className="input-group"><div className="input-icon"><Icon type="bank" /></div><select className="casino-input casino-select" value={form.bank} onChange={e => setForm({ ...form, bank: e.target.value })}>{BANKS.map(b => <option key={b} value={b}>{b}</option>)}</select></div>
            <div className="input-group"><div className="input-icon"><Icon type="person" /></div><input type="text" placeholder="Nama Pemilik Rekening" className="casino-input" value={form.accountName} onChange={e => setForm({ ...form, accountName: e.target.value })} /></div>
            <div className="input-group"><div className="input-icon"><Icon type="card" /></div><input type="text" placeholder="Nomor Rekening" className="casino-input" value={form.accountNumber} onChange={e => setForm({ ...form, accountNumber: e.target.value })} /></div>
            <div style={{ display: "flex", gap: 10 }}>
              <button type="submit" className="casino-btn login-btn" style={{ flex: 1 }}><span className="btn-shine" /><span className="btn-text">Simpan</span></button>
              <button type="button" className="casino-btn" style={{ flex: 1, background: "rgba(255,255,255,0.08)", color: "rgba(255,215,0,0.7)", border: "1px solid rgba(255,215,0,0.2)" }} onClick={() => setEditing(false)}><span className="btn-text">Batal</span></button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function DepositPage({ user, showAlert, refreshUser }: { user: UserData; showAlert: (msg: string, type?: "success" | "error" | "info") => void; refreshUser: () => void; }) {
  const [amount, setAmount] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState("");
  const [processing, setProcessing] = useState(false);

  const QUICK = [
    { label: "10K", value: 10000, promo: false },
    { label: "30K", value: 30000, promo: false },
    { label: "50K", value: 50000, promo: true, promoText: "+30% BONUS" },
    { label: "100K", value: 100000, promo: false },
  ];

  function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoName(file.name);
    const reader = new FileReader();
    reader.onload = ev => setPhoto(ev.target?.result as string);
    reader.readAsDataURL(file);
  }

  function handleDeposit(e: React.FormEvent) {
    e.preventDefault();
    const num = parseInt(amount);
    if (!num || num < 10000) { showAlert("Minimal deposit Rp 10.000", "error"); return; }
    if (!photo) { showAlert("Harap lampirkan bukti transfer!", "error"); return; }

    setProcessing(true);
    setTimeout(() => {
      const isPromo = num === 50000;
      const finalAmount = isPromo ? Math.floor(num * 1.3) : num;

      const users = getUsers();
      users[user.username].balance += finalAmount;
      saveUsers(users);

      const txs = getTransactions();
      txs.push({ id: Date.now().toString(), type: "Deposit", amount: finalAmount, date: new Date().toISOString(), note: isPromo ? "Termasuk bonus 30%" : undefined });
      saveTransactions(txs);

      refreshUser();
      setAmount(""); setPhoto(null); setPhotoName(""); setProcessing(false);
      showAlert(isPromo ? `Deposit berhasil! Bonus 30% ditambahkan. Total: ${formatRupiah(finalAmount)}` : `Deposit ${formatRupiah(finalAmount)} berhasil!`, "success");
    }, 2000);
  }

  return (
    <div className="page-content">
      <div className="page-header"><h2 className="page-title"><span>♦</span> Deposit</h2></div>

      <div className="info-card stake-info">
        <div className="stake-title">Rekening Stake</div>
        <div className="stake-row"><span className="stake-bank">💰 DANA</span><span className="stake-number">0852-2226-183</span></div>
        <div className="stake-note">Transfer ke nomor di atas, lalu upload bukti transfer</div>
      </div>

      <div className="casino-card form-card">
        <div className="casino-card-shine" />
        <form onSubmit={handleDeposit} className="casino-form">
          <div className="quick-amounts">
            {QUICK.map(q => (
              <button key={q.value} type="button" className={`quick-btn ${amount === String(q.value) ? "quick-active" : ""} ${q.promo ? "quick-promo" : ""}`} onClick={() => setAmount(String(q.value))}>
                <span className="quick-label">{q.label}</span>
                {q.promo && <span className="promo-badge">{q.promoText}</span>}
              </button>
            ))}
          </div>

          <div className="input-group">
            <div className="input-icon"><Icon type="money" /></div>
            <input type="number" placeholder="Jumlah Deposit (Rp)" className="casino-input" value={amount} onChange={e => setAmount(e.target.value)} min={10000} required />
          </div>

          {amount && parseInt(amount) === 50000 && (
            <div className="promo-info">🎉 Selamat! Anda mendapat bonus 30% → Total: {formatRupiah(Math.floor(50000 * 1.3))}</div>
          )}

          <div className="upload-area" onClick={() => document.getElementById("photoInput")?.click()}>
            <input id="photoInput" type="file" accept="image/*" style={{ display: "none" }} onChange={handlePhotoChange} />
            {photo ? (
              <div className="upload-preview"><img src={photo} alt="bukti" /><span className="upload-filename">{photoName}</span></div>
            ) : (
              <div className="upload-placeholder"><Icon type="upload" /><span>Upload Bukti Transfer</span><span className="upload-sub">Klik untuk pilih foto</span></div>
            )}
          </div>

          <button type="submit" className="casino-btn login-btn" disabled={processing}>
            <span className="btn-shine" />
            {processing ? <><span className="btn-text">Memproses...</span><span className="spinner" /></> : <><span className="btn-text">Kirim Deposit</span><span className="btn-sparkle">✦</span></>}
          </button>
        </form>

        {processing && (
          <div className="processing-overlay">
            <div className="processing-box">
              <div className="processing-icon">⏳</div>
              <div className="processing-title">DEPOSIT SEDANG DIPROSES</div>
              <div className="processing-sub">Tunggu 3 - 5 menit</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function WithdrawPage({ user, showAlert, refreshUser }: { user: UserData; showAlert: (msg: string, type?: "success" | "error" | "info") => void; refreshUser: () => void; }) {
  const [amount, setAmount] = useState("");
  const [processing, setProcessing] = useState(false);

  function handleWithdraw(e: React.FormEvent) {
    e.preventDefault();
    const num = parseInt(amount);
    if (!num || num < 10000) { showAlert("Minimal penarikan Rp 10.000", "error"); return; }
    if (num > user.balance) { showAlert("Saldo tidak mencukupi!", "error"); return; }

    setProcessing(true);
    setTimeout(() => {
      const users = getUsers();
      users[user.username].balance -= num;
      saveUsers(users);

      const txs = getTransactions();
      txs.push({ id: Date.now().toString(), type: "Withdraw", amount: num, date: new Date().toISOString() });
      saveTransactions(txs);

      refreshUser();
      setAmount(""); setProcessing(false);
      showAlert(`Penarikan ${formatRupiah(num)} berhasil diproses!`, "success");
    }, 2000);
  }

  return (
    <div className="page-content">
      <div className="page-header"><h2 className="page-title"><span>♦</span> Withdraw</h2></div>

      <div className="info-card">
        <div className="stake-title">Informasi Rekening Terdaftar</div>
        <div className="profil-field" style={{ border: "none", paddingBottom: 6 }}>
          <div className="field-label"><span className="field-icon"><Icon type="bank" /></span>Bank</div>
          <div className="field-value">{user.bank}</div>
        </div>
        <div className="profil-field" style={{ border: "none", paddingBottom: 6 }}>
          <div className="field-label"><span className="field-icon"><Icon type="person" /></span>Nama Pemilik</div>
          <div className="field-value">{user.accountName}</div>
        </div>
        <div className="profil-field" style={{ border: "none", paddingBottom: 0 }}>
          <div className="field-label"><span className="field-icon"><Icon type="card" /></span>Nomor Rekening</div>
          <div className="field-value">{user.accountNumber}</div>
        </div>
      </div>

      <div className="casino-card form-card">
        <div className="casino-card-shine" />
        <div className="balance-mini">Saldo tersedia: <span>{formatRupiah(user.balance)}</span></div>
        <form onSubmit={handleWithdraw} className="casino-form">
          <div className="input-group">
            <div className="input-icon"><Icon type="money" /></div>
            <input type="number" placeholder="Jumlah Penarikan (Rp)" className="casino-input" value={amount} onChange={e => setAmount(e.target.value)} min={10000} max={user.balance} required />
          </div>

          {amount && parseInt(amount) > user.balance && (
            <div className="error-info">⚠️ Saldo tidak mencukupi!</div>
          )}

          <button type="submit" className="casino-btn register-btn" disabled={processing}>
            <span className="btn-shine" />
            {processing ? <><span className="btn-text">Memproses...</span><span className="spinner" /></> : <><span className="btn-text">Kirim Penarikan</span><span className="btn-sparkle">✦</span></>}
          </button>
        </form>

        {processing && (
          <div className="processing-overlay">
            <div className="processing-box">
              <div className="processing-icon">⏳</div>
              <div className="processing-title">WITHDRAW SEDANG DIPROSES</div>
              <div className="processing-sub">Harap Tunggu 3 - 5 Menit</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function RiwayatPage({ username }: { username: string }) {
  const txs = getTransactions().slice().reverse();

  return (
    <div className="page-content">
      <div className="page-header"><h2 className="page-title"><span>♦</span> Riwayat Transaksi</h2></div>
      {txs.length === 0 ? (
        <div className="empty-state"><div className="empty-icon">📋</div><div>Belum ada riwayat transaksi</div></div>
      ) : (
        <div className="riwayat-list">
          {txs.map((tx, i) => (
            <div key={tx.id} className={`riwayat-item ${tx.type === "Deposit" ? "riwayat-deposit" : "riwayat-withdraw"}`} style={{ animationDelay: `${i * 0.05}s` }}>
              <div className="riwayat-icon">{tx.type === "Deposit" ? "💰" : "💸"}</div>
              <div className="riwayat-info">
                <div className="riwayat-type">{tx.type}</div>
                <div className="riwayat-date">{formatDate(tx.date)}</div>
                {tx.note && <div className="riwayat-note">✦ {tx.note}</div>}
              </div>
              <div className={`riwayat-amount ${tx.type === "Deposit" ? "amount-plus" : "amount-minus"}`}>
                {tx.type === "Deposit" ? "+" : "-"}{formatRupiah(tx.amount)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
