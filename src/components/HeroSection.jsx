export default function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-grid glass-panel">
          <div className="hero-content">
            <div className="hero-badges">
              <span className="pill-badge gold-badge">Atlas Thread India</span>
              <span className="pill-badge">Make in India</span>
              <span className="pill-badge">TEX 25 · TKT-60</span>
            </div>

            <h1>
              Threads Woven With
              <span className="gradient-text">Strength &amp; Precision</span>
            </h1>

            <p className="hero-desc">
              Welcome to <strong>Atlas Thread Industry (India)</strong>. From precision{" "}
              <strong>300-meter spun polyester</strong> to our iconic <strong>Do Hathi Chhap</strong> heavy-duty
              threads, every spool is engineered for zero-breakage strength, silky finish, and lasting color brilliance.
            </p>

            <div className="hero-actions">
              <a href="#products" className="btn-primary">
                Explore Our Threads
              </a>
              <a href="#about" className="btn-glass">
                About Us
              </a>
            </div>

            <div className="hero-metrics">
              <div className="metric-item glass-card">
                <strong>TEX 25</strong>
                <span>TKT-60 Precision</span>
              </div>
              <div className="metric-item glass-card">
                <strong>100+</strong>
                <span>Vibrant Shades</span>
              </div>
              <div className="metric-item glass-card">
                <strong>300m</strong>
                <span>Precision Tubes</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-showcase-card glass-card">
              <img
                src="/images/img-16.jpeg"
                alt="Atlas Super 300 Mtr Spun Polyester Thread Box"
                className="hero-main-img"
              />
              <div className="hero-floating-tag glass-panel">
                <span className="dot" />
                <div>
                  <strong>Atlas Super &amp; Gold</strong>
                  <small>100 Tubes · Colorfast Polyester</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
