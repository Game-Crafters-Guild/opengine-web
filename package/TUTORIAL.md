# Your first scene

From an empty folder to a small scene in ten steps: a floor, a pedestal with a metal bottle on it, the light of a late afternoon, a colored lamp, and a click that changes a color. It is one HTML file. You need a text editor, Chrome or Edge on a computer with a GPU, and the internet: the engine and the bottle come from there.

After each step, save the file and reload the page. Each step says what you must see. When a line fails, the page shows the text of the error in place of the picture, and the browser's console (F12) has it with the number of the line. When the picture is only another one, look there too: the engine writes there what is wrong and how to repair it.

The finished page is `examples/first-scene.html` in the package.

## 1. A page with a sky

Make a folder with one file, `index.html`, and open it in the browser. A double click is enough: it needs no server and no install.

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>My first scene</title>
<style>body { margin: 0 } canvas { display: block; width: 100vw; height: 100vh }</style>
<canvas></canvas>
<script type="module">
  try {
    const { Engine, Light, OrbitControls } = await import('https://cdn.jsdelivr.net/npm/@game-crafters-guild/openengine-web@2026.12.31-alpha.1/openengine.mjs');
    const canvas = document.querySelector('canvas');
    const engine = await Engine.create({ canvas });
    const scene = engine.scene;
    engine.run();

    // Your next lines go above this one.
  } catch (error) {
    console.error(error);   // with the number of the line
    document.body.textContent = error.message;   // a start that fails says why on the page
  }
</script>
</html>
```

**You must see:** a sky with clouds down to the horizon. The first visit downloads 9 MB and then starts the engine, so the page stays white for up to 3 seconds with a connection of 100 Mbit/s and an NVIDIA GeForce RTX 5080. A later visit has no download, and the start still takes about half a second on the same computer. Both times are measured with 2026.12.1-alpha.1.

`Engine.create` makes a world with a sun, a sky and a camera, which stands 5 m before the middle of the world. `engine.run()` draws it from then on. Put the lines of each step below above the comment "Your next lines go above this one", in the order of the steps.

## 2. A floor

```js
scene.create({ name: 'Floor', mesh: 'Plane', scale: [20, 1, 20] });   // 20 m by 20 m
```

**You must see:** a light gray floor that ends before the horizon.

Each thing in the scene is an entity. This one draws a plane that the engine has built in, 1 m wide, made 20 times wider along X and Z. Lengths are in meters. X goes to the left, Y up and Z toward you.

## 3. Look around

```js
const controls = new OrbitControls(scene.camera);
controls.minElevation = 2;   // degrees: a turn never goes below the floor
```

**You must see:** the camera looks down a little now, at the middle of the floor. A drag with the left mouse button takes you around it, a drag with the right button moves it, and the wheel goes nearer and farther.

## 4. A pedestal with a color

```js
const stone = scene.createMaterial({ baseColor: 'tan', roughness: 0.9 });
const pedestal = scene.create({ name: 'Pedestal', mesh: 'Cube', material: stone, position: [0, 0.5, 0] });
```

**You must see:** a tan block in the middle of the floor, with a shadow on one side.

The cube is 1 m wide and stands around its position, so its middle is half a meter above the floor. A color is any CSS color. `roughness` goes from 0, polished, to 1, matte.

## 5. A model from a file

```js
const bottle = await scene.load('https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/2bac6f8c57bf471df0d2a1e8a8ec023c7801dddf/Models/WaterBottle/glTF-Binary/WaterBottle.glb', { position: [0, 1, 0], scale: 4, anchor: 'Bottom' });   // it stands 1 m above the floor
```

**You must see:** after the download of the model, a metal bottle on the pedestal, about as tall as the pedestal.

The bottle is real size in its file, 26 cm, so the scene shows it four times as large. `anchor: 'Bottom'` puts the bottom of the model at `position`, wherever the origin of its file is. For a model of your own, put a `.glb` file on a web host and write its address here. The host must let other sites read the file (CORS). For a file beside `index.html`, serve the folder, for example with `npx http-server`: a page that is opened from the disk cannot read it.

## 6. Bring the camera to it

```js
controls.frame(bottle, { heading: 20, elevation: 10, seconds: 2 }).distance *= 1.5;
```

**You must see:** the camera goes close to the bottle in two seconds. The bottle is in the middle, with the top of the pedestal below it.

`frame` finds the distance that shows the whole model, whatever its size; `* 1.5` steps back a little. `heading` says the side in degrees: 0 is the front of the model, and 90 is its side at +X, on your left.

## 7. The end of the afternoon

```js
scene.sky.timeOfDay = 17.5;   // hours
```

**You must see:** the light gets orange, and the shadows get long.

The sun follows from the hour. On the day and at the place that a new scene has, it rises at 6 and sets at 18. The picture stays bright until the sky is nearly dark, because the camera adapts as an eye does.

## 8. A lamp

```js
const lamp = scene.create({ name: 'Lamp', position: [-0.8, 1.6, 0.8] });
lamp.set(Light, { type: 'Point', color: 'dodgerblue', intensity: 125_000 });   // lumens
```

**You must see:** blue light on one side of the bottle and on the top of the pedestal.

`lamp.set` gives the entity a component, here a `Light`. An entity is what its components make of it, and the same call changes the light later. The lamp has no shape of its own: you see its light and not the lamp. It is much stronger than a lamp in a room, which has 800 lumens, because it must show beside the sun.

## 9. Move something

```js
engine.onFrame((dt) => { bottle.rotation.y += 30 * dt; });   // 30 degrees in each second
```

**You must see:** the bottle turns, one time around in 12 seconds.

The engine calls the function before each frame. `dt` is the time since the last frame in seconds: a speed times `dt` is the same speed on a fast and on a slow computer.

## 10. Answer a click on an object

```js
canvas.addEventListener('click', (event) => {
    const hit = scene.pick(event);   // what the picture shows there; null for the sky
    if (hit?.root === pedestal) stone.set({ baseColor: `hsl(${Math.round(360 * Math.random())} 50% 50%)` });
});
```

**You must see:** each click on the pedestal gives it another color, and a click beside it does nothing. A drag still turns the camera and changes no color.

A click is the browser's own event. For the keys and the mouse in each frame there is `engine.input`: [The keys and the mouse](README.md#the-keys-and-the-mouse). A material changes on each mesh that has it. `scene.pick` says which entity is under a point of the canvas, and where. `hit.root` is the object that your own line made: `hit?.root === bottle` is a click on the bottle.

## Show it to somebody

Your scene is one file. Put it on any host for web pages that gives an https address, and send the link.

## From here

- The next things to build: [a terrain](README.md#a-terrain), [the sea](README.md#the-sea), [a sound at an object](README.md#a-sound-at-an-object) and [a character that walks](README.md#a-character-that-walks).
- [README](README.md): [the calls](README.md#the-calls), [what a page cannot do yet](README.md#what-a-page-cannot-do-yet), and [the known faults](README.md#known-faults-and-what-to-do-instead).
- [Which engine system to use](README.md#which-engine-system-to-use): what a page can use today, and what it cannot use yet.
- [Start with npm](README.md#start-with-npm): the same calls in a project with a bundler.
- Questions and faults: [the issues of the public repository](https://github.com/Game-Crafters-Guild/OpenEngine/issues).
