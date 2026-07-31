import BuildingImage from './BuildingImage.jsx';
import './BuildingCard.css';

/**
 * Reusable building card — all content comes from the API payload.
 * No hardcoded names, images, coordinates, or descriptions.
 */
export default function BuildingCard({ building, onSelect }) {
  if (!building) return null;

  const { name, description, category, image, coordinates, tags } = building;

  return (
    <article
      className="building-card"
      onClick={() => onSelect?.(building)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect?.(building);
        }
      }}
      role={onSelect ? 'button' : undefined}
      tabIndex={onSelect ? 0 : undefined}
    >
      <BuildingImage image={image} name={name} />

      <div className="building-card__body">
        {category ? (
          <p className="building-card__category">{category}</p>
        ) : null}

        <h3 className="building-card__title">{name}</h3>

        {description ? (
          <p className="building-card__description">{description}</p>
        ) : null}

        {coordinates ? (
          <p className="building-card__coords">
            <span aria-hidden="true">⌖</span>
            {Number(coordinates.lat).toFixed(4)}, {Number(coordinates.lng).toFixed(4)}
          </p>
        ) : null}

        {Array.isArray(tags) && tags.length > 0 ? (
          <ul className="building-card__tags">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
