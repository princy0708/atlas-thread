import { ROTARY_ITEMS } from "../data/catalog";

export default function RotatoryShowcase({ onOpenLightbox }) {
  return (
    <section className="rotatory-section" aria-label="3D Rotating Thread Showcase">
      <div className="container">
        <div className="rotatory-header">
          <span className="pill-badge">50th Anniversary Showcase</span>
          <p className="rotatory-subtitle">
            Spinning strength, color, and trust for half a century — hover any spool card to pause &amp; inspect
          </p>
        </div>

        <div className="rotatory-stage">
          <div className="rotatory-ring">
            {ROTARY_ITEMS.map((item, index) => (
              <figure
                key={item.caption}
                className="rotary-card glass-card"
                style={{ "--i": index }}
                onClick={() => onOpenLightbox(item.src, item.alt, item.caption)}
              >
                <img src={item.src} alt={item.alt} />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>

          <div className="rotatory-core glass-panel" aria-hidden="true">
            <div className="core-ring" />
            <div className="core-text">
              <span>50</span>
              <small>YEARS</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
