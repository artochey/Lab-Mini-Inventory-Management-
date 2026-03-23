import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Dashboard } from './Dashboard';
import { Products } from './Products';
import { useInventory } from '../hooks/useInventory';

/* ─── inject global styles once ─────────────────────────────────────── */
const style = document.createElement('style');
style.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

  :root {
    --bg:        #f5f7fa;
    --surface:   #ffffff;
    --border:    rgba(0,0,0,0.08);
    --cyan:      #0070f3;
    --cyan-dim:  rgba(0,112,243,0.10);
    --cyan-glow: 0 0 20px rgba(0,112,243,0.25);
    --text:      #111827;
    --muted:     #9ca3af;
    --danger:    #ef4444;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
  }

  /* ── nav glass pill ─────────────────────────────────── */
  .nav-root {
    position: sticky;
    top: 0;
    z-index: 100;
    padding: 18px 0;
    background: rgba(255,255,255,0.85);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    border-bottom: 1px solid var(--border);
    box-shadow: 0 1px 12px rgba(0,0,0,0.06);
  }

  .nav-inner {
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 32px;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 16px;
  }

  .nav-left   { display: flex; align-items: center; }
  .nav-center { display: flex; justify-content: center; }
  .nav-right  { display: flex; align-items: center; justify-content: flex-end; }

  /* ── page content ───────────────────────────────────── */
  .page-content {
    max-width: 1280px;
    margin: 0 auto;
    padding: 32px 32px;
  }

  /* ── wordmark ───────────────────────────────────────── */
  .wordmark {
    display: flex;
    align-items: center;
    gap: 12px;
    text-decoration: none;
    flex-shrink: 0;
  }

  .wordmark-icon {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: linear-gradient(135deg, #00e5ff 0%, #0070f3 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: var(--cyan-glow);
    flex-shrink: 0;
  }

  .wordmark-icon svg { width: 20px; height: 20px; color: #fff; }

  .wordmark-text { line-height: 1; }

  .wordmark-title {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 18px;
    color: var(--text);
    letter-spacing: -0.3px;
  }

  .wordmark-sub {
    font-size: 11px;
    color: var(--muted);
    margin-top: 2px;
    font-weight: 500;
    letter-spacing: 0.3px;
  }

  /* ── divider ────────────────────────────────────────── */
  .nav-divider {
    width: 1px;
    height: 28px;
    background: var(--border);
  }

  /* ── nav links ──────────────────────────────────────── */
  .nav-links {
    display: flex;
    gap: 4px;
    background: rgba(0,0,0,0.04);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 4px;
  }

  .nav-link {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 8px 16px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 600;
    text-decoration: none;
    color: var(--muted);
    transition: color 0.2s, background 0.2s;
    position: relative;
    white-space: nowrap;
  }

  .nav-link svg { width: 16px; height: 16px; flex-shrink: 0; }

  .nav-link:hover { color: var(--text); background: rgba(0,0,0,0.05); }

  .nav-link.active {
    color: var(--bg);
    background: var(--cyan);
    box-shadow: var(--cyan-glow);
  }

  .nav-link.active svg { color: var(--bg); }

  /* ── spacer ─────────────────────────────────────────── */
  .nav-spacer { flex: 1; }

  /* ── badge ──────────────────────────────────────────── */
  .stock-badge {
    display: flex;
    align-items: center;
    gap: 10px;
    background: linear-gradient(135deg, rgba(0,229,255,0.1) 0%, rgba(0,112,243,0.1) 100%);
    border: 2px solid rgba(0,112,243,0.3);
    border-radius: 14px;
    padding: 14px 22px;
    flex-shrink: 0;
    box-shadow: 0 4px 16px rgba(0,112,243,0.15), inset 0 1px 1px rgba(255,255,255,0.3);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transition: all 0.3s ease;
  }

  .stock-badge:hover {
    border-color: rgba(0,112,243,0.5);
    box-shadow: 0 6px 24px rgba(0,112,243,0.25), inset 0 1px 1px rgba(255,255,255,0.3);
    transform: translateY(-2px);
  }

  .stock-badge-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: linear-gradient(135deg, #00e5ff 0%, #0070f3 100%);
    box-shadow: 0 0 12px rgba(0,112,243,0.6);
    animation: pulse-dot 2s ease-in-out infinite;
  }

  @keyframes pulse-dot {
    0%, 100% { box-shadow: 0 0 12px rgba(0,112,243,0.6), 0 0 20px rgba(0,112,243,0.2); }
    50%       { box-shadow: 0 0 6px rgba(0,112,243,0.3), 0 0 10px rgba(0,112,243,0.1); }
  }

  .stock-badge-count {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 16px;
    background: linear-gradient(135deg, #00e5ff 0%, #0070f3 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .stock-badge-label {
    font-size: 12px;
    color: var(--muted);
    font-weight: 600;
    letter-spacing: 0.2px;
  }

  /* ── page wrapper ───────────────────────────────────── */
  .page-root {
    min-height: 100vh;
    background:
      radial-gradient(ellipse 80% 40% at 50% -5%, rgba(0,112,243,0.07) 0%, transparent 60%),
      var(--bg);
  }
`;
if (!document.getElementById('app-styles')) {
  style.id = 'app-styles';
  document.head.appendChild(style);
}

/* ─── icon helpers ───────────────────────────────────────────────────── */
const IconBox = () => (
  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4M4 7l8 4m-8-4v10l8 4m0-10V17" />
  </svg>
);

const IconHome = () => (
  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M3 12l9-9 9 9M5 10v9a1 1 0 001 1h4v-5h4v5h4a1 1 0 001-1v-9" />
  </svg>
);

/* ─── App ────────────────────────────────────────────────────────────── */
function App() {
  const { products, addProduct, updateQuantity, deleteProduct } = useInventory();
  const location = useLocation();
  const isDashboard = location.pathname === '/';

  return (
    <div className="page-root">
      <nav className="nav-root">
        <div className="nav-inner">
          {/* Left — wordmark */}
          <div className="nav-left">
            <Link to="/" className="wordmark">
              <div className="wordmark-icon"><IconBox /></div>
              <div className="wordmark-text">
                <div className="wordmark-title">StockManager</div>
                <div className="wordmark-sub">Inventory Management System</div>
              </div>
            </Link>
          </div>

          {/* Center — nav pills */}
          <div className="nav-center">
            <div className="nav-links">
              <Link to="/" className={`nav-link${isDashboard ? ' active' : ''}`}>
                <IconHome />
                Dashboard
              </Link>
              <Link to="/products" className={`nav-link${!isDashboard ? ' active' : ''}`}>
                <IconBox />
                Product Management
              </Link>
            </div>
          </div>

          {/* Right — stock badge */}
          <div className="nav-right">
            <div className="stock-badge">
              <div className="stock-badge-dot" />
              <span className="stock-badge-count">{products.length}</span>
              <span className="stock-badge-label">Inventory</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="page-content">
        <Routes>
          <Route path="/" element={<Dashboard products={products} />} />
          <Route
            path="/products"
            element={
              <Products
                products={products}
                onAddProduct={addProduct}
                onUpdateQuantity={updateQuantity}
                onDeleteProduct={deleteProduct}
              />
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
