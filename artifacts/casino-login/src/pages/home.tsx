import { useState, useEffect } from "react";

const BANKS = ["BCA", "GOPAY", "DANA", "BRI", "BSI", "BNI", "ShopeePay"];
const GOLD_COLORS = ["#FFD700", "#FFC107", "#FFED4A", "#F5C518", "#E8B84B", "#FFB347"];

interface Particle { id: number; x: number; y: number; size: number; speedX: number; speedY: number; opacity: number; color: string; }
interface Coin { id: number; x: number; y: number; rotation: number; speed: number; size: number; }
interface UserData { username: string; password: string; bank: string; accountNumber: string; accountName: string; balance: number; }
interface Transaction { id: string; type: "Deposit" | "Withdraw"; amount: number; date: string; note?: string; }

function useParticles(count = 40) {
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

function useCoins(count = 5) {
  const [coins, setCoins] = useState<Coin[]>([]);
  useEffect(() => {
    const initial = Array.from({ length: count }, (_, i) => ({
      id: i, x: Math.random() * 90 + 5, y: Math.random() * 100,
      rotation: Math.random() * 360, speed: Math.random() * 0.04 + 0.015, size: Math.random() * 16 + 10,
    }));
    setCoins(initial);
    const iv = setInterval(() => {
      setCoins(prev => prev.map(c => ({ ...c, y: c.y + c.speed > 110 ? -10 : c.y + c.speed, rotation: (c.rotation + 1) % 360 })));
    }, 30);
    return () => clearInterval(iv);
  }, [count]);
  return coins;
}

function ParticlesLayer({ count = 40 }: { count?: number }) {
  const particles = useParticles(count);
  const coins = useCoins(count > 25 ? 5 : 2);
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

function Ico({ d, size = 18 }: { d: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
}

const ICO = {
  user:    "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  lock:    "M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2z M7 11V7a5 5 0 0 1 10 0v4",
  bank:    "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10",
  card:    "M1 4h22v16H1z M1 10h22",
  person:  "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  eye:     "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  eyeOff:  "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94 M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19 M1 1l22 22",
  money:   "M12 1v22 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  history: "M1 4v6h6 M3.51 15a9 9 0 1 0 .49-4.5",
  upload:  "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M17 8l-5-5-5 5 M12 3v12",
  logout:  "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9",
  close:   "M18 6 6 18 M6 6l12 12",
  menu:    "M3 12h18 M3 6h18 M3 18h18",
  wallet:  "M20 7H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z M16 14a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  down:    "M6 9l6 6 6-6",
  refresh: "M23 4v6h-6 M1 20v-6h6 M3.51 9a9 9 0 0 1 14.85-3.36L23 10 M1 14l4.64 4.36A9 9 0 0 0 20.49 15",
};

function formatRupiah(n: number) { return "Rp " + n.toLocaleString("id-ID"); }
function formatDate(iso: string) { return new Date(iso).toLocaleString("id-ID", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }); }
function getUsers(): Record<string, UserData> { try { return JSON.parse(localStorage.getItem("casino_users") || "{}"); } catch { return {}; } }
function saveUsers(u: Record<string, UserData>) { localStorage.setItem("casino_users", JSON.stringify(u)); }
function getTransactions(): Transaction[] { try { return JSON.parse(localStorage.getItem("casino_txs") || "[]"); } catch { return []; } }
function saveTransactions(t: Transaction[]) { localStorage.setItem("casino_txs", JSON.stringify(t)); }
function getCurrentUser(): string | null { return localStorage.getItem("casino_current"); }
function setCurrentUser(u: string | null) { u ? localStorage.setItem("casino_current", u) : localStorage.removeItem("casino_current"); }

type Page = "login" | "register" | "lobby";
type Panel = null | "profil" | "deposit" | "withdraw" | "riwayat";

const GAMES = [
  { id: 1, name: "Gates of Gold", sub: "Slot Machine", emoji: "🎰", badge: "HOT", badgeClass: "badge-hot", gradient: "linear-gradient(135deg, #1a0050 0%, #3d0080 50%, #6a00ff 100%)", glow: "#7B2FFF", players: "2.4K" },
  { id: 2, name: "Poker VIP", sub: "Texas Hold'em", emoji: "♠", badge: "LIVE", badgeClass: "badge-live", gradient: "linear-gradient(135deg, #001a00 0%, #003d00 50%, #007a00 100%)", glow: "#00C851", players: "1.8K" },
  { id: 3, name: "Roulette Royal", sub: "European", emoji: "🎡", badge: "NEW", badgeClass: "badge-new", gradient: "linear-gradient(135deg, #1a0000 0%, #4d0000 50%, #990000 100%)", glow: "#FF3333", players: "987" },
  { id: 4, name: "Blackjack Live", sub: "Classic 21", emoji: "🃏", badge: "HOT", badgeClass: "badge-hot", gradient: "linear-gradient(135deg, #001020 0%, #002040 50%, #003a70 100%)", glow: "#1E90FF", players: "3.1K" },
  { id: 5, name: "Dragon Tiger", sub: "Asia Classic", emoji: "🐉", badge: "HOT", badgeClass: "badge-hot", gradient: "linear-gradient(135deg, #200000 0%, #500000 50%, #a00000 100%)", glow: "#FF6600", players: "1.2K" },
  { id: 6, name: "Baccarat Gold", sub: "Mini Baccarat", emoji: "👑", badge: "VIP", badgeClass: "badge-vip", gradient: "linear-gradient(135deg, #1a1000 0%, #3d2800 50%, #7a5000 100%)", glow: "#FFD700", players: "876" },
  { id: 7, name: "Sicbo Dragon", sub: "Dice Master", emoji: "🎲", badge: "NEW", badgeClass: "badge-new", gradient: "linear-gradient(135deg, #0a0020 0%, #1a0050 50%, #3500a0 100%)", glow: "#9933FF", players: "654" },
  { id: 8, name: "Coin Flip", sub: "Quick Win", emoji: "🪙", badge: "FAST", badgeClass: "badge-fast", gradient: "linear-gradient(135deg, #101000 0%, #302800 50%, #605000 100%)", glow: "#D4A017", players: "4.5K" },
];

const FEATURED = GAMES[0];

export default function Home() {
  const [page, setPage] = useState<Page>(() => {
    const u = getCurrentUser(); const users = getUsers();
    return (u && users[u]) ? "lobby" : "login";
  });
  const [loginTab, setLoginTab] = useState<"login" | "register">("login");
  const [panel, setPanel] = useState<Panel>(null);
  const [alert, setAlert] = useState<{ msg: string; type: "success" | "error" | "info" } | null>(null);
  const [userData, setUserData] = useState<UserData | null>(() => {
    const u = getCurrentUser(); const users = getUsers();
    return (u && users[u]) ? users[u] : null;
  });
  const [playingGame, setPlayingGame] = useState<typeof GAMES[0] | null>(null);

  function showAlert(msg: string, type: "success" | "error" | "info" = "success") {
    setAlert({ msg, type }); setTimeout(() => setAlert(null), 4000);
  }
  function refreshUser() {
    const u = getCurrentUser(); const users = getUsers();
    if (u && users[u]) setUserData({ ...users[u] });
  }
  function logout() { setCurrentUser(null); setUserData(null); setPage("login"); setLoginTab("login"); setPanel(null); }
  function openPanel(p: Panel) { setPanel(prev => prev === p ? null : p); }

  return (
    <div className="casino-root">
      <div className="casino-bg-shimmer" />
      <ParticlesLayer count={page === "lobby" ? 20 : 40} />
      <div className="casino-bg-overlay" />

      {alert && (
        <div className={`casino-alert casino-alert-${alert.type}`}>
          <span>{alert.type === "success" ? "✦" : alert.type === "error" ? "✕" : "ℹ"}</span>
          <span>{alert.msg}</span>
        </div>
      )}

      {playingGame && (
        <GameModal game={playingGame} onClose={() => setPlayingGame(null)} />
      )}

      {page !== "lobby" && (
        <div className="casino-bg-art">
          <div className="casino-chips-scatter">
            {[...Array(6)].map((_, i) => <div key={i} className={`chip chip-${i + 1}`} />)}
          </div>
          <div className="casino-cards-scatter">
            {["♠","♥","♦","♣"].map((s, i) => <div key={i} className={`playing-card card-${i + 1}`}>{s}</div>)}
          </div>
        </div>
      )}

      {(page === "login" || page === "register") && (
        <LoginRegisterPage
          loginTab={loginTab} setLoginTab={setLoginTab}
          onLogin={(user) => { setUserData(user); setPage("lobby"); }}
          showAlert={showAlert}
        />
      )}

      {page === "lobby" && userData && (
        <div className="app-layout">
          <AppNavbar
            user={userData}
            panel={panel}
            openPanel={openPanel}
            logout={logout}
            refreshUser={refreshUser}
          />

          {panel && (
            <AccountPanel panel={panel} user={userData} showAlert={showAlert} refreshUser={refreshUser} onClose={() => setPanel(null)} />
          )}

          <GameLobby user={userData} onPlay={setPlayingGame} />
        </div>
      )}
    </div>
  );
}

/* ============================================================
   SLOT MACHINE DECOR (original design element)
   ============================================================ */
function SlotMachineDecor({ side }: { side: "left" | "right" }) {
  return (
    <div className={`slot-decor slot-decor-${side}`}>
      <div className="slot-machine-mini">
        <div className="slot-top">🎰</div>
        <div className="slot-reels">
          <div className="slot-reel">🍒</div>
          <div className="slot-reel">💎</div>
          <div className="slot-reel">🍋</div>
        </div>
        <div className="slot-lever" />
      </div>
    </div>
  );
}

function DiamondSvg() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="url(#dg)" strokeWidth="1.5">
      <defs>
        <linearGradient id="dg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD700" />
          <stop offset="100%" stopColor="#FFA500" />
        </linearGradient>
      </defs>
      <path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41l-7.59-7.59a2.41 2.41 0 0 0-3.41 0Z" />
    </svg>
  );
}

