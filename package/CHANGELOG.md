# Changelog

What changed in each release of `@game-crafters-guild/openengine-web`, for a page that uses it. An alpha can change names: the table under "Names that changed" says what to write now. An exact version in your import or in your `package.json` keeps your page as it is until you change it.

## 2026.12.31-alpha.1

Released on 31 December 2026, with engine 2026.12.1-alpha.2. The earlier release is 2026.12.30-alpha.2.

### New

- **The lights and the cameras of a model**: `scene.load` brings the lights (`KHR_lights_punctual`) and the cameras of a `.glb` or `.gltf` file, which it left out before. The lights are on and keep the brightness of the file, so a page that made its own lights in their place is brighter now: leave yours out, or switch one of the file off, `model.find('Bulb_light').enabled = false` for the node "Bulb". A camera arrives switched off: `scene.camera = model.find('Shot_camera')` draws with the camera of the node "Shot".
- **A progress that is always a number**: `total` is never 0, because `onProgress` waits until the size is known, and only the last report has `loaded` equal to `total`. So `loaded / total` is always from 0 to 1. Before, a `.glb` that the server compresses, as GitHub Pages does, had no total, and a page that divided by it showed an error or no number. Now such a model reports from its first piece on.
- **A switch for the controls**: while `controls.enabled` is false, `OrbitControls`, `FlyControls` and `FollowControls` write no camera and leave the pointer, the wheel and the keys to the page. `true` goes on from where the camera stands.

### What throws now

A wrong value that the picture showed as a riddle, or not at all, gives an error with the fix in its text.

- **A new light without its type**: write `lamp.set(Light, { type: 'Point', intensity: 2_000_000 })`. Before, a light without a `type` was a second sun. `entity.add(Light)` throws too, because it takes no type, and an editor strikes it out. A page that wants a second sun writes `{ type: 'Directional' }`.
- **A cut that changes nothing**: `scene.camera = shot` throws while a camera with a higher `priority` keeps the picture, and names that camera. Before, the console had a line about it.
- **A pixel ratio or a width as `maxDrawingBufferPixels`**: the option counts all pixels, so a number below 10,000 throws. For half the width and half the height write `scene.camera.set(Camera, { renderScale: 0.5 })`.
- **A light whose color is above 1**: `lamp.set(Light, { color: [255, 136, 0] })` and the same for `scene.sun.color` throw. Before, the light was 255 times too strong. Write `'rgb(255 136 0)'`, or numbers from 0 to 1, and make a light stronger with its `intensity`. A color that a read gave goes back in as it is, so `{ ...sun.get(Light) }` works while the sky drives the sun.
- **`engine.time`, `engine.clock`, `engine.elapsedTime` and `engine.deltaTime`**: the error says where the time is, `engine.onFrame((dt) => { time += dt; })`. Before, they were undefined, and a position that was computed from them got the error.
- **The material of a mesh by its component**: `cube.set(MeshRenderer, { material: red })` throws and names `cube.material = red`. A copy of the whole component, `cube.set(MeshRenderer, { ...other.get(MeshRenderer) })`, works as before.

### Names that changed

The old name throws, or is a type error, and the text names the new one.

| Before | Now |
|---|---|
| `follow.damping` | `follow.smoothing`, in seconds as before |
| `door.material.dispose()` on a part of a model | `door.material.reset()` takes off what the page wrote. `dispose()` ends a material of `scene.createMaterial` |
| `lutAssetGuid`, `materialAssetGuid` and `modelAssetGuid` of a component | `lut`, `material` and `model` |
| `debugView`, `debugMode`, `debugAlpha`, `focusDebugMode`, `focusDebugAlpha`, `foamDebugMode` and `showProbes` | Leave them out: they are for the editor |
| `subSurfaceShallowCol`, `subSurfaceDepthMax`, `subSurfaceDepthPower`, `shorelineFoamMaxDepth` and `shorelineFoamStrength` of an `OceanSurface`, and `respectShallowWaterAttenuation` of an `OceanWaveSpectrum` | Leave them out: a sea of `scene.createSea` does not know its depth yet, so they changed nothing there |
| `Camera.postProcessProfileId`, and the five fields of `SkyEnvironment` that end in `ShapeMode` | Leave them out: they changed nothing that a page can set |

