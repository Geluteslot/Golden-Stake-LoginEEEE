import { useState, useEffect, useRef } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;
}

interface Coin {
  id: number;
  x: number;
  y: number;
  rotation: number;
  speed: number;
  size: number;
}

const BANKS = ["BCA", "GOPAY", "DANA", "BRI", "BSI", "BNI", "ShopeePay"];
const GOLD_COLORS = ["#FFD700", "#FFC107", "#FFED4A", "#F5C518", "#E8B84B", "#FFB347"];

function useParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const initial = Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      speedX: (Math.random() - 0.5) * 0.08,
      speedY: -Math.random() * 0.12 - 0.03,
      opacity: Math.random() * 0.8 + 0.2,
      color: GOLD_COLORS[Math.floor(Math.random() * GOLD_COLORS.length)],
    }));
    setParticles(initial);

    const interval = setInterval(() => {
      setParticles((prev) =>
        prev.map((p) => {
          let newY = p.y + p.speedY;
          let newX = p.x + p.speedX;
          if (newY < -5) { newY = 105; newX = Math.random() * 100; }
          if (newX < -5 || newX > 105) newX = Math.random() * 100;
          return { ...p, x: newX, y: newY };
        })
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return particles;
}

function useCoins() {
  const [coins, setCoins] = useState<Coin[]>([]);

  useEffect(() => {
    const initial = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 90 + 5,
      y: Math.random() * 100,
      rotation: Math.random() * 360,
      speed: Math.random() * 0.05 + 0.02,
      size: Math.random() * 20 + 15,
    }));
    setCoins(initial);

    const interval = setInterval(() => {
      setCoins((prev) =>
        prev.map((c) => {
          let newY = c.y + c.speed;
          if (newY > 110) { newY = -10; }
          return { ...c, y: newY, rotation: (c.rotation + 1) % 360 };
        })
      );
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return coins;
}

function ParticlesLayer() {
  const particles = useParticles();
  const coins = useCoins();

  return (
    <div className="particles-container">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
          }}
        />
      ))}
      {coins.map((c) => (
        <div
          key={c.id}
          className="floating-coin"
          style={{
            left: `${c.x}%`,
            top: `${c.y}%`,
            width: `${c.size}px`,
            height: `${c.size}px`,
            transform: `rotate(${c.rotation}deg) rotateY(${c.rotation}deg)`,
          }}
        >
          <div className="coin-inner">$</div>
        </div>
      ))}
    </div>
  );
}

function UserIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    </svg>
  );
}

function BankIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
    </svg>
  );
}

function CreditCardIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
      <line x1="1" y1="10" x2="23" y2="10"/>
    </svg>
  );
}

function PersonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 1-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  );
}

function DiamondIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="url(#diamondGrad)" strokeWidth="1.5">
      <defs>
        <linearGradient id="diamondGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD700"/>
          <stop offset="100%" stopColor="#FFA500"/>
        </linearGradient>
      </defs>
      <path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41l-7.59-7.59a2.41 2.41 0 0 0-3.41 0Z"/>
    </svg>
  );
}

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