/* ============================================================
   LOGIN / REGISTER  – original centered design
   ============================================================ */
function LoginRegisterPage({ loginTab, setLoginTab, onLogin, showAlert }: {
  loginTab: "login" | "register"; setLoginTab: (t: "login" | "register") => void;
  onLogin: (user: UserData) => void; showAlert: (msg: string, type?: "success" | "error" | "info") => void;
}) {
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [reg, setReg] = useState({ username: "", password: "", confirmPassword: "", bank: "", accountNumber: "", accountName: "" });
  const [showPw, setShowPw] = useState(false);
  const [shimmer, setShimmer] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => setShimmer(s => (s + 1) % 100), 50);
    return () => clearInterval(iv);
  }, []);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const users = getUsers(); const user = users[loginData.username];
    if (!user) { showAlert("Nama pengguna tidak ditemukan.", "error"); return; }
    if (user.password !== loginData.password) { showAlert("Kata sandi salah.", "error"); return; }
    setCurrentUser(loginData.username);
    showAlert("Login berhasil! Selamat datang, " + user.username);
    setTimeout(() => onLogin(user), 500);
  }

  function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (!reg.username || !reg.password || !reg.bank || !reg.accountNumber || !reg.accountName) { showAlert("Semua field harus diisi.", "error"); return; }
    if (reg.password !== reg.confirmPassword) { showAlert("Kata sandi tidak cocok.", "error"); return; }
    const users = getUsers();
    if (users[reg.username]) { showAlert("Nama pengguna sudah digunakan.", "error"); return; }
    const newUser: UserData = { username: reg.username, password: reg.password, bank: reg.bank, accountNumber: reg.accountNumber, accountName: reg.accountName, balance: 0 };
    users[reg.username] = newUser; saveUsers(users); setCurrentUser(reg.username);
    showAlert("Pendaftaran berhasil!");
    setTimeout(() => onLogin(newUser), 500);
  }

  return (
    <>
      {/* Slot machines on both sides */}
      <SlotMachineDecor side="left" />
      <SlotMachineDecor side="right" />

      {/* Woman silhouette bg */}
      <div className="casino-woman-silhouette" />

      <div className="casino-center">
        {/* Title */}
        <div className="casino-title-area">
          <div className="title-emblem">
            <DiamondSvg />
            <span className="title-stars">✦</span>
          </div>
          <h1 className="casino-title">
            <span className="title-welcome">WELCOME TO</span>
            <span className="title-brand">STAKE SLOTS</span>
          </h1>
          <div className="title-divider">
            <span>✦</span><span className="divider-line" /><span>♠</span><span className="divider-line" /><span>✦</span>
          </div>
        </div>

        {/* Card */}
        <div className="casino-card">
          <div className="casino-card-shine" style={{ left: `${shimmer}%` }} />
          <div className="tab-switcher">
            <button className={`tab-btn ${loginTab === "login" ? "tab-active" : ""}`} onClick={() => setLoginTab("login")}><span>LOGIN</span></button>
            <button className={`tab-btn ${loginTab === "register" ? "tab-active" : ""}`} onClick={() => setLoginTab("register")}><span>DAFTAR AKUN</span></button>
          </div>

          <div className="form-panel">
            {loginTab === "login" ? (
              <form onSubmit={handleLogin} className="casino-form">
                <div className="input-group">
                  <div className="input-icon"><Ico d={ICO.user} /></div>
                  <input type="text" placeholder="Nama Pengguna" className="casino-input" value={loginData.username} onChange={e => setLoginData({ ...loginData, username: e.target.value })} required />
                  <div className="input-glow" />
                </div>
                <div className="input-group">
                  <div className="input-icon"><Ico d={ICO.lock} /></div>
                  <input type={showPw ? "text" : "password"} placeholder="Kata Sandi" className="casino-input" value={loginData.password} onChange={e => setLoginData({ ...loginData, password: e.target.value })} required />
                  <button type="button" className="pw-toggle" onClick={() => setShowPw(!showPw)}><Ico d={showPw ? ICO.eyeOff : ICO.eye} size={16} /></button>
                  <div className="input-glow" />
                </div>
                <div className="forgot-row"><a href="#" className="forgot-link" onClick={e => e.preventDefault()}>Lupa Password?</a></div>
                <button type="submit" className="casino-btn login-btn"><span className="btn-shine" /><span className="btn-text">LOGIN</span><span className="btn-sparkle">✦</span></button>
                <div className="form-footer"><span>Belum punya akun?</span><button type="button" className="footer-link" onClick={() => setLoginTab("register")}>Daftar Sekarang</button></div>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="casino-form register-form">
                <div className="input-group"><div className="input-icon"><Ico d={ICO.user} /></div><input type="text" placeholder="Nama Pengguna" className="casino-input" value={reg.username} onChange={e => setReg({ ...reg, username: e.target.value })} required /><div className="input-glow" /></div>
                <div className="input-group"><div className="input-icon"><Ico d={ICO.lock} /></div><input type="password" placeholder="Kata Sandi" className="casino-input" value={reg.password} onChange={e => setReg({ ...reg, password: e.target.value })} required /><div className="input-glow" /></div>
                <div className="input-group"><div className="input-icon"><Ico d={ICO.lock} /></div><input type="password" placeholder="Konfirmasi Kata Sandi" className="casino-input" value={reg.confirmPassword} onChange={e => setReg({ ...reg, confirmPassword: e.target.value })} required /><div className="input-glow" /></div>
                <div className="input-group">
                  <div className="input-icon"><Ico d={ICO.bank} /></div>
                  <select className="casino-input casino-select" value={reg.bank} onChange={e => setReg({ ...reg, bank: e.target.value })} required>
                    <option value="" disabled>Pilih Bank</option>
                    {BANKS.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                  <div className="input-glow" />
                </div>
                <div className="input-group"><div className="input-icon"><Ico d={ICO.card} /></div><input type="text" placeholder="Nomor Rekening" className="casino-input" value={reg.accountNumber} onChange={e => setReg({ ...reg, accountNumber: e.target.value })} required /><div className="input-glow" /></div>
                <div className="input-group"><div className="input-icon"><Ico d={ICO.person} /></div><input type="text" placeholder="Nama Pemilik Rekening" className="casino-input" value={reg.accountName} onChange={e => setReg({ ...reg, accountName: e.target.value })} required /><div className="input-glow" /></div>
                <button type="submit" className="casino-btn register-btn"><span className="btn-shine" /><span className="btn-text">DAFTAR</span><span className="btn-sparkle">✦</span></button>
                <div className="form-footer"><span>Sudah punya akun?</span><button type="button" className="footer-link" onClick={() => setLoginTab("login")}>Login Sekarang</button></div>
              </form>
            )}
          </div>
        </div>

        <div className="casino-footer-text"><span>♠</span><span>Bermain Bertanggung Jawab • 18+</span><span>♦</span></div>
      </div>
    </>
  );
}