### What stands elsewhere now

- **The first camera** stands at `[0, 1.5, 5]` and looks along -Z, so it sees the front of a model at the origin, the side that the sun lights. Before, it stood at `[0, 1.5, -5]` and saw the back. +X is on the left of the picture now. A page that sets only `scene.camera.position` looks the other way now. From a place with a negative z, such as `[0, 1, -4]`, it can show the sky and no object. Write `scene.camera.rotation = [0, 0, 0]`, and the page has its old view. A page that sets the position and calls `lookAt`, or that calls `controls.frame`, keeps its picture.

### What the console says now

Each line comes once and says what to write.

- **An `async` callback** of `engine.onFrame` or `engine.onBeforeRender`: the engine does not wait for it, so after an `await` its code runs outside the frame.
- **Limits of `OrbitControls` that stand the wrong way**, such as a `minDistance` above `maxDistance`: the camera stays at the lower limit, and no gesture changes that.
- **A number that another field switches on**: `exposure`, `manualExposureEV`, `shutterTime` and `iso` of a camera without their word in `exposureControl`, and `msaaSamples` with an `antiAliasing` that is not MSAA.

### Fixed

- **A sharp picture on a sharp screen**: on a page of your own the engine draws each pixel of the canvas. Before, on a screen with a `devicePixelRatio` above 1, it drew the scene at the CSS size and made the picture larger. A page that set a `renderScale` of `devicePixelRatio` for this leaves it out. More pixels take more time of the graphics card, so the canvas has a limit that fits this:
  - **On a computer** the default of `maxDrawingBufferPixels` is 4,000,000. Before, there was none, and only the canvas had the pixels: one of 1920 x 1080 at a `devicePixelRatio` of 2 is about 2667 x 1500 pixels now and was 3840 x 2160, also in the picture of `engine.screenshot()`.
  - **On a phone or tablet** the default is 650,000 and was 1,000,000. The scene has all of these pixels now. On an upright phone of 411 x 785 it had 322,635, so it takes more time than before: try your page on a phone. A tablet with more CSS pixels than that keeps one for each of them.
  - No default goes below one pixel for each CSS pixel. For the old number of pixels give `maxDrawingBufferPixels: canvas.clientWidth * canvas.clientHeight` to `Engine.create`: it counts for the size that the canvas has then.
  - An exported game (`project`) keeps its limits, 1,000,000 pixels on a phone or tablet and none on a computer. On a large tablet its canvas and its scene also have at least one pixel for each CSS pixel now.
- By day a white floor and snow stay light. Before, the camera read their brightness as too much light and drew them gray, and the rest of the picture darker.
- A page that is opened with a double click (a `file:` address) and loads a file gets the reason in the error: a browser reads no file from the disk for a page, so start a small server.
- Directly after `scene.createTerrain` and a move of the camera, `await engine.whenReady()` and `await engine.screenshot()` wait until the land has its triangles. Before, the first picture could show it with coarse ones.
- Directly after `scene.createTerrain`, `ground.bounds` holds the whole land, so `controls.frame(ground)` puts the camera at the right height. Before, the box was flat for some frames.
- A worker thread that the browser does not start no longer ends `Engine.create`: the engine asks for it once more, and then starts with the others. A warning in the console says how many run. With fewer than five the start still fails, and the error names the file.
- A terrain takes only as much of the GPU's memory for its triangles as the view needs: at the default `size` 54 to 107 MB on an upright phone. Before, it was about 215 MB in each view.
- A page with a small model takes less of the GPU's memory: the space for meshes grows with the meshes, and the pictures of the reflections exist only while a camera uses `ScreenSpaceReflectionsEffect`.
- With global illumination (`DDGIVolume`), the first model with a skeleton no longer stops the picture for a moment.
- An exported game on a page without threads draws Arabic and Hebrew with their joined letters in the right order, and draws ligatures. Before, each letter stood alone there.
- An exported game that asks for the full screen or the pointer keeps a press of the visitor while the browser still refuses the request before it. Before, that press was lost.

