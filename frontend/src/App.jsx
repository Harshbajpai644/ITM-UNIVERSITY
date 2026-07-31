import { useEffect, useMemo, useState } from 'react';
import { fetchBuildings } from './api/buildings.js';
import BuildingGrid from './components/BuildingGrid.jsx';
import BuildingDetail from './components/BuildingDetail.jsx';
import './App.css';

export default function App() {
  const [buildings, setBuildings] = useState([]);
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setStatus('loading');
      setError('');
      try {
        const data = await fetchBuildings();
        if (!cancelled) {
          setBuildings(data);
          setStatus('ready');
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Could not load buildings');
          setStatus('error');
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const categories = useMemo(() => {
    const values = new Set(buildings.map((b) => b.category).filter(Boolean));
    return ['All', ...Array.from(values).sort()];
  }, [buildings]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return buildings.filter((building) => {
      const matchesCategory =
        category === 'All' || building.category === category;
      const haystack = [
        building.name,
        building.description,
        building.category,
        ...(building.tags || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      const matchesQuery = !q || haystack.includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [buildings, category, query]);

  return (
    <div className="app">
      <header className="app__hero">
        <p className="app__eyebrow">Campus Navigator</p>
        <h1 className="app__brand">ITM University</h1>
        <p className="app__lede">
          Explore campus buildings. Images and details load from the database —
          paste a photo path later and the cards update automatically.
        </p>
      </header>

      <section className="app__toolbar" aria-label="Filter buildings">
        <label className="app__search">
          <span className="visually-hidden">Search buildings</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search buildings…"
            autoComplete="off"
          />
        </label>

        <div className="app__filters" role="list">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              role="listitem"
              className={
                category === item ? 'app__filter is-active' : 'app__filter'
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <main className="app__main">
        {status === 'loading' ? (
          <p className="app__status">Loading buildings from API…</p>
        ) : null}

        {status === 'error' ? (
          <p className="app__status app__status--error" role="alert">
            {error}
          </p>
        ) : null}

        {status === 'ready' ? (
          <>
            <div className="app__meta">
              <p>
                Showing <strong>{filtered.length}</strong> of{' '}
                <strong>{buildings.length}</strong> buildings
              </p>
            </div>
            <BuildingGrid
              buildings={filtered}
              selectedId={selected?.id}
              onSelect={setSelected}
            />
          </>
        ) : null}
      </main>

      {selected ? (
        <BuildingDetail building={selected} onClose={() => setSelected(null)} />
      ) : null}
    </div>
  );
}