/* ============================================================
   APP NAVBAR
   ============================================================ */
function AppNavbar({ user, panel, openPanel, logout, refreshUser }: {
  user: UserData; panel: Panel; openPanel: (p: Panel) => void; logout: () => void; refreshUser: () => void;
}) {
  const [mobileMenu, setMobileMenu] = useState(false);

  function handleRefresh() { refreshUser(); }

  const accountBtns = [
    { key: "deposit" as Panel, label: "Deposit", emoji: "💰" },
    { key: "withdraw" as Panel, label: "Withdraw", emoji: "💸" },
    { key: "riwayat" as Panel, label: "Riwayat", emoji: "📋" },
    { key: "profil" as Panel, label: "Profil", emoji: "👤" },
  ];

  return (
    <nav className="app-navbar">
      <div className="navbar-inner">
        <div className="navbar-logo">
          <span className="logo-diamond">♦</span>
          <span className="logo-text">GOLD CASINO</span>
        </div>

        <div className="navbar-balance" onClick={handleRefresh} title="Klik untuk refresh saldo">
          <div className="balance-icon">💰</div>
          <div className="balance-info">
            <div className="balance-label-nav">SALDO</div>
            <div className="balance-value-nav">{formatRupiah(user.balance)}</div>
          </div>
          <div className="balance-refresh"><Ico d={ICO.refresh} size={13} /></div>
        </div>

        <div className={`navbar-actions ${mobileMenu ? "open" : ""}`}>
          {accountBtns.map(btn => (
            <button
              key={btn.key}
              className={`nav-action-btn ${panel === btn.key ? "nav-action-active" : ""}`}
              onClick={() => { openPanel(btn.key); setMobileMenu(false); }}
            >
              <span className="nav-action-emoji">{btn.emoji}</span>
              <span className="nav-action-label">{btn.label}</span>
            </button>
          ))}
          <button className="nav-logout-btn" onClick={logout}>
            <Ico d={ICO.logout} size={16} />
            <span>Keluar</span>
          </button>
        </div>

        <button className="hamburger" onClick={() => setMobileMenu(!mobileMenu)}>
          <Ico d={mobileMenu ? ICO.close : ICO.menu} size={22} />
        </button>
      </div>
    </nav>
  );
}