## 2026.12.30-alpha.2

Released on 30 December 2026, with engine 2026.12.1-alpha.2. The earlier release is 2026.12.1-alpha.1.

### New

- **A `.gltf` with its own files**: `scene.load('models/car.gltf')` also fetches the `.bin` file and the pictures that the `.gltf` names. When one does not come, the console or the error names the file, its address and the reason.
- **The version of the package is the day of its release.** The line under each version here names the engine in it.
- **An exported game and the package can have different versions**: `Engine.create({ project })` opens each game whose engine answers the calls of the library. When it does not, the error says whether to export the game again or which package to install. Export a game that you exported with 2026.12.1-alpha.1 once more.

### Fixed

- `engine.describe()` names the light of the present hour, or says that it is not measured yet. Before, it could give the light of an earlier hour. After a change of the hour, `await engine.whenReady()` and `await engine.screenshot()` wait until the objects have the new light.
- A model whose picture file is found beside it no longer writes an error to the console. A picture that is nowhere gives one warning with its name and the place where the file belongs.
- When a server answers with an HTML page and not with the model, the picture, the sound or the color table, the error says so and tells you to check the path.
- An animated character in a scene with global illumination (`DDGIVolume`) costs the graphics card far less time. In a closed room at 1904 by 985 pixels on a GeForce RTX 5080, one character of 56,000 triangles took about 12.6 ms of each frame and now takes about 1 ms.
- In a large scene with global illumination (`DDGIVolume`), adding, copying or removing an object no longer stops the page. In a garden with many objects, each of these changes held one frame for about 190 ms, or about 280 ms without threads. That frame now takes about 5 ms (AMD Ryzen 9 9950X3D, NVIDIA GeForce RTX 5080). The bounce light of a new object arrives a moment after the object.
- In a scene with global illumination (`DDGIVolume`), the engine no longer reads freed memory when a model is removed while the light for it is still being prepared.
- A downloaded file is stored in one step, so a frame that adds a large model is shorter.
- A first visit that builds large shaders no longer writes a warning after ten seconds. The console names work that still runs only when nothing gets ready for a minute.
- Under water, the shafts of sunlight show the shadows of the sun as soon as the view under water is there.
- The first look under the surface of the sea comes sooner. On a first visit the browser builds the program for that view in about 1.6 seconds where it needed about 6, and the one for the light that the water throws on walls in about 0.1 seconds where it needed about 5 (measured with a GeForce RTX 5080).
- Under water, the light on the sea bed no longer has dotted lines of dark pixels.
- The dark line on ground that falls away from the sun, where one step of the shadow's sharpness ends, is gone. The edge of a shadow no longer gets softer or harder because objects stand far away.
- An error that a callback of `engine.onFrame` or `engine.onBeforeRender` throws in each frame reaches the console, and the `error` event of the window, once. `engine.describe()` counts it.
- `scene.load()` of a file that is no model says so before it downloads the file.
- A page without a game no longer asks the browser for gamepads, so a page in a frame gets no message about `allow="gamepad"`.
- In a game that the editor exported, a splash or a wake that no view shows keeps moving over the right depth, so it no longer jumps when the camera turns back to it.

## 2026.12.1-alpha.1

Released on 28 December 2026, with engine 2026.12.1-alpha.1. The earlier release is 2026.11.0-alpha.2.

### New