export default function Home() {
  const [tab, setTab] = useState<"login" | "register">("login");
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [registerData, setRegisterData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    bank: "",
    accountNumber: "",
    accountName: "",
  });
  const [shimmer, setShimmer] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setShimmer((s) => (s + 1) % 100);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
  }

  function handleRegister(e: React.FormEvent) {
    e.preventDefault();
  }

  return (
    <div className="casino-root">
      <ParticlesLayer />

      <div className="casino-bg-overlay" />

      <div className="casino-bg-art">
        <div className="casino-woman-silhouette" />
        <div className="casino-chips-scatter">
          {[...Array(6)].map((_, i) => (
            <div key={i} className={`chip chip-${i + 1}`} />
          ))}
        </div>
        <div className="casino-cards-scatter">
          {["♠", "♥", "♦", "♣"].map((suit, i) => (
            <div key={i} className={`playing-card card-${i + 1}`}>{suit}</div>
          ))}
        </div>
      </div>

      <SlotMachineDecor side="left" />
      <SlotMachineDecor side="right" />

      <div className="casino-center">
        <div className="casino-title-area">
          <div className="title-emblem">
            <DiamondIcon />
            <span className="title-stars">✦</span>
          </div>
          <h1 className="casino-title">
            <span className="title-welcome">WELCOME TO</span>
            <span className="title-brand">STAKE SLOTS</span>
          </h1>
          <div className="title-divider">
            <span>✦</span>
            <span className="divider-line" />
            <span>♠</span>
            <span className="divider-line" />
            <span>✦</span>
          </div>
        </div>

        <div className="casino-card">
          <div className="casino-card-shine" style={{ left: `${shimmer}%` }} />
          <div className="tab-switcher">
            <button
              className={`tab-btn ${tab === "login" ? "tab-active" : ""}`}
              onClick={() => setTab("login")}
            >
              <span>LOGIN</span>
            </button>
            <button
              className={`tab-btn ${tab === "register" ? "tab-active" : ""}`}
              onClick={() => setTab("register")}
            >
              <span>DAFTAR AKUN</span>
            </button>
          </div>

          <div className="form-panel">
            {tab === "login" ? (
              <form onSubmit={handleLogin} className="casino-form">
                <div className="input-group">
                  <div className="input-icon"><UserIcon /></div>
                  <input
                    type="text"
                    placeholder="Nama Pengguna"
                    className="casino-input"
                    value={loginData.username}
                    onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                  />
                  <div className="input-glow" />
                </div>

                <div className="input-group">
                  <div className="input-icon"><LockIcon /></div>
                  <input
                    type="password"
                    placeholder="Kata Sandi"
                    className="casino-input"
                    value={loginData.password}
                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  />
                  <div className="input-glow" />
                </div>

                <div className="forgot-row">
                  <a href="#" className="forgot-link">Lupa Password?</a>
                </div>

                <button type="submit" className="casino-btn login-btn">
                  <span className="btn-shine" />
                  <span className="btn-text">LOGIN</span>
                  <span className="btn-sparkle">✦</span>
                </button>

                <div className="form-footer">
                  <span>Belum punya akun?</span>
                  <button type="button" className="footer-link" onClick={() => setTab("register")}>
                    Daftar Sekarang
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="casino-form register-form">
                <div className="input-group">
                  <div className="input-icon"><UserIcon /></div>
                  <input
                    type="text"
                    placeholder="Nama Pengguna"
                    className="casino-input"
                    value={registerData.username}
                    onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })}
                  />
                  <div className="input-glow" />
                </div>

                <div className="input-group">
                  <div className="input-icon"><LockIcon /></div>
                  <input
                    type="password"
                    placeholder="Kata Sandi"
                    className="casino-input"
                    value={registerData.password}
                    onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                  />
                  <div className="input-glow" />
                </div>

                <div className="input-group">
                  <div className="input-icon"><LockIcon /></div>
                  <input
                    type="password"
                    placeholder="Konfirmasi Kata Sandi"
                    className="casino-input"
                    value={registerData.confirmPassword}
                    onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                  />
                  <div className="input-glow" />
                </div>

                <div className="input-group">
                  <div className="input-icon"><BankIcon /></div>
                  <select
                    className="casino-input casino-select"
                    value={registerData.bank}
                    onChange={(e) => setRegisterData({ ...registerData, bank: e.target.value })}
                  >
                    <option value="" disabled>Pilih Bank</option>
                    {BANKS.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                  <div className="input-glow" />
                </div>

                <div className="input-group">
                  <div className="input-icon"><CreditCardIcon /></div>
                  <input
                    type="text"
                    placeholder="Nomor Rekening"
                    className="casino-input"
                    value={registerData.accountNumber}
                    onChange={(e) => setRegisterData({ ...registerData, accountNumber: e.target.value })}
                  />
                  <div className="input-glow" />
                </div>

                <div className="input-group">
                  <div className="input-icon"><PersonIcon /></div>
                  <input
                    type="text"
                    placeholder="Nama Pemilik Rekening"
                    className="casino-input"
                    value={registerData.accountName}
                    onChange={(e) => setRegisterData({ ...registerData, accountName: e.target.value })}
                  />
                  <div className="input-glow" />
                </div>

                <button type="submit" className="casino-btn register-btn">
                  <span className="btn-shine" />
                  <span className="btn-text">DAFTAR</span>
                  <span className="btn-sparkle">✦</span>
                </button>

                <div className="form-footer">
                  <span>Sudah punya akun?</span>
                  <button type="button" className="footer-link" onClick={() => setTab("login")}>
                    Login Sekarang
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <div className="casino-footer-text">
          <span>♠</span>
          <span>Bermain Bertanggung Jawab • 18+</span>
          <span>♦</span>
        </div>
      </div>
    </div>
  );
}
