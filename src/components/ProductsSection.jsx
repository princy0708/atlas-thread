import { useState, useMemo } from "react";
import { ALL_PRODUCTS, PRODUCT_FILTERS } from "../data/catalog";

const INITIAL_VISIBLE = 9;

export default function ProductsSection({ onOpenLightbox }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [isExpanded, setIsExpanded] = useState(false);

  const filteredProducts = useMemo(() => {
    if (activeFilter === "all") return ALL_PRODUCTS;
    return ALL_PRODUCTS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const visibleProducts = isExpanded
    ? filteredProducts
    : filteredProducts.slice(0, INITIAL_VISIBLE);

  const remaining = filteredProducts.length - INITIAL_VISIBLE;

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    setIsExpanded(false);
  };

  return (
    <section id="products" className="products-section">
      <div className="container">
        <div className="section-heading">
          <span className="pill-badge">Product Catalog</span>
          <h2>Our Signature Thread Collection</h2>
          <p>
            Explore our complete range of spun polyester, heavy-duty No. 10, 1x5 yarn bundles, industrial cones, and
            shade cards. Click any product image to view it in full detail.
          </p>
        </div>

        <div className="filter-bar glass-panel" role="tablist" aria-label="Product categories">
          {PRODUCT_FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={`filter-btn${activeFilter === filter.id ? " active" : ""}`}
              onClick={() => handleFilterChange(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="products-grid" id="productsGrid">
          {visibleProducts.map((product) => (
            <article key={product.id} className="product-card glass-panel">
              <div
                className="product-img-wrap"
                onClick={() => onOpenLightbox(product.src, product.alt, product.title)}
              >
                <img src={product.src} alt={product.alt} loading="lazy" />
                <span className={`product-tag${product.tagGold ? " gold" : ""}`}>
                  {product.tag}
                </span>
              </div>
              <div className="product-body">
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <div className="product-specs">
                  {product.specs.map((spec) => (
                    <span key={spec}>{spec}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredProducts.length > INITIAL_VISIBLE && (
          <div className="gallery-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => setIsExpanded((prev) => !prev)}
            >
              {isExpanded ? "Show Less" : `Show More Photos (${remaining} more)`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
