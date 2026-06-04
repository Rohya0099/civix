# CIVIX Safe Checkpoint

## Current Working Dependency Versions

- `next`: `14.2.35`
- `react`: `18.3.1`
- `react-dom`: `18.3.1`
- `@react-three/fiber`: `8.18.0`
- `@react-three/drei`: `9.122.0`
- `three`: `0.169.0`

## Commands That Currently Pass

```powershell
npm install
npm run build
npm run dev
```

`localhost:3000` currently responds successfully after the dev server finishes compiling.

## Current Known Limitations

- First `npm run dev` compile can be slow because the site includes a heavy Three.js/R3F experience.
- Scrolling can feel slower on lower-power laptops, especially with multiple browsers open on `localhost:3000`.
- The 3D scene has been lightened for stability, but it is still GPU/CPU intensive.
- Next.js may show an outdated-version warning in dev mode. This is expected for the current stable React 18 setup.

## Compatibility Warning

Do not upgrade React, Next, R3F, Drei, or Three randomly.

Keep this known-working stack unless intentionally planning and testing a migration:

- `next@14.2.35`
- `react@18.3.1`
- `react-dom@18.3.1`
- `@react-three/fiber@8.18.0`
- `@react-three/drei@9.122.0`
- `three@0.169.0`

Randomly moving back to Next 15 or React 19 can reintroduce runtime errors such as `ReactCurrentOwner` or R3F renderer incompatibilities.

## Exact Command To Run Locally

From the project folder:

```powershell
cd "C:\Users\Dell\Desktop\civel\civix (FINAL)\civix"
npm install
npm run dev
```

Then open:

```text
http://localhost:3000
```

For production verification:

```powershell
npm run build
```

## Exact Folder To ZIP / Download

Zip this folder:

```text
C:\Users\Dell\Desktop\civel\civix (FINAL)\civix
```

## Exclude These From ZIP

- `node_modules`
- `.next`
- `.git`
- `.env.local`
