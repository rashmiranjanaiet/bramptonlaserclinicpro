import { SPA } from '../components/canvas/corridor/spaFinishes.js';
import { WALL_ART } from '../components/canvas/corridor/wallArtwork.js';
import { FINISHES } from '../components/canvas/corridor/corridorFinishes.js';

// Only textures used by the corridor belong on the initial loading path.
export const CORRIDOR_TEXTURES = [
    // Walls/Floor/Ceiling
    ...Object.values(SPA),
    WALL_ART.passage.url,
    FINISHES.floor,
    FINISHES.ceiling,
    '/textures/corridor/texturadoprogow.webp',
    '/textures/corridor/doors/pien.webp',
    '/treatments/web/09.webp',
];
