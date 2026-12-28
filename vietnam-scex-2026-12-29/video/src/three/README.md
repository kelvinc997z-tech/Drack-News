# 3D layer

Everything 3D lives here, separate from the 2D kit (`src/kit/`) and from the episode (`episode/shots.tsx`). You can polish
a model in isolation: change its file, check it in the `ModelGallery` composition, and every episode shot that uses it
picks the change up.

```
src/three/
  Stage.tsx        canvas, camera, lights, Environment; Shadow (contact shadow); push / orbit camera helpers
  materials.ts     material factories (chrome, gloss, glow, darkGloss), PRESETS, useMat, Environment (RoomEnvironment IBL)
  ModelGallery.tsx composition: every model, 2 s on the light studio, then 2 s on the dark studio with glow on
  models/
    types.ts       ModelProps (the shared props API) and clamp01
    Coin.tsx  Padlock.tsx  Key.tsx  Chip.tsx  Domino.tsx  Slab.tsx  Block.tsx  CubeGrid.tsx
    index.ts       exports every model
  index.ts         exports Stage, materials and models (episodes import from '../src/three')
```

## Props API

Every model takes the same four props, with the same meaning:

| prop | type | meaning |
|---|---|---|
| `size` | number, default 1 | overall scale. For Block and CubeGrid, it is the cube edge in scene units. |
| `material` | `'chrome' \| 'white' \| 'dark' \| 'glow'` | preset for the main body. Leave it undefined to get the model's own tuned look, which is what the episodes use. |
| `glow` | 0..1 | green accent on the model's highlight part: coin rim, padlock shackle, key, chip core, lit block. |
| `progress` | 0..1 | the model's own animation. 1 is the finished state. |

Model-specific extras:

| model | progress means | glow lights | extras |
|---|---|---|---|
| Coin | (unused) | rim | `rot`, `tilt` |
| Padlock | shackle closed (0 = lifted open) | shackle | |
| Key | built left to right | whole key | |
| Chip | pins grown | core | `off` (dims the core) |
| Domino | tipped over (about 0.62 rests on the next tile) | (none) | `x` |
| Slab | (unused) | (none) | `lines`, `w`, `h`, `d` |
| Block | (unused) | whole cube when glow > 0.5 | |
| CubeGrid | rise, over `CUBE_GRID_RISE_S` (0.82 s) | (none) | `n`, `gap`, `lit(i, j)` |

Animation is a pure function of props. A model never reads the frame itself: the shot computes `progress` from the timeline
(`seg(t, ...)`, `W('L05', 'lock')`), so a model renders the same at the same props, and Remotion's frame-by-frame rendering
stays deterministic.

## Change a model

1. Open `models/<Name>.tsx` and change its geometry or materials. Keep the props and their meanings, and keep the model
   about the same size, centred on its own origin, so existing shots still frame it.
2. Run `npx remotion studio` and open **ModelGallery**, or render it:
   `npx remotion render ModelGallery out/model_gallery.mp4`.
3. Then check the episode shots that use the model. `grep -n "<Padlock" episode/shots.tsx` lists them. The cover uses
   `meta.cover.model`, so render it too with `node tools/cover.js`.

To change the look of every model at once (reflections, plastic, chrome), tune `materials.ts` first: the factories, `PRESETS`,
and the Environment intensity. Lights and exposure are in `Stage.tsx`.

## Add a model

1. Create `models/MyThing.tsx`:

   ```tsx
   import React from 'react';
   import { gloss, glow as glowMat, GREEN, useMat } from '../materials';
   import { clamp01, type ModelProps } from './types';

   export function MyThing({ size = 1, material, glow = 0, progress = 1 }: ModelProps) {
     const body = useMat(material, () => gloss('#f3f4f6'));
     const accent = React.useMemo(() => glowMat(GREEN, 1.0), []);
     const p = clamp01(progress);
     return <group scale={size}>
       <mesh material={glow > 0 ? accent : body} scale={[1, p, 1]}><boxGeometry args={[1, 1, 1]} /></mesh>
     </group>;
   }
   ```

2. Export it from `models/index.ts`.
3. Add an entry to `GALLERY` in `ModelGallery.tsx` (name, props label, render function, and optionally the camera and
   shadow). The gallery length follows the list.
4. Use it in a shot: `import { MyThing } from '../src/three'`.

## Replace a model with a GLB

Put the file in `public/models/` (for example `public/models/padlock.glb`), so it is local and loads through
`staticFile`. Load it with three's GLTFLoader through `useLoader` from @react-three/fiber, which is already a dependency.
(@react-three/drei, which has `useGLTF`, is not installed. `npm i @react-three/drei` adds it if you prefer that API.)

```tsx
import React, { useMemo } from 'react';
import { useLoader } from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { staticFile } from 'remotion';
import { glow as glowMat, GREEN, useMat } from '../materials';
import type { ModelProps } from './types';

export function Padlock({ size = 1, material, glow = 0, progress = 1 }: ModelProps) {
  const gltf = useLoader(GLTFLoader, staticFile('models/padlock.glb'));
  const scene = useMemo(() => gltf.scene.clone(true), [gltf]);
  const body = useMat(material, () => null as any);          // optional: override the GLB's materials with a preset
  const accent = useMemo(() => glowMat(GREEN, 1.0), []);
  const shackle = scene.getObjectByName('Shackle');           // name the parts in Blender, then drive them from props
  if (shackle) { shackle.position.y = (1 - progress) * .55; (shackle as any).material = glow > 0 ? accent : (shackle as any).material; }
  if (material) scene.traverse((o: any) => { if (o.isMesh && o !== shackle) o.material = body; });
  return <primitive object={scene} scale={size} />;
}
```

Notes for GLBs:

- Remotion renders frame by frame. `useLoader` suspends until the file has loaded, and @remotion/three's ThreeCanvas
  waits for Suspense, so the first frame is not rendered empty. If a frame still comes out blank, wrap the model in
  `<React.Suspense fallback={null}>` inside the Stage.
- Export with Y up, origin at the model's centre, about 2 units across, and apply transforms. Then the existing shot
  framings (`size` around 0.4 to 0.6) still fit.
- Keep the file small (Draco or meshopt compression, textures 1K to 2K). A very large file slows down every render worker.
- Only use models you made or have a licence for, and add them to the episode CREDITS. No assets copied from the reference.
- This GLB path is not used by the shipped example and has not been render-tested in this template. Check it once in
  ModelGallery before an episode depends on it.

## Stage

`<Stage dark? cam? target? fov?>` is the shared studio. It sets the camera (default `[0, 1.2, 9]` looking at `[0, 0, 0]`,
fov 28), ACES tone mapping, ambient plus a key and a cool rim light, and the Environment. It renders transparent so the shot's 2D background (BG_LIGHT or BG_DARK)
shows through. `Shadow` is the soft contact shadow under objects. `push(t, d)` and `orbit(t, d)` are the slow camera moves
used by the shots.