/* ============================================================
   ACCOUNT PANEL (slide-in from right)
   ============================================================ */
function AccountPanel({ panel, user, showAlert, refreshUser, onClose }: {
  panel: Panel; user: UserData; showAlert: (msg: string, type?: "success" | "error" | "info") => void; refreshUser: () => void; onClose: () => void;
}) {
  return (
    <>
      <div className="panel-backdrop" onClick={onClose} />
      <div className="account-panel">
        <div className="panel-header">
          <div className="panel-title">
            {panel === "profil" && "👤 Profil"}
            {panel === "deposit" && "💰 Deposit"}
            {panel === "withdraw" && "💸 Withdraw"}
            {panel === "riwayat" && "📋 Riwayat"}
          </div>
          <button className="panel-close" onClick={onClose}><Ico d={ICO.close} size={20} /></button>
        </div>
        <div className="panel-body">
          {panel === "profil" && <ProfilPanel user={user} showAlert={showAlert} refreshUser={refreshUser} />}
          {panel === "deposit" && <DepositPanel user={user} showAlert={showAlert} refreshUser={refreshUser} />}
          {panel === "withdraw" && <WithdrawPanel user={user} showAlert={showAlert} refreshUser={refreshUser} />}
          {panel === "riwayat" && <RiwayatPanel />}
        </div>
      </div>
    </>
  );
}