- **A start without an install.** One HTML file runs the engine from a CDN: [TUTORIAL.md](TUTORIAL.md) goes from an empty folder to a small scene in ten steps. The model viewer's button **Copy this page** gives such a file with the light and the view that you see.
- **A start with a bundler.** Vite, webpack 5 and Next.js find the engine's files in the package. `coreUrl` is only for a bundler that does not copy them.
- **A terrain in one call**: `await scene.createTerrain({ relief: 'Mountain', surface: 'Snow' })` makes the land, `scene.heightAt(x, z)` says how high it is, and `scene.windAt(point)` how the wind blows there. The shaders of a terrain are in a file of their own, which only a page with a terrain downloads.
- **The sea in one call**: `scene.createSea({ level: 2 })` makes open water to the horizon, with waves from the wind of the scene. `sea.position.y` moves the water. The pictures of its ripples and its foam are in a file of their own, which only a page with a sea downloads.
- **Glass, clear coat, sheen, iridescence and anisotropy** of a `.glb` file. Their shaders are in a file of their own, which only a page with such a material downloads.
- **A camera that flies, and one that follows**: `new FlyControls(scene.camera)` takes W, A, S, D, E, Q and Shift, a drag and the wheel, and `new FollowControls(scene.camera, car)` stays behind an entity that moves.
- **Sound**: `await car.playSound('sounds/horn.mp3')` plays a file from an entity and follows it, and `await scene.playSound('sounds/theme.mp3', { loop: true })` is for music and clicks. A frame that takes long leaves no gap in a sound, because the browser's audio thread mixes it. Until now the library made no sound.
- **The keys and the mouse**: `engine.input` in `engine.onFrame`. `input.wasKeyPressed('Space')` is true in one frame, `input.moveSeenFrom(scene.camera)` is the direction of W, A, S, D and the arrow keys as the camera looks, and `input.mousePosition` goes into `scene.pick`.
- **The entity itself has its pose, its name and its switch**: `cube.position = [1, 2, 3]`, `rotation` in degrees, `scale`, `parent`, `lookAt`, `enabled`, `name`, and `data` for the page's own values. `scene.find` and `entity.find` look for a name. `scene.create` and `scene.load` take the name, the pose and the parent, and `scene.load(url, { anchor: 'Bottom' })` stands the model on its place. `entity.worldPosition` is the place in the world below a parent, and `entity.forward`, `right` and `up` are the directions there. `scale = 2` sets the three numbers. `entity.traverse` finds the parts of a model, and `entity.destroyed` says that an entity is gone.
- **Materials for the built-in meshes**: `scene.createMaterial({ baseColor, metallic, roughness, opacity, transparent, baseColorTexture })` and `entity.material`.
- **Transparent objects**: `material.set({ opacity: 0.5 })` fades a mesh or a part of a loaded model, and `opacity: 1` makes it solid again. `transparent: true` builds the program of the fade ahead.
- **Colors and points in each usual form**: `'red'`, `'#ff8800'`, `0xff8800`, `[r, g, b]`, `{ x, y, z }`.
- **The camera finds the model**: `controls.frame(model, { heading, elevation, seconds })`. The orbit controls take fingers and a pinch, have limits for the elevation and the distance, and leave a gesture to the page when you switch it off. `controls.autoRotate = 20` goes around until the visitor drags. They run after the page's `onFrame`, so the camera follows without a delay, and they go on from the place where a page puts the camera.
- **The next level without a new start**: `scene.clear()` takes away all that the page made or loaded, and the camera, the light and the effects stay. The memory of a model is free when its last copy is gone.
- **More than one camera**: `scene.camera = shot` cuts to another entity with a `Camera`, and `shot.enabled = false` goes back to the camera before it.
- **A camera sees 3 km**: `farZ` of a camera is 3000 at the start. Until now it was 1000.
- **A finished light from the start**: a page opens with a low afternoon sun on the front of a model, clouds, haze, ambient occlusion, bloom and a color grade. `Engine.create({ look })`, `scene.setLook` and `scene.effects` reach it.
- **Clouds shade the scene below them**: `scene.effects.set(VolumetricClouds, { castShadows: true })`. `shadowStrength` and `shadowDistance` set how much and how far.
- **The effects of the engine**: `scene.effects.set(VignetteEffect, { intensity: 0.4 })` adds one, and `scene.effects.set(VolumetricClouds, { enabled: false })` switches one off. The README has the list. `scene.loadColorTable('looks/film.cube')` fetches a color table for the `CubeLutEffect`. `PostProcessVolume` makes a box with effects of its own.
- **Clips with a fade**: `model.animation.play('Run', { fade: 0.3 })` goes over from the clip that plays, and `{ loop: false }` plays a clip once. `playSection('Run', 0.2, 0.6)` plays a part of it, and `resume()` goes on after `pause()`. `animation.time` takes a write, and `duration` and `isPlaying` are new. These calls act at once and in their order.
- **Clips without a skin**: a door or a machine whose parts move plays its clips as a character does.
- **`BoneSocket`** puts an object into the hand of a character.
- **The color of the sun**: `scene.sun.color = 'orange'` colors its light and the sky, and stays when the sky goes on or off.
- **The sharpness of the sun's shadows**: `scene.sun.shadowMapSize` takes 1024, 2048 or 4096. A page starts at 2048 (64 MB of GPU memory) and a phone at 1024 (16 MB). Until now each page took the 256 MB of 4096. Set 4096 to keep the shadows of the earlier release.
- **A lamp has the number of its box**: `lamp.set(Light, { type: 'Point', intensity: 800 })` is a bulb of 800 lumens. Each type has its own units, and a unit that a type cannot have throws. A new light has the numbers that the editor gives it.
- **A color behind the scene, or the page**: `scene.background = 'white'` or `'transparent'`. The sun and the sky light the scene as before.
- **FXAA and SMAA**, and a render scale with MSAA. `antiAliasing` of the camera takes a word: `scene.camera.set(Camera, { antiAliasing: 'FXAA' })`.
- **A canvas that is too large for the GPU's memory** draws with fewer pixels, and the page goes on.
- **The life of an engine**: `signal` ends a start or a running engine, `onError` hears of a lost GPU, and `Engine.checkSupport()` answers without a download. A canvas can have a new engine at once.
- **Each component of the package is typed** with the default of each field. The camera, the lights, the meshes and the sky also have the meaning, the unit and the range.
- **A game that the editor exported**: `Engine.create({ canvas, project: './game/' })` opens it, with its first scene in the world. `ownsPage: true` gives a game the wheel and the keys of the page, and after a press of the visitor the screen and the mouse pointer when the game asks for them. When the game ends itself, `onError` gets the code `'GameEnded'`. The browser keeps the saves of the game, apart for each name that `saves` gives, and `engine.savesState` says whether it does.
- **The parts of a model**: `car.find('Wheel')` moves, and `car.find('Door').material.set({ baseColor: 'red' })` paints. `car.findMaterial('Paint')` finds a material by its name in the file.
- **A copy of a model, or of a part of it**: `car.clone({ position: [3, 0, 0] })`.
- **The object under the pointer**: `scene.pick(event)`. A click through a hole of a fence or of a leaf that its picture cuts out reaches what stands behind it.
- **A picture of the canvas as a file**: `await engine.screenshot()` gives a `Blob`, when each model and each picture that the page named is there.
- **The moment to take a cover off the canvas**: `await engine.whenReady()` resolves when each model, texture and shader of the scene is in the picture. Before `engine.run()` it says that the next picture shows the scene whole. With `project`, a call after `engine.run()` resolves when the game shows its first picture.
- **Loads run side by side**: `Promise.all` of ten calls of `scene.load` downloads ten files at the same time. `scene.load(url, { signal })` ends one of them. A load resolves when its model can be drawn.
- **What is on the page, as text**: `console.log(engine.describe())` lists the errors, the camera, the light in numbers, the terrain, the sea, and each object with its size, its place, and where it stands in the picture or why it does not show.
- **An HTML label over an object**: `scene.project(object)` in `engine.onBeforeRender`, which runs when all has moved for the picture.
- **A query is a list to walk**: `for (const lamp of scene.query([Light]))`. With `{ includeDisabled: true }` it has the entities that are switched off too.
- **`chunk.doubles`** gives a query the positions in full precision.
- **A console without lines of the engine while nothing is wrong**: at the default it writes there only what is wrong on the page. `Engine.create({ logLevel: 'Info' })` also gets what the engine did, as each page did until now, and `'Error'` only what fails.
- **An error says the fix**: a wrong name, a wrong option and a number outside its range throw, and the text has the right one. The TypeScript compiler prints the same text for a name that people know from other libraries. `error.code` tells a file that did not load from a lost GPU and from a mistake in the page.

