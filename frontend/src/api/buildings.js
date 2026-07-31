const API_BASE = import.meta.env.VITE_API_URL || '';

export async function fetchBuildings() {
  const response = await fetch(`${API_BASE}/api/buildings`);
  if (!response.ok) {
    throw new Error(`Failed to load buildings (${response.status})`);
  }
  const payload = await response.json();
  return payload.data ?? [];
}

export async function fetchBuilding(idOrSlug) {
  const response = await fetch(`${API_BASE}/api/buildings/${idOrSlug}`);
  if (!response.ok) {
    throw new Error(`Failed to load building (${response.status})`);
  }
  const payload = await response.json();
  return payload.data;
}
