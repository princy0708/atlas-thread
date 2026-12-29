import { useEffect } from "react";

export default function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="lightbox open"
      role="dialog"
      aria-modal="true"
      aria-label="Product image preview"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lightbox-content glass-panel">
        <button
          type="button"
          className="lightbox-close"
          aria-label="Close preview"
          onClick={onClose}
        >
          &times;
        </button>
        <img src={item.src} alt={item.alt || item.caption} />
        <p>{item.caption}</p>
      </div>
    </div>
  );
}