### Names that changed

| Before | Now |
|---|---|
| `entity.transform.position` and the other members of `transform` | `entity.position`, and so on |
| `scene.create('lamp')` | `scene.create({ name: 'lamp' })` |
| `entity.bounds` below a parent, plus the place of the parent | `entity.bounds`: the box is in the world now, around the entity and everything below it |
| `controls.pitch = -20` | `controls.elevation = 20`: above 0 the camera stands above the target |
| `mesh: 'cube'` and the other meshes | `mesh: 'Cube'`, `'Plane'`, `'Sphere'`, `'Capsule'` |
| `engine.pause()` | `engine.stop()` |
| `engine.resize()` | gone: the engine follows the size of the canvas |
| a second engine on a canvas, as after `starting.then((engine) => engine.dispose())` in the cleanup of a React effect | One canvas has one engine: a second `Engine.create` on it gives an error until the first one ends. In React, abort the `signal` in the cleanup of the effect: [the whole effect](README.md#an-engine-that-comes-and-goes) |
| `threads: 'auto'`, `'single'` | `threads: 'Auto'`, `'Off'` |
| `threads: 'multi'` | leave it out: a page that can have threads uses them |
| `new Vector3(1, 2, 3)` | `[1, 2, 3]` or `{ x: 1, y: 2, z: 3 }` |
| a component that the package no longer exports | gone: the package has the components that work on a page |
| `progress.phase` in `onProgress` | gone: one count for all files of the engine |
| `entity.id` as a number | a text such as `'5123:1'`: compare entities, or this text |
| `scene.sky.northHeading = 150` for a lit front | leave it out: the sun is on the front of a model, at `northHeading` 180. `scene.sky.northHeading = 0` gives the light of before |
| a clear sky without a line for it | the look has clouds and a haze: `scene.effects.set(VolumetricClouds, { enabled: false })` and `scene.effects.set(HeightFogEffect, { enabled: false })` give the clear sky of before |
| `camera.set(Camera, { antiAliasing: 3 })` | `camera.set(Camera, { antiAliasing: 'TAA' })`: the modes are `'Default'`, `'Off'`, `'MSAA'`, `'TAA'`, `'FXAA'`, `'SMAA'` and `'TemporalFXAA'` |
| `lamp.set(Light, { type: 'Point', intensity: 4 })`, where 1 was 203 candelas | `{ type: 'Point', intensity: 812, intensityUnit: 'Candela' }`, the same light. Multiply by 203: a directional light is in `'Lux'`, an area and an ambient light in `'Nit'` |
| `intensityUnit: 'Unitless'` | gone: each type of light has its own units, as in the row above |
| `lamp.set(Light, { innerAngle: 0.35, outerAngle: 0.6 })`, in radians | `lamp.set(Light, { innerConeAngle: 20, outerConeAngle: 34 })`, in degrees: multiply by 57.3 |
| the lumens of a spot light | they leave through its cone now, so it is brighter. For the light of before, multiply by `(2 - cos(inner) - cos(outer)) / 4` |
| a spot light or an area light without its own cone or size | `innerConeAngle: 28.65, outerConeAngle: 45.84`, or `areaWidth: 1, areaHeight: 1, areaRadius: 0.5`: a new light has 20 and 34 degrees, and 2 by 2 meters |
| `entity.get(Light) === undefined` | `entity.get(Light) === null` |
| `try` around `model.animation.clips` | gone: a model without clips has an empty list |
| a walk of `model.children` for the meshes | `model.traverse((part) => { ... })` |
| `entity.add(Light, values)` | `entity.set(Light, values)`: it adds the component, or updates it |
| `light.color[0]`, `transform.position[1]` | `light.color.r`, `transform.position.y`: a color reads as `{ r, g, b, a }` and a point as `{ x, y, z }`, in every component |
| `light.color[0] = 1` | `light.color = [1, 0, 0]`: what a read gave is a copy, and a write into it throws |
| the `error.code` `'Engine'` for a file that did not load, for a lost GPU and for a lack of memory | `'LoadFailed'`, `'DeviceLost'` and `'OutOfMemory'` |
| the `error.code` `'Disposed'` for a destroyed entity | `'Destroyed'` |
| the types `Vec3`, `Quat` and `Color` | `ReadonlyVec3`, `ReadonlyQuat` and `ReadonlyColor` for what a read gives, `PointInput`, `QuaternionInput` and `ColorInput` for what a write takes |
| `chunk.floats(Transform, 'matrix')` in a query | `chunk.doubles(Transform, 'position')` for the place, and `chunk.floats(Transform, 'basis')` for the turn and the size, nine numbers in columns |
| `skyLight` of a `DDGIVolume` | `skyIntensity`: the same number |
| `meshGpuHandleId` of a `MeshRenderer` | gone: `entity.material` and `scene.pick` need no number of the engine |
| `scene.query([Light])` or `scene.find('Directional Light')` for the sun, and the same for the camera, the sky or the effects of the scene | `scene.sun`, `scene.camera`, `scene.sky`, `scene.effects`: `query` and `find` go over what the page made or loaded |
| `Math.min(dt, 0.1)` in `onFrame` | `dt`: it is at most 0.25 now. The second argument, `realDt`, is the time that passed |
| a second entity with a `Camera`, with the first one switched off | `scene.camera = other`: a new camera draws only then |
| a second `new OrbitControls` for a camera that has controls | the first ones, or `controls.dispose()` before: two of them throw |
| a write of `Parent` or `WorldTransform` | `entity.parent`, `entity.position`, `entity.rotation`, `entity.scale` |
| `opengine.mjs`, `opengine.d.ts` | `openengine.mjs`, `openengine.d.ts`: an import by the name of the package stays as it is |
| `opengine-core-binding.js`, and the engine's files by a fixed name | the name of each `openengine-*` file holds a hash of its content: copy all of them |

### Fixed

- A model or a picture that does not fit into memory is an error that names the file and its size. Before, it could damage the data of the running engine.
- An engine that gets no more memory ends with the code `'OutOfMemory'`, wherever it happens. The message says how much memory it had, the most that it can have, and what to load less of.
- A failed start says one time what is wrong: no WebGPU, no GPU for it, a missing file, files of two releases.
- A page that imports the library from jsDelivr with a tag, such as `@alpha`, gets the engine files of the same release as the library, also after the tag has moved to a newer one.
- The error for a missing engine file says to load the page again, and names the release whose files the site must publish.
- The engine leaves the page its keys, its scroll and the size of its canvas.
- With two engines on a page, a key and a paste go to one of them: the one whose canvas the visitor pressed last, or that has the focus. Your own listeners hear every key, as before.
- A copy of text that the visitor selected on the page gives this text, also while an engine runs.
- An engine that ends gives back its GPU device, its workers, its memory and its page listeners.

### Numbers of this release

`examples/one-file.html`, a sky and a model of 9 MB, shows its complete picture 4.7 seconds after a first visit begins, and 1.1 seconds after a later one begins. Then it draws at least 239 frames a second in a window of 1920 x 1080 pixels on a GeForce RTX 5080. The likely limit there is the screen, which shows 240 pictures a second. Measured in Chrome 159 on Windows 11, with an AMD Ryzen 9 9950X3D and a connection limited to 100 Mbit/s.

What does not work yet: [the known faults](README.md#known-faults-and-what-to-do-instead).

The first `engine.screenshot()` directly after `scene.createTerrain` and a move of the camera can show the land with coarse triangles. The next picture is right.
