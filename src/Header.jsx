export default function Header() {
  return (
    <header>
      {/* ═══════════════ NAVBAR ═══════════════ */}
      <nav className="nav">
        <div className="nav-logo">
          Vr<span>Story</span>
        </div>

        <div className="nav-links">
          <a href="#">Explore</a>
          <a href="#">Resources</a>
          <a href="#">Pricing</a>
        </div>

        <div className="nav-right">
          <button className="btn-login">Log in</button>
          <button className="btn-primary">Start Creating</button>
        </div>
      </nav>

      {/* ═══════════════ HERO ═══════════════ */}
      <section className="hero">
        {/* Text block */}
        <div className="hero-content">
          <div className="hero-badge">🌟 Interactive Storytelling Platform</div>
          <h1>
            Let's Create<br />
            Your <span>Story</span><br />
            Together!
          </h1>
          <p>
            Vi Story is an interactive tool that makes it easy for anyone
            to produce engaging digital experiences.
          </p>
          <div className="hero-btns">
            <button className="btn-white" style={{ color: '#6b2fa0' }}>Discover</button>
            <button className="btn-outline-white">▶ Watch Demo</button>
          </div>
        </div>

        {/* 3D character + floating orbs */}
        <div className="hero-visual">
          <div style={{ position: 'relative' }}>
            <div className="hero-char">🧑‍💻</div>
            <div className="float-orb planet">🪐</div>
            <div className="float-orb check">✓</div>
            <div className="float-orb star" style={{ animationDelay: '1s' }}>✦</div>
          </div>
        </div>

        {/* Background decorative blobs */}
        <div className="geo-shape" style={{ width: 250, height: 250, top: '-60px', left: '40%' }} />
        <div className="geo-shape" style={{ width: 180, height: 180, bottom: '40px', left: '30%' }} />
      </section>
    </header>
  );
}