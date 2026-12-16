import { DEVICE_FACES } from './studioFaces';
import topics from './clinicalStudies.json';
import { SPA } from '../components/canvas/corridor/spaFinishes.js';
import { WALL_ART } from '../components/canvas/corridor/wallArtwork.js';
import { FINISHES } from '../components/canvas/corridor/corridorFinishes.js';

/**
 * Texture Preload List - ALL textures for the entire experience
 * Everything loads during the initial preloader for zero stutter when entering rooms.
 */

// Entrance scene textures
export const ENTRANCE_TEXTURES = [
    '/textures/paper-texture.webp',
    '/textures/entrance/champagne-clinic.png',
];

// Corridor scene textures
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

// Standard HTML Image assets (preloaded via new Image() in App.jsx)
export const IMAGE_ASSETS = [
    '/textures/gallery/rooftop/services.webp',
    '/images/clinic/pose-0.webp',
    '/images/clinic/logo.png',
    '/images/ink-splash.webp',
    '/images/map.webp',
    '/images/map_about_painted.webp',
    '/images/map_contact_painted.webp',
    '/images/map_gallery_painted.webp',
    '/images/map_studio_painted.webp',
    '/images/pin.webp',
    '/images/pin-slot.webp',
];

// ============================================
// ROOM TEXTURES - Preloaded for instant room entry
// ============================================

// Gallery Room textures (loaded via useTexture / drei)
export const GALLERY_TEXTURES = [
    ...['skyline', 'cloud', 'wood', 'chaise', 'olive', 'fountain']
        .map(name => `/textures/gallery/rooftop/${name}.webp`),
    '/textures/gallery/bird_gray.webp',
];

// Contact Room textures (loaded via useTexture / drei)
export const CONTACT_TEXTURES = [
    '/textures/contact/faletopdown.webp',
    '/textures/contact/molo.webp',
    '/textures/contact/seaside.png',
    '/textures/contact/statek.webp',
    '/textures/contact/paper_form.webp',
    '/textures/contact/send_button.webp',
    '/textures/contact/beczka.webp',
    '/textures/contact/beczka_painted.webp',
];

// About Room textures (loaded via useLoader(TextureLoader))
export const ABOUT_TEXTURES = ['/images/prices/sunset.png'];

// The Studio now shares one screen texture per treatment.
export const STUDIO_TEXTURES = [
    ...topics.map(topic => topic.screen),
    '/clinical-studies/rose-loop.jpg',
    ...new Set(Object.values(DEVICE_FACES).flat()),
];

// ============================================
// COMBINED EXPORTS
// ============================================

// Textures loaded via useTexture (drei) - entrance, corridor, UI, gallery, contact
export const PRELOAD_ALL = [
    ...ENTRANCE_TEXTURES,
    ...CORRIDOR_TEXTURES,
    ...GALLERY_TEXTURES,
    ...CONTACT_TEXTURES,
    ...IMAGE_ASSETS,
];


// Textures loaded via useLoader(TextureLoader) - about, studio
export const PRELOAD_LOADER = [
    ...ABOUT_TEXTURES,
    ...STUDIO_TEXTURES,
];

/**
 * Filters the preload list based on whether the device supports hover (desktop) 
 * or is a touch-only device (mobile/tablet).
 * @param {string[]} list The list of texture paths to filter
 * @param {boolean} usePainted Whether to prioritize _painted versions
 * @returns {string[]} The filtered list
 */
export const filterTexturesByDevice = (list, usePainted) => {
    return list.filter(path => usePainted || !path.includes('_painted.webp'));
};
