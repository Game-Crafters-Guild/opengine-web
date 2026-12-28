// "Copy this page": ../one-file.html, the page that is one HTML file, with the light, the exposure and the camera that
// the viewer shows now. The page marks the place for the address of the visitor's own model. A browser that refuses the
// clipboard gets the text in a box, for a copy by hand.
// It calls back into the page (main.js and panel.js) and never into the engine.
// Needs: ../one-file.html; the panel's `[name=copy]` button and the `.copied-page` dialog of index.html.

const kPage = new URL('../one-file.html', import.meta.url);
const kCopied = 'Copied. Save it as an .html file, and put the address of your model in it.';

/**
 * What the viewer shows. Angles are in degrees.
 * @typedef {object} View
 * @property {number} turn the heading of the model on the turntable
 * @property {number} heading the side of the model's place where the camera stands
 * @property {number} elevation
 * @property {number} zoom the camera's distance over the one that fits the model
 * @property {number} timeOfDay hours
 * @property {number} northHeading
 * @property {number} exposure stops
 */

/** A number as the page writes it. @param {number} value */
const hundredths = (value) => Number(value.toFixed(2));
/** An angle from 0 up to 360 in whole degrees. @param {number} degrees */
const around = (degrees) => ((Math.round(degrees) % 360) + 360) % 360;

/**
 * The text of a page that shows a model as `view` does. `page` is the text of one-file.html.
 * @param {string} page @param {View} view
 */
export function pageWith(page, { turn, heading, elevation, zoom, timeOfDay, northHeading, exposure }) {
    // The model of the copied page is not turned: the camera and the sun go around it by that turn instead.
    const side = `{ heading: ${around(heading - turn)}, elevation: ${Math.round(elevation)} }`;
    const distance = hundredths(zoom);
    const edits = [
        ['{ Engine, OrbitControls }', '{ Camera, Engine, OrbitControls }'],
        ['.frame(model);', `.frame(model, ${side})${distance === 1 ? '' : `.distance *= ${distance}`};`],
        ['engine.run();', [
            `engine.scene.sky.northHeading = ${around(northHeading - turn)};   // degrees: it turns the path of the sun`,
            `engine.scene.sky.timeOfDay = ${hundredths(timeOfDay)};   // hours`,
            `engine.scene.camera.set(Camera, { exposureCompensation: ${hundredths(exposure)} });   // stops: above 0 is brighter`,
            'engine.run();'].join('\n    ')],
    ];
    return edits.reduce((text, [from, to]) => {
        const parts = text.split(from);
        if (parts.length !== 2) throw new Error(`${kPage.pathname} must have \`${from}\` once, for the button "Copy this page"`);
        return parts.join(to);
    }, page);
}

/**
 * The panel's button. It works from the moment when the page to copy has arrived; until then, and when it does not
 * arrive, it is off, and its title says why.
 * @param {Document} document
 * @param {{ view: () => View, setStatus: (text: string) => void }} callbacks
 */
export async function copyButton(document, { view, setStatus }) {
    const button = /** @type {HTMLButtonElement} */ (document.querySelector('.panel [name=copy]'));
    const box = /** @type {HTMLDialogElement} */ (document.querySelector('.copied-page'));
    const text = /** @type {HTMLTextAreaElement} */ (box.querySelector('textarea'));
    /** @type {string} */
    let page;
    try {
        const answer = await fetch(kPage);
        if (!answer.ok) throw new Error(`the server answered ${answer.status}`);
        page = await answer.text();
    } catch (error) {
        button.title = `There is no page to copy: ${kPage.href} did not load (${/** @type {Error} */ (error).message}).`;
        return;
    }
    button.addEventListener('click', async () => {
        const copy = pageWith(page, view());
        try {
            await navigator.clipboard.writeText(copy);
        } catch {   // the visitor or the browser's settings refuse it
            text.value = copy;
            box.showModal();
            text.select();
            return;
        }
        setStatus(kCopied);
    });
    button.disabled = false;
}
