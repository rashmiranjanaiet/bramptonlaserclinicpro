# Brampton Laser Clinic

An interactive clinic tour built with React, Three.js, React Three Fiber and Vite. Visitors can enter the 3D hallway, open a treatment guide, and scroll past the footer to return to the tour.

## Run locally

Use Node.js 22.12 or later and npm.

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 1234
```

Open [the entrance](http://127.0.0.1:1234/), [the treatment gallery](http://127.0.0.1:1234/gallery) or [the treatment guides](http://127.0.0.1:1234/treatments).

## Production preview

```sh
npm run build
npm run preview
```

Serve the contents of `dist/` at the site root. Configure the host to serve `index.html` for client-side routes that do not match a file.

## Editing the clinic

- `src/config/` holds the treatment catalogue, clinic links, published prices and study references.
- `src/components/canvas/` contains the entrance, hallway and rooms.
- `src/components/canvas/rooms/Gallery/rooftop.scss` controls the white fade around the photos. The nine photos share a 3 × 3 image in `public/textures/gallery/rooftop/services.webp`.
- `public/clinic-icon.png` supplies the tab icon. The welcome artwork is in `public/images/clinic/welcome.webp`.

The tour runs without API keys. Analytics is optional and uses `VITE_POSTHOG_KEY` and `VITE_POSTHOG_HOST` when configured.
