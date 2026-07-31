import BuildingImage from './BuildingImage.jsx';
import './BuildingDetail.css';

export default function BuildingDetail({ building, onClose }) {
  if (!building) return null;

  const { name, description, category, image, coordinates, tags, slug } = building;

  return (
    <aside className="building-detail" aria-label={`${name} details`}>
      <div className="building-detail__panel">
        <header className="building-detail__header">
          <div>
            {category ? <p className="building-detail__category">{category}</p> : null}
            <h2 className="building-detail__title">{name}</h2>
          </div>
          <button type="button" className="building-detail__close" onClick={onClose}>
            Close
          </button>
        </header>

        <BuildingImage image={image} name={name} className="building-detail__image" />

        {description ? (
          <p className="building-detail__description">{description}</p>
        ) : null}

        <dl className="building-detail__meta">
          {slug ? (
            <>
              <dt>Slug</dt>
              <dd>{slug}</dd>
            </>
          ) : null}
          {coordinates ? (
            <>
              <dt>Coordinates</dt>
              <dd>
                {Number(coordinates.lat).toFixed(6)}, {Number(coordinates.lng).toFixed(6)}
              </dd>
            </>
          ) : null}
          <dt>Image path</dt>
          <dd>
            {image?.trim()
              ? image
              : '— empty (placeholder shown until you set image in MongoDB)'}
          </dd>
        </dl>

        {Array.isArray(tags) && tags.length > 0 ? (
          <ul className="building-detail__tags">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </aside>
  );
}