/* ============================================================
   GAME LOBBY
   ============================================================ */
function GameLobby({ user, onPlay }: { user: UserData; onPlay: (g: typeof GAMES[0]) => void }) {
  const [filter, setFilter] = useState("Semua");
  const cats = ["Semua", "Slot", "Poker", "Live", "Cepat"];
  const filtered = filter === "Semua" ? GAMES : GAMES.filter(g => {
    if (filter === "Slot") return g.sub.toLowerCase().includes("slot");
    if (filter === "Poker") return g.sub.toLowerCase().includes("hold") || g.name.toLowerCase().includes("poker");
    if (filter === "Live") return g.badge === "LIVE";
    if (filter === "Cepat") return g.badge === "FAST";
    return true;
  });

  return (
    <div className="lobby">
      <div className="lobby-hero">
        <div className="hero-bg" style={{ background: FEATURED.gradient }} />
        <div className="hero-content">
          <div className="hero-badge-row">
            <span className="hero-featured-badge">⭐ FEATURED</span>
            <span className={`game-badge ${FEATURED.badgeClass}`}>{FEATURED.badge}</span>
          </div>
          <div className="hero-game-emoji">{FEATURED.emoji}</div>
          <h2 className="hero-game-name">{FEATURED.name}</h2>
          <p className="hero-game-sub">{FEATURED.sub} • {FEATURED.players} Pemain Online</p>
          <button className="hero-play-btn" onClick={() => onPlay(FEATURED)}>
            <span className="btn-shine" />▶ MAINKAN SEKARANG
          </button>
        </div>
        <div className="hero-glow" style={{ background: `radial-gradient(circle, ${FEATURED.glow}33 0%, transparent 70%)` }} />
      </div>

      <div className="lobby-section">
        <div className="lobby-section-header">
          <h3 className="section-heading">🎮 Semua Game</h3>
          <div className="filter-tabs">
            {cats.map(c => (
              <button key={c} className={`filter-tab ${filter === c ? "filter-active" : ""}`} onClick={() => setFilter(c)}>{c}</button>
            ))}
          </div>
        </div>

        <div className="games-grid">
          {filtered.map((game, i) => (
            <GameCard key={game.id} game={game} index={i} onPlay={onPlay} />
          ))}
        </div>
      </div>

      <div className="lobby-marquee">
        <div className="marquee-track">
          {[...Array(3)].map((_, ri) => (
            <span key={ri}>
              {["🎉 Lucky7 menang Rp 2.500.000", "🏆 GoldenKing jackpot Rp 15.000.000", "💎 StarPlayer menang Rp 4.800.000", "🔥 CasinoMaster menang Rp 8.200.000", "👑 VIPPlayer jackpot Rp 22.000.000"].map((t, i) => (
                <span key={i} className="marquee-item">✦ {t}</span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function GameCard({ game, index, onPlay }: { game: typeof GAMES[0]; index: number; onPlay: (g: typeof GAMES[0]) => void }) {
  return (
    <div className="game-card" style={{ animationDelay: `${index * 0.06}s` }} onClick={() => onPlay(game)}>
      <div className="game-card-bg" style={{ background: game.gradient }} />
      <div className="game-card-glow" style={{ background: `radial-gradient(circle at 50% 30%, ${game.glow}44 0%, transparent 65%)` }} />
      <div className="game-card-inner">
        <div className="game-badge-row">
          <span className={`game-badge ${game.badgeClass}`}>{game.badge}</span>
          <span className="game-players">👥 {game.players}</span>
        </div>
        <div className="game-emoji">{game.emoji}</div>
        <div className="game-info">
          <div className="game-name">{game.name}</div>
          <div className="game-sub">{game.sub}</div>
        </div>
        <button className="game-play-btn" onClick={e => { e.stopPropagation(); onPlay(game); }}>
          <span className="btn-shine" />▶ MAINKAN
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   GAME MODAL
   ============================================================ */
function GameModal({ game, onClose }: { game: typeof GAMES[0]; onClose: () => void }) {
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<string[] | null>(null);
  const [bet, setBet] = useState(10000);
  const [win, setWin] = useState<number | null>(null);

  const symbols = ["🍒", "💎", "🍋", "⭐", "🔔", "7️⃣", "💰", "🎯"];

  function spin() {
    setSpinning(true); setResult(null); setWin(null);
    setTimeout(() => {
      const r = [
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)],
      ];
      setResult(r);
      if (r[0] === r[1] && r[1] === r[2]) setWin(bet * 10);
      else if (r[0] === r[1] || r[1] === r[2]) setWin(bet * 2);
      else setWin(0);
      setSpinning(false);
    }, 1500);
  }

  return (
    <div className="game-modal-overlay" onClick={onClose}>
      <div className="game-modal" onClick={e => e.stopPropagation()}>
        <div className="game-modal-bg" style={{ background: game.gradient }} />
        <div className="game-modal-glow" style={{ background: `radial-gradient(circle, ${game.glow}33 0%, transparent 70%)` }} />
        <button className="game-modal-close" onClick={onClose}><Ico d={ICO.close} size={20} /></button>

        <div className="game-modal-inner">
          <div className="game-modal-header">
            <span className="modal-emoji">{game.emoji}</span>
            <div>
              <div className="modal-game-name">{game.name}</div>
              <div className="modal-game-sub">{game.sub}</div>
            </div>
          </div>

          <div className="slot-machine-display">
            <div className="slot-reels-big">
              {(result ? result : ["🎰","🎰","🎰"]).map((sym, i) => (
                <div key={i} className={`reel-big ${spinning ? "reel-spinning" : ""}`}>
                  <span>{spinning ? symbols[Math.floor(Math.random() * symbols.length)] : sym}</span>
                </div>
              ))}
            </div>

            {win !== null && !spinning && (
              <div className={`win-display ${win > 0 ? "win-positive" : "win-zero"}`}>
                {win > 0 ? `🎉 MENANG! +${formatRupiah(win)}` : "Coba lagi! Semangat!"}
              </div>
            )}
          </div>

          <div className="bet-controls">
            <div className="bet-label">Taruhan:</div>
            <div className="bet-buttons">
              {[5000, 10000, 25000, 50000].map(b => (
                <button key={b} className={`bet-btn ${bet === b ? "bet-active" : ""}`} onClick={() => setBet(b)}>
                  {b >= 1000 ? `${b / 1000}K` : b}
                </button>
              ))}
            </div>
          </div>

          <button className="spin-btn" onClick={spin} disabled={spinning}>
            <span className="btn-shine" />
            {spinning ? <><span className="spinner" />MEMUTAR...</> : <>▶ PUTAR ({formatRupiah(bet)})</>}
          </button>

          <div className="modal-note">* Game ini adalah simulasi demo</div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   PANEL: PROFIL
   ============================================================ */
function ProfilPanel({ user, showAlert, refreshUser }: { user: UserData; showAlert: (msg: string, type?: "success" | "error" | "info") => void; refreshUser: () => void; }) {
  const [showPw, setShowPw] = useState(false);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ password: user.password, bank: user.bank, accountNumber: user.accountNumber, accountName: user.accountName });

  function save(e: React.FormEvent) {
    e.preventDefault();
    const users = getUsers(); users[user.username] = { ...users[user.username], ...form };
    saveUsers(users); refreshUser(); setEditing(false); showAlert("Profil diperbarui!");
  }

  return (
    <div className="panel-section">
      <div className="panel-avatar">👑</div>
      <div className="panel-username">{user.username}</div>
      <div className="panel-balance-tag">{formatRupiah(user.balance)}</div>

      {!editing ? (
        <div className="panel-fields">
          {[
            { label: "Nama Pengguna", value: user.username, ico: ICO.user },
            { label: "Kata Sandi", value: showPw ? user.password : "••••••••", ico: ICO.lock, toggle: () => setShowPw(!showPw) },
            { label: "Bank", value: user.bank, ico: ICO.bank },
            { label: "Nama Pemilik", value: user.accountName, ico: ICO.person },
            { label: "Nomor Rekening", value: user.accountNumber, ico: ICO.card },
          ].map(f => (
            <div key={f.label} className="panel-field">
              <div className="panel-field-label"><Ico d={f.ico} size={13} />{f.label}</div>
              <div className="panel-field-val-row">
                <span className="panel-field-value">{f.value}</span>
                {f.toggle && <button type="button" className="pw-toggle" onClick={f.toggle}><Ico d={showPw ? ICO.eyeOff : ICO.eye} size={14} /></button>}
              </div>
            </div>
          ))}
          <button className="panel-btn panel-btn-gold" onClick={() => setEditing(true)}>Edit Profil</button>
        </div>
      ) : (
        <form onSubmit={save} className="casino-form" style={{ marginTop: 16 }}>
          <div className="input-group"><div className="input-icon"><Ico d={ICO.lock} /></div><input type={showPw ? "text" : "password"} placeholder="Kata Sandi Baru" className="casino-input" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} /><button type="button" className="pw-toggle" onClick={() => setShowPw(!showPw)}><Ico d={showPw ? ICO.eyeOff : ICO.eye} size={14} /></button></div>
          <div className="input-group"><div className="input-icon"><Ico d={ICO.bank} /></div><select className="casino-input casino-select" value={form.bank} onChange={e => setForm({ ...form, bank: e.target.value })}>{BANKS.map(b => <option key={b} value={b}>{b}</option>)}</select></div>
          <div className="input-group"><div className="input-icon"><Ico d={ICO.person} /></div><input type="text" placeholder="Nama Pemilik" className="casino-input" value={form.accountName} onChange={e => setForm({ ...form, accountName: e.target.value })} /></div>
          <div className="input-group"><div className="input-icon"><Ico d={ICO.card} /></div><input type="text" placeholder="Nomor Rekening" className="casino-input" value={form.accountNumber} onChange={e => setForm({ ...form, accountNumber: e.target.value })} /></div>
          <div style={{ display: "flex", gap: 8 }}>
            <button type="submit" className="panel-btn panel-btn-gold" style={{ flex: 1 }}>Simpan</button>
            <button type="button" className="panel-btn panel-btn-ghost" style={{ flex: 1 }} onClick={() => setEditing(false)}>Batal</button>
          </div>
        </form>
      )}
    </div>
  );
}

/* ============================================================
   PANEL: DEPOSIT
   ============================================================ */
function DepositPanel({ user, showAlert, refreshUser }: { user: UserData; showAlert: (msg: string, type?: "success" | "error" | "info") => void; refreshUser: () => void; }) {
  const [amount, setAmount] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState("");
  const [processing, setProcessing] = useState(false);

  const QUICK = [
    { label: "10K", value: 10000 }, { label: "30K", value: 30000 },
    { label: "50K 🎁+30%", value: 50000, promo: true }, { label: "100K", value: 100000 },
  ];

  function handlePhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return;
    setPhotoName(file.name);
    const r = new FileReader(); r.onload = ev => setPhoto(ev.target?.result as string); r.readAsDataURL(file);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const num = parseInt(amount);
    if (!num || num < 10000) { showAlert("Minimal deposit Rp 10.000", "error"); return; }
    if (!photo) { showAlert("Harap lampirkan bukti transfer!", "error"); return; }
    setProcessing(true);
    setTimeout(() => {
      const isPromo = num === 50000;
      const final = isPromo ? Math.floor(num * 1.3) : num;
      const users = getUsers(); users[user.username].balance += final; saveUsers(users);
      const txs = getTransactions();
      txs.push({ id: Date.now().toString(), type: "Deposit", amount: final, date: new Date().toISOString(), note: isPromo ? "+30% bonus" : undefined });
      saveTransactions(txs); refreshUser();
      setAmount(""); setPhoto(null); setPhotoName(""); setProcessing(false);
      showAlert(isPromo ? `Deposit + bonus 30%! Total: ${formatRupiah(final)}` : `Deposit ${formatRupiah(final)} berhasil!`);
    }, 2000);
  }

  return (
    <div className="panel-section">
      <div className="stake-info-box">
        <div className="stake-info-title">Rekening Tujuan</div>
        <div className="stake-bank-name">💳 DANA</div>
        <div className="stake-bank-num">0852-2226-183</div>
        <div className="stake-info-note">Transfer lalu upload bukti di bawah</div>
      </div>

      {processing ? (
        <div className="processing-box">
          <div className="processing-icon">⏳</div>
          <div className="processing-title">DEPOSIT SEDANG DIPROSES</div>
          <div className="processing-sub">Tunggu 3 - 5 menit</div>
        </div>
      ) : (
        <form onSubmit={submit} className="casino-form">
          <div className="quick-grid">
            {QUICK.map(q => (
              <button key={q.value} type="button" className={`quick-chip ${amount === String(q.value) ? "quick-chip-active" : ""} ${(q as any).promo ? "quick-chip-promo" : ""}`} onClick={() => setAmount(String(q.value))}>
                {q.label}
              </button>
            ))}
          </div>
          <div className="input-group"><div className="input-icon"><Ico d={ICO.money} /></div><input type="number" placeholder="Jumlah Deposit (Rp)" className="casino-input" value={amount} onChange={e => setAmount(e.target.value)} min={10000} required /></div>
          {amount && parseInt(amount) === 50000 && <div className="promo-note">🎉 Bonus 30% → Total: {formatRupiah(65000)}</div>}
          <div className="upload-area" onClick={() => document.getElementById("pphoto")?.click()}>
            <input id="pphoto" type="file" accept="image/*" style={{ display: "none" }} onChange={handlePhoto} />
            {photo ? <div className="upload-preview"><img src={photo} alt="bukti" /><span className="upload-filename">{photoName}</span></div>
              : <div className="upload-placeholder"><Ico d={ICO.upload} size={22} /><span>Upload Bukti Transfer</span></div>}
          </div>
          <button type="submit" className="panel-btn panel-btn-gold"><span className="btn-shine" />Kirim Deposit ✦</button>
        </form>
      )}
    </div>
  );
}

/* ============================================================
   PANEL: WITHDRAW
   ============================================================ */
function WithdrawPanel({ user, showAlert, refreshUser }: { user: UserData; showAlert: (msg: string, type?: "success" | "error" | "info") => void; refreshUser: () => void; }) {
  const [amount, setAmount] = useState("");
  const [processing, setProcessing] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const num = parseInt(amount);
    if (!num || num < 10000) { showAlert("Minimal penarikan Rp 10.000", "error"); return; }
    if (num > user.balance) { showAlert("Saldo tidak mencukupi!", "error"); return; }
    setProcessing(true);
    setTimeout(() => {
      const users = getUsers(); users[user.username].balance -= num; saveUsers(users);
      const txs = getTransactions();
      txs.push({ id: Date.now().toString(), type: "Withdraw", amount: num, date: new Date().toISOString() });
      saveTransactions(txs); refreshUser();
      setAmount(""); setProcessing(false);
      showAlert(`Penarikan ${formatRupiah(num)} berhasil!`);
    }, 2000);
  }

  return (
    <div className="panel-section">
      <div className="stake-info-box">
        <div className="stake-info-title">Rekening Terdaftar</div>
        <div className="stake-bank-name">🏦 {user.bank}</div>
        <div className="stake-bank-num">{user.accountNumber}</div>
        <div className="stake-info-note">a/n {user.accountName}</div>
      </div>
      <div className="balance-mini-row">Saldo: <strong>{formatRupiah(user.balance)}</strong></div>

      {processing ? (
        <div className="processing-box">
          <div className="processing-icon">⏳</div>
          <div className="processing-title">WITHDRAW SEDANG DIPROSES</div>
          <div className="processing-sub">Harap Tunggu 3 - 5 Menit</div>
        </div>
      ) : (
        <form onSubmit={submit} className="casino-form">
          <div className="input-group"><div className="input-icon"><Ico d={ICO.money} /></div><input type="number" placeholder="Jumlah Penarikan (Rp)" className="casino-input" value={amount} onChange={e => setAmount(e.target.value)} min={10000} max={user.balance} required /></div>
          {amount && parseInt(amount) > user.balance && <div className="error-note">⚠️ Saldo tidak mencukupi!</div>}
          <button type="submit" className="panel-btn panel-btn-red"><span className="btn-shine" />Kirim Penarikan ✦</button>
        </form>
      )}
    </div>
  );
}

/* ============================================================
   PANEL: RIWAYAT
   ============================================================ */
function RiwayatPanel() {
  const txs = getTransactions().slice().reverse();
  return (
    <div className="panel-section">
      {txs.length === 0 ? (
        <div className="panel-empty"><div style={{ fontSize: 40 }}>📋</div><div>Belum ada transaksi</div></div>
      ) : (
        <div className="riwayat-list">
          {txs.map((tx, i) => (
            <div key={tx.id} className={`riwayat-item ${tx.type === "Deposit" ? "riwayat-deposit" : "riwayat-withdraw"}`} style={{ animationDelay: `${i * 0.04}s` }}>
              <div className="riwayat-icon-sm">{tx.type === "Deposit" ? "💰" : "💸"}</div>
              <div className="riwayat-info"><div className="riwayat-type">{tx.type}</div><div className="riwayat-date">{formatDate(tx.date)}</div>{tx.note && <div className="riwayat-note">✦ {tx.note}</div>}</div>
              <div className={`riwayat-amount ${tx.type === "Deposit" ? "amount-plus" : "amount-minus"}`}>{tx.type === "Deposit" ? "+" : "-"}{formatRupiah(tx.amount)}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
