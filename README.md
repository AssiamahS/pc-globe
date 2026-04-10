# pc-globe

Interactive 3D Earth visualization. Sibling project to
[pc-city](https://github.com/AssiamahS/pc-city) — same Next.js + React Three
Fiber stack, but rendering a planet instead of a hospital city.

![preview placeholder](./public/preview.png)

## What it does

- Textured Earth sphere with normal + specular maps
- Translucent cloud layer rotating slightly faster than the surface
- Fresnel atmosphere rim glow (same trick TerraBit / globe.gl use)
- Starfield background
- Orbit controls — drag to rotate, scroll to zoom
- Auto-rotation when idle

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router) |
| 3D | three.js + @react-three/fiber + @react-three/drei |
| Styling | Tailwind CSS v4 |
| Lint/format | Biome |
| TypeScript | strict |

## Quickstart

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where the textures come from

`Globe.tsx` pulls Earth textures from Three.js's official CDN
(`https://threejs.org/examples/textures/planets/...`). They're public
domain. To ship a production build that doesn't depend on a third-party
host, download them once and drop them in `public/textures/` then point
the URLs at `/textures/...`.

For higher resolution, NASA Visible Earth has free 8K and 16K Earth
textures: <https://visibleearth.nasa.gov/collection/1484/blue-marble>.

## Roadmap

- [x] v0.1 — bare textured globe with atmosphere + stars + orbit controls
- [ ] v0.2 — country borders / GeoJSON overlay
- [ ] v0.3 — population data points (port from `AssiamahS/globe`)
- [ ] v0.4 — clickable city markers with tooltip
- [ ] v0.5 — day/night terminator (real-time sun position)
- [ ] v0.6 — choropleth data layers (any GeoJSON + value column)

## Related

- **`pc-city`** — sibling project, same stack, 3D hospital city
- **`globe`** — older single-file population globe, the inspiration for v0.3
- **`isaaccorley/terrabit`** — reference 3D globe app this borrows aesthetic from
- **`isaaccorley/geospatial-skills`** — Claude SKILL.md for this style of work
