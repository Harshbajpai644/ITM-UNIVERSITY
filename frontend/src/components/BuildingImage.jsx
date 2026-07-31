import './BuildingImage.css';

/**
 * Renders a building image from the API `image` field.
 * Empty / missing paths show a 16:9 placeholder — no hardcoded URLs.
 */
export default function BuildingImage({ image, name, className = '' }) {
  const src = typeof image === 'string' ? image.trim() : '';
  const hasImage = Boolean(src);

  if (hasImage) {
    return (
      <div className={`building-image ${className}`.trim()}>
        <img
          className="building-image__photo"
          src={src}
          alt={name ? `${name} building` : 'Building'}
          loading="lazy"
          onError={(event) => {
            // If the DB path is broken, fall back to placeholder visually
            event.currentTarget.style.display = 'none';
            const fallback = event.currentTarget.nextElementSibling;
            if (fallback) fallback.hidden = false;
          }}
        />
        <div className="building-image__placeholder" hidden>
          <PlaceholderContent />
        </div>
      </div>
    );
  }

  return (
    <div className={`building-image building-image--empty ${className}`.trim()}>
      <div className="building-image__placeholder">
        <PlaceholderContent />
      </div>
    </div>
  );
}

function PlaceholderContent() {
  return (
    <>
      <span className="building-image__icon" aria-hidden="true">
        <svg viewBox="0 0 48 48" width="40" height="40" fill="none">
          <rect
            x="6"
            y="14"
            width="36"
            height="26"
            rx="4"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeDasharray="4 3"
          />
          <path
            d="M16 28l5.5-6.5 4.5 5 3.5-4L32 28"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="20" r="2.4" fill="currentColor" />
          <path
            d="M12 14V10h8l2 4"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="building-image__label">Paste Building Image Here</span>
      <span className="building-image__hint">Building Image</span>
    </>
  );
}
