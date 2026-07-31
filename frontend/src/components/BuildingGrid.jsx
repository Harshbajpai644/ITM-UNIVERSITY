import BuildingCard from './BuildingCard.jsx';
import './BuildingGrid.css';

export default function BuildingGrid({ buildings, onSelect, selectedId }) {
  if (!buildings?.length) {
    return (
      <div className="building-grid building-grid--empty">
        <p>No buildings found.</p>
      </div>
    );
  }

  return (
    <div className="building-grid">
      {buildings.map((building) => (
        <div
          key={building.id}
          className={
            selectedId === building.id
              ? 'building-grid__item is-selected'
              : 'building-grid__item'
          }
        >
          <BuildingCard building={building} onSelect={onSelect} />
        </div>
      ))}
    </div>
  );
}
