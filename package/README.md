# @game-crafters-guild/openengine-web

**See it run:** save the page of [Start with one HTML file](#start-with-one-html-file), or open the model viewer in the package's [examples](#examples) with a `.glb` of your own. On the web it runs here: [the model viewer](https://game-crafters-guild.github.io/opengine-web/package/examples/model-viewer/index.html).

A 3D engine for web pages. Load a glTF model, light it with a real sun and sky, and move it with a few lines of JavaScript. `scene.createTerrain()` makes land with grass, `scene.createSea()` a sea to the horizon, and `playSound` plays a file from an object. It draws with WebGPU.

**A first visit downloads 9 MB** from the CDN of the first page: the library, one engine module, and the engine's shaders and textures. A server that does not compress sends 27 MB. The browser keeps the files for the next visit. Use this engine for a page whose main content is a 3D scene. It is too large for a small decoration.

**Early access (alpha).** The engine and this API change between releases: [CHANGELOG.md](https://github.com/Game-Crafters-Guild/opengine-web/blob/main/package/CHANGELOG.md) says what changed and what to write now. Install the newest prerelease with `npm install @game-crafters-guild/openengine-web@alpha`. A plain `npm install` takes the `latest` tag, which can be an older version.

- **New here?** [TUTORIAL.md](https://github.com/Game-Crafters-Guild/opengine-web/blob/main/package/TUTORIAL.md) goes from an empty folder to a small finished scene in ten steps.
- **It needs WebGPU**: [Browsers](#browsers) says where this release is tested.
- **What is missing?** Read [What a page cannot do yet](#what-a-page-cannot-do-yet) before you plan with it.
- **Something is wrong?** Look in [Known faults, and what to do instead](#known-faults-and-what-to-do-instead). Ask questions and report faults in one place, [the issues of the public repository](https://github.com/Game-Crafters-Guild/OpenEngine/issues).
- **License:** [MIT](https://github.com/Game-Crafters-Guild/opengine-web/blob/main/package/LICENSE), for commercial work too. The engine module and the engine's shaders and textures carry third-party code and content; `THIRD_PARTY_NOTICES.md` beside this file holds their licenses.

## Start with one HTML file

Save this as `index.html` and open it in Chrome or Edge, from your disk or from a server. It needs no install and no build (`examples/one-file.html` in the package). The first visit downloads the engine, 9 MB, and the page is white until the engine starts.

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>OpenEngine in one file</title>
<style>body { margin: 0 } canvas { display: block; width: 100vw; height: 100vh }</style>
<canvas></canvas>
<script type="module">
  try {
    const { Engine, OrbitControls } = await import('https://cdn.jsdelivr.net/npm/@game-crafters-guild/openengine-web@2026.12.31-alpha.1/openengine.mjs');
    const canvas = document.querySelector('canvas');
    const engine = await Engine.create({ canvas });
    // The address of your own model goes here: a .glb file on a host that lets other sites read it (CORS).
    const model = await engine.scene.load('https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/2bac6f8c57bf471df0d2a1e8a8ec023c7801dddf/Models/WaterBottle/glTF-Binary/WaterBottle.glb');
    new OrbitControls(engine.scene.camera).frame(model);   // drag to orbit, wheel to zoom
    engine.run();
  } catch (error) {
    console.error(error);   // with the number of the line
    document.body.textContent = error.message;   // a start that fails says why on the page
  }
</script>
</html>
```

Both addresses name one exact version, so the page stays as it is when the library or the model changes.

## Start with npm

```
npm install @game-crafters-guild/openengine-web@alpha
```

The page needs a canvas with a size. Put `<canvas></canvas>` into its HTML, and `canvas { width: 100vw; height: 100vh; display: block }` into its style. Then three lines draw a sky, such as in `src/main.ts` of a new Vite project (JavaScript needs no `!`):

```ts
import { Engine } from '@game-crafters-guild/openengine-web';
const engine = await Engine.create({ canvas: document.querySelector('canvas')! });
engine.run();
```

Vite, webpack 5 and Next.js find the engine's files in the package and copy them into the site, for the development server and for the production build. A visitor downloads the files of one engine build, and nothing until `Engine.create` runs. Some things bring one more file when a page first has them: a terrain, a sea, a model with glass or another layer, dirt on the lens, a large moon, and the first sound. When the development server of Vite 7 or older does not find the files, add `optimizeDeps: { exclude: ['@game-crafters-guild/openengine-web'] }` to `vite.config.js`.

- **A page without a bundler** names the library in an import map: [Serve the package yourself](#serve-the-package-yourself) has the line.
- **A page that a server renders** (such as Next.js) can import the library anywhere: the import does nothing on the server. Call `Engine.create` when the page shows its canvas: in `useEffect` (React), `onMounted` (Vue) or `onMount` (Svelte).
- **A bundler that does not copy them** (esbuild), or files on a server of their own: copy the package's `openengine-*` files into one folder of the site and pass its address, `Engine.create({ canvas, coreUrl: '/openengine/' })`. It is relative to the page; a folder on another origin must send CORS headers.
- **An update of a site**: publish the library and the `openengine-*` files of one release together. A tab from before the update that starts the engine later asks for files of the older release: the start fails, and the error says to load the page again. A tab that runs already fails in the same way at its first `scene.createTerrain`. A sea, glass, dirt on the lens and a large moon draw there without the file that they lack, and the console says so. Leave the `openengine-*` files of the earlier release on the server for some days, and such a tab still starts.
- **A host that refuses large files**: the engine module is one file of 23 to 24 MB, because a browser keeps the compiled engine for the next visit only when one file gave it. A host that takes files of 25 MB takes it. On one with a lower limit, import the library from the CDN, by the address in the first page.

## A red cube

```js
import { Engine, OrbitControls } from '@game-crafters-guild/openengine-web';

const canvas = document.querySelector('canvas');
if (!canvas) throw new Error('The page needs a <canvas> element.');
const engine = await Engine.create({ canvas });
const scene = engine.scene;
const red = scene.createMaterial({ baseColor: 'red', roughness: 0.4 });
const cube = scene.create({ mesh: 'Cube', material: red });
const gold = scene.createMaterial({ baseColor: [1, 0.77, 0.34], metallic: 1, roughness: 0.2 });
scene.create({ mesh: 'Sphere', material: gold, position: [1.5, 0, 0] });
const controls = new OrbitControls(scene.camera);
controls.frame(cube, { heading: -30, elevation: 20 }).distance *= 1.5; // back, for the sphere beside it
engine.run();
```

[Materials](#materials) has the rest.

## A model with an orbit camera

```js
import { Engine, OrbitControls, Light } from '@game-crafters-guild/openengine-web';

const canvas = document.querySelector('canvas');
if (!canvas) throw new Error('The page needs a <canvas> element.');
const engine = await Engine.create({ canvas });
const scene = engine.scene;                                  // the engine's world
const robot = await scene.load('models/robot.glb', { position: [0, 0, 2] }); // the model's root entity; meters
const controls = new OrbitControls(scene.camera);            // drag to orbit, wheel or pinch to zoom, right-drag to pan
controls.frame(robot);                                       // stand in front of it, as far as it takes to see it whole
scene.sun.intensity = 100_000;                               // lux: a clear noon
scene.sky.timeOfDay = 15;                                    // hours: the sun follows
const lamp = scene.create({ position: [1, 3, 0] });          // an empty entity
lamp.set(Light, { type: 'Point', intensity: 2_000_000, color: 'orange' }); // lumens: a floodlight, strong enough to see beside the sun
engine.onFrame(dt => { robot.rotation.y += 20 * dt; });      // 20 degrees per second
engine.run();
```

The number of a lamp is in lumens: a bulb is 800 lumens, and 64 candelas (`intensity: 64, intensityUnit: 'Candela'`) is the same bulb.

## The calls

| Call | What it does |
|---|---|
| `Engine.checkSupport()` | Answers `{ supported, code, reason }` without a download. `supported` is false when the browser has no WebGPU or no GPU for it, or when the GPU or its driver lacks what the engine needs; `reason` says which, and what helps, and `code` is the same as the one of the error. `Engine.create` can still fail, for example without a network, so catch its error too. |
| `Engine.create({ canvas, project, saves, signal, onError, onProgress, logLevel, look, threads, ownsPage, maxDrawingBufferPixels, coreUrl })` | Loads the engine, starts WebGPU on the canvas, and makes a world with a camera and the light of a late afternoon (`look`, `'Afternoon'`): a sun, a sky, bloom, ambient occlusion and a color grade. [The canvas](#the-canvas) says how the page sizes it. `ownsPage: true` is for a game on a canvas that fills the page: the canvas takes [the keys and the wheel that scroll it](#what-the-browser-still-does). `project` opens [a game that the editor exported](#a-game-that-the-editor-exported), and `saves` names its saves. `coreUrl` is the folder of the engine's files, for a bundler that does not copy them. |
| `engine.run()` | Starts the frame loop, and with it the sound (`engine.stop()` stops both, and `run` goes on). |
| `await engine.whenReady()` | Resolves when the picture is complete: each model, texture and shader of the scene is there, and the frame shows them. [Take a cover off the canvas](#download-progress) then. Before `engine.run()` it says that the next picture shows the scene whole. It works again after a change of the scene: after a new hour, the objects have its light then. |
| `engine.onFrame((dt, realDt) => ...)` | Runs a function every frame, before the controls of the camera and the engine's systems. `dt` is the step in seconds for what you move: 0 in the first frame after a stop, and at most 0.25, so nothing jumps after a slow frame or in a hidden tab. `realDt` is the time that passed, for a clock. The engine does not wait for an `async` function: after an `await` its code runs outside the frame, so load before `engine.run()`. It returns the function that ends it. |
| `engine.onBeforeRender(() => ...)` | Runs a function every frame after all that moves, the controls of the camera and the animations too, and before the picture. It reads the scene as the picture shows it, for [HTML labels over objects](#labels-over-objects), and changes nothing in it. |
| `await engine.screenshot({ type, quality })` | The scene as a picture, in the size of the drawing buffer: a `Blob`, for a link or an upload. It is the first frame that shows all that you set before the call, also a model or a `baseColorTexture` that is still on its way, so it takes some frames. Only [the brightness](#known-faults-and-what-to-do-instead) can still be on its way, for about ten seconds after a large change of the light, such as a jump of the hour from day to night. A PNG without a `type`, or `'image/jpeg'` (no transparency) and `'image/webp'` with a `quality` from 0 to 1. The page's own HTML over the canvas is not in it. |
| `engine.describe()` | What is on the page, in plain text for you or for an AI assistant: `console.log(engine.describe())`. First the errors of the page, then whether the engine draws, the camera, the light in numbers, the terrain with its size and how high the camera is over its ground, the height of the sea, and each object with its size, its place, and where it stands in the picture or why it does not show. It is for looking and not for each frame, and its words can change in each release. |
| `await engine.dispose()` | Ends the engine: its frames, GPU device, worker threads, memory and page listeners; resolves when all of it is gone and the last save of a [game](#a-game-that-the-editor-exported) is with the browser. |
| `scene.load(url, { name, position, rotation, scale, parent, anchor, onProgress, signal })` | Fetches a glTF or GLB model and places it; resolves to its root entity. `anchor: 'Bottom'` stands the model on `position` and `'Center'` puts its middle there, wherever the origin of the file is. Without a `name` the model has the name of its file. Each call places another copy, and while the scene has one, no call fetches the URL again: a copy with `enabled = false` keeps the model for later. [Loading a model](#loading-a-model) has the rules for the URL and the file. |
| `scene.loadColorTable(url, { onProgress, signal })` | Fetches a `.cube` color table (a LUT) for the [`CubeLutEffect`](#effects-of-the-whole-picture), which gives the picture its colors. Any URL that gives such a file will do; `scene.loadColorTable(URL.createObjectURL(file))` takes a file that the visitor opened or dropped. |
| `scene.create({ name, mesh, material, position, rotation, scale, parent })` | Makes an entity. `mesh` draws a built-in mesh (`'Plane'`, `'Cube'`, `'Sphere'`, `'Capsule'`) with `material`, or in light gray without one: the plane, the cube and the sphere are 1 m wide, the capsule is 1 m wide and 2 m tall. Each option can be left out: `scene.create({ name: 'lamp' })` makes an empty entity with a name. |
| `entity.clone({ name, position, rotation, scale, parent })` | A copy of an entity with everything below it, a loaded model or one part of it: `car.clone({ position: [3, 0, 0] })`. What you leave out stays as the first one has it in the world. Each of the two moves, plays its clip, takes its paint and is clicked alone; only a material of `scene.createMaterial` is one for both. |
| `entity.destroy()` | Removes the entity with everything below it. Each later use of it throws, but `entity.destroyed`, which says that it is gone. With the last copy of a model, its memory goes too. |
| `await scene.createTerrain({ relief, surface, size, height, seed, onProgress, signal })` | Makes the [terrain](#a-terrain) of the scene, a square of land with its ground at the origin at height 0: `scene.createTerrain({ relief: 'Mountain', surface: 'Snow' })`. |
| `scene.heightAt(x, z)` | The height of the terrain there, in meters; null without a terrain. `position: [x, scene.heightAt(x, z) ?? 0, z]` with `anchor: 'Bottom'` stands a loaded model on the land. |
| `scene.createSea({ name, level })` | Makes [the sea](#the-sea) of the scene, open water to the horizon with waves from the wind of the scene: `const sea = scene.createSea({ level: 2 })`. `sea.position.y = 3` moves the water, and land above it is dry. |
| `scene.windAt(point)` | The wind at a point now, with its gusts: `{ x, y, z }` in meters a second. |
| `await entity.playSound(url, { volume, pitch, loop, minDistance })`, `await scene.playSound(url, { volume, pitch, loop })` | Plays [a sound](#a-sound-at-an-object) from an entity, which it follows, or equally loud everywhere. |
| `scene.createMaterial({ baseColor, metallic, roughness, opacity, transparent, baseColorTexture })` | Makes a material: `const red = scene.createMaterial({ baseColor: 'red' })`. `red.set({ roughness: 0.2 })` changes it, and `red.dispose()` ends it. An `opacity` below 1 makes the surface see-through, and `transparent: true` readies one that will fade. |
| `entity.material` | The look of the entity's mesh. `cube.material = red` gives it a material, `cube.material.set({ metallic: 1 })` changes the one it has, and `cube.material = null` takes it off. A part of a loaded model starts with the material of its file: `car.find('Door').material.set({ baseColor: 'red' })` paints it. |
| `entity.findMaterial(name)` | The material with that name in the model file, or null: `car.findMaterial('Paint').set({ baseColor: 'red' })` changes each part below the entity that has it. |
| `entity.position`, `rotation`, `scale`, `quaternion` | Where the entity stands, relative to its parent: meters and degrees. `cube.position.x += 1` changes one number; `cube.position = [1, 2, 3]` copies three. |
| `entity.worldPosition` | Where the entity stands in the world, also below a parent that moves: `wheel.worldPosition.y`. A read of the place now, to read only. |
| `entity.forward`, `entity.right`, `entity.up` | Where the entity's own +Z, +X and +Y look in the world, with a length of 1, also below a parent that turns: `const { x, y, z } = gun.worldPosition, { forward } = gun;` and `ball.position = [x + 2 * forward.x, y + 2 * forward.y, z + 2 * forward.z];` put a ball 2 m in front of the gun. To read only. |
| `entity.bounds` | The box around the entity and everything below it in the world: `min`, `max`, `center` and `size`, in meters. An empty entity that holds three crates has the box around the crates. A loaded model counts with its whole file, also after a part of it is gone, and a skinned one as it stands without its clip. Read it again after something in there, or an entity above it, moved. Null when nothing in there has a mesh or a ground, as for a lamp. |
| `entity.parent`, `entity.children` | `wheel.parent = car` attaches the wheel, and `wheel.parent = null` detaches it. |
| `entity.traverse((part) => ...)` | Runs a function for the entity and for everything below it, a parent first. |
| `entity.enabled` | `cube.enabled = false` hides an entity with everything below it, and stops it: nothing of it draws, lights or moves. `true` brings it back as it was. |
| `scene.find(name)`, `entity.find(name)` | The nearest entity with that name in the scene, or below an entity, or null: `car.find('Wheel')`. It looks among what the page made or loaded, as a [query](#many-entities-at-once) does. A part of a model has the name of its node in the file; another entity has the name that `scene.create({ name: 'wheel' })` or `wheel.name = 'wheel'` gave. |
| `scene.query([Light])` | [Every entity with a component](#many-entities-at-once). |
| `scene.pick(at)` | What the picture shows under the pointer, `scene.pick(event)`, or at a point of the canvas in CSS pixels, `scene.pick({ x: 100, y: 50 })`; null for the sky. It gives the `entity` (of a model, the part with its name), its `root` (the entity that `scene.load` or `scene.create` gave), the `material` of the surface, the `point`, the `normal` and the `distance` from the camera. |
| `scene.project(at)` | Where the camera shows an entity or a point `[x, y, z]`: `{ x, y, inView }` in CSS pixels of the canvas, for an [HTML label over an object](#labels-over-objects). |
| `entity.data` | The page's own values: `enemy.data.hp = 3`. They end with the entity. |
| `entity.animation` | [The clips of a model](#playing-a-models-animation): `fox.animation.play('Run', { fade: 0.3 })`, `pause()`, `resume()`, `time`. |
| `entity.lookAt(target)` | Turns the entity once so that its +Z looks at a point in the world or at another entity. |
| `entity.rotateX/Y/Z(degrees)`, `rotateWorldY(degrees)` | Turns about the entity's own axes, or about the world's up axis through its position. A positive turn takes +Y toward +Z about X, +Z toward +X about Y (clockwise seen from above) and +X toward +Y about Z. |
| `scene.camera` + `OrbitControls` | The camera that draws, and orbit, zoom and pan with a mouse, a trackpad or fingers. [The camera](#the-camera) says where it stands at the start, and how to cut to another one. |
| `scene.camera` + `FlyControls` or `FollowControls` | [A camera that flies](#a-camera-that-flies-and-one-that-follows) with the keys and the pointer, and one that stays behind an entity which moves. |
| `controls.frame(entity, { heading, elevation, seconds })` | Shows an entity whole, from its front or from the side that `heading` says. |
| `engine.input` | [The keys and the mouse](#the-keys-and-the-mouse) of the frame: `input.wasKeyPressed('Space')`, `input.move`, `input.mousePosition`. |
| `scene.sun` + `scene.sky` | The sun's `intensity` (lux; it changes the sun against the lamps, and not [the brightness of the picture](#exposure-and-emission)), `castsShadows`, [`shadowMapSize`](#shadows), and `color`, which the air of the sky makes warmer when the sun is low, and which colors the sky too; the sky's `timeOfDay` (hours), `latitude`, `dayOfYear`, `northHeading` (degrees). At the start the sun rises at 6 on the -X side, stands on the +Z side at noon and sets at 18 on the +X side. `enabled` switches each of the two off and on, and nothing else: without the sky the clouds and the haze stay until you [switch them off](#effects-of-the-whole-picture) too. |
| `scene.background` | The color behind the scene: `scene.background = 'white'`. `'transparent'` shows the page behind the canvas, and `null` the sky, as at the start. The sun and the sky light the scene the same with each. |
| `scene.effects` | The entity with the [effects of the whole picture](#effects-of-the-whole-picture). |
| `scene.setLook('Afternoon')` | Gives the scene the light of a look again; `Afternoon` is the only look. |
| `scene.clear()` | Takes away all that the page made or loaded, for [the next scene](#another-scene). The camera, the light, the effects and the background stay. |
| `entity.get / set / add / remove / has` | Reads or changes the [components](#components) of an entity, such as a `Light`. |

## What a page cannot do yet

- Make a mesh from vertices. Load a `.glb` file.
- Show a picture behind the scene, or light the scene with one (HDRI). `scene.background` takes a color, and the light comes from the sun, the sky and the lamps.
- Make a glowing material, one with a normal or a roughness picture, or one whose picture has holes. `scene.createMaterial` has a color, a color picture, `metallic`, `roughness` and `opacity`. A model can bring the others in its `.glb` file: parts that glow, pictures for the normals, the metal and the roughness, and leaves or a fence that a picture cuts out.
- Play one clip on the legs and another one on the arms, or fade into a part of a clip.
- Move a morph target (a smile, a blink) from code. A clip of the file can move it.
- Draw lines, points, text or sprites. Text goes well in HTML over the canvas.
- Use a shader or a picture effect of your own.
- Give a terrain heights from a picture, or dig into it.
- Show a lake, a river or particles, let things float on the sea, or let things collide. [In the engine, not on a page yet](#in-the-engine-not-on-a-page-yet) has a way for each.
- Free the memory of one picture of `scene.createMaterial`, of one color table or of one sound. `engine.dispose()` frees all of it.

## Known faults, and what to do instead

This release has these faults. A fault that is not here is new to us: please report it in [the issues](https://github.com/Game-Crafters-Guild/OpenEngine/issues), with the browser, the graphics card, the text of the browser's console with `logLevel: 'Info'` and the answer of `engine.describe()`. Take keys out of the addresses first.

| What happens | What to do instead |
|---|---|
| A glass, a clear coat, a sheen, an iridescence or an anisotropy that a picture of the file varies is the same on the whole part: the engine reads the numbers of these layers, and of their pictures only the normals of a clear coat. | Give each region a material of its own with its number. |
| A model that needs `KHR_draco_mesh_compression` or `KHR_texture_basisu` does not load; the error names the extension. | Export it without this compression, or with `EXT_meshopt_compression`, with PNG or JPEG pictures, and let the server compress the file. |
| A picture on the built-in cube is mirrored from top to bottom. | Mirror the picture file from top to bottom, or load a cube as a model. |
| At night the picture is dark: the moon lights the scene, a side that looks away from the moon is almost black, and beside a lamp the sky is almost black too. The hours from 18 to 22 are checked on a page, on the day and at the latitude of the start. | Put a `Light` beside what must be seen. For a dark scene with lamps, switch off the sun and the sky (`enabled = false`) and the clouds, and give `scene.background` a dark color. |
| The camera [adapts](#exposure-and-emission) for about ten seconds after a large change of the light. A picture that `await engine.screenshot()` makes in that time can be too dark or too bright. After a jump of the hour from day to night it is too dark. | Let the engine run for ten seconds after the change, and make the picture then: `await new Promise((resolve) => setTimeout(resolve, 10000))`. |
| The picture stands still for some seconds when the first mesh with a new kind of material shows, while the browser compiles its program. | Load and place the models before you take a cover off the canvas, and take it off after `await engine.whenReady()`. Give a mesh that will fade a material with `transparent: true`, so the program of its fade is built in the same time. |
| Without threads, the engine reads a model file in one frame, so a large file makes one long frame: about 15 ms for a file of 2.4 MB, and up to 220 ms for one of 25 MB (AMD Ryzen 9 9950X3D). | Load the models before you take a cover off the canvas, or give the page [the two headers](#one-thread-or-many) of the build with threads. |
| On a computer, Chrome keeps about 6 MB of a page's built shader programs between visits. A page with many materials and effects, or with a sea and a dive, has more: it builds some of them again on each visit, which can take several seconds, and for the view under water [up to 20](#the-sea). | On such a page, keep a cover on the canvas at each start, and take it off after `await engine.whenReady()`. A page where people dive needs [one more step](#the-sea). The next update is to make the largest programs smaller. |
| `find` gives null for a node of a model that has no mesh, such as a pivot, and for the parts of a still model of 32 meshes or more that the engine joined into one mesh per material. A part that turns takes no other part along, because all of them stand directly in the model. | Load the part as a file of its own and attach it: `wheel.parent = car`. |
| `scene.pick` finds an animated model where it rests, and not in the pose of its clip, so a click can miss it. | Pick against a mesh of your own that moves with the model. |
| `bounds` of a skinned model is the box that it has without its clip, so a raised arm or a jump can leave it. | Add room to the box, or follow a bone: `const head = scene.create({ parent: robot })`, then `head.set(BoneSocket, { boneName: 'Head' })`, and read `head.worldPosition` in `engine.onBeforeRender`. |
| A clip whose name has more than 63 bytes plays the first clip. | Give the clip a shorter name in the file. |
| A terrain of the default `size` takes about 215 MB of the GPU's memory for its triangles in a wide window, and 54 to 107 MB on an upright phone: more where the land is steep or the canvas is less tall. 215 MB is the most for any `size`. Its heights and pictures come on top. On a phone this can be too much, and the engine ends with the code `'OutOfMemory'`. | [Start again with less memory](#start-again-with-less-memory): fewer pixels, no MSAA and smaller shadow maps make room for it. If that is not enough, leave the terrain out in the second start. |
| The bounced light of a closed room (`DDGIVolume`) can need several minutes after the start until it has its final brightness. Until then the room can be a little too bright or too dark. | Make a picture of such a room only after that, or leave the volume out. |
| Global illumination (`DDGIVolume`) is a preview: creases and the place where a thing stands on the floor can be too dark. | Leave it out where that shows. |

## Browsers

WebGPU is required, and there is no other renderer to fall back to. This release was tested in Chrome 159 on Windows 11 with an NVIDIA GeForce RTX 5080: each example and each step of the tutorial. Edge, and a Safari or Firefox that has WebGPU, should start it, but nobody tested this release there, or on a Mac, on Linux or on a phone. The page must come from https, from localhost or from your disk.

With the sky and a model of 9 MB, Chrome on Windows uses about 570 MB for the tab and about 1,200 MB for the GPU process, which all tabs share. On a first visit the GPU process uses about 1,550 MB. This release makes no promise for phones.

Without WebGPU or a GPU for it, `Engine.create` stops its download and rejects with one sentence that says the cause and what helps. A page that wants to show something else instead asks first:

```js
import { Engine } from '@game-crafters-guild/openengine-web';

const { supported, reason } = await Engine.checkSupport();
if (!supported) document.body.append(reason);
```

## Which engine system to use

Look here before you write your own version of something.

### Works on a page

**Preview** in a row means that it works, and that a later release can change its look, its values or its name. A page that names one exact version of the package stays as it is; after an update, look at these parts of your page.

| You need | Use | Do not use |
|---|---|---|
| Ground, hills, and mountains | Preview: `await scene.createTerrain({ relief: 'Mountain', surface: 'Snow' })` makes a square of land around the origin, with its ground there at height 0. `size`, `height`, and `seed` shape it, and the other reliefs are `'Rolling'`, `'Smooth'`, `'Rugged'`, and `'Flat'`. A scene has one terrain. | A plane, or a mesh that your own code bends with noise |
| Snow, rock, dirt, and grass ground by height and slope | Preview: `surface` of `scene.createTerrain`: `'Temperate'` is grass, dirt, rock on steep ground, and snow on high ground, and `'Snow'` is snow and rock. | One texture for the whole ground |
| The height of the ground at a point | `scene.heightAt(x, z)`, in meters, or null where the scene has no terrain. `position: [x, scene.heightAt(x, z) ?? 0, z]` with `anchor: 'Bottom'` stands a loaded model on the land. | A second copy of the noise in your code |
| Grass | Preview: `scene.createTerrain({ surface: 'Temperate' })` has grass on gentle ground, up to a `size` of 8192. A page cannot choose its kind yet. | Blades or cards as entities |
| Wind | Preview: The scene has a wind from the start, and the grass of a terrain moves in it. `scene.windAt(point)` gives it with its gusts, in meters a second. A page cannot change it yet. | A sine wave in a shader of your own |
| A camera or a cart that follows a path | Compute the position in `engine.onFrame` and write it with `entity.position.set(x, y, z)`. | A fixed step for each frame: multiply the speed by the frame time |
| Open sea | Preview: `const sea = scene.createSea({ level: 2 })` makes open water to the horizon, with waves from the wind of the scene. `sea.position.y` is the height of the calm water, and land above it is dry. | A plane with a moving normal map |
| Sky, sun, and time of day | `scene.sky.timeOfDay`, `scene.sky.latitude`, and `scene.sky.dayOfYear` move the sun. `scene.sun.intensity` is in lux. At night the moon lights the scene, and the picture is dark: the hours from 18 to 22 are checked on the web. | A sky sphere, or a sun that you turn by hand |
| Clouds | Preview: The look has them from the start. `scene.effects.set(VolumetricClouds, { enabled: false })` gives a clear sky. | Billboards, or a cloud texture on a sphere |
| Haze, mist, and fog | Preview: The look has a thin haze far away. `scene.effects.set(HeightFogEffect, { minDistance: 20, smoothLength: 20, maxDistance: 100 })` makes a fog that hides what is 100 m away. `VolumetricFogEffect` is fog that the sun lights. | A color that each material blends in by distance |
| A brighter or a darker picture | `scene.camera.set(Camera, { exposureCompensation: 1 })` makes the picture one stop brighter. | Lamps or a sun with false strengths |
| A lamp | `scene.create({ name: 'lamp' }).set(Light, { type: 'Point', intensity: 2_000_000 })`, in lumens, the number on the box of a lamp: a bulb has 800, and `intensity: 64, intensityUnit: 'Candela'` is the same bulb. By day a lamp needs the strength of a floodlight, as here: the 800 lumens of a bulb do not show beside the sun. | A bright material in place of a lamp |
| The look of the picture: contact shade, glow, color, dark corners, and focus | Preview: `Engine.create({ canvas, look: 'Afternoon' })` and `scene.setLook(name)` give the sun, the sky, clouds, haze, contact shade, glow, and a color grade that fit each other. `scene.effects.set(BloomEffect, { enabled: false })` switches one of them off, and `scene.effects.set(VignetteEffect, { intensity: 0.4 })` adds dark corners. | An image or a CSS filter over the picture |
| Soft light that bounces between surfaces | Preview: `scene.create({ name: 'GI' }).set(DDGIVolume, {})`, and place and size its box around the model and its floor with `position` and `scale`, in meters: `scale: [10, 5, 10]` is 10 m wide and 5 m high. | Extra lamps that fill the dark parts |
| Reflections on wet or polished ground | `scene.effects.set(ScreenSpaceReflectionsEffect, {})` and `scene.camera.set(Camera, { antiAliasing: 'TAA' })`. | A second scene upside down |
| An object with a shape of its own | `await scene.load(url)` with a `.glb` file. A page cannot make a mesh from vertices yet. | Vertices that you write in code |
| Thousands of trees, rocks, or crates | Load the model once, and call `model.clone({ position: [2, 0, 0] })` for each copy, as `examples/many-copies.html` does. For a color of your own, give the model one material of `scene.createMaterial` first, which all copies share: a copy of a part that you painted gets a material of its own. | One merged mesh |
| Clips of a character | `model.animation.play('Run', { fade: 0.3 })` changes the clip with a fade of 0.3 seconds, and `{ loop: false }` plays it once. | Bones that you turn in code |
| Keys, mouse, gamepad, and touch | `engine.input`, in `engine.onFrame`: `input.moveSeenFrom(scene.camera)` for W, A, S, D and the arrow keys, `input.wasKeyPressed('Space')` for one key, and `input.mousePosition`, `mouseDelta` and `mouseScroll`. A finger is the left mouse button. For a gamepad, read `navigator.getGamepads()` in the same place. | Listeners that each move the player |
| A click on an object | `scene.pick(event)` gives the `entity` that the picture shows there, its `root` (the loaded model), the `point`, the `normal` and the `distance`, or null. | A test of the box of each object in your own code |
| Sound in the world, and music | `await car.playSound('sounds/horn.mp3')` plays a `.wav`, `.mp3` or `.ogg` file from an object, which it follows. `await scene.playSound('sounds/theme.mp3', { loop: true, volume: 0.5 })` is equally loud everywhere, for music and clicks. | A sound of a thing with the same strength at each distance, and a second audio engine beside this one |
| Menus and the display over the game | HTML and CSS over the canvas. | Letters made of meshes |
| A label or a health bar over an object | `scene.project(object)` gives `{ x, y, inView }` in CSS pixels of the canvas. Put an HTML element there in `engine.onBeforeRender`. | A camera matrix that your own code builds |
| A start screen that hides unfinished work | `await engine.whenReady()` resolves when the models, the textures, and the shaders are in the picture. Take the cover off then. `onProgress` reports the bytes until there. | A fixed delay |

### In the engine, not on a page yet

The engine has these systems for games that its editor makes. A page has no supported way to use them yet.

| You need | The engine's system | On a page today |
|---|---|---|
| A valley, a plateau, a crater, or a flat building site | `TerrainModifierVolume`, `TerrainFlattenEffect`, `TerrainHeightOffsetEffect`, `TerrainStampEffect` | Model the shape into the glTF ground. |
| A road, a path, or a ski run | `SplineComponent`, `SplineExtrude` | Model the road into the glTF ground. |
| A junction or a town square | `SplineNetworkMember`, `SplinePaving` | Model the junction into the glTF ground. |
| A fence, a wall, or a barrier | `SplineFence`, `SplineWall`, `SplinePlacement` | Place copies of one glTF piece in a loop. |
| Boats on the sea, and other things that float | `PhysicsBody`, `OceanBuoyancy` | Place the boat at the `level` of the sea. No call gives the height of a wave, so it does not move with the waves. |
| A lake or a pond | `SplineComponent`, `SplineExtrude` | Lay a plane at the height of the water: `scene.create({ mesh: 'Plane', material: water, position: [0, level, 0], scale: [200, 1, 200] })`, with a material of `opacity: 0.75` and `roughness: 0.05`. The grass of a terrain does not know the plane and grows through it: leave out the `opacity`, and only the blades at the shore stand out, or make the land with `surface: 'Snow'`, which has no grass. |
| A river or a stream | `OceanRenderer`, `OceanSurface`, `SplineComponent`, `OceanSplineInput`, `TerrainModifierVolume`, `TerrainHeightOffsetEffect` | Leave it out, or load a flat glTF surface. |
| Snowfall, spray, smoke, and sparks | `ParticleEmitter3D`, `ParticleRenderer` | Leave them out. |
| Things that fall, collide, and push | `PhysicsBody`, `PhysicsCollider`, `BoxColliderShape`, `SphereColliderShape`, `CapsuleColliderShape` | Nothing collides on a page. Use a physics library of JavaScript, and copy its places in `engine.onFrame`, for example `cube.position = body.translation(); cube.quaternion = body.rotation();`. The axes need no change for shapes that you make with the numbers of the scene. |
| A player that walks | `CharacterController` | `engine.input.moveSeenFrom(scene.camera)` gives the way of the keys. Move the model with `entity.position` and `entity.rotation`, keep its feet at the height of `scene.heightAt`, and play its clips. |
| Characters that find their way | `NavigationSurface`, `NavigationAgent` | Move the model along points that you choose. |

## The canvas

The page sizes the canvas as it sizes an image: with CSS, and with its `width` and `height` attributes where no CSS does (`max-width: 100%; height: auto` keeps their shape). The engine draws at that size times `devicePixelRatio`, lowered to fit `maxDrawingBufferPixels`: 650,000 on a phone or tablet by default, 4,000,000 elsewhere, and `Infinity` lifts it. An exported game (`project`) has 1,000,000 on a phone or tablet and no limit elsewhere, because its interface needs the pixels. No default goes below one pixel for each CSS pixel, so it acts only on a screen of high density. A number of your own has no such bound: it can give fewer pixels than the CSS size has. The option counts all pixels, the width times the height, so a number below 10,000 is refused: for half the width and half the height use `scene.camera.set(Camera, { renderScale: 0.5 })`. A new size comes with a frame of the engine: until `engine.run()`, and after `engine.stop()`, `canvas.width` can still be the old one.

- **A canvas without a size** (`display: none`, a closed tab of the page, or not in the document yet) stops the frames, and they go on when it has one. The console says so when the canvas still has no size three seconds after `engine.run()`: often a `height: 100%` in a parent without a height.
- **A picture that does not fit into the GPU's memory** gets fewer pixels, and the page goes on. It keeps its place and its shape and is softer. Some seconds after the canvas has its last size, the engine tries once to give it all its pixels again. When that does not fit, the canvas is black for a moment, and the next try comes 30 seconds later or more, after another change of the size. The console names the size that does not fit. To keep the picture sharp, take off what costs memory: MSAA, a large shadow map or an effect.
- **The page keeps its own actions.** It scrolls while the pointer is over the canvas, Tab moves the focus, and the keys typed into a text field stay there. `OrbitControls` and `FlyControls` take the wheel and the drags on their element until `controls.enabled = false` or `controls.dispose()`; with `controls.enableZoom = false`, or a `speed` of 0 for a flight, the wheel stays the page's.
- **Two canvases need two engines**, and each has its own memory and its own start. Use one where you can. A key goes to one of them: to the `engine.input` of the canvas that was pressed last or that has the focus. Give each canvas `tabindex="0"`, so that the Tab key reaches it too. A `keydown` listener on `window` hears the keys of the whole page.

## An engine that comes and goes

One canvas has one engine. A page that takes its canvas away, as each component of a framework can, gives `Engine.create` a `signal` and aborts it: during the start or at any time after it, the engine ends, and the same canvas can have a new one at once. What was still open, the start or a load, rejects with the code `'Aborted'`. The controls and the functions of `onFrame` end with their engine. For your own listeners give the browser the same signal: `canvas.addEventListener('click', onClick, { signal })`.

This function works in every framework. It returns the function that ends what it started:

```js
import { Engine, OrbitControls } from '@game-crafters-guild/openengine-web';

/** @param {HTMLCanvasElement} canvas @param {(message: string) => void} showMessage */
export function showRobot(canvas, showMessage) {
    const life = new AbortController();
    const start = async () => {
        const engine = await Engine.create({ canvas, signal: life.signal, onError: (error) => showMessage(error.message) });
        const robot = await engine.scene.load('models/robot.glb');
        new OrbitControls(engine.scene.camera).frame(robot);
        engine.run();
    };
    start().catch((error) => { if (error.code !== 'Aborted') showMessage(error.message); });
    return () => life.abort();
}
```

- **React**: `useEffect(() => showRobot(canvasRef.current, setMessage), [])` is the whole effect; TypeScript needs `canvasRef.current!`. In development React runs an effect, its cleanup and the effect again; the first start then ends and the second one draws.
- **Svelte**: `onMount(() => showRobot(canvas, (text) => { message = text; }))`.
- **Vue**: call it in `onMounted`, and call the function that it returned in `onUnmounted`.

Each `Engine.create` takes the whole start again, also when the files are in the browser's cache ([Download progress](#download-progress) says how long). In an app with several views, keep one engine and hide its canvas: a canvas without a size stops the frames.

After the abort `await engine.dispose()` still resolves, when all memory of the engine is free. A new engine on the same canvas waits for that by itself.

**Errors.** A call that fails throws, or rejects, in the place of the call. An engine that fails while it runs, for example when the GPU is lost, stops its frames, calls `onError` once and writes the same text to the console. `onError` also tells of a game that ended itself, which is no error on the console. To go on, call `engine.dispose()` and `Engine.create` again. [Errors](#errors) has the codes.

**On the console** the engine says what is wrong on the page, mostly with what repairs it. While nothing is wrong it writes nothing; the browser can add lines of its own, for example that sound waits for the first click of the visitor. `Engine.create({ canvas, logLevel: 'Info' })` also gets what the engine did, for a report of a fault, and the information lines of a game's own code. `'Error'` gets only what fails.

### Another scene

An engine has one scene, and there are two ways to show another one:

- **A new engine.** Call the function that the function above returned, and then one like it for the next scene, with the same canvas. A page without a `signal` writes `await engine.dispose()` and then `Engine.create`. All memory of the first scene is free before the second one starts, and the visitor waits for that start.
- **The same engine.** `scene.clear()` takes away all that the page made or loaded, and then you load the next models: nothing starts again. The memory of the models is free after the next frame. The camera, the sun, the sky, the effects, the look and the background stay as they are, and so do the materials of `scene.createMaterial`, the controls and the `engine.onFrame` callbacks: end a callback that moves an entity which is gone, and `FollowControls` that follow one. The controls of a camera that the page made end with it. An open `scene.load` or `scene.createTerrain` ends as `'Aborted'`, an open `entity.playSound` gives a sound that does not play, and a sound of `scene.playSound` goes on until its `stop()`.

### Start again with less memory

A phone can have too little memory for a page that a computer draws. The engine first draws with fewer pixels ([The canvas](#the-canvas)). When something else does not fit, for example the textures of the models, it ends with the code `'OutOfMemory'`. The message says which memory was full: that of the GPU, or the engine's own, which grows to 2 GB at most. A page can start the engine again with less. These choices help:

- **Fewer pixels**: `maxDrawingBufferPixels`. Half the pixels take half of the memory that the picture needs.
- **No MSAA**: with `antiAliasing: 'FXAA'` the camera keeps one sample for each pixel and not four.
- **Smaller shadow maps**: `scene.sun.shadowMapSize = 1024` takes 16 MB, and 2048 takes 64 MB. A phone starts with 1024.
- **Smaller models**: a texture with half the width and half the height takes a quarter of the memory. Load a smaller file in the second start.
- **Fewer models, or a smaller terrain**: these and smaller models help when the engine's own memory was full. The first three choices save memory of the GPU alone.

Give the camera its values before `engine.run()`, so that the engine never makes what the page does not want. This function starts once as it is and once with less:

```js
import { Camera, Engine, OrbitControls } from '@game-crafters-guild/openengine-web';

/** @param {HTMLCanvasElement} canvas @param {(message: string) => void} showMessage */
export function showRobotWithLess(canvas, showMessage) {
    let life = new AbortController();
    const start = async (hasLittleMemory = false) => {
        const attempt = life = new AbortController();
        /** @param {any} error */
        const fail = (error) => {
            if (attempt.signal.aborted) return;   // the page ended this start, or it failed before
            attempt.abort();
            if (error.code === 'OutOfMemory' && !hasLittleMemory) start(true);
            else showMessage(error.message);
        };
        try {
            const pixels = hasLittleMemory ? { maxDrawingBufferPixels: 500_000 } : {};
            const engine = await Engine.create({ canvas, signal: attempt.signal, onError: fail, ...pixels });
            if (hasLittleMemory) {
                engine.scene.camera.set(Camera, { antiAliasing: 'FXAA' });
                engine.scene.sun.shadowMapSize = 1024;
            }
            const robot = await engine.scene.load(hasLittleMemory ? 'models/robot-small.glb' : 'models/robot.glb');
            new OrbitControls(engine.scene.camera).frame(robot);
            engine.run();
        } catch (error) {
            fail(error);
        }
    };
    start();
    return () => life.abort();
}
```

The engine runs on after a load that had no memory, and it ended when `onError` hears of it. This function starts again in both cases. A page that can do without the model catches the error of `scene.load` itself.

## Components

Every entity is a set of components, and `entity.set(Component, values)` is the one call that adds one. `lamp.set(Light, { type: 'Point', intensity: 2_000_000 })` gives the entity a `Light` when it has none. Otherwise it updates the named fields and leaves the rest as they are.

- `entity.get(Light)` returns a live view, or null when the entity has no `Light`. A read of `view.intensity` reads the engine, and an assignment writes the engine. So a value that the engine changes (an animation, the sky that moves the sun) is what the page sees next. `{ ...view }` is a copy of the values, and `other.set(Light, view)` gives them to another entity. In TypeScript: `const { fovY } = scene.camera.get(Camera)!`.
- `entity.has(Light)` asks, and `entity.remove(Light)` takes the component off.
- The type, the `intensity` and the `intensityUnit` of a light go together. `{ type: 'Point' }` gives 1500 lumens, `{ type: 'Point', intensityUnit: 'Candela' }` gives the same lamp as 119 candelas, and a number alone keeps the unit that the light has. A number beside another type counts in the first unit of that type: lumens for a lamp. A new `intensityUnit` alone keeps the number, so 1500 lumens become 1500 candelas: give the number and its unit together. A unit that the type cannot have throws, and nothing is written. [Units](#units-and-axes) has the units of each type.
- A new light needs its `type`: `lamp.set(Light, { type: 'Point' })`, or `'Spot'` for a cone. Without one the call throws, and nothing is written. The scene has its sun from the start: `scene.sun`. A second one is `{ type: 'Directional' }`, with 100,000 lux along the +Z of its entity: without a turn it lights the back of a model, and `rotation: [0, 180, 0]` lights the front.
- `entity.add(Camera)` adds a component with the engine's defaults, and throws if the entity already has one. A `Light` needs its type, so `set` adds it.

A field with a range refuses a number outside it: the call throws, and nothing is written. `generated/components.d.ts` has the range of each field that has one. A field without a range takes each number, also one without a sense: a `Light` takes an `intensity` below 0, and `scene.sky.timeOfDay` takes 25, which is 1 o'clock. A field that is a list or an object reads as a copy: `view.color.r = 1` throws, and `view.color = 'red'` writes it, in each form that `entity.set` takes. A field that refers to another entity takes and returns an `Entity`, or null for none (`scene.sky.entity.set(SkyEnvironment, { sunLight: scene.sun.entity })`), and an asset field an `AssetRef` (`{ guid }`).

The components that work on a page are exported beside `Engine`:

| Component | What it holds |
|---|---|
| `Camera` | The lens, the exposure, the smoothing of edges, and the render scale. |
| `Light` | The kind, the strength, the color, the range and the shadows of a lamp. |
| `MeshRenderer` | Which mesh the entity draws, and whether it casts and takes shadows. |
| `SkyEnvironment` | The air, the haze and the path of the sun. |
| `VolumetricClouds`, `BloomEffect` and the other effects | [Effects of the whole picture](#effects-of-the-whole-picture). |
| `PostProcessVolume` | A box with effects of its own. |
| `BoneSocket` | The bone of a character that the entity goes with, such as the hand that holds a tool. |
| `ShadowSettingsEffect` | How far and how soft the shadows of the sun are. |
| `DDGIVolume` | [Global illumination](#a-floor-and-global-illumination). |
| `OceanSurface`, `OceanWaveSpectrum` | The colors, the foam and the waves of [the sea](#the-sea). |
| `Transform`, `WorldTransform` | The place of the entity, for [many entities at once](#many-entities-at-once). |

Their fields are in camelCase, so an editor completes them and a typo is a compile error. `generated/components.d.ts` has the default of each field, and for the camera, the lights, the meshes and the sky also the meaning, the unit and the range. A component that is not in the table above is not on a page yet: [In the engine, not on a page yet](#in-the-engine-not-on-a-page-yet) lists the systems.

The engine writes a few components itself, such as `WorldTransform`: `get` reads them, and `set` refuses them with the member to set instead. `Transform` is on every entity, so `add` and `remove` do not take it, and its values are members of the entity: `position`, `rotation`, `quaternion` and `scale`.

**The parts of a model** are entities below the one that `scene.load` returned, with the names of the file: `const wheel = car.find('Wheel')`. The place of a part is its place in the model, so `wheel.position.y += 0.1` lifts it, `wheel.rotation.y = 40` turns it and `wheel.material.set({ baseColor: 'red' })` paints it. A clip that moves the part goes on from there. `wheel.parent = null` takes it out of the model with its numbers. `find` gives null for a name that the model does not have; `car.traverse((part) => console.log(part.name, part.material?.name))` prints the names of its parts and of their materials.

A part with several materials has a mesh for each below it, `car.find('Body_0')`, `car.find('Body_1')`. `car.find('Body')` stands for all of them: it moves them, `car.find('Body').material.set({ roughness: 0.2 })` changes each of their materials, and a click on any of them gives it. A skinned mesh with several materials has only the numbered ones, and a file that holds one skinned mesh and nothing else is one entity, the one that `scene.load` returned. Each mesh has a `MeshRenderer`, which a page can read or copy onto entities of its own. `model.traverse` finds them. A copy has the mesh, and not the place and the scale that the part has in its model: give it those too.

`entity.id` is the entity's text, `index:version` (for example `5123:1`), the form that the engine's error messages use. Compare entities as objects or by this text, never as numbers.

## A wrong name throws

JavaScript gives `undefined` for a name that does not exist, and an assignment makes a new property, so a misspelled `cube.postion` would change nothing on the screen and say nothing. Here it throws, with the right name: "Entity has no 'postion'. Did you mean 'position'?", "Entity has no 'visible'. Use 'enabled'."

So it is for every object of the library, the fields of a component and the options of a call. An assignment to a method or to a read-only member throws too: `camera.lookAt = cube` says to call `entity.lookAt(target)`. The page's own values have a place: `enemy.data.hp = 3`.

## Errors

Each error of the library is an `OpenEngineError`. `error.message` says what is wrong and how to repair it, and `error.code` lets a page answer in its own way:

| `error.code` | What happened | What to do |
|---|---|---|
| `'NoWebGPU'`, `'UnsupportedGpu'` | The browser has no WebGPU, or no GPU that the engine can use. | Show the message to the visitor. |
| `'LoadFailed'` | A file did not arrive or cannot be read: a model, a picture, a color table, a sound, or a file of the engine. | Look at the address in the message. Loading the file again can help. |
| `'DeviceLost'` | The browser took the GPU away from the running engine. | End the engine and make a new one. |
| `'OutOfMemory'` | The GPU or the engine has no memory left. The message says what it was for. | When `onError` or `Engine.create` gives it, the engine ended: [start again with less](#start-again-with-less-memory). After a load or another call alone, it runs on: load less, or use smaller pictures. |
| `'GameEnded'` | The [exported game](#a-game-that-the-editor-exported) ended itself, for example with its Quit button. | Call `engine.dispose()` and show your page again. The next `Engine.create` starts the game anew. |
| `'InvalidArgument'` | A call or an assignment got a value that it does not take, or a name that does not exist. | Write what the message says. |
| `'CallOrder'` | A call came at a time when it cannot run, such as a second engine on one canvas. | Move the call. |
| `'Destroyed'`, `'Disposed'` | The entity is gone, or the page ended the engine, the material or the controls. | Drop the handle. `entity.destroyed` asks without an error. |
| `'Aborted'` | The page aborted its `signal`, or called `scene.clear()` while the call was open. | Nothing. |
| `'VersionMismatch'` | The library and the engine's files are from different releases, or the engine of an exported game does not answer the calls of this library. | Copy all files of one release. For a game, do what the message says. |
| `'Engine'` | Something else failed inside the engine. | Report it with the message. |

## Names that you may look for

A page that uses one of these names gets an error with the same answer. The TypeScript compiler prints the answer too, for a member of an object and for an option. A test such as `if (cube.visible)` compiles, and the page gets the error when it runs.

| You look for | What to do |
|---|---|
| `entity.playAudio`, `entity.playMusic`, `entity.loadSound`, `entity.sound`, `entity.audio` | Use `playSound`. |
| `entity.visible`, `entity.visibility`, `entity.active`, `entity.show`, `entity.hide` | Use `enabled`. |
| `entity.userData` | Use `data`. |
| `entity.transform` | Use `position`, `rotation` and `scale` of the entity itself. |
| `entity.getObjectByName` | Use `find`. |
| `entity.attach` | Set `child.parent = entity`. Its position, rotation and scale then count from there, so write them again when it must stay where it is. |
| `entity.addChild`, `entity.setParent` | Set `child.parent = entity`. |
| `entity.removeFromParent` | Set `entity.parent = null`. |
| `entity.translateX`, `entity.translateY`, `entity.translateZ`, `entity.translate`, `entity.move` | Change `position`. |
| `entity.rotateOnWorldAxis` | Use `rotateWorldY` for the world's up axis. |
| `entity.dispose`, `entity.delete` | Use `destroy`. |
| `entity.duplicate`, `entity.copy` | Use `clone`. |
| `entity.getWorldPosition`, `entity.globalPosition` | Use `worldPosition`. |
| `entity.matrixWorld` | Use `worldPosition` for the place in the world. |
| `entity.getWorldDirection`, `entity.direction` | Use `forward`. |
| `entity.back` | Use `forward` with the opposite signs. |
| `entity.left` | Use `right` with the opposite signs. |
| `entity.down` | Use `up` with the opposite signs. |
| `entity.boundingBox`, `entity.getSize` | Use `bounds`. |
| `entity.heightAt`, `entity.getHeightAt` | Use `scene.heightAt(x, z)`. |
| `entity.fov`, `entity.fovY`, `entity.near`, `entity.far` | The lens is a component: `entity.set(Camera, { fovY: 40, nearZ: 0.1, farZ: 500 })`. |
| `entity.light`, `entity.intensity` | The values of a lamp are in its component: `entity.set(Light, { type: 'Point', intensity: 2_000_000 })`. |
| `entity.antiAliasing`, `entity.antialias`, `entity.msaa` | It is in the component of the camera: `scene.camera.set(Camera, { antiAliasing: 'TAA' })`. |
| `entity.on`, `entity.addEventListener`, `entity.onClick`, `entity.onclick` | Listen on the canvas, and `scene.pick(event)` says which entity is there. |
| `entity.animations`, `entity.mixer` | Use `animation`. |
| `entity.pos` | Use `position`. |
| `entity.rot` | Use `rotation`, in degrees. |
| `entity.mesh`, `entity.geometry` | The mesh is chosen when the entity is made: `scene.create({ mesh: 'Sphere' })`. |
| `entity.color` | The color of a mesh is in its material: `entity.material = scene.createMaterial({ baseColor: 'red' })`. A light has its color in `entity.get(Light).color`. |
| `entity.materials` | Use `findMaterial`, or traverse and read `material` of each part. |
| `entity.opacity`, `entity.alpha`, `entity.transparent` | It is in the material: `entity.material.set({ opacity: 0.5 })`. |
| `entity.mass` | The library has no physics for a page yet. |
| `entity.castShadow` | Use `entity.get(MeshRenderer).shadowCasting`. |
| `entity.receiveShadow` | Use `entity.get(MeshRenderer).receiveShadows`. |
| `scene.playAudio`, `scene.playMusic`, `scene.loadSound`, `scene.sound`, `scene.audio` | Use `playSound`. |
| `scene.add` | `scene.create` and `scene.load` put an entity into the scene. |
| `scene.remove` | Use `entity.destroy()`. |
| `scene.getObjectByName` | Use `find`. |
| `scene.children`, `scene.traverse`, `scene.entities`, `scene.objects`, `scene.meshes`, `scene.lights` | Use `find` for one name, or `query` for every entity with a component. |
| `scene.describe` | Use `engine.describe()`. |
| `scene.raycast` | Use `pick`. |
| `scene.createLight`, `scene.addLight` | Give an entity of `scene.create()` a Light: `lamp.set(Light, { type: 'Point', intensity: 2_000_000 })`. |
| `scene.createMesh`, `scene.createEntity`, `scene.instantiate` | Use `create`. |
| `scene.ambient`, `scene.ambientLight`, `scene.environment` | The light from all sides comes from the sky: `scene.sky.entity.set(SkyEnvironment, { iblIntensity: 2 })` makes it twice as strong. |
| `scene.physics`, `scene.gravity` | The library has no physics for a page yet. |
| `scene.exposure` | Use `scene.camera.set(Camera, { exposureCompensation: 1 })`. |
| `scene.timeOfDay` | Use `scene.sky.timeOfDay`. |
| `scene.mainCamera`, `scene.activeCamera` | Use `camera`. |
| `scene.setCamera`, `scene.setActiveCamera`, `scene.switchCamera` | Set the property: `scene.camera = other`. |
| `scene.bloom` | The glow is an effect of the picture: `scene.effects.set(BloomEffect, { enabled: false })` switches it off. |
| `scene.clearColor`, `scene.backgroundColor` | Use `background`. |
| `scene.fog` | The haze is an effect of the picture: `scene.effects.set(HeightFogEffect, { enabled: false })` switches it off, and `scene.effects.set(HeightFogEffect, { minDistance: 20, smoothLength: 20, maxDistance: 100 })` makes a fog of it. |
| `scene.wind`, `scene.getWind`, `scene.getWindAt` | Use `windAt` for the wind at a point. |
| `scene.terrain`, `scene.addTerrain`, `scene.createGround` | Use `createTerrain`. |
| `scene.sea`, `scene.ocean`, `scene.water`, `scene.addWater`, `scene.addSea`, `scene.createWater`, `scene.createOcean` | Use `createSea`. The y of the entity that it gives is the level of the water. |
| `scene.getHeight`, `scene.getHeightAt`, `scene.getTerrainHeight`, `scene.sampleHeight`, `scene.groundHeight` | Use `heightAt`. |
| `scene.antiAliasing`, `scene.antialias`, `scene.msaa` | Use `scene.camera.set(Camera, { antiAliasing: 'TAA' })`. |
| `scene.volume` | Use `effects` for the effects of the whole picture. |
| `scene.postProcessing` | Use `effects`. |
| `engine.start`, `engine.play` | Use `run`. |
| `engine.pause` | Use `stop` to stop the frames. |
| `engine.destroy` | Use `dispose`. |
| `engine.render` | `run` draws every frame; do the page's own work in `onFrame`. |
| `engine.update`, `engine.tick`, `engine.setAnimationLoop`, `engine.on`, `engine.addEventListener`, `engine.onUpdate`, `engine.loop`, `engine.requestAnimationFrame` | Use `onFrame`. |
| `engine.time`, `engine.clock`, `engine.elapsedTime` | Add up the first value of `engine.onFrame((dt) => ...)`. |
| `engine.deltaTime` | It is the first value of `engine.onFrame((dt) => ...)`. |
| `engine.resize`, `engine.setSize` | The engine follows the size of the canvas. |
| `engine.setPixelRatio` | For half the width and height use `engine.scene.camera.set(Camera, { renderScale: 0.5 })`. `maxDrawingBufferPixels` of `Engine.create` limits the count of all pixels, and Infinity there gives each pixel of the screen. |
| `engine.capture`, `engine.toBlob`, `engine.toDataURL`, `engine.readPixels` | Use `screenshot`. |
| `engine.ready`, `engine.loaded`, `engine.isReady`, `engine.onReady`, `engine.onLoad` | Use `whenReady`. |
| `engine.debug`, `engine.inspect`, `engine.status`, `engine.info`, `engine.errors` | Use `describe`. |
| `engine.saves`, `engine.saveState`, `engine.persistent` | Give `saves` to `Engine.create`. `engine.savesState` tells whether the browser keeps the saves of the game. |
| `engine.camera` | Use `scene.camera`. |
| `engine.load` | Use `engine.scene.load(url)`. |
| `engine.keyboard`, `engine.keys`, `engine.isKeyDown` | Use `engine.input.isKeyDown('KeyW')`. |
| `engine.mouse`, `engine.pointer` | Use `engine.input.mousePosition`. |
| `engine.touches` | Use `engine.input.mousePosition`: the first finger is the mouse. |
| `engine.gamepad`, `engine.gamepads` | Read `navigator.getGamepads()` in `engine.onFrame`. |
| `engine.antiAliasing`, `engine.antialias`, `engine.msaa` | Use `engine.scene.camera.set(Camera, { antiAliasing: 'TAA' })`. |
| `engine.background`, `engine.backgroundColor`, `engine.clearColor` | Set it on the scene: `engine.scene.background = 'white'`. |
| `engine.create`, `engine.add` | Use `engine.scene.create({ mesh: 'Cube' })`. |
| `input.keys`, `input.keyboard`, `input.isDown`, `input.isPressed`, `input.pressed`, `input.getKey`, `input.isKeyPressed`, `input.isHeld` | Use `isKeyDown('KeyW')`. |
| `input.isKeyUp` | A key is up when `isKeyDown('KeyW')` is false. |
| `input.getKeyDown`, `input.wasPressed`, `input.justPressed`, `input.isKeyJustPressed`, `input.pressedKey` | Use `wasKeyPressed('Space')`. |
| `input.getKeyUp`, `input.wasReleased`, `input.justReleased` | Use `wasKeyReleased('Space')`. |
| `input.axis`, `input.getAxis`, `input.axes`, `input.movement`, `input.direction` | Use `move`. |
| `input.horizontal` | Use `move.x`. |
| `input.vertical` | Use `move.y`. |
| `input.mouse`, `input.pointer` | Use `mousePosition`, `mouseDelta` and `mouseScroll`. |
| `input.pointerPosition` | Use `mousePosition`. |
| `input.mouseX` | Use `mousePosition.x`. |
| `input.mouseY` | Use `mousePosition.y`. |
| `input.mouseMovement`, `input.movementX`, `input.movementY`, `input.pointerDelta` | Use `mouseDelta`, for an angle in degrees. |
| `input.wheel`, `input.scroll`, `input.mouseWheel`, `input.scrollDelta`, `input.mouseScrollDelta`, `input.wheelDelta`, `input.deltaX`, `input.deltaY` | Use `mouseScroll`, where y above 0 is away from the visitor. |
| `input.isMouseDown`, `input.getMouseButton`, `input.mouseButtons`, `input.isMousePressed`, `input.isPointerDown`, `input.isButtonDown` | Use `isMouseButtonDown('Left')`. |
| `input.getMouseButtonDown` | Use `wasMouseButtonPressed('Left')`. |
| `input.getMouseButtonUp` | Use `wasMouseButtonReleased('Left')`. |
| `input.touch`, `input.touches`, `input.fingers`, `input.pinch` | The first finger is the mouse. For two fingers use the controls, or the browser's own pointer events. |
| `input.gamepad`, `input.gamepads`, `input.getGamepads` | Read `navigator.getGamepads()` in `engine.onFrame`. |
| `input.on`, `input.addEventListener`, `input.onKeyDown` | Ask in `engine.onFrame`: `input.wasKeyPressed('Space')`. For an event of the browser use `canvas.addEventListener`. |
| `input.lockPointer`, `input.requestPointerLock`, `input.pointerLock`, `input.lock` | Call `canvas.requestPointerLock()` in a click: `mouseDelta` goes on while the pointer is locked. |
| `input.isLocked` | The pointer is locked while `document.pointerLockElement` is the canvas. |
| `input.exitPointerLock` | Call `document.exitPointerLock()`. |
| `controls.damping` | Use `dampingFactor`, the part of the way in 1/60 s. |
| `controls.autoRotateSpeed` | Use `autoRotate`, in degrees per second. |
| `controls.lookAt`, `controls.setTarget`, `controls.focus` | Set `target`, or call `frame`. |
| `controls.follow` | Set the target in each frame: `controls.target.copy(car.position)`. |
| `controls.fit`, `controls.reset` | Use `frame`. |
| `controls.zoom`, `controls.radius` | Use `distance`. |
| `controls.minZoom` | Use `minDistance`. |
| `controls.maxZoom` | Use `maxDistance`. |
| `controls.on`, `controls.addEventListener`, `controls.onChange` | The controls have no events: listen on the canvas for `pointerdown` and `wheel`. |
| `controls.position` | Set `target`, `distance`, `heading` and `elevation`. |
| `controls.pitch` | Use `elevation`, which is positive above the target. |
| `controls.yaw`, `controls.azimuth` | Use `heading`. |
| `controls.getAzimuthalAngle` | Use `heading`, in degrees. |
| `controls.getPolarAngle` | Use `elevation`, in degrees above the target. |
| `controls.minPolarAngle` | Use `maxElevation`, in degrees above the target: 90 is straight above it. |
| `controls.maxPolarAngle` | Use `minElevation`, in degrees above the target: 0 keeps the camera level with it or higher. |
| `fly.movementSpeed`, `fly.moveSpeed` | Use `speed`, in meters a second. |
| `fly.rollSpeed` | The camera stays level. |
| `fly.rotateSpeed`, `fly.pointerSpeed` | Use `lookSpeed`. |
| `fly.position`, `fly.rotation` | Move the camera itself: the controls go on from there. |
| `fly.target`, `fly.lookAt` | Turn the camera itself: `scene.camera.lookAt(car)`. |
| `fly.lock`, `fly.isLocked`, `fly.dragToLook` | A drag turns the camera: the controls leave the pointer on the page. |
| `fly.boostSpeed` | Use `boost`, the factor of the speed while Shift is down. |
| `fly.dampingFactor`, `fly.damping` | The camera turns and flies with the visitor, without a delay. |
| `follow.target`, `follow.follow`, `follow.setTarget` | End these controls with `dispose()`, and make new ones: `new FollowControls(scene.camera, car)`. |
| `follow.offset`, `follow.position`, `follow.heading`, `follow.elevation` | Use `distance` and `height`: the camera stands behind the target. |
| `follow.damping`, `follow.dampingFactor` | Use `smoothing`, in seconds. |
| `follow.lookAt` | The camera looks at the middle of the target. Follow an entity at another place: `scene.create({ parent: car, position: [0, 2, 0] })`. |
| `material.color`, `material.map`, `material.texture`, `material.metalness` | Change it with `material.set({ baseColor: 'blue' })`. |
| `material.needsUpdate` | A change shows on the next frame by itself. |
| `material.alpha` | Change it with `material.set({ opacity: 0.5 })`. |
| `material.emissive` | A page cannot make a glowing material yet: a .glb file can bring one. |
| `material.normalMap`, `material.roughnessMap` | A page cannot give a material this picture yet: a .glb file can bring it. |
| `material.clone` | Call `scene.createMaterial` again. |
| `sound.gain`, `sound.loudness`, `sound.setVolume` | Use `volume`: `0.5` is half as loud. |
| `sound.rate`, `sound.playbackRate`, `sound.speed`, `sound.setPlaybackRate` | Use `pitch`: 2 plays twice as fast and an octave higher. |
| `sound.loop`, `sound.setLoop` | Give it to the call: `playSound('music.mp3', { loop: true })`. |
| `sound.minDistance`, `sound.refDistance`, `sound.setRefDistance` | Give `minDistance` to the call: `car.playSound('sounds/horn.mp3', { minDistance: 2 })`. |
| `sound.play`, `sound.start` | Call `playSound` again: each call plays the file from its start. |
| `sound.pause`, `sound.resume` | A sound cannot pause. A `volume` of 0 makes it silent, and `stop` ends it. |
| `sound.currentTime`, `sound.seek` | A sound plays from its start. |
| `sound.muted` | Use `volume`: 0 is silent. |
| `sound.playing` | Use `isPlaying`. |
| `sound.ended`, `sound.onended`, `sound.onEnded` | Read `isPlaying` in `engine.onFrame`: it is false after the end. |
| `sound.position` | The sound of `entity.playSound` follows its entity. |
| `scene.sun.position`, `scene.sun.rotation`, `scene.sun.direction`, `scene.sun.target`, `scene.sun.elevation`, `scene.sun.azimuth` | The sky places the sun: set `scene.sky.timeOfDay` and `scene.sky.northHeading`. |
| `scene.sun.castShadow`, `scene.sun.shadows` | Use `castsShadows`. |
| `scene.sun.shadow` | Use `castsShadows` and `shadowMapSize`. |
| `scene.sun.mapSize`, `scene.sun.shadowResolution` | Use `shadowMapSize`. |
| `scene.sun.shadowDistance` | Call `scene.effects.set(ShadowSettingsEffect, { maxShadowDistance: 40 })`, in meters. |
| `scene.sun.brightness` | Use `intensity`, in lux. |
| `scene.sun.visible` | Use `enabled`. |
| `scene.sky.time`, `scene.sky.hour` | Use `timeOfDay`, in hours. |
| `scene.sky.visible` | Use `enabled`. |
| `scene.sky.clouds` | The clouds are an effect of the picture: `scene.effects.set(VolumetricClouds, { enabled: false })` switches them off. |
| `scene.sky.sunHeading` | Use `northHeading`: it turns the path of the sun. |
| `scene.sky.intensity` | `scene.sky.entity.set(SkyEnvironment, { iblIntensity: 2 })` makes the light of the sky twice as strong. |
| `model.animation.stop` | Use `pause`. |
| `model.animation.currentTime` | Use `time`. |
| `model.animation.seek` | Assign `time`. |
| `model.animation.speed`, `model.animation.timeScale` | Give it to play: `play('Run', { speed: 2 })`. |
| `model.animation.loop` | Give it to play: `play('Jump', { loop: false })`. |
| `model.animation.crossFade`, `model.animation.crossFadeTo`, `model.animation.fadeIn` | Give play a fade in seconds: `play('Run', { fade: 0.3 })`. |
| `model.animation.paused` | Read `isPlaying`, and call `pause()` and `resume()`. |

**From three.js:**

| There | Here |
|---|---|
| `camera.position.set(0, 2, 5)` | The same: at the start the camera looks along -Z, as there, and from z = 5 you see the front of a model. The world is left-handed, so +X is on the left of the picture. |
| Your own numbers for places and turns | `scene.load` converts a file. In your own numbers change the sign of the `x` of each position, of `cube.rotation.y`, and of the `y` and the `z` of each quaternion. Change all of them or none: with none, the picture is the mirror image. |
| `cube.rotation.y = Math.PI / 2` | `cube.rotation.y = 90`, in degrees, and `-90` when you changed the sign of `x`. When an object turns about more than one axis, use its `quaternion`: the three angles turn in another order here. |
| `cube.scale.setScalar(2)` | `cube.scale = 2` |
| `new DirectionalLight('white', 3)` | `scene.sun`, which is there from the start. `scene.sun.intensity = 100_000` is a clear noon, in lux. |
| `new PointLight('orange', 60)` | `lamp.set(Light, { type: 'Point', color: 'orange', intensity: 60, intensityUnit: 'Candela' })`. By day such a lamp does not show beside the sun, and its light ends at `range`, 10 m without a value of yours. |
| `mesh.castShadow = true`, `mesh.receiveShadow = true` | Nothing: each mesh has both from the start. [Shadows](#shadows) has the switches. |
| `camera.fov = 45` | `scene.camera.set(Camera, { fovY: 45 })` |
| `geometry.dispose()`, `texture.dispose()` | `model.destroy()`: the memory of a model goes with its last copy. `scene.clear()` does it for the whole scene. |
| `PointerLockControls`, `FirstPersonControls` | The lines of [a look with the mouse](#a-look-with-the-mouse). A look adds `mouseDelta` in both directions, where one of three.js subtracts it, and the angles are in degrees. |
| `MapControls`, `TrackballControls` | `OrbitControls` |
| `Clock` and `getDelta()` | The first value of `engine.onFrame((dt) => ...)` |
| `Raycaster` with a mouse from -1 to 1 | `scene.pick(input.mousePosition)`, in CSS pixels |
| `PositionalAudio`, `AudioListener` and `AudioLoader` | `await car.playSound('horn.mp3', { minDistance: 2 })`. The camera hears it, and `minDistance` is the `refDistance`. |
| `Audio` | `await scene.playSound('theme.mp3', { loop: true })` |
| `event.deltaY`, above 0 toward the visitor | `input.mouseScroll.y`, in notches, above 0 away from the visitor |

## Rotation, points and colors

**Rotation.** `rotation` has three angles in degrees: `x` turns the nose down, `y` is the heading (0 looks along +Z, 90 along +X) and `z` is the bank. The bank turns first and the heading last, so `rotation = [0, 120, 20]` is a heading of 120 with a bank of 20, and it reads back as that.

An angle goes on past 90 and past 360: `cube.rotation.y += 60 * dt` turns for ever. After the engine turned the entity, a read gives the angles of the new rotation that are nearest to the last ones.

A negative `scale` mirrors the entity, and reads back negative.

**Points.** A point goes in as `[x, y, z]` or `{ x, y, z }` (a `Float32Array` or `Float64Array` is an array too). The entity copies the numbers: a later change of the array moves nothing, and `a.position = b.position` does not tie the two together. A read is live, so take `{ ...cube.position }` or `[...cube.position]` for a copy that stays.

**Colors.** A color goes in as a CSS color (`'red'`, `'#ff8800'`, `'rgb(255 136 0)'`, `'hsl(32 100% 50%)'`) or a number (`0xff8800`), which are sRGB as in a style sheet. `[r, g, b]` and `{ r, g, b }` are linear light; there a channel of a color field that glows can be above 1. The color of a light, `scene.sun.color` and `scene.background` go from 0 to 1 and refuse more: the strength of a light is its `intensity`. Only a color that a read gave goes back into a light as it is. A read gives linear light with names, `{ r, g, b, a }`. So it is for every color field of a component and for `scene.sun.color`.

## Materials

A material of `scene.createMaterial` has a `baseColor`, a `metallic`, a `roughness` and an `opacity` from 0 to 1, and a `baseColorTexture`, the URL of a .png or .jpg picture that `baseColor` tints. Left out, they are the light gray of a mesh without a material, 0, 0.5, 1 and no picture; a picture without a `baseColor` shows in its own colors.

One material can be on any number of meshes, and `red.set({ baseColor: 'blue' })` changes all of them on the next frame. `set` keeps each value that it does not name, and `baseColorTexture: null` takes the picture away. A read of `red.baseColor` gives linear light, and `metallic`, `roughness`, `opacity` and `baseColorTexture` read as they were given; only `set` changes them.

**A picture.** The URL can have any form that gives the file: `wood.jpg`, the `data:` URL that a bundler writes for a small file, `URL.createObjectURL(file)` for a file that the user opened. A picture shows when it has loaded; one that does not load is an uncaught error of the page that names the URL and the cause. The alpha channel of a picture is not used: a picture with holes covers the whole surface. `opacity` makes a surface transparent.

**The materials of a model** come from its file, and each part has its own: `car.find('Door').material.set({ baseColor: 'red' })` paints the door, keeps its pictures, and leaves the other doors as they are. The color tints the picture, so `{ baseColor: 'red', baseColorTexture: null }` gives a plain red. `car.findMaterial('Paint')` takes the name of the material in the file, and changes each part that has it. `door.material.reset()` takes the page's changes back: the door looks as in its file. The material itself ends with the model.

**A mark** covers a part for a moment, for example the one under the pointer: `door.material = mark`, a material of `scene.createMaterial`. `door.material = null` ends the mark, and the door looks as before it, with its paint.

A part with several materials gives them as one. `set` changes all of them, and a read gives the value that all have; it throws when they differ, and the text names the meshes to ask. The `material` of a `scene.pick` is the one under the pointer.

**A transparent object.** `scene.createMaterial({ baseColor: 'skyblue', opacity: 0.3 })` makes a window. `red.set({ opacity: 0.5 })` changes a material at any time, and one of a loaded model too: `car.traverse((part) => part.material?.set({ opacity: 0.3 }))` fades the whole car. When the browser must build a program for the new look first, the object keeps the last look until it is there, so a short first fade can end before it shows. `transparent: true` builds that program ahead, while the object still looks solid: `const red = scene.createMaterial({ baseColor: 'red', transparent: true })`, or `door.material.set({ transparent: true })` when the model has loaded. Glass of a model that bends the light needs none: it keeps its refraction while it fades, and its shadow fades with it. Five limits:

- An object with an opacity below 1 throws no shadow, so a fade from 1 loses the shadow at its first step. Light and shadow still fall on it.
- The page draws the farthest transparent object first, by the middle of its box. Two panes that cross, or a small transparent object inside a large one, can come out in the wrong order. Make the large one of several parts.
- The inner parts and the far side of an object can show through its near side.
- A part whose picture cuts it out, such as leaves, fades with the soft edge of that picture, so its outline can change at the first step.
- `scene.pick` finds a transparent object at each opacity, also at 0. When an object follows the pointer, switch it off for the call: `cube.enabled = false; const hit = scene.pick(event); cube.enabled = true;`. The picture never shows it switched off.

`red.dispose()` says that the page is done with a material of `scene.createMaterial`: a mesh that has it still draws with it, and the engine frees it with the last such mesh. The engine keeps a loaded picture until `engine.dispose()`, so a second material with the same URL shows it at once.

## The camera

**At the start** the camera stands at `[0, 1.5, 5]` and looks along -Z. So it sees the front of a model that stands at the origin, which is the side that the sun lights. Its lens takes 60 degrees from the bottom of the picture to the top: `scene.camera.set(Camera, { fovY: 40 })` makes that 40.

**Without controls** the page places the camera like each other entity: `scene.camera.position = [0, 3, 8]`, and then `scene.camera.lookAt([0, 1, 0])`.

**More than one camera.** An entity with a `Camera` is a camera, and `scene.camera` says which one draws. `const shot = scene.create({ position: [4, 2, 6] })`, `shot.set(Camera, { fovY: 35 })` and `shot.lookAt([0, 1, 0])` make one, and the picture stays as it is.

- `scene.camera = shot` cuts to it.
- `shot.enabled = false` goes back to the camera that drew before it, also after several cuts. `scene.camera = shot` switches it on again.
- Leave the `priority` of each `Camera` at 0, and `scene.camera` decides. A camera with a higher one keeps the picture: `scene.camera = shot` throws then, and its text names that camera.
- A camera sees 3,000 m far: `farZ` sets it.
- Each camera can have [controls](#the-camera-around-a-model) of its own. While another camera draws, `OrbitControls` and `FlyControls` wait, and `FollowControls` keep their camera behind the entity.

**Left and right.** The front of a model is its +Z side, so from there, as at the start and after `controls.frame(model)`, +X is on the left. Three things from the left to the right of that picture stand at x = 1, 0 and -1.

## The camera around a model

`controls.frame(model)` stands in front of a model of any size, 15 degrees above it, at the distance where the model stays in the picture while the camera goes around it. `controls.frame(model, { heading: 35, elevation: 20, seconds: 1 })` moves there in a second: `heading` counts around the model as it stands, 0 at its front (+Z) and 90 at its +X side. It takes a mesh or a group of them too, with everything below it, and gives the controls back, so `controls.frame(model).distance *= 1.5` steps back.

**Move the camera.** `controls.target`, `distance` (meters), `heading` and `elevation` (degrees) say where the camera goes, and the controls write the camera from them in every frame. Here `heading` counts around the target in the world, 0 on its +Z side and 90 on its +X side.

- `controls.autoRotate = 20` takes the camera around by 20 degrees in each second, until the visitor drags: then it is 0.
- `controls.target.copy(car.worldPosition)` in `engine.onFrame` follows a car, also one below a parent.
- `scene.camera.position = [0, 2, 8]` puts the camera there, and the controls go on from that place around their target. Where the camera looks is `controls.target` alone, so `lookAt` on the camera does nothing, and the console says so once.
- `minDistance`, `maxDistance`, `minElevation` and `maxElevation` hold at all times: `controls.minElevation = 0` keeps a turn at the height of the target or above it; a drag with the right button moves the target. A lower limit above the upper one holds the camera at the lower one, and the console says so.
- The camera stays 0.5 m over [a terrain](#a-terrain), so no drag and no zoom takes it into a hill. It comes down again behind the hill, because `elevation` and `distance` keep their values.

After a drag, and with `seconds`, the camera needs a moment to get there, and a write meanwhile changes where it goes: `const { heading } = controls; controls.frame(model, { elevation: 80, seconds: 1 }).heading = heading;` moves above the model and stays on the side where the camera is. For a camera with `perspective: false`, `distance`, the wheel and a pinch set its `orthographicSize`, the height of the picture.

**The gestures.** A drag with the left button or one finger turns, a drag with the right button (or with Shift) or two fingers pans, and the wheel or a pinch zooms. `enableRotate`, `enablePan` and `enableZoom` switch them off. On a page that scrolls, set `controls.enableZoom = false`: the wheel and a swipe up or down over the canvas then scroll the page, and a swipe to the side still turns the camera.

**Hold the controls.** While `controls.enabled` is false they write no camera, and the pointer, the wheel and the fingers are the page's: for a drag of an object, a menu over the scene, or a camera move of your own. `controls.enabled = true` goes on from where the camera stands and looks at `controls.target` again. After a camera move of your own, first set that target to the point that the camera looks at. A `controls.frame(model)` meanwhile is where it goes then. The controls that fly and the ones that follow have the same switch.

**Clicks.** A `click` listener on the canvas hears clicks and not the end of a drag. The controls have no events of their own: a `pointerdown` listener on the canvas hears a drag start.

**Labels over the canvas.** Give the element that holds both, so that a drag can start on a label: `new OrbitControls(scene.camera, stage)`. Its style needs `user-select: none`, or the drag selects their text.

## A camera that flies, and one that follows

A camera has one set of controls: `controls.dispose()` ends the ones that it has before others take it.

**`const fly = new FlyControls(scene.camera)`** flies through the scene. W, A, S and D fly along the look and to the sides, E up and Q down, and Shift makes each faster. A drag turns the camera, and the wheel flies ahead and back. One finger turns the camera, and two fly.

- `fly.speed` is in meters a second (20), `fly.boost` is the factor of Shift (5), and `fly.lookSpeed` says how fast a drag turns (1).
- The controls go on from where the camera stands and looks, so a page can move and turn it at any time: `scene.camera.lookAt(car)`. With a `speed` of 0 a drag only looks around, for a page that moves the camera itself: [the walk over a terrain](#a-terrain) does that.
- The flight goes through the land and through walls.

**`const follow = new FollowControls(scene.camera, car)`** stays behind an entity that moves and turns, and looks at the middle of it. Behind is the side opposite to its +Z. It is for an entity that steers, such as a car. A character that walks where the camera looks needs `OrbitControls`: [A character that walks](#a-character-that-walks).

- `follow.distance` and `follow.height` are in meters, behind the middle of the entity and above its place. Without them the size of the entity gives them: `new FollowControls(scene.camera, car, { distance: 8, height: 3 })`.
- When the entity turns, the camera swings behind it. `follow.smoothing` is the time for about two thirds of that way, in seconds (0.25); 0 is no smoothing.
- `scene.camera.position = [0, 2, 8]` puts the camera there, and it goes back behind the entity from that place. New controls put the camera behind their entity at once.
- The camera stays 0.5 m over the [land](#a-terrain) while the entity is over it. An entity in a tunnel has its camera in the tunnel. The camera does not go around what stands between it and the entity, and water does not hold it.
- A car that W, A, S and D drive: `car.rotation.y += 90 * dt * input.move.x` steers it, and with `const { forward } = car, way = 15 * dt * input.move.y;` the lines `car.position.x += way * forward.x` and `car.position.z += way * forward.z` move it ahead and back.
- To look over the shoulder of a person, follow a place at the height of the eyes: `const eyes = scene.create({ parent: hero, position: [0, 1.6, 0] })`, then `new FollowControls(scene.camera, eyes, { distance: 4, height: 0.6 })`.

## Labels over objects

An HTML element follows an object with `scene.project`. The element starts at the top left corner of the canvas. This is a whole page; in a project with npm the import is from `'@game-crafters-guild/openengine-web'`:

```html
<!doctype html>
<meta charset="utf-8">
<style>
  body { margin: 0 }
  canvas { display: block; width: 100vw; height: 100vh }
  p { position: absolute; left: 0; top: 0; margin: 0; color: white }
</style>
<canvas></canvas>
<p hidden>Robot</p>
<script type="module">
  import { Engine, OrbitControls } from 'https://cdn.jsdelivr.net/npm/@game-crafters-guild/openengine-web@2026.12.31-alpha.1/openengine.mjs';

  const engine = await Engine.create({ canvas: document.querySelector('canvas') });
  const { scene } = engine, label = document.querySelector('p');
  const robot = await scene.load('models/robot.glb');   // the address of your own model goes here
  new OrbitControls(scene.camera).frame(robot);
  engine.onBeforeRender(() => {   // after the controls moved the camera
    const { center, max } = robot.bounds;
    const { x, y, inView } = scene.project([center.x, max.y, center.z]);   // above its head
    label.style.translate = `${x}px ${y}px`;
    label.hidden = !inView;
  });
  engine.run();
</script>
```

`engine.onBeforeRender` is the place for it: in `onFrame` the controls have not moved the camera yet, and the label is one frame late. `scene.project(robot)` gives the place of its `position`. `inView` is false beside the picture and behind the camera, and true for an object that another one covers: `scene.pick(scene.project(robot))` says what the picture shows at that place.

## Shadows

The sun casts shadows from the start: `scene.sun.castsShadows = false` switches them off. `scene.sun.shadowMapSize` says how sharp they are: 1024, 2048 or 4096 pixels on each side of each of the four shadow maps, which take 16, 64 or 256 MB of GPU memory together. The start is 1024 on a phone or tablet and 2048 elsewhere. They reach as far as the meshes of the scene, and up to 1,000 m when the camera stands among them; in a scene with terrain or water they fade out at 200 m. In a large scene, shadows that reach less far are sharper too, at no cost in memory: `scene.effects.set(ShadowSettingsEffect, { maxShadowDistance: 40 })`, in meters. A lamp casts none until you ask, with `lamp.set(Light, { castsShadows: true })` for a `'Point'` or a `'Spot'` light.

`cube.set(MeshRenderer, { shadowCasting: 'Off' })` takes the shadow from one mesh.

## Effects of the whole picture

`scene.effects` holds the effects of the picture. On an entity without a `PostProcessVolume`, such as the camera, an effect does nothing, and no error says so. The look brings the first six of the table. `scene.effects.set(VolumetricClouds, { enabled: false })` switches one off, and `{ enabled: true }` brings it back with its values. `scene.effects.set(VignetteEffect, { intensity: 0.4 })` adds one that the look does not have. Do not use `remove` and `add` for a switch: `add` gives the values of the engine and not those of the look.

| Effect | What it does | Code that shows it |
|---|---|---|
| `VolumetricClouds` | Clouds that drift. `{ castShadows: true }` lets them shade the scene below. | The look has it. |
| `HeightFogEffect` | A thin haze that starts 150 m from the camera, in the color of the sky. The code makes a fog that hides what is 100 m away. `{ colorMode: 'FixedColor', emissive: [9, 9, 9] }` gives it a color of its own, here a gray for the late afternoon: the fields of the haze stand below. | `scene.effects.set(HeightFogEffect, { minDistance: 20, smoothLength: 20, maxDistance: 100 })` |
| `AmbientOcclusionEffect` | Contact shade. | The look has it. |
| `BloomEffect` | Glow of what is brighter than `threshold`: a lower one lets more of the picture glow, and `intensity` is how much. `lensDirtEnabled` puts dirt on the lens, which shows where bright light falls on it, such as with the sun in the picture. The first one downloads its picture, about 3 MB, and the dirt comes in when it is there. `lensDirtIntensity` is its strength. | The look has it. Dirt: `scene.effects.set(BloomEffect, { lensDirtEnabled: true })` |
| `ColorGradeEffect` | The contrast and the colors of the picture. The code makes it gray. | `scene.effects.set(ColorGradeEffect, { saturation: 0 })` |
| `ShadowSettingsEffect` | How far and how soft the shadows of the sun are. | The look has it. |
| `VignetteEffect` | Dark corners. | `scene.effects.set(VignetteEffect, { intensity: 0.4 })` |
| `DepthOfFieldEffect` | Blur of what is out of focus. The camera has the lens: a smaller `fovY`, a smaller `aperture` and a larger `sensorHeightMm` blur more, and `focusDistance` is in meters. `maxRadius` is the largest blur, in pixels. | `scene.effects.set(DepthOfFieldEffect, {})` and `scene.camera.set(Camera, { fovY: 25, aperture: 1.4, focusDistance: 5 })` |
| `FastBlurEffect` | A simpler blur with a focus of its own, which needs no other lens. What is nearer than the focus stays sharp; `nearBlur: true` blurs it too. | `scene.effects.set(FastBlurEffect, { intensity: 1, focusDistance: 5, focusRange: 2 })` |
| `VolumetricFogEffect` | Fog that the sun and the sky light. With `{}` it is haze over some hundred meters. The code makes thick fog. | `scene.effects.set(VolumetricFogEffect, { density: 0.05 })` |
| `ExposureAdjustmentEffect` | A brighter or a darker picture, in stops. It is there for a box with effects of its own (below): for the whole picture, `exposureCompensation` of the camera does the same, and `setLook` leaves it alone. | `scene.effects.set(ExposureAdjustmentEffect, { compensation: 1 })` |
| `ScreenSpaceReflectionsEffect` | Smooth surfaces show what else is in the picture. With MSAA, which a page has from the start, it draws nothing and the console says so. | `scene.effects.set(ScreenSpaceReflectionsEffect, {})` and `scene.camera.set(Camera, { antiAliasing: 'TAA' })` |
| `ColorFilterEffect` | A color over the picture. | `scene.effects.set(ColorFilterEffect, { color: 'orange' })` |
| `CubeLutEffect` | The colors of a color table, a `.cube` file that a photo or film program writes. `intensity` from 0 to 1 says how much of it. A table that is made for the light of the scene, before the look, takes `stage: 'Grade'` too. | `scene.effects.set(CubeLutEffect, { lut: await scene.loadColorTable('looks/film.cube') })` |
| `ContrastAdaptiveSharpenEffect` | Sharper edges. | `scene.effects.set(ContrastAdaptiveSharpenEffect, { strength: 1 })` |
| `DebandEffect` | No steps in a smooth sky. You see only that the steps are gone. | `scene.effects.set(DebandEffect, {})` |
| `ChromaticAberrationEffect` | The color edges of a lens, toward the corners. `longitudinalIntensity` blurs red and blue out of the focus, by up to 8 pixels, and `comaIntensity` draws bright points out toward the corners, by up to 64. | `scene.effects.set(ChromaticAberrationEffect, { intensity: 5, startOffset: 0 })` |
| `FilmSimulationEffect` | The grain and the marks of film: `grainIntensity` is 0 to 4, and `dustAmount` is how much dirt lies on it. | `scene.effects.set(FilmSimulationEffect, { grainIntensity: 3 })` |
| `CrtEffect` | The picture of an old monitor. | `scene.effects.set(CrtEffect, { curvature: 0.3, scanlines: 0.8 })` |
| `VhsEffect` | The picture of a video tape: `wobble`, `tracking`, `tapeNoise`, `scanlines` and `chromaStreaks` are its faults, each from 0 to 2. `colorBleedOffset` is how far the colors run to the side, in pixels, up to 16, and `overlaySize` is the size of its clock, up to 4. | `scene.effects.set(VhsEffect, { wobble: 2, colorBleedOffset: 10 })` |
| `HeatDistortionEffect` | Hot air that trembles: from `distanceStart` on, and in full from `distanceEnd` on. Both are parts of the camera's `farZ`: 0.001 is 3 m on a page. With a higher `directionalFalloff`, only the air near the horizon trembles. | `scene.effects.set(HeatDistortionEffect, { strength: 10, distanceStart: 0, distanceEnd: 0.001, directionalFalloff: 0 })` |

The values are strong, so that you see at once what an effect does. Go down from there.

The clouds cost the most. On a fast graphics card they take about 1 ms of a frame at 1920 x 1080 pixels, and on a small graphics chip inside a processor half of the frame. A page for slow computers switches them off ([Resolution and anti-aliasing](#resolution-and-anti-aliasing) has a line for it).

The field `preset` of the clouds and of the haze writes every value of that preset. The clouds have `'FairWeatherCumulus'`, `'Altocumulus'`, `'StratusOvercast'`, `'Thunderhead'`, `'CirrusVeil'`, `'BrokenCeiling'` and `'CumulusField'`, and the haze has `'MorningHaze'`, `'GroundMist'`, `'MountainValley'`, `'HorizonPollution'`, `'Day'` and `'Night'`. The other values of the same call stay: `scene.effects.set(VolumetricClouds, { preset: 'StratusOvercast', altitude: 900 })`.

**The fields of the haze**, `HeightFogEffect`. The lengths are in meters.

| Field | What it says |
|---|---|
| `minDistance`, `smoothLength` | The haze starts `minDistance` from the camera and comes in over the next `smoothLength`. |
| `maxDistance` | Here it has its whole strength. What stands behind it is hidden as much as what stands here. |
| `density` | 0 to 1: how much it hides at `maxDistance`. 1 hides about 95 percent, 0.5 about half. |
| `maxOpacity` | 0 to 1: the most that it hides at any distance. |
| `heightFogEnabled`, `baseHeight`, `transitionLength` | A layer on the ground, which starts at the camera: whole below the height `baseHeight`, and gone `transitionLength` above it. Half of it is gone after a tenth of this length. |
| `distanceFogEnabled` | `false` leaves the layer on the ground alone. |
| `layerMode` | `'Dominant'` takes the thicker of the two at each place, `'Additive'` adds them. |
| `colorMode` | `'SkyHorizon'` is the color of the sky at the horizon, which follows the hour. `'FixedColor'` is the light `emissive`, and by day the light of the sun comes on top of it: `sunIntensityScale: 0` leaves the sun away. It is a light and not a paint: a color by name is at most 1, which is dark by day and glows at night. So give it numbers for the hour. A gray haze is `[20, 20, 20]` at noon, `[9, 9, 9]` in the late afternoon, `[2, 2, 2]` at sunset and `[0.0003, 0.0003, 0.0003]` at night. |

**From light to screen colors.** One curve turns the light of the scene into the colors of the screen, and there are three. `'Neutral'` is the default and keeps the colors of your materials as they are by day. At night it draws a dark ring around a colored glow in front of a dark sky. For a night with colored lamps take `'Photographic'` or `'Filmic'`, which draw no ring: `scene.effects.set(PostProcessVolume, { look: 'Photographic' })`. The day looks paler with `'Photographic'`, and has more contrast with `'Filmic'`. This field and `scene.setLook` have nothing to do with each other: `setLook` sets the sun, the sky and the effects, and leaves the curve. A box with effects of its own has a curve of its own too: give its `PostProcessVolume` the same `look`.

A box can have effects of its own, which the picture takes while the camera is inside. It changes only the effects that it has: each other effect stays as the scene has it, and `enabled: false` in the box switches one off there:

```js
import { ColorGradeEffect, Engine, PostProcessVolume } from '@game-crafters-guild/openengine-web';

const canvas = document.querySelector('canvas');
if (!canvas) throw new Error('The page needs a <canvas> element.');
const engine = await Engine.create({ canvas });
const scene = engine.scene;
scene.create({ mesh: 'Cube', position: [0, 0.5, 0], material: scene.createMaterial({ baseColor: 'red' }) });
scene.camera.position = [0, 1.5, 5];
scene.camera.lookAt([0, 0.5, 0]);
const grayRoom = scene.create({ name: 'Gray room', position: scene.camera.position, scale: 4 });
grayRoom.set(PostProcessVolume, { isGlobal: false, priority: 10, blendDistance: 0 });
grayRoom.set(ColorGradeEffect, { saturation: 0 });
engine.run();
```

The limits of the exposure follow the same rule. An `ExposureAdjustmentEffect` in the box takes the place of the one of the scene, with both of its limits: `minEv`, which counts with `clampMin: true`, and `maxEv`, which counts with `clampMax: true`. A fixed limit fits a page with a fixed hour. When your code moves the limit of the scene with the hour, a number that is right in the box at noon makes the box almost black in the evening: set the limit of the box in the same code, or give the box the effect without a limit, `grayRoom.set(ExposureAdjustmentEffect, {})`.

A box with a `VolumetricFogEffect` is a fog bank, which you also see from outside. It adds its fog to the fog of the scene. With `densityMode: 'Subtractive'` it takes fog out instead, and with `densityMode: 'Override'` its fog replaces the fog of the scene in the box. When the scene has a `VolumetricFogEffect` too, the noise, `sunScatteringTint`, `ambientScatteringTint`, `anisotropy` and `maxDistance` are those of the scene: a bank that is farther away than that `maxDistance` is not drawn.

## A floor and global illumination

`scene.create({ name: 'Floor', mesh: 'Plane' })` makes a 1 m plane facing up. Size it with `floor.scale = [100, 1, 100]` and place it at the model's feet: `floor.position.y = model.bounds.min.y`.

Global illumination is light that bounces off one surface onto another, so a model's underside picks up the light of the floor. `scene.create({ name: 'GI' }).set(DDGIVolume, {})` adds it inside a box. The entity's `position` and `scale` place and size the box, in meters: `scale: [10, 5, 10]` is 10 m wide and 5 m high. Make it hold the model and the floor near it, or set `fit: 'FollowCamera'` to keep it around the camera.

It costs GPU time every frame. On a page it is a preview: creases and the place where a thing stands on the floor can be too dark. The model viewer offers it when its address ends in `?gi=1`.

## Exposure and emission

The camera meters the scene's geometry, not the sky, and exposes its average to middle gray, like a photograph. By day it goes no darker than the light of the sun and the sky asks for, so a white floor and snow stay light. It adapts as an eye does: when you make the sun half as strong, the picture looks almost the same a moment later. After a jump of the hour from noon to midnight the picture is black for about two seconds, and it has its final brightness after about ten. `scene.camera.set(Camera, { autoExposureSpeedUp: 4 })` makes that four times as fast.

- **A brighter or a darker picture**: `scene.camera.set(Camera, { exposureCompensation: 2 })` brightens it by two stops, and a negative value darkens it, in any of the camera's exposure modes.
- **Snow toward the evening, or a black floor**: by day the camera keeps snow and white sand light. Toward the evening it makes them gray, and it makes a black floor too bright at each hour. `scene.camera.set(Camera, { autoExposureMeter: 'Lights' })` measures the light of the sun and the sky that falls on the ground, and not the picture: snow is white from morning to evening and stays dark at night, and a turn of the camera changes no brightness. It counts no lamp and no wall, so for a room keep `'Picture'`, the meter of the start.
- **An exposure that holds**: `scene.camera.set(Camera, { exposureControl: 'Manual', manualExposureEV: 15 })`. Write both: `manualExposureEV` alone changes nothing, and the console says so. A higher number gives a darker picture, and a change of the light then shows as it is.

A model's emissive materials glow at the brightness that the file gives them. `scene.load(url, { emissiveStrength: 8 })` multiplies it (0 or more, default 1). The materials belong to the URL, so every copy of that model shows the strength of its latest load.

### An evening with lamps

The camera adapts to the light, so the picture stays bright until the sky is nearly dark, and a lamp shows only when it is about as strong as the light around it. Between 17.5 and 20 that light falls to less than a ten-thousandth. A lamp that is right at sunset burns the picture out at night, so give it other lumens at each hour. For a lamp 2 m above the ground:

| Hour | 17 | 17.5 | 18 | 18.5 | 19 | 20 to 24 |
|---|---|---|---|---|---|---|
| Lumens | 3,000,000 | 1,500,000 | 300,000 | 6,000 | 400 | 150 |

At twice the height take four times as much. Another place, with another sky or more shade, needs other numbers: set `exposureControl: 'Manual'` for a moment, and `engine.describe()` says what the light asks for, "about EV 10.9, lamps not counted". After a change of the hour, write `await engine.whenReady()` first. Each EV more is twice the lumens.

```js
import { Camera, Engine, Light, PostProcessVolume } from '@game-crafters-guild/openengine-web';

const canvas = document.querySelector('canvas');
if (!canvas) throw new Error('The page needs a <canvas> element.');
const engine = await Engine.create({ canvas });
const scene = engine.scene;
scene.create({ mesh: 'Plane', scale: [200, 1, 200] });
for (const x of [-1.5, 1.5]) scene.create({ mesh: 'Cube', position: [x, 0.5, -1] });
scene.camera.position = [0, 2, 7];
const lamp = scene.create({ name: 'Lamp', position: [0, 2, 0] });
lamp.set(Light, { type: 'Point', color: '#ffb066', range: 20, castsShadows: true });

// No dark ring around the glow, an evening that is darker than the day, and a camera that follows a fast clock.
scene.effects.set(PostProcessVolume, { look: 'Photographic' });
scene.camera.set(Camera, { exposureCompensation: -0.5, autoExposureSpeedUp: 4 });

const lumens = [[17, 3000000], [17.5, 1500000], [18, 300000], [18.5, 6000], [19, 400], [20, 150], [24, 150]];
let hour = 17.5;
engine.onFrame((dt) => {
    hour = Math.min(hour + dt / 10, 22);
    scene.sky.timeOfDay = hour;
    const next = Math.max(1, lumens.findIndex(([h]) => h >= hour));
    const [[h0, from], [h1, to]] = lumens.slice(next - 1, next + 1);
    lamp.set(Light, { intensity: from * (to / from) ** ((hour - h0) / (h1 - h0)) });
});
engine.run();
```

`exposureCompensation` below 0 keeps the evening darker than the day. The camera goes half of the way to the new exposure, counted in stops, in `1 / autoExposureSpeedUp` seconds when it gets darker, and in `1 / autoExposureSpeedDown` seconds when it gets brighter; the start values are 1 and 3.

## Resolution and anti-aliasing

By default the camera draws with 4x MSAA at the drawing buffer's full resolution. On a phone, the GPU time of a frame follows the number of pixels that it shades, so a lower render scale is the strongest way to make a frame faster. Of the effects, the clouds cost the most. A browser does not tell a page how fast the graphics chip is, but a page can ask for a touch screen, which phones, tablets and some laptops have: `if (navigator.maxTouchPoints > 1) scene.effects.set(VolumetricClouds, { enabled: false })`. Two `Camera` fields control the pixels:

- `antiAliasing`: `'Default'` is the mode of the engine, MSAA. The others are `'Off'`, `'MSAA'` (the sample count comes from `msaaSamples`, which counts in no other mode), `'TAA'`, `'FXAA'`, `'SMAA'` and `'TemporalFXAA'`, which is FXAA over two frames.
- `renderScale`: `0` uses the engine's scale, which is 1: the scene has each pixel of the drawing buffer. A value from 0.25 to 2 draws the scene at that fraction of the width and height, then scales the result to the canvas. An exported game (`project`) draws as its project says: by default its scene has one pixel for each CSS pixel, also on a sharp screen. TAA does the upscale when it runs. The user interface is not scaled.

A render scale works with every anti-aliasing mode. With MSAA the camera draws and resolves its samples at the lower resolution, then scales the resolved image up to the canvas. TAA needs the sky: with a `scene.background` the camera draws with MSAA in its place, and with a transparent one also in place of `'FXAA'`, `'SMAA'` and `'TemporalFXAA'`.

```js
import { Camera, Engine } from '@game-crafters-guild/openengine-web';

const canvas = document.querySelector('canvas');
if (!canvas) throw new Error('The page needs a <canvas> element.');
const engine = await Engine.create({ canvas });
engine.scene.camera.set(Camera, { renderScale: 0.5 });   // the default MSAA at half width and height
engine.run();
// engine.scene.camera.set(Camera, { antiAliasing: 'Default', renderScale: 0 }) restores the defaults.
```

One measurement, in October 2026 on a Pixel 6 in landscape with a drawing buffer of one megapixel, which is more than a phone has by default today: a frame of the model viewer took 66.6 ms with the defaults, which draw each pixel of that buffer, and 22.3 ms with TAA at a render scale of 0.5. The image is softer. This release draws more for each frame (clouds, haze, bloom, ambient occlusion and a color grade) and is not measured yet, so compare both on your own page before you choose.

## Many entities at once

`scene.query([Light])` finds the entities that have every listed component, and a loop walks them one by one: `for (const lamp of scene.query([Light])) lamp.enabled = false;`. The loop has the entities of its start, so its body can create and destroy. An entity that is gone by its turn is left out.

A query finds what the page made or loaded. The camera, the sun, the sky, the effects and the wind that the scene starts with are not in it, so the loop above leaves the sun on. An entity that is switched off is not in it either. `scene.query([Light], { includeDisabled: true })` gives what is switched off too, and a loop over it turns the lamps on again. A list of all lights for your own controls: `[scene.sun.entity, ...scene.query([Light], { includeDisabled: true })]`.

`entity.position` and `entity.get` make one engine call per field, which is right for some hundred entities and too slow for tens of thousands every frame. For those, `scene.query([Light], { write: [Transform] })` also names the components that the page writes, and `forEachChunk(chunk => ...)` hands the entities over a chunk at a time, with one engine call for each chunk. `entity.worldPosition` makes an object at each read. For thousands of places in the world in each frame, read `chunk.doubles(WorldTransform, 'position')` in `engine.onBeforeRender`, when the engine has written them for the picture.

- `chunk.count` is how many the chunk holds, and `chunk.entity(i)` returns one as an `Entity`.
- `chunk.floats(Transform, 'basis')` returns the field for the whole chunk as floats: element `k` of entity `i` is `values[offset + i * stride + k]`. It reads the numbers that the engine holds as floats: also a vector, a rotation, a color and a matrix, which is column-major.
- `chunk.doubles(Transform, 'position')` returns the numbers that the engine holds as doubles the same way, as a `Float64Array` (a position is three doubles, x, y and z).
- A component listed in `write` is the engine's own memory: assigning to `values` changes the entities, and the engine sees the change (a moved `Transform` moves its entity on the next frame). No range is checked there, so keep the values inside the range that the type of the field states.
- Listing a component in `write` marks every entity that the walk visits as changed, whether or not the page assigned to it: the engine then recomputes those entities' world transforms and uploads them again the next frame. A component that the page only reads belongs in `read`, and comes as a copy.
- A Transform is a `position` (three doubles, meters relative to the parent) and a `basis` (nine floats, rotation times scale, column-major). Read and write the position with `doubles`, so that a position far from the origin keeps its precision; the basis with `floats`. A basis that you write does not tell which axis is mirrored: `entity.scale` then keeps the axis that was mirrored before, else it uses x, and the rotation goes with it.

While `forEachChunk` runs, the world holds still. Creating or destroying entities, adding or removing components and reparenting throw; make them after it returns. The arrays are valid until the callback returns or calls into the engine, and the chunk ends with the callback: one that waits for something throws. Make the query once and run it every frame.

```js
import { Engine, MeshRenderer, Transform } from '@game-crafters-guild/openengine-web';

const canvas = document.querySelector('canvas');
if (!canvas) throw new Error('The page needs a <canvas> element.');
const engine = await Engine.create({ canvas });
const rising = engine.scene.query([MeshRenderer], { write: [Transform] });
engine.onFrame((dt) => rising.forEachChunk((chunk) => {
    const { values, offset, stride } = chunk.doubles(Transform, 'position');
    for (let i = 0; i < chunk.count; ++i) values[offset + i * stride + 1] += 0.5 * dt; // up 0.5 m/s
}));
engine.run();
```

## Playing a model's animation

A model with animation clips plays them through `entity.animation` on the entity that `scene.load` returned: a character with a skin, and also a door or a machine whose parts move. A character rests in its bind pose until the page plays a clip.

- `fox.animation.clips` lists the clip names in the model's order. The list of a model without clips is empty.
- `fox.animation.play('Run', { fade: 0.3 })` starts a clip with a fade of 0.3 seconds from the clip that plays. Without `fade` the clip changes at once. `speed` is a multiple of the authored rate (default 1). `loop: false` plays the clip once and holds its last pose.
- A page can call `play` in each frame. The clip that is already playing goes on from its place, with the new speed and loop, also after a pause. Another clip starts from its beginning. A clip name that the model does not have throws, naming the ones it has.
- `fox.animation.playSection('Run', 0.2, 0.6)` plays a part of a clip, from one second to another, with the same `speed` and `loop`. The section that is already playing goes on.
- `fox.animation.pause()` holds the pose, and `fox.animation.resume()` goes on from it.
- `fox.animation.time` is the time in seconds of the clip that plays now, and 0 when none plays. Assign it to jump: `fox.animation.time = 0` starts the clip again, also one that has ended. `fox.animation.duration` is the length of the clip in seconds.
- `fox.animation.isPlaying` is false before the first `play`, during a pause, and after the end of a clip that plays once.
- These calls act at once and in their order: `play('Run')` and then `time = 0.5` start Run at half a second.

```js
import { Engine, OrbitControls } from '@game-crafters-guild/openengine-web';

const canvas = document.querySelector('canvas');
if (!canvas) throw new Error('The page needs a <canvas> element.');
const engine = await Engine.create({ canvas });
const fox = await engine.scene.load('models/Fox.glb');      // a model with clips
new OrbitControls(engine.scene.camera).frame(fox);
fox.animation.play(fox.animation.clips[0], { speed: 1.5 }); // its first clip, half again as fast
engine.run();
```

## A sound at an object

`entity.playSound` plays a file from an entity, and `scene.playSound` plays one that is equally loud everywhere:

```js
import { Engine, OrbitControls } from '@game-crafters-guild/openengine-web';

const canvas = document.querySelector('canvas');
if (!canvas) throw new Error('The page needs a <canvas> element.');
const engine = await Engine.create({ canvas });
const { scene } = engine;
const fox = await scene.load('models/Fox.glb', { scale: 0.01 });   // this file counts in centimeters
new OrbitControls(scene.camera).frame(fox);
engine.run();

const steps = await fox.playSound('sounds/steps.mp3', { loop: true, minDistance: 2 });   // full volume up to 2 m
const music = await scene.playSound('sounds/theme.mp3', { loop: true, volume: 0.4 });
canvas.addEventListener('dblclick', () => {
    steps.stop();
    music.volume = 0.8;
});
```

The sound of an entity follows it, the camera that draws hears it, and `destroy()` ends it. At twice `minDistance` it is half as loud. The call resolves to the sound: change its `volume` and its `pitch`, read `isPlaying`, and end it with `stop()`. It has no pause and no fade: `engine.onFrame((dt) => { music.volume = Math.max(0, music.volume - 0.4 * dt); })` takes the music away in a second. A sound of an entity that is switched off waits, and goes on where it was. At most 256 sounds play at once: a new one ends the oldest that is no loop. The files are `.wav`, `.mp3` and `.ogg` files at any URL. A file is fetched once and stays in memory until `engine.dispose()`. Give music as `.mp3` or `.ogg`: a `.wav` file is held uncompressed. To have a file ready before its first use, play it once with volume 0, in the visitor's first press or later: after `await scene.playSound('sounds/shot.mp3', { volume: 0 })` each call plays the shot in the same frame.

A browser keeps a page silent until the visitor's first click, touch or key press. Nothing is needed for that: from then on a loop and long music are heard at the place where they would be, and a short sound that is over by then is not heard. A sound that begins in a click is allowed at once. The browser's audio thread mixes the sound, so a frame that takes long leaves no gap in it. The first sound of a page downloads that mixer, about 70 KB. A sound that starts before it is there waits for it, up to a quarter of a second. Then its time goes on, so a short sound can end unheard. That first sound also opens the speakers: on a busy computer this can take seconds, and the page stands still meanwhile. So put a cover over the canvas that the visitor presses away, and let that press play one sound with volume 0 before the cover goes: `await scene.playSound('sounds/click.wav', { volume: 0 })`. A late or lost first sound is then rarer, and still possible. Do not play the silent sound when the page loads: the browser holds the speakers until the first press, and the short sound of that press is then lost more often. On a machine without a sound output each call gives a sound that does not play, and `engine.describe()` says so.

## A terrain

`scene.createTerrain` makes the land of a scene, and `scene.heightAt` says how high it is:

```js
import { Engine, FlyControls } from '@game-crafters-guild/openengine-web';

const canvas = document.querySelector('canvas');
if (!canvas) throw new Error('The page needs a <canvas> element.');
const engine = await Engine.create({ canvas });
const { input, scene } = engine, { camera } = scene;
await scene.createTerrain();   // or { relief: 'Mountain', surface: 'Snow' }
scene.sky.timeOfDay = 10;

const trees = [];
for (let i = 0; i < 200; ++i) {
    const angle = 2 * Math.PI * Math.random(), distance = 10 + 140 * Math.sqrt(Math.random());
    const x = distance * Math.sin(angle), z = distance * Math.cos(angle);
    trees.push(scene.load('models/tree.glb', { position: [x, scene.heightAt(x, z) ?? 0, z], anchor: 'Bottom' }));   // it stands on the land
}
await Promise.all(trees);

camera.position = [0, 1.7, 0];          // the walk starts in the middle: no tree is nearer than 10 m
const look = new FlyControls(camera);   // a drag looks around
look.speed = 0;                         // and the keys do not fly
engine.onFrame((dt) => {
    const step = input.moveSeenFrom(camera), way = (input.isKeyDown('ShiftLeft') ? 6 : 3) * dt;   // W, A, S and D walk, Shift runs
    const x = camera.position.x + way * step.x, z = camera.position.z + way * step.z, ground = scene.heightAt(x, z);
    if (ground !== null) camera.position = [x, ground + 1.7, z];   // the eyes of a person; the walk ends where the land ends
});
engine.run();
```

- **What you choose.** `relief` is `'Rolling'`, `'Smooth'`, `'Rugged'`, `'Mountain'` or `'Flat'`. `surface` is `'Temperate'` (grass, dirt, rock on steep ground and snow on high ground) or `'Snow'` (snow and rock). `size` is the length of a side in meters, 2048 without it. Above 8192 the land has no blades of grass, and its far ground shows less detail. `height` is the most that the land rises from its lowest ground. Without it the height suits the relief: hills to walk on, or a steep mountain of a quarter of `size`. Each `seed` gives another land, the same one on each device.
- **Where it stands.** The land is a square around the origin, and its ground at the origin is at height 0, so an object at the origin stands on it. A `'Mountain'` has its summit there, so its square is up to a fifth of `size` off the origin: `ground.bounds` has its sides. To look at the whole land, `new OrbitControls(scene.camera).frame(ground)`.
- **When it is there.** The promise resolves when `heightAt` answers at the origin, also before `engine.run()`. The first terrain of an engine downloads its shaders, about 0.28 MB: `onProgress` reports them, and `signal` ends the call.
- **`heightAt` is the finest height of the land** wherever the camera is, so a thing that you place far away still stands on the ground when the camera comes near. It gives null beside the land. The first call in a square of 128 m reads the heights there, and the frame waits for it: ask for hundreds of places before `engine.run()`, or over some frames.
- **A scene has one terrain.** `ground.destroy()` takes it away, and then the next call makes another one.

## The sea

`scene.createSea` makes open water to the horizon. Land above its level is dry:

```js
import { Engine, FlyControls } from '@game-crafters-guild/openengine-web';

const canvas = document.querySelector('canvas');
if (!canvas) throw new Error('The page needs a <canvas> element.');
const engine = await Engine.create({ canvas });
const { scene } = engine;
await scene.createTerrain();   // its ground at the origin is at height 0
scene.createSea({ level: -10 });
scene.camera.position = [-280, 0, 560];   // over the water, 10 m above it
scene.camera.lookAt([-340, -5, 660]);
new FlyControls(scene.camera);   // a drag looks around, and W, A, S and D fly
engine.run();
```

- **The level is the height of the calm water**, 0 without it. The call gives the sea: `const sea = scene.createSea()`, and `sea.position.y = 3` moves the water later. `x` and `z` change nothing, because the sea goes to the horizon on all sides.
- **The waves come from the wind of the scene**, which a page cannot change yet. `sea.set(OceanWaveSpectrum, { multiplier: 0.5 })` makes them half as high.
- **The color of deep water:** `sea.set(OceanSurface, { deepColor: 'teal' })`. Import both components from the package.
- **The water around a camera below the surface** is a strong blue. It gets a color of its own with `sea.set(OceanSurface, { underwaterColors: true, underwaterColor: [0.02, 0.13, 0.17], underwaterFogDensity: [0.35, 0.09, 0.07] })`. The last list is how much red, green and blue the water takes away for each meter: with smaller numbers one sees farther. The sea from above stays as it is.
- **Nothing floats.** No call gives the height of a wave. Hold a boat at `sea.position.y`; it does not move with the waves.
- **The water is there at once.** The first sea of an engine downloads two pictures, of its ripples and its foam, about 0.44 MB. `await engine.whenReady()` waits for them. When they do not load, the console says so, and the water stays. In a game that the editor exported, the engine computes both, unless a scene of the game names the pictures.
- **A camera that walks into the water** on a gentle beach has the view under it there in time. One that starts at the water, runs, flies or is put there at once can come first: the page then still builds that view, and until it is built, the ground is seen clear, as in air. That can take up to 20 seconds, also on a later visit. When you put the camera there, keep a cover on the canvas and take it off after `await engine.whenReady()`: it waits for that view too. On a page where people dive soon, do this once at the start, put the camera back and wait once more: the view stays for the whole visit.
- **A scene has one sea.** A second call throws until `sea.destroy()`, and `sea.clone()` throws.
- **What it does not do yet.** The water mirrors the sky and no objects. The sea does not know how deep it is over a terrain, so the waves keep their height up to the beach, shallow water has the color of deep water, and the foam there is a thin line where the water touches the ground. `planarReflections` of `OceanSurface` changes only the view from under the water.

## The keys and the mouse

`engine.input` has the keys and the mouse of the frame. Read it in `engine.onFrame`: a press counts in one frame, and no listener is necessary.

| Member | What it gives |
|---|---|
| `input.isKeyDown('ShiftLeft')` | true while the key is down |
| `input.wasKeyPressed('Space')`, `wasKeyReleased('Space')` | true in the one frame after the key went down, or up |
| `input.move` | `{ x, y }`, the direction of W, A, S, D and the arrow keys: `x` to the right and `y` ahead. The length is at most 1. It is a speed: multiply it by `dt` |
| `input.moveSeenFrom(scene.camera)` | `{ x, z }`, the same direction over the ground, as the camera looks. Multiply it by `dt` |
| `input.mousePosition` | `{ x, y, inView }` in CSS pixels from the top left corner of the canvas. `scene.pick(input.mousePosition)` finds what is there. The first finger counts as the mouse |
| `input.mouseDelta` | `{ x, y }`, the way of the mouse since the last frame in CSS pixels: `x` to the right and `y` down. Do not multiply it by `dt`. [A look with the mouse](#a-look-with-the-mouse) adds it to the camera |
| `input.mouseScroll` | `{ x, y }`, the notches that the wheel turned since the last frame: `y` above 0 away from the visitor, `x` above 0 to the right. Do not multiply it by `dt` |
| `input.isMouseButtonDown('Left')`, `wasMouseButtonPressed`, `wasMouseButtonReleased` | the same three questions for `'Left'`, `'Right'` and `'Middle'` |

- **A key is a place on the keyboard**, with the name that the browser gives it in `event.code`: `'KeyW'` is the key at the place of W on an American keyboard, whatever letter another keyboard has there. A name that no key has gives false, and one line in the console tells it, with the name that you meant when it can.
- **The keys of the whole page count**, also when the canvas has no focus. On a page with text around the canvas, Space scrolls the text and the hero jumps: set `canvas.tabIndex = 0`, and ask `document.activeElement === canvas` before you move it. A button that was pressed keeps the focus and gets Space too, so call its `blur()`. In a frame of another page the keys begin with the first press in it.
- **Move by the amount of the wheel, and do not count its turns.** A trackpad gives parts of a notch in many frames. `distance *= 0.9 ** input.mouseScroll.y` goes nearer when the wheel turns away from the visitor, as `OrbitControls` do. For one step in each notch, add the parts up until they make a whole one. Where the system of the visitor scrolls naturally, as a Mac does by default, both signs are the other way round, and on a Mac Shift moves the turn from `y` to `x`: this is the visitor's setting for the whole system, so do not turn it back.
- **The controls take no gesture away from `engine.input`.** A drag that turns the camera is `mouseDelta` too. For a wheel of your own set `controls.enableZoom = false`.
- **A phone has no W.** The first finger is the mouse with its left button, and no other finger counts. For a walk give the visitor a button of the page, as `examples/terrain.html` does. For a pinch use the controls, or the browser's own `pointermove` events.
- **On a page that scrolls, a tap is a release in view.** The browser takes a finger that drags to scroll the page, and that ends the press: `input.wasMouseButtonReleased('Left')` is true and `input.mousePosition.inView` is false. So act on a release with `inView` true, and not at the press. With `canvas.style.touchAction = 'none'` the browser leaves each finger to the game.
- **The values are those of the frame.** `input.move` and the three of the mouse change with it: `{ ...input.mousePosition }` keeps a place. When your page moves its things in steps of its own, keep a press in a variable until a step used it.
- **What a text field gets is the page's.** `input.move` is also 0 while Ctrl, Alt or Cmd is down, because the letter belongs to a shortcut then.
- **After `engine.stop()`** the next frame has no press and no movement of the time between. A key that went up in that time counts as released there.

### A look with the mouse

A click on the canvas locks the pointer, and each movement of the mouse turns the camera then:

```js
import { Engine } from '@game-crafters-guild/openengine-web';

const canvas = document.querySelector('canvas');
if (!canvas) throw new Error('The page needs a <canvas> element.');
const engine = await Engine.create({ canvas });
const { input, scene } = engine, { camera } = scene;

canvas.addEventListener('click', () => canvas.requestPointerLock());   // Escape gives the pointer back
engine.onFrame(() => {
    if (document.pointerLockElement !== canvas) return;   // for a look with a button: if (!input.isMouseButtonDown('Right')) return;
    camera.rotation.y += 0.1 * input.mouseDelta.x;   // degrees: to the right turns to the right
    camera.rotation.x = Math.max(-89, Math.min(89, camera.rotation.x + 0.1 * input.mouseDelta.y));   // down turns the nose down
});
engine.run();
```

While the pointer is locked, `mousePosition` goes on beside the picture: pick in its middle, `scene.pick({ x: canvas.clientWidth / 2, y: canvas.clientHeight / 2 })`. A look that only follows a drag needs no lines: [`FlyControls` with a `speed` of 0](#a-camera-that-flies-and-one-that-follows).

### A gamepad

The library reads no gamepad yet, and the browser does. These lines walk with the left stick while no key is down:

```js
import { Engine } from '@game-crafters-guild/openengine-web';

const canvas = document.querySelector('canvas');
if (!canvas) throw new Error('The page needs a <canvas> element.');
const engine = await Engine.create({ canvas });
const { input, scene } = engine, { camera } = scene;
const hero = scene.create({ name: 'Hero', mesh: 'Capsule', position: [0, 1, 0] });
camera.position = [0, 3, 8];
camera.lookAt(hero);

engine.onFrame((dt) => {
    let { x, y } = input.move;
    const [right = 0, back = 0] = navigator.getGamepads().find((pad) => pad?.connected)?.axes ?? [];   // it is there after its first button press
    if (x === 0 && y === 0 && Math.hypot(right, back) > 0.15) [x, y] = [right, -back];   // the browser counts a stick toward the visitor above 0
    const heading = camera.rotation.y * Math.PI / 180;
    hero.position.x += 3 * dt * (x * Math.cos(heading) + y * Math.sin(heading));   // the turn that moveSeenFrom gives the keys
    hero.position.z += 3 * dt * (y * Math.cos(heading) - x * Math.sin(heading));
});
engine.run();
```

The stick counts in the place of the keys, and not on top of them. So the page stays right when `input.move` has the stick in a later release.

### What the browser still does

Without `ownsPage`, the arrow keys, Space and the wheel scroll the page, and the right button opens a menu. On a page that scrolls, stop them on the canvas:

```js
const canvas = document.querySelector('canvas');
if (!canvas) throw new Error('The page needs a <canvas> element.');
canvas.tabIndex = 0;   // a press or the Tab key gives it the focus, and then the next line hears the keys
canvas.addEventListener('keydown', (event) => { if (event.code === 'Space' || event.code.startsWith('Arrow')) event.preventDefault(); });
canvas.addEventListener('wheel', (event) => event.preventDefault(), { passive: false });
canvas.addEventListener('contextmenu', (event) => event.preventDefault());
```

**On a canvas that fills the page**, one option does all of this, for a game of your own too: `Engine.create({ canvas, ownsPage: true })`.

A drag of a finger scrolls the page or loads it again, also on a page that has the size of the screen. Where your page reads the finger itself, always set `canvas.style.touchAction = 'none'`. The controls set what they need, and leave a value that you gave.

## A character that walks

W, A, S and D or the arrow keys move the character in the direction of the key as the camera sees it, and the camera follows:

```js
import { Engine, OrbitControls } from '@game-crafters-guild/openengine-web';

const canvas = document.querySelector('canvas');
if (!canvas) throw new Error('The page needs a <canvas> element.');
const engine = await Engine.create({ canvas });
const { input, scene } = engine;
scene.create({ name: 'Floor', mesh: 'Plane', scale: [100, 1, 100] });
const fox = await scene.load('models/Fox.glb', { scale: 0.01, anchor: 'Bottom' }); // this file counts in centimeters
const controls = new OrbitControls(scene.camera).frame(fox, { heading: 180 }); // from behind it
controls.minElevation = 5;

engine.onFrame((dt) => {
    const step = input.moveSeenFrom(scene.camera), isWalking = step.x !== 0 || step.z !== 0;
    fox.animation.play(isWalking ? 'Run' : 'Survey', { fade: 0.2 }); // the clip that plays already goes on
    if (!isWalking) return;
    fox.rotation.y = Math.atan2(step.x, step.z) * 180 / Math.PI; // it looks where it goes
    fox.position.x += 3 * dt * step.x; // 3 m in a second
    fox.position.z += 3 * dt * step.z;
    controls.target.x = fox.position.x;
    controls.target.z = fox.position.z;
});
engine.run();
```

**On a [terrain](#a-terrain)** the character follows the land. Make the terrain in the place of the floor, and load the fox below an empty entity, which then has its origin at the feet: `const hero = scene.create({ name: 'Hero' });` and `const fox = await scene.load('models/Fox.glb', { parent: hero, scale: 0.01, anchor: 'Bottom' });`. Frame, move and turn `hero` in the place of `fox`, and add three lines at the end of the function above: `const y = scene.heightAt(hero.position.x, hero.position.z) ?? 0;`, `controls.target.y += y - hero.position.y;` and `hero.position.y = y;`.

`entity.forward` is where an entity looks, and `entity.right` is its right side.

## Units and axes

Meters; degrees for each angle, in `entity.rotation`, `OrbitControls`, `scene.sky` and each field of a component; hours for `timeOfDay`; seconds for `dt`. A heading is clockwise seen from above: 0 is +Z and 90 is +X.

**Light.** `scene.sun.intensity` is in lux. The `intensity` of a `Light` is in the unit that its `intensityUnit` names, and each type has its own units. The first one is the unit of a new light:

| Type | Units | Real lights |
|---|---|---|
| `'Directional'` | `'Lux'` | full moon 0.25, overcast day 10,000, noon sun 100,000 |
| `'Point'`, `'Spot'` | `'Lumen'`, `'Candela'` | candle 12 lumens or 1 candela, bulb 800 lumens or 64 candelas, bright bulb 1,500 lumens, floodlight 20,000 lumens |
| `'Area'`, `'Ambient'` | `'Nit'` | monitor 300, ceiling panel 3,000 |

A `Light` of the type `'Volume'` is a point light that casts no shadow: write `'Point'`.

**The color of a lamp** is `color`, or a temperature in kelvin: `lamp.set(Light, { useColorTemperature: true, colorTemperature: 2700 })` is a warm bulb. A candle has about 1,900, the sun at noon 5,500, and a cold white tube 6,500. `color` still tints it.

A number in candelas, for example from a page that you had before, goes in with its unit: `{ type: 'Point', intensity: 64, intensityUnit: 'Candela' }`.

The lumens of a spot light leave through its cone: in lumens a narrower beam gets brighter, and in candelas it keeps its brightness. A bulb of 1,500 lumens gives 119 lux at 1 m, so beside the noon sun it does not show. Make it evening, or use a floodlight of 2,000,000 lumens. The light of a lamp ends at its `range`: 10 m for a new point light and 12 m for a new spot light. A spot light shines along its +Z, in a cone of `outerConeAngle` degrees from the middle to the edge.

**Axes.** They are left-handed: +X right, +Y up, +Z forward, and cameras and lights look along their entity's +Z.

**A glTF file is right-handed.** `scene.load` converts the model: it changes the sign of X. Do the same with your own numbers from such a tool: change the sign of `x` in a position, and of `y` and `z` in a quaternion.

## Loading a model

**The URL.** Its path must end in a file name with its extension; a query after it is fine (`robot.glb?v=2`). A path without a host starts at the address of the page, and the file must be in the folder that your server serves. With Vite that folder is `public/`, and the address leaves it out: `scene.load('models/robot.glb')` loads the `robot.glb` in its folder "models". When the error says that the server answered with an HTML page, the path is wrong: Vite and most other development servers send the page of the site for an address that they do not have. `scene.load(URL.createObjectURL(file) + '#' + file.name)` loads a file that the visitor opened.

**A `.gltf` with files of its own** loads as the `.glb` with the same content: `scene.load('models/robot/robot.gltf')` fetches the `.bin` file and the pictures that the model names. Put the whole folder of the export on your server. The names count from the address that you give, also after a redirect, and a query in that address does not go with them. In a name inside the model, write `#` and `?` as `%23` and `%3F`. A model gets files from its own site only. Without its `.bin` file the load rejects; without a picture the model shows, and a warning in the console names the picture, its address and the reason. A file that the visitor opened has no folder, so a `.gltf` must hold everything itself then: export one `.glb`, which is also one request in place of many.

**Another model in the place of one:** `const next = await scene.load(url)` first, and `model.destroy()` after it. So the old model shows until the new one is there, and it stays when the new one does not load. The memory of the old one is free after the next frame.

**Another origin.** A model or a picture from another origin loads only when its host answers with CORS headers (`Access-Control-Allow-Origin`): the library reads the file's bytes, and a browser hands a page another origin's bytes only with CORS (`Cross-Origin-Resource-Policy` alone does not do it). Serve assets from the page's own origin, or from a host that sends those headers.

**What a `.glb` file can have.** Metal and roughness materials with all their pictures, `KHR_materials_emissive_strength`, `KHR_materials_ior`, `KHR_materials_specular`, `KHR_texture_transform`, `KHR_mesh_quantization`, skins and clips. PNG and JPEG pictures. Lights (`KHR_lights_punctual`), which keep the brightness of the file: `model.find('Bulb_light')` gives the light of the node "Bulb", and `for (const lamp of scene.query([Light])) lamp.enabled = false` switches the lights of all models off, with those that the page made. Cameras, which arrive switched off: `scene.camera = model.find('Shot_camera')` draws with the camera of the node "Shot". A material without light (`KHR_materials_unlit`) is lit like the others.

**Glass and other layers.** `KHR_materials_transmission`, `KHR_materials_volume`, `KHR_materials_clearcoat`, `KHR_materials_sheen`, `KHR_materials_iridescence` and `KHR_materials_anisotropy` draw with the numbers of the file, and a clear coat with its normal picture. Their other pictures do not draw yet. The first material with one of these layers brings the shaders of all of them, about 1.4 MB. Until they are there, the part draws without the layers, and glass as a plain transparent surface, with each color and picture that the page sets. `await engine.whenReady()` waits for them. When they do not come, the part stays as it is, `whenReady()` resolves, and the console names the material, its layers and the reason.

A material pays for the layers that it has, and for no other. The time to draw one full screen of it, with 1 for a material without a layer (Chrome, RTX 5080, 1920 × 1080):

| Layers of the material | Time on the GPU |
|---|---|
| no layer | 1.00 |
| clear coat | 1.19 |
| clear coat with a normal picture of its own | 1.26 |
| sheen | 1.11 |
| anisotropy | 1.12 |
| iridescence | 1.32 |
| glass | 1.07 |
| glass that bends the light (`KHR_materials_volume`) | 1.15 |
| glass with a clear coat | 1.27 |

Each different set of layers is a program of its own for the browser. It builds a program once, in the background, and keeps it for the next visit [while it has room](#known-faults-and-what-to-do-instead). So a model whose parts share one set starts sooner than one with a set for each part.

**What is refused:** Draco and Basis pictures, when the file needs them. Another extension that the file needs is refused by its name; one that the file only uses is ignored, and with `logLevel: 'Info'` the console names it. For the two that hold a whole material (`KHR_materials_unlit`, `KHR_materials_pbrSpecularGlossiness`) it is a warning, because the model can look wrong.

**While it loads**, the engine keeps running: frames, `onFrame` callbacks, the orbit camera and every other call work as usual. The promise resolves when the engine can draw the model, with its pictures and its programs. It speaks for this model alone: the sky, the light and your other objects can still be on their way, and `await engine.whenReady()` waits until the whole picture is complete. Loads run side by side: `Promise.all` of ten loads downloads ten files at the same time, and each promise resolves when its own model is there. A load also completes before `engine.run()`, so a page can await its model first and start the frame loop after. `scene.load(url, { signal })` ends one load: when the page aborts the signal, the download stops and the promise rejects with the code `'Aborted'`.

## Download progress

`Engine.create({ canvas, onProgress })` and `scene.load(url, { onProgress })` report the download as `{ loaded, total }`, all of its files together, so a page can draw a bar and say how far it is.

```js
import { Engine, OrbitControls } from '@game-crafters-guild/openengine-web';

const canvas = document.querySelector('canvas');
const status = document.querySelector('output');
if (!canvas || !status) throw new Error('The page needs a <canvas> and an <output>.');
const engine = await Engine.create({ canvas, onProgress: ({ loaded, total }) => {
    status.value = loaded < total ? `Loading the engine ${Math.floor((100 * loaded) / total)}%` : 'Starting the engine…';
} });
status.value = 'Loading the robot…';
const model = await engine.scene.load('models/robot.glb', { onProgress: ({ loaded, total }) => {
    status.value = `Loading the robot ${Math.floor((100 * loaded) / total)}%`;
} });
new OrbitControls(engine.scene.camera).frame(model);
engine.run();
await engine.whenReady();
status.value = '';
```

**Take the status, or a cover, off after `engine.whenReady()`**, as the last lines do. It resolves when all that the page made and asked for is in the picture, also the sky and a texture that you gave to a material. `scene.load` answers for its own model alone. When nothing of the picture moves for 60 seconds, because a host does not answer, `whenReady` resolves as well, and the console names what is still open.

A page can wait before it starts the frames, too. The scene is loaded and its programs are ready then: the next picture shows it whole.

```js
import { Engine } from '@game-crafters-guild/openengine-web';

const canvas = document.querySelector('canvas');
const cover = document.querySelector('#cover');
if (!canvas || !cover) throw new Error('The page needs a <canvas> and an element with the id "cover".');
const engine = await Engine.create({ canvas });
await engine.scene.load('models/robot.glb');
await engine.whenReady();
cover.remove();
engine.run();
```

**After the download the engine starts.** With 2026.12.1-alpha.1 this took 0.17 seconds to the end of `Engine.create` and 1.7 seconds to the complete picture, on a first visit to the tutorial's first page (AMD Ryzen 9 9950X3D, NVIDIA GeForce RTX 5080). The last report has `loaded` equal to `total`: show "Starting the engine…" in place of the bar until `Engine.create` resolves.

The bytes are network bytes when the server sends `Content-Length` (a file it compresses counts its compressed size), and otherwise the file's decompressed bytes. `loaded / total` is the fraction done either way, so show a percentage rather than megabytes. `loaded` never decreases.

`total` is never 0: the first report waits until the size is known, so show a text or a bar without a value before it. For a `.gltf` that is when the server has answered for each file that it names. The size of a color table that the server compresses, and of such a picture of a `.gltf`, is known when it has arrived. The total of `Engine.create` is known from the first report, which has `loaded` 0. A URL that the engine already has, or that another call loads, reports nothing.

A server that compresses the files sends less, so turn on compression for `.js`, `.mjs` and `.wasm` files.

## One thread or many

The engine comes in two builds. The single-threaded build works on any host. The threaded build runs the engine's jobs on a pool of Web Workers, which needs `SharedArrayBuffer`, and the browser gives that only to a cross-origin isolated page: one served with the `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp` headers. Only the page itself needs the headers; the engine's files can come from any address.

**The two headers in a project.** In Vite, write them in `vite.config.js`, for the development server and for the preview:

```js
const headers = { 'Cross-Origin-Opener-Policy': 'same-origin', 'Cross-Origin-Embedder-Policy': 'require-corp' };
export default { server: { headers }, preview: { headers } };
```

In Next.js, write them in `next.config.js`, for the development server and for `next start`:

```js
const headers = [{ key: 'Cross-Origin-Opener-Policy', value: 'same-origin' }, { key: 'Cross-Origin-Embedder-Policy', value: 'require-corp' }];
module.exports = { headers: async () => [{ source: '/:path*', headers }] };
```

The host of the site needs the same two.

`Engine.create({ canvas, threads: 'Auto' })`, the default, takes the threaded build when the page is isolated and the single-threaded one otherwise. With `logLevel: 'Info'` the console says which it picked and why.

**A page with a `Content-Security-Policy`** needs `'wasm-unsafe-eval'` in its `script-src`: a browser compiles no WebAssembly without it. The threaded build also needs `worker-src 'self' blob:`, because the engine starts its workers from a `blob:` address, and without it the page runs the single-threaded build. When the engine's files come from another host, such as a CDN, name that host in `script-src` and in `worker-src`: the page and each worker load the engine's script from it, and `Engine.create` fails when the policy refuses that. Vite writes a script below 4 KB into the page as a `data:` address, which such a policy refuses, and the script that mixes the sound is one: the sound then plays on the page's own thread, and a long frame leaves a gap in it. Set `build: { assetsInlineLimit: 0 }` in `vite.config`. A policy with a `connect-src` must name in it the hosts of the engine's files, the models and the pictures, `blob:` for a file that the user opens, and `data:` for a picture in a `data:` URL.

`threads: 'Off'` takes the single-threaded build on each page, for example to see on an isolated page what a visitor of a page without the headers gets.

**On a host that cannot set headers**, such as GitHub Pages, a small service worker adds them. A browser lets a service worker answer only for the folder it is served from and the folders below, so copy `coi-serviceworker.js` from the package into the folder that holds your pages (`public/` in Vite and Next.js), and load it first in the `<head>`:

```html
<script src="coi-serviceworker.js"></script>
```

The first visit registers the worker and reloads the page once; every later visit is isolated from the start. When the script cannot isolate a page, its warning in the browser's console says why. The worker answers only for pages and worker scripts: every other file comes from the network or the browser's cache as if there were no worker.

The worker sends the policy `require-corp`, which every browser with threads knows. Under it an image or a script of another origin loads only when its host allows that (CORS, or `Cross-Origin-Resource-Policy`). To show files of hosts that do not, choose the other policy on the tag, `<script src="coi-serviceworker.js" data-embedder-policy="credentialless"></script>`: the browser then asks for them without the visitor's cookies. Safari does not know that policy, so there the page runs the single-threaded build.

## A game that the editor exported

A page can open a whole game that the OpenEngine editor exported for the web. Export the project, copy the export's folder to your site, and name that folder: `Engine.create({ canvas, project: './game/' })`. The game runs on the engine files of its own export, so the page downloads no other engine. The editor 2026.12.0-alpha.1 makes no game for `project`.

- **The first scene is there.** The promise resolves when the first scene is in the world, and it rejects when that scene does not load. The next line can use the scene: `engine.scene.find('Boss')`.
- **The game brings its own camera and light.** A game can change its scene, so read `scene.camera`, `scene.sun`, `scene.sky` and `scene.effects` where you use them, and keep none of them in a variable.
- **After `engine.run()`, `await engine.whenReady()` waits for the first picture of the game**: its world, its menu, or a loading screen of its own over the next scene. Take a cover off the canvas then, as in the example below. A later call waits until the whole picture is complete, as on each page.
- **Before `engine.run()` the game does not play yet.** `whenReady` then says that the first scene is loaded and its programs are ready: the next picture shows it whole. A first scene that only loads the next one has nothing to show, so call `run` first.
- **The engine of the game must answer the calls of this library.** The code `'VersionMismatch'` says that it does not, and the message says what helps: export the game again, or install the package that fits. After an update of the package, open the game once.
- **No 'ß' in a path yet.** On Windows, a project or a file with 'ß' in its path does not load yet in the editor. Write 'ss' in the name of the file or the folder.
- **A prefab instance that changes only its mesh can be missing.** When the new mesh has vertex colors or a second set of texture coordinates, and no other object draws such a mesh with the material of the prefab, the export has no shader program for it. In the editor, select the folder of that material, set **Ship in builds** to **Always**, and export the game again.
- **C++ comes along, C# does not.** A web game runs the scenes, the engine's systems and the C++ of the project. It runs no C# and plays no video; the export names what it leaves out.
- **The sound of the game runs with its frames.** It is silent until `engine.run()`. `engine.stop()` holds each sound, and `engine.run()` lets it go on at the same place. A browser plays no sound before the first click, touch, or key press of the visitor: start a game whose first sound matters with a button.
- **For a canvas that fills the page, set `ownsPage: true`.** The game then takes the wheel, Tab, and the keys that scroll a page: the space bar, the arrow keys, Page Up, Page Down, Home and End. A field of your page in which a person types keeps its keys, and the game does not hear them. The shortcuts of the browser stay with the browser.
- **Full screen needs a press.** With `ownsPage: true`, a game whose build setting "Window mode" is one of the two full screen modes takes the screen at the first click, touch or key press of the visitor after its first picture. Without it the canvas is yours: call `canvas.requestFullscreen()` in a click handler. HTML over the canvas is not seen then: to keep it, put the element that holds both in full screen. Escape leaves full screen.
- **A game that steers with the mouse gets the pointer at a click.** With `ownsPage: true`, the browser locks the pointer at the next click on the canvas, and Escape ends the lock until the click after it. Without it, call `canvas.requestPointerLock()` in a click handler: the game then knows that the pointer is locked. The game ends the lock when it opens a menu, but your page does not hear of it, and its handler locks again at a click on the menu. So a game with menus wants `ownsPage: true`.
- **A game reads the visitor's gamepads.** A browser gives a pad to the page after the first press of one of its buttons. In a frame of another site, give the frame `allow="gamepad"`.
- **A game can end itself**, for example with its Quit button. Its frames stop, and `onError` gets the code `'GameEnded'`. Look for this code, or your page shows an error after each Quit. A game that ends itself while its first scene loads makes `Engine.create` reject with the same code. After an end in `onError`, call `engine.dispose()`: the systems of the game run their end in it, and it frees the memory. The next `Engine.create` starts the game anew.
- **The browser keeps the saves of a game.** What the game saves is there at the next visit, in this browser and on this site. `saves: 'anna'` keeps them apart for each name, for example for two accounts, and `saves: false` keeps nothing. A save is safe from a reload or a closed tab a moment after the game made it. A browser can refuse to keep them (`engine.savesState` is then `'Refused'`) or have no room for the last one (`'Full'`), and it can delete them later: Safari does so after 7 days without a visit. A frame with the attribute `sandbox` keeps them only with `allow-same-origin`.
- **One thread or many.** The export has an engine for one thread, for many, or for both, as its build settings say. The engine for many threads needs the two headers of [One thread or many](#one-thread-or-many).

```js
import { Engine } from '@game-crafters-guild/openengine-web';

const canvas = document.querySelector('canvas');
const cover = document.getElementById('cover');
if (!canvas || !cover) throw new Error('The page needs a <canvas> and an element with the id "cover".');
const engine = await Engine.create({
    canvas, project: './game/', ownsPage: true,
    onError(error) {
        void engine.dispose();
        cover.textContent = error.code === 'GameEnded' ? 'The game has ended.' : error.message;
        cover.hidden = false;
    },
});
engine.run();
await engine.whenReady(); // the game shows its first picture
cover.hidden = true;
```

The export's own page, `index.html` in its folder, opens the game in the same way. Copy from it.

## Serve the package yourself

Without a bundler and without the CDN, copy the package's folder to your site and serve it as it is, with all its files together: the library (`openengine.mjs`), the engine module for one thread (`openengine-core.st.*`) and for many (`openengine-core.mt.*`), the engine's shaders and textures (`openengine-core.pack.*`), the shaders of a terrain (`openengine-terrain.pack.*`), those of glass, clear coats and other layers (`openengine-layers.pack.*`), the picture of a large moon (`openengine-moon.pack.*`), the dirt on the lens (`openengine-lens-dirt.pack.*`), the pictures of the sea (`openengine-sea.pack.*`), and what mixes the sound (`openengine-mixer.*`). The page maps the library's name to `openengine.mjs` before its module script:

```html
<script type="importmap">{ "imports": { "@game-crafters-guild/openengine-web": "./openengine-web/openengine.mjs" } }</script>
```

The library loads the engine's files from the folder that `openengine.mjs` is served from. Serve `.wasm` files with the content type `application/wasm`: a browser can keep the compiled engine for the next visit only then, and the console says so when the type is another one.

## Examples

- **`examples/one-file.html`** is the page of [Start with one HTML file](#start-with-one-html-file), and **`examples/first-scene.html`** the finished page of [TUTORIAL.md](https://github.com/Game-Crafters-Guild/opengine-web/blob/main/package/TUTORIAL.md). Each is one file that you can open from your disk.
- **One page for each system**, each one file with a button that copies the whole page. Each loads the engine from the public address, works with a mouse and with a finger, and shows the start, an error and a lost graphics card:

  | Page | What it shows |
  |---|---|
  | `examples/light-and-sky.html` | A sundial: the hour, the day of the year, and the clouds. The snow is white, because the camera measures the light |
  | `examples/terrain.html` | A walk with W, A, S and D through grass on land that the visitor chooses. The camera and the trees stand on the ground through `scene.heightAt` ([A terrain](#a-terrain)) |
  | `examples/sea.html` | Waves, their size and their color, an island, and the view from below |
  | `examples/effects.html` | Effects of the picture, each with the code that turns it on, and a button that shows the picture without it |
  | `examples/materials.html` | One ball as gold, clay or glass, and two models with layers of their own |
  | `examples/lamps-and-shadows.html` | A lamp that swings at night, with its light in lumens and its color in kelvin |
  | `examples/animation.html` | Clips that fade into each other, their speed, and a hat on a bone |
  | `examples/pick-and-move.html` | Blocks to click, drag along the ground, color, copy and take away |
  | `examples/sound.html` | A bell with a place in the scene, and a chord from all sides |
  | `examples/drive.html` | A truck on a terrain, with the keys, a stick or a finger, and a camera that follows |
  | `examples/many-copies.html` | One model up to 100,000 times. A wave moves each copy through one `scene.query` ([Many entities at once](#many-entities-at-once)) |
  | `examples/game.html` | A game of a minute: ten golden balls to find, with a clock and a sound |
- **`examples/model-viewer`** shows a sample model or a `.glb` of your own, with the time of day, a floor and the model's clips. `main.js` has its calls to the engine; the control panel is beside it. **Copy this page** gives a file like the first page here, with the light, the exposure and the side of the model that you see: put the address of your own model in it.

Serve the package's folder to open the model viewer, for example with `npx http-server node_modules/@game-crafters-guild/openengine-web`, and open `/examples/` at the address that it prints. It loads the library and `coi-serviceworker.js` from it. The models of the examples come from the addresses that name them, and `examples/ASSET_PROVENANCE.md` lists each with its license. The Damaged helmet is CC BY-NC 4.0: a page that shows it stays non-commercial. The SciFi and Flight helmets are hosted beside the demo pages, so another copy of the package lists them and cannot load them.
