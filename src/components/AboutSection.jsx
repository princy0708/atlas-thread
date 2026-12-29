import { PRAISE_ITEMS } from "../data/catalog";

export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-heading">
          <span className="pill-badge">Our Heritage</span>
          <h2>50 Years of Unbroken Craftsmanship</h2>
          <p>A half-century journey of family dedication, industrial precision, and unwavering trust across India.</p>
        </div>

        <div className="about-grid">
          <div className="about-story glass-panel">
            <h3>This is a 50 Years Legacy of Ours</h3>
            <p>
              I am <strong>Bhaskar Sharma</strong>. For five decades, <strong>Atlas Thread</strong> has stood as a pillar of quality in Indian thread
              manufacturing. What began fifty years ago with a simple promise—to craft threads that never snap under
              pressure and hold their color for generations—has grown into a trusted name across tailoring houses,
              apparel exporters, cobblers, bookbinders, and industrial workshops nationwide.
            </p>
            <p>
              Across fifty years of evolving machinery and fashion, our core values have remained timeless: high-tenacity
              spun polyester, uniform twist, smooth knot-free winding, and honest yardage on every single tube—whether
              it is our flagship <strong>Atlas Super 300 Mtr</strong>, <strong>Atlas Gold</strong>, or the legendary{" "}
              <strong>Do Hathi Chhap No. 10</strong>.
            </p>

            <div className="legacy-pillars">
              <div className="pillar glass-card">
                <span className="pillar-icon">&#9733;</span>
                <div>
                  <h4>Zero-Breakage Tensile Strength</h4>
                  <p>Engineered for high-speed industrial &amp; domestic sewing machines without fraying.</p>
                </div>
              </div>
              <div className="pillar glass-card">
                <span className="pillar-icon">&#10022;</span>
                <div>
                  <h4>True-Tone Colorfast Dyeing</h4>
                  <p>Over 100+ rich, wash-fast shades from subtle pastels to deep industrial blues.</p>
                </div>
              </div>
              <div className="pillar glass-card">
                <span className="pillar-icon">&#9830;</span>
                <div>
                  <h4>Make in India Excellence</h4>
                  <p>Processed in India under strict quality checks for 50 proud years.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="about-photo-card glass-panel">
            <div className="photo-frame">
              <img
                src="/images/img-26.jpeg"
                alt="Bhaskar Sharma — Atlas Thread"
                className="founder-photo"
              />
              <div className="legacy-stamp glass-card">
                <strong>50</strong>
                <span>
                  Years
                  <br />
                  Legacy
                </span>
              </div>
            </div>
            <div className="photo-caption">
              <h3>Bhaskar Sharma</h3>
              <p>Atlas Thread Industry (India)</p>
            </div>
          </div>
        </div>

        <div className="praise-section">
          <div className="praise-header">
            <h3>Why Tailors, Artisans &amp; Industries Praise Atlas Threads</h3>
          </div>
          <div className="praise-grid">
            {PRAISE_ITEMS.map((item) => (
              <article key={item.author} className="praise-card glass-panel">
                <div className="stars" aria-label="5 out of 5 stars">
                  &#9733;&#9733;&#9733;&#9733;&#9733;
                </div>
                <p className="quote">&ldquo;{item.quote}&rdquo;</p>
                <div className="author">
                  <strong>{item.author}</strong>
                  <span>{item.role}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
