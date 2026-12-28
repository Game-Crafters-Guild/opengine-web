// Instancing: one model drawn up to 100,000 times, each copy a clone of the model's mesh on a
// sunflower spiral; switched on, every copy turns about world up each frame by one query over their Transforms.
// Model: Avocado, Khronos glTF Sample Assets (../ASSET_PROVENANCE.md).
// License: CC0 1.0 (the model).
// Needs: WebGPU; @game-crafters-guild/openengine-web; coi-serviceworker.js in a folder above the page for the threaded build.
import { Camera, Engine, MeshRenderer, OrbitControls, Transform } from '@game-crafters-guild/openengine-web';
import { downloadProgress, fitDistance, setStatus, showFailure } from '../shared/page-status.js';
import { controlPanel } from './panel.js';
import { framedRadius, spiralPlace, turnAboutUp } from './layout.js';

const kModel = 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/2bac6f8c57bf471df0d2a1e8a8ec023c7801dddf/Models/Avocado/glTF-Binary/Avocado.glb';
const kScale = 15;   // the avocado is 6 cm long: 90 cm here
const kTurnDegreesPerSecond = 45;
const canvas = /** @type {HTMLCanvasElement} */ (document.querySelector('canvas'));
const onProgress = downloadProgress('the engine', 'Starting the engine...');
const onError = (/** @type {Error} */ { message }) => setStatus(message);   // the engine failed while it ran (a lost GPU, ...)
const engine = await Engine.create({ canvas, threads: 'Auto', onProgress, onError })
    .catch(showFailure);   // the library's own text names what to do (no WebGPU, ...)
const { scene } = engine;
const avocado = await scene.load(kModel, { onProgress: downloadProgress('the avocado') });
const parts = /** @type {import('@game-crafters-guild/openengine-web').Entity[]} */ ([]);
avocado.traverse((entity) => { if (entity.has(MeshRenderer)) parts.push(entity); });
const [part] = parts;
if (!part) throw new Error('The model has no mesh; this page copies a single one.');
const instances = [part];   // the model's mesh and its copies, in spiral order
let turning = false;   // the panel's switch (with ?turntable=1): off, so the page opens at the rate of copies at rest
/** Where copy `index` stands on the spiral, turned by its golden angle. @param {number} index */
function poseOf(index) {
    const { x, z, yawDegrees } = spiralPlace(index);
    return { position: [x, 0, z], rotation: [0, yawDegrees, 0], scale: kScale };
}
scene.camera.position.set(0, 1.5, -4);   // the orbit starts 20 degrees above the spiral
const controls = new OrbitControls(scene.camera);
globalThis.demo = { engine, controls, instances, get turning() { return turning; } };   // for the browser console and the gate
const copies = scene.query([MeshRenderer], { write: [Transform] });   // the model's mesh and every copy
/** Adds or destroys copies until there are `count`; the model viewer's fit puts the spiral's sphere in the free area. @param {number} count */
function setCount(count) {
    while (instances.length > count) instances.pop()?.destroy();
    while (instances.length < count) instances.push(part.clone(poseOf(instances.length)));
    controls.distance = fitDistance(canvas, framedRadius(count), scene.camera.get(Camera)?.fovY ?? 60);
}
Object.assign(part, { parent: null, ...poseOf(0) });   // the first of the spiral, free of the model's root as its copies are
const panel = controlPanel(document, { setCount, setTurning: (on) => { turning = on; } });
engine.onFrame((dt, realDt) => {
    if (turning) copies.forEachChunk((chunk) => {   // one walk over every copy's Transform, a chunk per engine call
        const { values, offset, stride } = chunk.floats(Transform, 'basis');
        turnAboutUp(values, offset, stride, chunk.count, kTurnDegreesPerSecond * dt);
    });
    panel.frame(realDt);
});
engine.run();
