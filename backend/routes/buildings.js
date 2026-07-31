import { Router } from 'express';
import Building from '../models/Building.js';

const router = Router();

function serializeBuilding(doc) {
  const building = doc.toObject({ virtuals: true });
  return {
    id: building._id.toString(),
    name: building.name,
    slug: building.slug,
    description: building.description,
    category: building.category,
    // Always return a string so the UI can decide placeholder vs real image
    image: building.image || '',
    coordinates: building.coordinates,
    tags: building.tags || [],
    createdAt: building.createdAt,
    updatedAt: building.updatedAt,
  };
}

// GET /api/buildings — all buildings for the campus map / card grid
router.get('/', async (_req, res) => {
  try {
    const buildings = await Building.find().sort({ name: 1 });
    res.json({
      success: true,
      count: buildings.length,
      data: buildings.map(serializeBuilding),
    });
  } catch (error) {
    console.error('GET /api/buildings failed:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch buildings' });
  }
});

// GET /api/buildings/:idOrSlug — single building card detail
router.get('/:idOrSlug', async (req, res) => {
  try {
    const { idOrSlug } = req.params;
    const query = /^[a-f\d]{24}$/i.test(idOrSlug)
      ? { _id: idOrSlug }
      : { slug: idOrSlug.toLowerCase() };

    const building = await Building.findOne(query);
    if (!building) {
      return res.status(404).json({ success: false, message: 'Building not found' });
    }

    res.json({ success: true, data: serializeBuilding(building) });
  } catch (error) {
    console.error('GET /api/buildings/:idOrSlug failed:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch building' });
  }
});

export default router;
