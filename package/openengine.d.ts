// The web library's public API: the hand-written half of the declarations.
//
// Every object is a handle on an engine entity and every property is a reflected component
// field, read from the engine on access and written to it on assignment; the library keeps
// no copy of the world. The components (`Light`, `Camera`, ...) are in generated/components.d.ts, which
// imports the shared value types below.
//
// Conventions: left-handed, +X right, +Y up, +Z forward; meters; degrees for every angle, also in
// a field of a component; seconds for time steps.

// The names that people try and that no object has: the compiler prints what to write instead.
import './generated/wrong-names.js';
import type { Light } from './generated/components.js';

// The components that work on a page: each one that generated/components.d.ts has.
export {
    AmbientOcclusionEffect, BloomEffect, BoneSocket, Camera, ChromaticAberrationEffect, ColorFilterEffect, ColorGradeEffect, ContrastAdaptiveSharpenEffect,
    CrtEffect, CubeLutEffect, DDGIVolume, DebandEffect, DepthOfFieldEffect, ExposureAdjustmentEffect, FastBlurEffect, FilmSimulationEffect,
    HeatDistortionEffect, HeightFogEffect, Light, MeshRenderer, OceanSurface, OceanWaveSpectrum, PostProcessVolume, ScreenSpaceReflectionsEffect, ShadowSettingsEffect, SkyEnvironment, Transform,
    VhsEffect, VignetteEffect, VolumetricClouds, VolumetricFogEffect, WorldTransform,
} from './generated/components.js';

// What the type checker alone knows of a component: no object has them.
declare const fields: unique symbol;
declare const writable: unique symbol;
declare const addable: unique symbol;

/** A component of an entity, which `entity.get`, `entity.has` and a query's `read` list take. */
export interface ComponentType<T extends object = object> {
    /** Its name (`'Light'`). */
    readonly name: string;
    readonly [fields]?: T;
}

/** A component whose fields a page can write: `entity.set` and a query's `write` list take it. */
export interface WritableComponentType<T extends object = object> extends ComponentType<T> {
    readonly [writable]: true;
}

/** A component that a page can also add and remove: `entity.add` and `entity.remove` take it. */
export interface AddableComponentType<T extends object = object> extends WritableComponentType<T> {
    readonly [addable]: true;
}

/**
 * A live view of one component on one entity. Every property read calls into the engine and
 * every assignment writes through to it; nothing is cached, so a change made by the engine
 * (an animation, the sky) is what the next read returns. A field that is a list or an object
 * reads as a frozen copy: assign the whole value to change it, in any of the forms that `entity.set` takes.
 * `{ ...view }` is a copy of the values, and `other.set(Light, view)` gives them to another entity.
 */
export type ComponentView<T extends object> = T;

// A read gives the numbers that belong together as a frozen copy with names, which also comes apart as a list does:
// `const { r, g, b } = light.color` and `const [r, g, b] = light.color`. A write of one of its numbers throws: assign the
// whole value, `light.color = 'red'`. `{ ...point }` is a copy to change.

/** Two numbers that a read gave. */
export interface ReadonlyVec2 extends Iterable<number> {
    readonly x: number;
    readonly y: number;
}

/** A point, a direction or a size that a read gave: in meters, unless its field says otherwise. */
export interface ReadonlyVec3 extends Iterable<number> {
    readonly x: number;
    readonly y: number;
    readonly z: number;
}

/** Four numbers that a read gave. */
export interface ReadonlyVec4 extends Iterable<number> {
    readonly x: number;
    readonly y: number;
    readonly z: number;
    readonly w: number;
}

/** A rotation that a read gave, as a unit quaternion. */
export interface ReadonlyQuat extends Iterable<number> {
    readonly x: number;
    readonly y: number;
    readonly z: number;
    readonly w: number;
}

/** A color that a read gave, as linear light: `a` is 1 for a color without an alpha. */
export interface ReadonlyColor extends Iterable<number> {
    readonly r: number;
    readonly g: number;
    readonly b: number;
    readonly a: number;
}

/** The numbers of a value in a plain array or in an array of floats. A list of the wrong length throws. */
export type NumberList = readonly number[] | Float32Array | Float64Array;

/**
 * A point or three angles as a page gives them: `[x, y, z]` or `{ x, y, z }`. A view of another entity is one too:
 * `copy(other.position)`.
 */
export type PointInput = NumberList | { readonly x: number; readonly y: number; readonly z: number };

/** Two numbers as a page gives them: `[x, y]` or `{ x, y }`. */
export type Vec2Input = NumberList | { readonly x: number; readonly y: number };

/** Four numbers as a page gives them: `[x, y, z, w]` or `{ x, y, z, w }`. */
export type Vec4Input = NumberList | { readonly x: number; readonly y: number; readonly z: number; readonly w: number };

/** A rotation as a page gives it: `[x, y, z, w]` or `{ x, y, z, w }`. */
export type QuaternionInput = Vec4Input;

/**
 * A color as a page gives it. A CSS color (`'red'`, `'#ff8800'`, `'rgb(255 136 0)'`, `'hsl(32 100% 50%)'`) and a number
 * (`0xff8800`) are sRGB, as in a style sheet. `[r, g, b]`, `[r, g, b, a]` and `{ r, g, b, a }` are linear light, where a
 * channel above 1 is brighter than white. A color whose strength is a number beside it, such as the one of a light, and
 * `scene.background` refuse a channel above 1. Only a color that a read gave goes back into a light as
 * it is. A read gives linear light.
 */
export type ColorInput = string | number | NumberList | { readonly r: number; readonly g: number; readonly b: number; readonly a?: number };

/** What a page can give for a component's field that reads as `Value`. */
type FieldInput<Value> =
    Value extends ReadonlyColor ? ColorInput
    : Value extends ReadonlyVec4 ? Vec4Input
    : Value extends ReadonlyVec3 ? PointInput
    : Value extends ReadonlyVec2 ? Vec2Input
    : Value extends readonly number[] ? NumberList
    : Value;

/** Whether two types are the same, also in what is `readonly`: assigning one to the other does not tell that. */
type IsSame<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;

/** The names of the fields of `T` that a page writes: all but the `readonly` ones, which the engine writes. */
type WritableFieldName<T> = {
    [Name in keyof T]-?: IsSame<{ [Key in Name]: T[Key] }, { -readonly [Key in Name]: T[Key] }> extends true ? Name : never;
}[keyof T];

/** The values that `entity.set` takes for a component: any of its fields that is not `readonly`. */
export type ComponentInput<T> = { [Name in WritableFieldName<T>]?: FieldInput<T[Name]> };

/** A reference to an asset by its GUID (32 lowercase hexadecimal digits). */
export interface AssetRef {
    readonly guid: string;
}

/**
 * Three numbers of an object of the library, such as `entity.position` and `controls.target`: reading `x` gives the
 * number now, and assigning `x` changes the object. `set` and `copy` change all three together. For a copy that stays,
 * take `{ ...cube.position }` or `[...cube.position]`.
 */
export interface Vector3View extends Iterable<number> {
    x: number;
    y: number;
    z: number;
    set(x: number, y: number, z: number): this;
    copy(point: PointInput): this;
}

/**
 * A rotation that lives in the engine, as a unit quaternion. Read its numbers one by one; write them together with
 * `set` or `copy`. A quaternion of another length is made a unit one. Of the two that give one rotation, a read gives
 * the one with `w` of 0 or more.
 */
export interface QuaternionView extends Iterable<number> {
    readonly x: number;
    readonly y: number;
    readonly z: number;
    readonly w: number;
    set(x: number, y: number, z: number, w: number): this;
    copy(q: QuaternionInput): this;
}

/** A box with its sides along the axes of the world, in meters, computed at each read. */
export interface Bounds {
    readonly center: ReadonlyVec3;
    readonly size: ReadonlyVec3;
    readonly min: ReadonlyVec3;
    readonly max: ReadonlyVec3;
}

/** How `entity.animation.play` plays a clip. */
export interface PlayOptions {
    /** Times the clip's authored rate, 0 or more (default 1; 0 holds the pose). */
    speed?: number;
    /**
     * Seconds from the clip that plays to this one, 0 or more (default 0, a cut). It counts only when the clip changes. A
     * third clip during a fade starts its fade from the second one, so the pose can jump.
     */
    fade?: number;
    /** False plays the clip once and holds its last pose (default true). */
    loop?: boolean;
}

/** How `playSection` plays its part of a clip. */
export interface SectionOptions {
    /** Times the clip's authored rate, 0 or more (default 1; 0 holds the pose). */
    speed?: number;
    /** False plays the section once and holds its last pose (default true). */
    loop?: boolean;
}

/**
 * A loaded model's animation clips, on the entity that `scene.load` returned. The calls and a write of `time` act at
 * once and in their order, so `play('Run')` and then `time = 0.5` start Run at half a second. On an entity that is off
 * they wait until it is on, and the reads give the clip of before.
 */
export interface AnimationView {
    /** The names of the model's clips, in the model's order; empty for an entity without clips. */
    readonly clips: readonly string[];
    /**
     * Plays the clip named `clipName`. A page can call it in each frame: the clip that is there keeps its time and takes
     * the speed and the loop, also after `pause()`, and one without a loop that has ended stays at its last pose (write
     * `time = 0` to start it again). Another clip starts from its beginning, with a fade when `fade` has seconds. During a
     * fade, a play of the clip that goes away with a fade turns the fade around, and that clip goes on where it was.
     * Throws naming the model's clips when it has no clip by that name, and for an entity without clips.
     */
    play(clipName: string, options?: PlayOptions): void;
    /**
     * Plays the clip named `clipName` from `start` to `end`, in seconds of the clip. A page can call it in each frame: the
     * section that is there goes on, as with `play`. Another section starts from its start, with a cut. An `end` behind the
     * end of the clip is the end of the clip. A `start` behind it holds the last pose of the clip, and the console says so.
     * Throws for a `start` below 0, for an `end` that is not after it, and where
     * `play` throws.
     */
    playSection(clipName: string, start: number, end: number, options?: SectionOptions): void;
    /** Holds the model at its current pose. Throws for an entity without clips. */
    pause(): void;
    /** Goes on from the pose that `pause()` holds. A clip that plays, that has ended or that no `play` started stays as it is. */
    resume(): void;
    /**
     * The seconds in the clip that plays now, during a fade in the new one; 0 when none plays. It starts again at 0 at
     * each loop, a pause holds it, and a clip without a loop that has ended reads exactly `duration`. A write jumps there
     * without a fade and keeps a pause. Above the duration a loop goes on around, and another clip holds its last pose. A
     * section keeps the time between its start and its end. A write throws for a number below 0, and before the first `play`.
     */
    time: number;
    /** The seconds of the whole clip that plays now, at a speed of 1; 0 when none plays. */
    readonly duration: number;
    /** False before the first `play`, during a pause, and after the end of a clip without a loop. */
    readonly isPlaying: boolean;
}

/** How `playSound` plays a file. */
export interface SoundOptions {
    /** 0 or more (default 1, as loud as the file). 0.5 is half as loud. */
    volume?: number;
    /** Above 0 (default 1): 2 plays twice as fast and an octave higher. */
    pitch?: number;
    /** Plays the file again and again until `stop()` (default `false`). */
    loop?: boolean;
}

/** How `entity.playSound` plays a file. */
export interface EntitySoundOptions extends SoundOptions {
    /** Meters around the entity at full volume (default 1). The sound is half as loud at twice this distance. */
    minDistance?: number;
}

/**
 * A sound that plays, from `scene.playSound` or `entity.playSound`. A write counts at once. After the end of the sound a
 * write and `stop()` do nothing.
 */
export interface Sound {
    volume: number;
    pitch: number;
    /**
     * False after the end of the file, after `stop()` and after the `destroy()` of its entity. It is true while a sound
     * waits too: before `engine.run()`, after `engine.stop()`, and while its entity is off. And it is true before the
     * visitor's first click, while the browser still keeps the page silent.
     */
    readonly isPlaying: boolean;
    /** Ends the sound. `playSound` plays the file again. */
    stop(): void;
}

/** Three numbers in an object of their own. */
interface PlainPoint { x: number; y: number; z: number }

/** A handle on one engine entity. */
export interface Entity {
    /**
     * The entity's text, "index:version" in decimal (for example "5123:1"): the form the engine's
     * logs and error messages use. Compare entities as objects or by this text, never as numbers.
     */
    readonly id: string;
    /**
     * Whether the entity is gone: `destroy` took it, or its parent took it along, or the engine ended. A handle of a gone
     * entity answers this member and `id`; every other one throws.
     */
    readonly destroyed: boolean;
    /** The same text as `id`. */
    toString(): string;
    /** What `JSON.stringify` writes for the entity: its text, its name and its pose now. */
    toJSON(): { id: string; name: string; position: PlainPoint; rotation: PlainPoint; scale: PlainPoint };
    /** The label that `find` looks for: at most 63 bytes in UTF-8, `''` for none. Two entities can share one. */
    name: string;
    /**
     * Whether the entity is part of the running world. `false` hides it with everything below it: nothing of it
     * draws, lights or moves, and no query visits it. It keeps its components and its numbers, and `true` brings it
     * back. This is the entity's own switch: it reads `true` below a parent that is off.
     */
    enabled: boolean;
    /**
     * The page's own values: `enemy.data.hp = 3`. The engine does not read them. They end with the entity. Another
     * name on the entity itself throws, so a misspelled member does not become a new one.
     */
    readonly data: Record<string, any>;
    /** The scene that the entity is in; `entity.scene.engine` is its engine. */
    readonly scene: Scene;
    /**
     * Meters, relative to the parent (the world for an entity without one). `position.x = 3` moves the entity, and
     * so does `position = [1, 2, 3]`, which copies the three numbers. So it is with `rotation` and `scale`.
     */
    get position(): Vector3View;
    set position(point: PointInput);
    /**
     * Where the entity stands in the world, in meters, below parents that move too. Each read works it out from the
     * places of now, and the three numbers that it gives stay as they are.
     */
    readonly worldPosition: ReadonlyVec3;
    /**
     * Where the entity's own +Z looks in the world now, with a length of 1, below parents that turn and scale it too. With
     * `const { x, y, z } = gun.worldPosition, { forward } = gun;` the line
     * `ball.position = [x + 2 * forward.x, y + 2 * forward.y, z + 2 * forward.z];` puts the ball two meters in front of the gun.
     */
    readonly forward: ReadonlyVec3;
    /** Where the entity's own +X looks in the world now, with a length of 1. */
    readonly right: ReadonlyVec3;
    /** Where the entity's own +Y looks in the world now, with a length of 1. */
    readonly up: ReadonlyVec3;
    /**
     * Degrees. `x` turns the nose down, `y` is the heading (0 looks along +Z, 90 along +X) and `z` is the bank. The
     * bank turns first and the heading last. An angle goes on past 90 and past 360, so `rotation.y += 60 * dt` turns
     * for ever. After the engine turned the entity (the sky turns the sun), a read gives the angles of the new
     * rotation that are nearest to the last ones.
     */
    get rotation(): Vector3View;
    set rotation(degrees: PointInput);
    /** The same rotation as a unit quaternion. */
    get quaternion(): QuaternionView;
    set quaternion(q: QuaternionInput);
    /** 1 is the size as made. A negative number mirrors the entity along its axis. `scale = 2` sets the three numbers. */
    get scale(): Vector3View;
    set scale(scale: PointInput | number);
    /**
     * The look of the entity's mesh: `cube.material = gold` gives it another material, and `cube.material = null` takes
     * the page's material off it. It is the material itself: `cube.material.set({ roughness: 0.2 })` changes each mesh
     * that has it. Null for a built-in mesh in the default light gray, and for an entity without a mesh.
     *
     * A part of a loaded model has the material of its file: `car.find('Door').material.set({ baseColor: 'red' })` paints
     * this one part and keeps its pictures. `door.material = mark` covers that look, and `door.material = null` ends the
     * cover: the door is red again. `door.material.reset()` takes the paint off too. A part with several materials gives
     * them as one, whose `set` changes all; `findMaterial` gives one of them. For a whole model:
     * `model.traverse((part) => { if (part.has(MeshRenderer)) part.material = red; })`. An assignment to an entity without
     * a mesh throws.
     */
    material: Material | null;
    /**
     * The parent, or null for none. `child.parent = body` attaches the child, and `child.parent = null` detaches it.
     * The numbers of its position, rotation and scale stay, and count from the new parent.
     */
    parent: Entity | null;
    /**
     * The entities whose parent is this one; `traverse` reaches the deeper ones too. To attach an entity, set its
     * `parent`.
     */
    readonly children: readonly Entity[];
    /**
     * The entity with the name `name` below this one, or null. Of several it gives the nearest one; it finds disabled
     * ones too: `car.find('Wheel')`. A part of a loaded model has the name of its node in the file, and its place in the
     * model as `position`: a clip goes on from what the page writes there. Two meshes of one node are `Body_0` and
     * `Body_1` below `Body`. Null also for a node that draws nothing, and for the parts of a still model of 32 meshes or
     * more that the engine joined. `car.traverse((part) => console.log(part.name, part.material?.name))` prints the names
     * that a model has.
     */
    find(name: string): Entity | null;
    /**
     * The material with the name `name` in the model file, for each mesh at and below this entity that the file gives it, or
     * null: `car.findMaterial('Paint').set({ baseColor: 'red' })` paints all of them.
     */
    findMaterial(name: string): Material | null;
    /**
     * Calls `visit` for this entity and for every entity below it, a parent before its children, disabled ones too. The
     * mesh of a loaded model can be the entity itself or deep below it, and the walk finds it in each case. `visit` can
     * make, move and destroy entities: the list is taken before the first call, and an entity that is gone is left out.
     */
    traverse(visit: (entity: Entity) => void): void;
    /** Turns about the entity's own X axis by `degrees`; a positive turn takes +Y toward +Z. */
    rotateX(degrees: number): this;
    /** Turns about the entity's own Y axis by `degrees`; a positive turn takes +Z toward +X. */
    rotateY(degrees: number): this;
    /** Turns about the entity's own Z axis by `degrees`; a positive turn takes +X toward +Y. */
    rotateZ(degrees: number): this;
    /**
     * Turns about the world's up axis (+Y) through the entity's position by `degrees`, whatever its own rotation and
     * its parents' rotations and mirrors: a turntable, or the heading of a character. A positive turn takes +Z toward
     * +X, clockwise seen from above. Under a parent with a different scale on each axis the entity is not sheared, so
     * the turn is close to a turn about world up, and not exactly it. Under a parent with a scale of 0 on an axis
     * there is no such turn, and nothing moves.
     */
    rotateWorldY(degrees: number): this;
    /**
     * Turns the entity so that its +Z looks at `target`, a point in the world or another entity, with its +Y up and
     * no bank. A camera looks along its +Z, so `camera.lookAt(cube)` shows the cube. It turns once: call it again
     * when one of the two has moved. Straight up or down the heading stays. A target at the entity's own place gives
     * no direction, and nothing turns.
     */
    lookAt(target: PointInput | Entity): this;
    /**
     * The box around the entity and everything below it in the world, in meters, with its sides along the axes of the world:
     * an empty entity that holds three crates has the box around the crates. What is switched off counts too. Null when
     * nothing in there has a mesh or a ground, as for a lamp. Read it again after something in there, or an entity above
     * it, moved.
     *
     * The box can be larger than what shows: a turned mesh counts with the corners of its own box, and a loaded model with
     * its whole file, also after a part of it is gone. A skinned mesh has the box that it has without its clip, so an arm of
     * a running character can reach out of it. Add room to the box for that, or follow a bone:
     *
     *     const head = scene.create({ parent: robot });
     *     head.set(BoneSocket, { boneName: 'Head' });
     *     engine.onBeforeRender(() => { const { x, y, z } = head.worldPosition; });   // after the clip has moved the head
     *
     * What still loads is not in the box: read it after `await engine.whenReady()`. The box of a terrain can get higher as
     * more of its ground loads.
     */
    readonly bounds: Bounds | null;
    /** The clips of a model with a skin or with parts that move; an entity without clips has an empty list of them. */
    readonly animation: AnimationView;
    /** A live view of `component`, or null when the entity does not have it. */
    get<T extends object>(component: ComponentType<T>): ComponentView<T> | null;
    /**
     * Adds `component` when the entity lacks it, then writes `values` over the engine's
     * defaults (creates or updates). Unnamed fields keep their current values. Throws for a number
     * outside the range that the type states for its field, with nothing written. A component that the engine writes,
     * such as `WorldTransform`, takes no values from a page. The `type`, the `intensity` and the
     * `intensityUnit` of a `Light` go together: a number alone keeps the unit, and a unit alone keeps the number.
     * Another type brings its own number, in the unit that you give with it, and a lamp that becomes another lamp keeps
     * its number. A number beside another type counts in the first unit of that type: lumens for a lamp. A unit that the
     * type cannot have throws, and so does a new `Light` without a `type`. A new `Light` has the numbers of its type; the
     * `Default` lines of its fields do not apply to them.
     */
    set<T extends object>(component: WritableComponentType<T>, values: ComponentInput<T>): ComponentView<T>;
    /** @deprecated Always throws: a light needs its type. Write `entity.set(Light, { type: 'Point' })`. */
    add(component: AddableComponentType<Light>): never;
    /** Adds `component` with the engine's defaults. Throws when the entity already has it; use `set` to update. */
    add<T extends object>(component: AddableComponentType<T>): ComponentView<T>;
    /**
     * Removes `component`; does nothing when the entity lacks it. Throws for the `Camera` that the scene starts with, and in
     * a game for the one that draws.
     */
    remove(component: AddableComponentType): void;
    has(component: ComponentType): boolean;
    /**
     * Plays a sound file from this entity: `await car.playSound('sounds/horn.mp3')`. The sound follows the entity, the
     * camera that draws hears it, and it gets quieter with the distance. A sound of an entity that is switched off waits,
     * and goes on where it was. `destroy()` ends it; a call that is still open then resolves to a sound that does not play.
     * For the files, and for the silence before the first click, see `scene.playSound`.
     */
    playSound(url: string | URL, options?: EntitySoundOptions): Promise<Sound>;
    /**
     * A copy of the entity with everything below it, as they are now: `const second = car.clone({ position: [3, 0, 0] })`. It
     * is an object of its own, as a second load of the file is: `scene.pick(event).root` gives the copy, a clip plays on it
     * alone, and paint on a part of it does not change the first one. Only a material of `scene.createMaterial` is shared.
     * What `place` leaves out stays as the entity has it in the world, and `data` starts empty. The copy has no parent when
     * `place` names none. A copy of a camera draws when the page chooses it: `scene.camera = copy`. Throws for an entity
     * with the sun, the sky, the terrain, the sea or `scene.effects` at or below it: a scene has one of each.
     */
    clone(place?: Place): this;
    /**
     * Destroys the entity and every entity below it. Each later use of one of their handles throws, but `destroyed` and
     * `id`. Throws for the camera that the scene starts with, in a game for the one that draws, and for an entity above it.
     */
    destroy(): void;
}

/**
 * A loaded model's root entity: its bounds enclose the whole model of the file, and each part where it stands now, a skinned
 * mesh as it stands without its clip.
 */
export interface Model extends Entity {
    readonly bounds: Bounds;
}

/** The sun: the directional light the sky drives. */
export interface SunView {
    /** Its `Light` has the color with the air on top. To change the color step by step, use `color` below. */
    readonly entity: Entity;
    /** `false` takes the sun and its light out of the scene, and `true` brings them back. */
    enabled: boolean;
    /** Lux on a surface facing the sun; 100 000 is a clear noon. */
    intensity: number;
    /**
     * The color of the sun above the air, white at the start. The air of the sky colors its light on top, warm when the sun
     * is low. An orange sun gives an orange sky too. While the sky is off it is the color of the light. Each channel goes from
     * 0 to 1: `intensity` makes the sun stronger.
     */
    get color(): ReadonlyColor;
    set color(color: ColorInput);
    castsShadows: boolean;
    /**
     * How sharp the shadows of the sun are: the width and height in pixels of EACH of its four shadow maps. The first map
     * covers the ground near the camera, the others the ground behind it. The four together take 16 MB of GPU memory at
     * 1024, 64 MB at 2048 and 256 MB at 4096. Default: 1024 on a phone or tablet, 2048 elsewhere. A new value counts from
     * the next frame, and `setLook` keeps it. In a large scene, shadows that reach less far
     * (`ShadowSettingsEffect.maxShadowDistance`) are sharper too, at no cost in memory. The filter `MSM4` of that effect
     * draws from maps of 1024 pixels of its own, so a larger size does not sharpen it.
     */
    shadowMapSize: 1024 | 2048 | 4096;
}

/** The physical sky. The sun's direction follows from these fields. */
export interface SkyView {
    readonly entity: Entity;
    /**
     * `false` takes the sky and its light out of the scene, and `true` brings them back. Each part of the look has its own
     * switch, and this one is for the sky alone: the sun, the clouds and the haze stay. A dark studio needs
     * `scene.effects.set(VolumetricClouds, { enabled: false })` too. For one color behind the scene set `scene.background`,
     * which hides the clouds and keeps the light of the sky.
     */
    enabled: boolean;
    /**
     * Local solar time in hours, 0..24; 12 is solar noon, and the light of `'Afternoon'` starts at 16.5. On the day and at
     * the latitude that a scene starts with, the sun is up from 6 to 18. After it the moon lights the scene, and the picture
     * is dark. The hours from 18 to 22 are checked on a page.
     */
    timeOfDay: number;
    /** Degrees north (positive) or south of the equator, -90..90; 40 at the start. */
    latitude: number;
    /** 1 = 1 January, 172 = 21 June, 355 = 21 December; 80, the equinox of March, at the start. */
    dayOfYear: number;
    /**
     * Degrees clockwise seen from above where north points: 0 is +Z, and 90 is +X. 180, at the start, puts the noon sun on
     * the +Z side, where it lights the front of a model: it rises on the -X side and sets on the +X side.
     */
    northHeading: number;
}

/** A mesh the engine builds in, for `scene.create({ mesh })`. */
export type BuiltInMesh = 'Plane' | 'Cube' | 'Sphere' | 'Capsule';

/** The name and the place of a new entity, each value as the member of `Entity` with its name. What is left out keeps its default. */
export interface Place {
    /** The label that `find` looks for: at most 63 bytes in UTF-8. A loaded model has the name of its file without one. */
    name?: string;
    /** Meters, relative to `parent`. */
    position?: PointInput;
    /** Degrees. */
    rotation?: PointInput;
    /** 1 is the size as made; a negative number mirrors. One number counts for the three axes. */
    scale?: PointInput | number;
    /** The entity that this one is attached to; none for null, as without it. */
    parent?: Entity | null;
}

/** What `scene.create` makes. */
export interface CreateOptions extends Place {
    /** A built-in mesh the entity draws, with its MeshRenderer and LocalBounds. */
    mesh?: BuiltInMesh;
    /** What the mesh looks like, from `scene.createMaterial`; without one, or with null, it is light gray. `entity.material` changes it later. */
    material?: Material | null;
}

/**
 * The look of a surface (`scene.createMaterial`, `material.set`). A value outside its range and an option that does not
 * exist throw.
 */
export interface MaterialOptions {
    /**
     * The color of the surface, each channel from 0 to 1, without an alpha: `opacity` has it. A material that never got
     * one is light gray, as a mesh without a material, and shows a picture in the picture's own colors.
     */
    baseColor?: ColorInput;
    /** 0 for wood, stone, plastic or paint; 1 for bare metal, which mirrors in the tint of `baseColor`. 0 when a material is made without one. */
    metallic?: number;
    /** 0 for a polished surface that mirrors sharply, 1 for a matte one. 0.5 when a material is made without one. */
    roughness?: number;
    /**
     * How much the surface hides what is behind it: 1 for a solid one, 0 for one that does not show. 1 when a material is
     * made without one. Below 1 the object throws no shadow. A change to 1 or away from it can show some frames later: the
     * object keeps its last look until the browser has built the program for the new one. `transparent` builds it ahead.
     */
    opacity?: number;
    /**
     * `true` for a surface that will fade: the browser builds the program for it while the surface still looks solid, so
     * the first step of the fade shows at once. An opacity below 1 needs no `transparent`. false when a material is made
     * without one. A part that its model file blends stays blended with each value.
     */
    transparent?: boolean;
    /**
     * The URL of a picture that covers the mesh; `baseColor` tints it. Any URL that gives a .png or .jpg file will do: a
     * file of the site, a `data:` URL that a bundler wrote into the script, the `blob:` URL of a file that the user
     * opened. The alpha channel is not used: `opacity` makes a surface transparent. The material shows without the picture
     * until it has loaded. One that does not load is an uncaught error of the page (`window.onerror`) that names the URL
     * and the cause, and the surface stays as it was; the handler can set another one. `null` takes the picture away.
     */
    baseColorTexture?: string | URL | null;
}

/**
 * The look of a mesh: a material of `scene.createMaterial`, or the one that a part brought from its model file. The first
 * changes each mesh that has it, and `entity.material` gives it to a mesh. The second belongs to its part. The material of a
 * part with several materials stands for all of them: `set` and `reset` reach each one, and a read gives the value that all
 * have. It throws when they differ, and names the meshes to ask.
 */
export interface Material extends AssetRef {
    /** The name that the model file gives it; `''` for one that the page made, and for different ones together. */
    readonly name: string;
    /** The color of the surface now, as linear light. `set` changes it, and the values below. */
    readonly baseColor: ReadonlyColor;
    readonly metallic: number;
    readonly roughness: number;
    readonly opacity: number;
    /**
     * Whether the page said that the surface will fade, or it is or was transparent: it stays `true` after a fade back to
     * the opacity 1, until `set({ transparent: false })`. A part that its model file blends starts with `true`.
     */
    readonly transparent: boolean;
    /**
     * The URL of the picture as the page gave it, also while it loads; null for none. For a picture inside a model file, a
     * mark that names the file and the material in it, and is no address.
     */
    readonly baseColorTexture: string | null;
    /** Changes the values that `options` names and keeps the others; the next frame shows it. Returns the material. */
    set(options: MaterialOptions): this;
    /**
     * Takes the changes of the page back, so that a part of a loaded model looks as in its file again. Returns the material.
     * One of `scene.createMaterial` has no file, so the call throws. `entity.material = null` takes it off a mesh.
     */
    reset(): this;
    /**
     * Ends the page's use of a material of `scene.createMaterial`, so that the engine can free it. A mesh or another component that has it still
     * draws with it; the last one takes it along. A later use throws; a second `dispose` does nothing. `engine.dispose()` ends every
     * material, and frees the pictures: until then the engine keeps the picture of each URL for the next material.
     *
     * The material of a model file ends with its model, so the call throws: `reset` takes the changes of the page back.
     */
    dispose(): void;
}

/**
 * A place on the canvas: a pointer or mouse event (or a `Touch`), or `{ x, y }` in CSS pixels from the top left corner of
 * the canvas.
 */
export type PointerPlace = { readonly clientX: number; readonly clientY: number } | { readonly x: number; readonly y: number };

/** The surface that `scene.pick` found. */
export interface PickHit {
    /** The entity with the surface: for a loaded model the part, as `find` gives it, whichever of its materials was hit. */
    readonly entity: Entity;
    /**
     * The object of the page that the surface belongs to: the nearest entity at or above `entity` that `scene.create` or
     * `scene.load` returned. To look it up in a list of models, make the list one of entities:
     * `const products: Entity[] = [car, bike]`, and then `products.includes(hit.root)`.
     */
    readonly root: Entity;
    /** The material of the surface that was hit, one of those of `entity`; null for a mesh with the default material. */
    readonly material: Material | null;
    /** The point in the world, in meters. */
    readonly point: ReadonlyVec3;
    /** The direction in which the surface looks, of length 1: on the side that the camera sees. */
    readonly normal: ReadonlyVec3;
    /** Meters from the camera to the point. */
    readonly distance: number;
}

/** A place in the picture: where `scene.project` finds a point of the world, and where `engine.input` has the mouse. */
export interface ScreenPoint {
    /** CSS pixels from the left edge of the canvas. */
    readonly x: number;
    /** CSS pixels from the top edge of the canvas. */
    readonly y: number;
    /**
     * Whether the place is in the picture. A point of the world behind the camera or beyond its far plane is not, and the
     * mouse is not before its first movement and beside the canvas. A finger is in the picture until the frame after the
     * one in which it went up, so a tap can pick at its release. A finger that the browser takes to scroll the page leaves
     * the picture before its button comes up, and `scene.pick` finds nothing there.
     */
    readonly inView: boolean;
}

/** The engine's world. */
export interface Scene {
    /** The engine that runs the scene. */
    readonly engine: Engine;
    /**
     * The entity with the name `name` anywhere in the scene, or null; as `entity.find`, with the scene above every entity.
     * As `query`, it looks among what the page made or loaded, and not at the camera and the light of the scene.
     */
    find(name: string): Entity | null;
    /**
     * Fetches a glTF or GLB model from a URL and instantiates it; resolves to the model's root
     * entity, whose bounds enclose the whole model. Loads run side by side, and each one settles by
     * itself. Called from an `onFrame` callback, the load starts after that frame.
     * The engine keeps running while a load fetches. The promise resolves when the model can be drawn, its pictures and
     * programs too, and it does so before `engine.run()` as well. `engine.whenReady()` says when the whole picture is
     * complete. Each call places another copy of the model, and while the scene has one, no call fetches the URL again.
     *
     * The URL is relative to the page and ends in the name of a file with its extension (`robot.glb`). A `.gltf` loads
     * with the `.bin` file and the pictures that it names, by their addresses from the one that you give. It rejects
     * without a `.bin` file and shows without a picture that did not come, which a warning in the console names. A model
     * gets files from its own site only. A host of another origin must allow the read (CORS). A file that the user opened
     * has its name after a `#`: `URL.createObjectURL(file) + "#" + file.name`. It has no folder, so a `.gltf` must hold
     * its buffers and pictures itself then.
     */
    load(url: string | URL, options?: LoadOptions): Promise<Model>;
    /**
     * Fetches a `.cube` color table (a LUT) from a URL, for the look of the whole picture:
     * `scene.effects.set(CubeLutEffect, { lut: await scene.loadColorTable('looks/film.cube') })`. Any URL
     * that gives such a file will do, also a `data:` URL and the `blob:` URL of a file that the visitor opened:
     * `scene.loadColorTable(URL.createObjectURL(file))`. A URL is fetched once. The table stays in memory until
     * `engine.dispose()`.
     */
    loadColorTable(url: string | URL, options?: Transfer): Promise<AssetRef>;
    /**
     * Plays a sound file, equally loud everywhere, for music and clicks:
     * `const music = await scene.playSound('sounds/theme.mp3', { loop: true, volume: 0.5 })`. The file is a `.wav`, `.mp3`
     * or `.ogg` file at any URL, also a `data:` URL and the `blob:` URL of a file that the visitor opened. It is fetched
     * once and stays in memory until `engine.dispose()`, a `.wav` file uncompressed: give music as `.mp3` or `.ogg`. Each
     * call plays the file from its start. The promise resolves when the sound plays: a file that the page has loaded
     * before plays in the same frame.
     *
     * A browser keeps a page silent until the visitor's first click or key. The time of a sound goes on until then, so a
     * loop and long music are heard from the click on, where they would be, and a short sound that is over by then is not
     * heard. Before `engine.run()` the call resolves too, and the sound begins with `run()`. `engine.stop()` holds each
     * sound. At most 256 sounds play at once: a new one ends the oldest that is no loop. A machine without a sound output
     * gives a sound that does not play, and `engine.describe()` says so.
     *
     * To have a file ready before its first use, play it once with volume 0, in the visitor's first press or later:
     * after `await scene.playSound('sounds/shot.mp3', { volume: 0 })` each call plays the shot in the same frame. The
     * first sound of a page downloads what mixes the sound, about 70 KB: a sound that starts before it is there waits
     * for it, up to a quarter of a second. Then its time goes on, so a short sound can end unheard. A sound with volume
     * 0 in the visitor's first press brings the mixer and the speakers ahead. When the page loads is too early: the
     * browser holds the speakers until that press, and the short sound of the first click is lost more often.
     */
    playSound(url: string | URL, options?: SoundOptions): Promise<Sound>;
    /**
     * Creates an entity: `scene.create({ mesh: 'Cube', material: red })` draws a built-in mesh, and
     * `scene.create({ name: 'lamp' })` is empty, with a name. It stands at the place that
     * `options` gives, else at the origin. The plane is 1 m square and faces +Y, the cube and the sphere fit a box of 1 m,
     * and the capsule is 1 m wide and 2 m tall, each around its position; `scale` sizes them.
     */
    create(options?: CreateOptions): Entity;
    /**
     * Makes a material: `const red = scene.createMaterial({ baseColor: 'red' })`. Give it to a mesh with
     * `scene.create({ mesh: 'Cube', material: red })` or `cube.material = red`, change it with
     * `red.set({ roughness: 0.2 })`, and end it with `red.dispose()`. One material can serve any number of meshes.
     */
    createMaterial(options?: MaterialOptions): Material;
    /**
     * Makes the terrain of the scene, a square of land around the origin, with the ground at the origin at height 0:
     * `const ground = await scene.createTerrain({ relief: 'Mountain', surface: 'Snow' })`. A `'Mountain'` has its summit
     * there, so its square is up to a fifth of `size` off the origin: `ground.bounds` has its sides. The promise resolves
     * when `heightAt` answers at the origin, also before `engine.run()`. The engine draws one terrain: a second call
     * rejects until `ground.destroy()`, which takes the grass with it. The position of `ground` moves a `'Mountain'`. The
     * hills of the other reliefs belong to the place in the world, as on a map: a move to the side brings other hills
     * into the square. Its `y` is not 0 after the call, so add to it: `ground.position.y += 5` raises the land. Its
     * rotation and its scale change nothing: use `size` and `height`.
     */
    createTerrain(options?: TerrainOptions): Promise<Entity>;
    /**
     * Makes the sea of the scene: open water to the horizon, with waves from the wind of the scene. The `y` of its
     * position is the level of the calm water, and `x` and `z` change nothing:
     * `const sea = scene.createSea({ level: 2 })`, later `sea.position.y = 3`. Land above the level is dry. Change the
     * water with `sea.set(OceanSurface, { deepColor: 'teal' })`, and the height of its waves with
     * `sea.set(OceanWaveSpectrum, { multiplier: 0.5 })`. The engine draws one sea: a second call throws until
     * `sea.destroy()`. The water is there at once. Two pictures, of its ripples and its foam, load when the engine first
     * draws a sea: `engine.whenReady()` waits for them, and when they do not load, the console says so. In a game that the
     * editor exported, the engine computes both, unless a scene of the game names the pictures.
     */
    createSea(options?: SeaOptions): Entity;
    /**
     * The height of the terrain at `x` and `z`, in meters: `cube.position = [x, scene.heightAt(x, z) ?? 0, z]`. It is
     * exact wherever the camera is: the first call in a square of 128 m (64 m on a land of up to 1024 m) reads the
     * heights there, and the frame waits for it. Ask for hundreds of places before `engine.run()`, or over some frames.
     * Null beside the terrain, in a scene without one, before its first heights are there, and where the heights cannot be
     * read, which the console says.
     */
    heightAt(x: number, z: number): number | null;
    /** The wind at a point now, with its gusts, in meters a second: the air moves along the vector. */
    windAt(point: PointInput): ReadonlyVec3;
    /**
     * What the picture shows under the pointer, or at a point of the canvas; null for the sky, outside the canvas and
     * before the first frame.
     *
     *     canvas.addEventListener('click', (event) => {
     *         const hit = scene.pick(event);
     *         if (hit) console.log(hit.root.name, hit.point);
     *     });
     *
     * It takes the event of any element, so a click on a label over the canvas is right too. It finds the nearest
     * surface: the front of a mesh, its back too when the material is double-sided, and the ground of a terrain. Glass
     * counts as solid. The pointer goes through the holes of a cut-out texture (`alphaMode` MASK in the file) once the
     * texture is loaded. An animated mesh is hit where it stands without its clip.
     * Throws inside `query.forEachChunk`.
     */
    pick(at: PointerPlace): PickHit | null;
    /**
     * Where the camera shows an entity, or a point `[x, y, z]` of the world: the place on the canvas for an HTML label.
     *
     *     engine.onBeforeRender(() => {
     *         const { x, y, inView } = scene.project(robot);
     *         label.style.translate = `${x}px ${y}px`;
     *         label.hidden = !inView;
     *     });
     *
     * For an entity it is the place of its `position`, for a figure usually the feet, also while the entity is switched
     * off. It uses the poses that the camera and the entity have at the call, with the page's own changes. In
     * `onBeforeRender` they are those of the picture; before it the controls of the camera and the animations have not moved them
     * yet. The place of a point behind the camera is on the side of the point, so a label leaves the picture there.
     * `inView` does not say whether another object is in front of the point: `scene.pick(scene.project(robot))` gives what
     * the picture shows there, and null outside it. A pick asks the last picture, so ask before you move the robot.
     */
    project(at: PointInput | Entity): ScreenPoint;
    /**
     * The camera the canvas renders from. The first one starts at `[0, 1.5, 5]` and looks along -Z, at the front of a model
     * at the origin, with +X on the left.
     * `scene.camera.set(Camera, { fovY: 40 })` sets its lens, and `OrbitControls` moves it with the pointer.
     * In a game (`EngineOptions.project`) it is the camera of the game's scene, and a read throws while the scene has none.
     *
     * `scene.camera = shot` cuts to another entity with a `Camera`: no camera that you make or load draws before that. It
     * switches `shot` on, and `shot.enabled = false` goes back to the camera before it. A `Camera` with a higher
     * `priority` keeps the picture: the write throws then, names that camera, and changes nothing.
     */
    get camera(): Entity;
    set camera(camera: Entity);
    readonly sun: SunView;
    /** A scene has one sky. Change this one, and make no second `SkyEnvironment`. */
    readonly sky: SkyView;
    /**
     * The entity with the effects of the whole picture: each effect is a component of it. The look has the clouds, the
     * haze, the glow, the contact shade and the color. `scene.effects.set(VolumetricClouds, { enabled: false })` switches
     * one of them off, and `scene.effects.set(VignetteEffect, { intensity: 0.4 })` adds one.
     */
    readonly effects: Entity;
    /**
     * The color behind the scene: `scene.background = 'white'`, any color that `material.baseColor` takes, or `null` for the
     * sky, which is there at the start. The sun and the sky go on lighting the scene as before, so a white background is no
     * white light. The picture shows the color as it is: the exposure and the color of the picture do not change it, and a
     * glow shows on top of it.
     *
     * `'transparent'` shows the page behind the canvas, and so does a color with an alpha below 1 in part. Light without a
     * surface, such as a glow or a flame, then hides the page as much as it is bright.
     *
     * In place of `'TAA'` a scene with a background draws with `'MSAA'`, and with an alpha below 1 also in place of
     * `'FXAA'`, `'SMAA'` and `'TemporalFXAA'`.
     */
    get background(): ReadonlyColor | null;
    set background(color: ColorInput | null);
    /**
     * Gives the scene the light of a look, once: every value of the sun and the sky, and the look's effects on
     * `effects`. A value that the page set on them before is written over, `enabled = false` and `northHeading` too, and
     * an `ExposureAdjustmentEffect` is taken off `effects`; what the page sets afterward stays. The camera does not change.
     * Throws for a name that does not exist, and inside `query.forEachChunk`.
     *
     * `effects` without a `ShadowSettingsEffect` gets one with `maxShadowDistance` 0: the meshes of the scene set how far
     * the sun's shadows reach, up to 1,000 m from a camera among them. In a scene with terrain or water it is 200 m. A
     * distance above 0 is that distance, and `setLook` keeps it.
     */
    setLook(name: LookName): void;
    /**
     * Destroys all that the page made or loaded, for the next level or another product. The camera, the sun, the sky, the
     * effects, the look and the background stay, and so do the entities of an exported game. One of these below an entity
     * of the page keeps its place in the world and gets no parent. `scene.camera` goes back to the camera that the scene
     * starts with, which stands where the page left it. A `load` and a `createTerrain` that are still open reject with the
     * code `'Aborted'`. The materials of `createMaterial`, the controls and the callbacks belong to the page and stay, but
     * the controls of a camera that the page made end with it. A sound of `scene.playSound` goes on until its `stop()`.
     *
     * A model that nothing in the scene shows any more leaves the memory of the page and of the GPU after the next frame,
     * as after the `destroy()` of its last copy. Throws inside `query.forEachChunk` and in `engine.onBeforeRender`.
     */
    clear(): void;
    /**
     * The entities of the page that have every component in `read` and in `options.write`. The camera, the sun, the
     * sky, the effects and the wind that the library makes by itself are not among them: the page has those as
     * `scene.camera`, `scene.sun`, `scene.sky` and `scene.effects`. What is switched off is left out, unless
     * `options.includeDisabled` is true. A list of all lights for the page's own controls is
     * `[scene.sun.entity, ...scene.query([Light], { includeDisabled: true })]`.
     * `forEachChunk` walks a chunk at a time: one engine call per chunk of entities
     * rather than one per entity per field. Make the query once and run it every frame. A component in `write` is
     * written in place and the engine sees the write (a moved `Transform` moves the entity on
     * the next frame); a component in `read` is handed out as a copy. Every entity a walk visits
     * counts as changed in each `write` component, assigned or not, so list a component the page
     * only reads in `read`. Name each component once; at most 16 components. A component that the
     * engine writes, such as `WorldTransform`, is read only. With `Transform` in `write`, `forEachChunk`
     * leaves out an entity that has a `BoneSocket`: the socket writes its pose.
     */
    query(read: readonly ComponentType[], options?: QueryOptions): Query;
}

/** The sea that `scene.createSea` makes. It has no rotation, no scale and no parent. */
export interface SeaOptions {
    /** The name of the entity (default `'Sea'`). */
    name?: string;
    /** The height of the calm water in meters (default 0). */
    level?: number;
}

/** The shape of the land that `scene.createTerrain` makes. */
export type TerrainRelief =
    /** Level ground at height 0. */
    | 'Flat'
    /** Hills at every scale. */
    | 'Rolling'
    /** Soft ground with little fine relief. */
    | 'Smooth'
    /** Broken ground, with more of the fine relief. */
    | 'Rugged'
    /** One mountain, with its summit at the origin and valleys that lead down to the border. */
    | 'Mountain';

/** What covers the land: `'Temperate'` is grass, dirt, rock on steep ground and snow on high ground; `'Snow'` is snow and rock. */
export type TerrainSurface = 'Temperate' | 'Snow';

/**
 * The land that `scene.createTerrain` makes. The first call of an engine downloads what it makes and draws a terrain
 * with, and `onProgress` reports it; a later call downloads nothing.
 */
export interface TerrainOptions extends Transfer {
    /**
     * The length of each side in meters (default 2048). Above 8192 the land has no blades of grass, and its far ground
     * shows less detail.
     */
    size?: number;
    /**
     * The most that the land rises from its lowest ground, in meters. Without it the height suits the relief at each
     * size: hills where half of the ground is less steep than 13 degrees, and a `'Mountain'` of a quarter of `size`.
     */
    height?: number;
    /**
     * Picks the land, a whole number from 0 to 4294967295 (default 0). One seed gives the same land each time and on each
     * device. For another land at each visit: `Math.floor(Math.random() * 2 ** 32)`.
     */
    seed?: number;
    /** `'Rolling'` by default. */
    relief?: TerrainRelief;
    /** `'Temperate'` by default. */
    surface?: TerrainSurface;
}

/** What `scene.query` takes beside the components that it reads. */
export interface QueryOptions {
    /** The components that the page writes. */
    write?: readonly WritableComponentType[];
    /** True gives the entities that `enabled = false` switches off too, and those below them. Default false. */
    includeDisabled?: boolean;
}

/**
 * A query over the entities that have a set of components (`scene.query`). `for (const entity of scene.query([Light]))`
 * walks them one by one: the entities of the start of the loop, less those that are gone by their turn, so the loop can
 * create and destroy. `forEachChunk` is for thousands of them in each frame.
 */
export interface Query extends Iterable<Entity> {
    /**
     * Calls `visit` once for each chunk of entities the query matches. While it runs the world
     * holds still: creating or destroying entities, adding or removing components, reparenting
     * and `engine` frames are refused with an error; make them after `forEachChunk` returns. The chunk ends with the
     * callback, so an `async` function throws.
     */
    forEachChunk(visit: (chunk: QueryChunk) => void): void;
}

/** Up to a chunk of the entities a query matches, as `forEachChunk` hands them to its callback. */
export interface QueryChunk {
    /** How many entities the chunk holds. */
    readonly count: number;
    /** The chunk's entity at `index` (0 to `count - 1`). */
    entity(index: number): Entity;
    /**
     * The field `field` of `component` for every entity in the chunk, as 32-bit floats: element
     * `k` of entity `i` is `values[offset + i * stride + k]`. For a component the query writes,
     * `values` is the engine's own memory, and assigning to it changes the entities. For a
     * component it reads, `values` is a copy. An assignment is a plain memory write, so it does not
     * check the range of the field as `entity.set` does. Valid until the callback returns or calls into the
     * engine. The engine must hold the field as floats: a number, a vector, a rotation, a color or a matrix (a
     * Transform's `basis` is column-major). A Transform's `position` is read with `doubles`, and an error says so for
     * each such field.
     */
    floats<T extends object>(component: ComponentType<T>, field: Extract<keyof T, string>): FloatColumn;
    /**
     * The field `field` of `component` for every entity in the chunk, as 64-bit floats, laid out
     * and valid as `floats` gives them. The engine must hold the field as doubles, such as a Transform's `position`,
     * which is x, y and z. The values keep their full precision.
     */
    doubles<T extends object>(component: ComponentType<T>, field: Extract<keyof T, string>): DoubleColumn;
}

/** Floats strided across a chunk's entities (`QueryChunk.floats`). */
export interface FloatColumn {
    readonly values: Float32Array;
    /** The index of entity 0's first element. */
    readonly offset: number;
    /** Elements from one entity's field to the next's. */
    readonly stride: number;
}

/** Doubles strided across a chunk's entities (`QueryChunk.doubles`). */
export interface DoubleColumn {
    readonly values: Float64Array;
    /** The index of entity 0's first element. */
    readonly offset: number;
    /** Elements from one entity's field to the next's. */
    readonly stride: number;
}

/**
 * Whether the engine uses threads. `'Auto'` (the default): it does on a page that can have them,
 * a cross-origin isolated one (COOP/COEP headers or the service worker shim), whose
 * Content-Security-Policy, if it has one, lets a worker start (`worker-src blob:`). `'Off'`: it
 * never does. With `logLevel: 'Info'` the console says which one runs, and why.
 */
export type ThreadsOption = 'Auto' | 'Off';

/** What the engine writes to the browser's console: see `EngineOptions.logLevel`. */
export type LogLevelName = 'Error' | 'Warning' | 'Info';

/** The name of a starting light: `'Afternoon'` is a low sun late in the day. */
export type LookName = 'Afternoon';

export interface ScreenshotOptions {
    /** The kind of the file (default `'image/png'`). A JPEG has no transparency: use another for a transparent background. */
    type?: 'image/png' | 'image/jpeg' | 'image/webp';
    /** How much of the picture a JPEG or a WebP keeps, from 0 to 1. The browser chooses it when you give none. */
    quality?: number;
}

export interface EngineOptions {
    /**
     * The canvas the engine draws into; one canvas has one engine. The page sizes it
     * as it sizes an image: with CSS, and with its `width` and `height` attributes where no CSS
     * does, so `max-width: 100%; height: auto` keeps the shape that the attributes give. The
     * engine tracks that size, and the drawing buffer is that size times devicePixelRatio, lowered
     * to fit `maxDrawingBufferPixels`. A new size comes with a frame, so it can wait for `engine.run()`.
     * While the canvas has no size (`display: none`, or not in the document) the frames stop; they go
     * on when it has one.
     */
    canvas: HTMLCanvasElement;
    /**
     * Opens a game that the editor exported for the web: the address of its folder, relative to the page, such as
     * `'./game/'`. The game runs on the engine files of its own export, with its own first scene, camera and light;
     * `look` and `coreUrl` are refused beside it. The promise resolves when the first scene is in the world, so
     * `engine.scene.find('Boss')` works on the next line, and rejects when that scene does not load. A game can change
     * its scene: read `scene.camera`, `scene.sun`, `scene.sky` and `scene.effects` where you use them.
     *
     * The engine of the game must answer the calls of this library. The code `'VersionMismatch'` says that it does not, and
     * the message says what helps. A site that was just updated can give it to a visitor for a moment: "This game was
     * updated. Load the page again."
     */
    project?: string | URL;
    /**
     * Under which name the browser keeps the saves of the game (`project`), beside the game itself: `'anna'` for an account
     * of your site, or for the second place of one game on a page. Leave it out, and the game has one set of saves in this
     * browser. `false` keeps nothing: what the game saves is gone with its engine. `engine.savesState` tells whether the
     * browser keeps them.
     */
    saves?: string | false;
    /**
     * Whether the canvas is the whole page, as for a game: it then takes the wheel, Tab, and the keys that scroll a page
     * (the space bar, the arrow keys, Page Up, Page Down, Home and End), but no key that goes into a field of the page.
     * `false` by default: the browser keeps them, to scroll the page and to move the focus. A game that asks for the mouse
     * pointer gets it at a click, and one whose window mode is a full screen one takes the screen at a press of the visitor.
     * `engine.dispose()` gives both back.
     */
    ownsPage?: boolean;
    /**
     * Ends the engine when it aborts, at any time: during the start, or later, as
     * `engine.dispose()` does. The start, each open load and each later call then give the code
     * `'Aborted'`, but `engine.dispose()` does not: await it to know when the memory is free. A component that
     * comes and goes aborts the signal in its cleanup, and may start a new engine on the same canvas at once.
     */
    signal?: AbortSignal;
    /**
     * Called once when the running engine fails, for example when the GPU was lost or the memory
     * ran out: the frames have stopped and the open loads reject. The console has the same text. To go on, call
     * `engine.dispose()`, here or later, and `Engine.create` again. An error that a call of the page causes is
     * thrown by that call, and a start that fails rejects; neither comes here. An engine that stops
     * inside a call of the page does both: the call throws the error, and it comes here.
     *
     * It also tells of the end of a game (`project`) that ended itself, with the code `'GameEnded'`:
     *
     * ```js
     * onError(error) {
     *     void engine.dispose();
     *     if (error.code === 'GameEnded') showMenu(); else showMessage(error.message);
     * }
     * ```
     */
    onError?: (error: OpenEngineError) => void;
    /**
     * What the engine writes to the browser's console. `'Warning'` (the default): what is wrong on the page, mostly
     * with what repairs it, and nothing while nothing is wrong. `'Error'`: only what fails. `'Info'`: also what the
     * engine did, for a report of a fault, and the information lines of a game's own code (`project`).
     * `engine.describe()` and `onError` tell the same with each of them.
     */
    logLevel?: LogLevelName;
    threads?: ThreadsOption;
    /**
     * The most pixels the canvas's drawing buffer may hold; the engine lowers the pixel ratio
     * it draws at to fit. A phone draws a full-screen canvas at a devicePixelRatio near 3, which
     * is several megapixels its GPU cannot afford. Default: 650,000 on a phone or tablet
     * (navigator.userAgentData.mobile, an Android or iOS user agent string, or an iPad) and
     * 4,000,000 elsewhere. An exported game (`project`) has 1,000,000 on a phone or tablet and no
     * limit elsewhere: its project says how sharp its scene is, and its interface needs the pixels.
     * No default goes below one pixel for each CSS pixel. A number of your own has no such bound:
     * it can give fewer pixels than the CSS size has. `Infinity` draws at the full devicePixelRatio
     * everywhere. It counts all pixels, the width times the height, so a number below 10,000 is
     * refused: that is a pixel ratio or a width. For half the width and half the height use
     * `renderScale` of the `Camera`. The engine draws with fewer pixels when the GPU has no memory
     * for these.
     */
    maxDrawingBufferPixels?: number;
    /** The light the page opens on (`scene.setLook`); `'Afternoon'` by default. A name that does not exist is refused. */
    look?: LookName;
    /**
     * The folder with the package's `openengine-*` files, relative to the page. Leave it out: the
     * library finds the files beside itself, and Vite, webpack 5 and Next.js copy them with it. It is for
     * a bundler that does not (esbuild), and for files on a server of their own.
     */
    coreUrl?: string | URL;
    /**
     * Reports the engine's download while `Engine.create` runs: all of its files together, with
     * their total from the first report on. After the last report, where `loaded` equals `total`,
     * the engine starts, which can take seconds: show "Starting the engine…" in place of the bar
     * until `Engine.create` resolves.
     */
    onProgress?: (progress: LoadProgress) => void;
}

/**
 * A download's progress in bytes: network bytes when the server sends Content-Length (a file
 * it compresses counts its compressed size), otherwise the file's decompressed bytes.
 * `loaded / total` is the fraction done either way; show it as a percentage, since the bytes
 * are not always the network's. `total` is never 0: the first report waits until the size is
 * known. For a `.gltf` that is when the server has answered for each file that it names. The size
 * of a color table that the server compresses, and of such a picture of a `.gltf`, is known when
 * it has arrived. `loaded` never decreases, and only the last report, which comes when the whole
 * download is there, has `loaded` equal to `total`.
 */
export interface LoadProgress {
    loaded: number;
    total: number;
}

/** What a call that downloads takes. */
export interface Transfer {
    /**
     * Reports the download. A call that starts none reports nothing: a URL that is loaded already, or that another call
     * loads.
     */
    onProgress?: (progress: LoadProgress) => void;
    /**
     * Ends the call when it aborts before the promise settled: the download stops, the scene gets nothing, and the promise
     * rejects with the code `'Aborted'`. After that it changes nothing.
     */
    signal?: AbortSignal;
}

export interface LoadOptions extends Place, Transfer {
    /**
     * Multiplies the brightness of the model's emissive materials, 0 or more (default 1: as the
     * file gives it). The materials belong to the URL, so every copy of the model shows the
     * strength of its latest load.
     */
    emissiveStrength?: number;
    /**
     * The point of the model that comes to `position`: the origin of its file (`'Origin'`, the default), the middle of the
     * bottom of its box (`'Bottom'`, to stand it on a floor) or the middle of the box (`'Center'`). The box has its sides
     * along the axes of `parent`, or of the world without one, with the `rotation` and the `scale` of the load. `model.position` is where the origin then is, so it can differ from
     * the numbers given. A file that draws nothing has no box, and a load of it with another anchor than `'Origin'` fails.
     */
    anchor?: 'Origin' | 'Bottom' | 'Center';
}

/**
 * A key by its place on the keyboard, as the browser's KeyboardEvent.code names it: `'KeyW'` is the key at the place of the W
 * of an American keyboard. A saved `event.code` fits too, so a wrong name compiles, and the console tells it.
 */
export type KeyName =
    | 'KeyA' | 'KeyB' | 'KeyC' | 'KeyD' | 'KeyE' | 'KeyF' | 'KeyG' | 'KeyH' | 'KeyI' | 'KeyJ' | 'KeyK' | 'KeyL' | 'KeyM'
    | 'KeyN' | 'KeyO' | 'KeyP' | 'KeyQ' | 'KeyR' | 'KeyS' | 'KeyT' | 'KeyU' | 'KeyV' | 'KeyW' | 'KeyX' | 'KeyY' | 'KeyZ'
    | 'Digit0' | 'Digit1' | 'Digit2' | 'Digit3' | 'Digit4' | 'Digit5' | 'Digit6' | 'Digit7' | 'Digit8' | 'Digit9'
    | 'F1' | 'F2' | 'F3' | 'F4' | 'F5' | 'F6' | 'F7' | 'F8' | 'F9' | 'F10' | 'F11' | 'F12'
    | 'ArrowUp' | 'ArrowDown' | 'ArrowLeft' | 'ArrowRight' | 'Space' | 'Enter' | 'Escape' | 'Tab' | 'Backspace' | 'Delete' | 'Insert'
    | 'Home' | 'End' | 'PageUp' | 'PageDown' | 'PrintScreen' | 'Pause'
    | 'ShiftLeft' | 'ShiftRight' | 'ControlLeft' | 'ControlRight' | 'AltLeft' | 'AltRight' | 'MetaLeft' | 'MetaRight'
    | 'CapsLock' | 'NumLock' | 'ScrollLock' | 'Backquote' | 'Minus' | 'Equal' | 'BracketLeft' | 'BracketRight' | 'Backslash'
    | 'IntlBackslash' | 'Semicolon' | 'Quote' | 'Comma' | 'Period' | 'Slash'
    | 'Numpad0' | 'Numpad1' | 'Numpad2' | 'Numpad3' | 'Numpad4' | 'Numpad5' | 'Numpad6' | 'Numpad7' | 'Numpad8' | 'Numpad9'
    | 'NumpadAdd' | 'NumpadSubtract' | 'NumpadMultiply' | 'NumpadDivide' | 'NumpadDecimal' | 'NumpadEnter' | 'NumpadEqual'
    | (string & {});

export type MouseButton = 'Left' | 'Right' | 'Middle';

/**
 * The keys and the mouse, as the engine hears them. Read them in `engine.onFrame`:
 *
 *     engine.onFrame((dt) => {
 *         const step = engine.input.moveSeenFrom(engine.scene.camera);
 *         hero.position.x += 3 * dt * step.x;
 *         hero.position.z += 3 * dt * step.z;
 *         if (engine.input.wasKeyPressed('Space')) jump();
 *     });
 *
 * A press, a release, a movement and a turn of the wheel count in one frame. After `engine.stop()` there is none of them, and
 * of what the visitor did in that time the next frame has only the release of a key that was down. A key that goes into a field
 * of the page is the page's. With two engines on a page the keys go to the one whose canvas was pressed last or has the focus.
 *
 * `move` and the three of the mouse change with the frame: `{ ...input.mousePosition }` keeps a place.
 *
 * Without `ownsPage`, the page keeps the browser's own actions, such as the scroll of the arrow keys, Space and the wheel. To
 * stop them, use a listener on the canvas that calls `event.preventDefault()`, and for a finger `touchAction = 'none'` in the
 * style of the canvas.
 */
export interface Input {
    /** Whether the key is down, also in a shortcut such as Ctrl+S. A key that the engine does not know gives false and one line in the console. */
    isKeyDown(key: KeyName): boolean;
    /** Whether the key went down since the last frame. A tap that is shorter than a frame is here too, when `isKeyDown` is false again. */
    wasKeyPressed(key: KeyName): boolean;
    /** Whether the key went up since the last frame. */
    wasKeyReleased(key: KeyName): boolean;
    /**
     * W A S D and the arrow keys as a direction: `x` to the right and `y` ahead. Its length is at most 1, so the way over a corner
     * is no faster. It is a speed: multiply it by `dt`. It is 0 while Ctrl, Alt or Cmd is down, because a letter is a shortcut then.
     */
    readonly move: Readonly<{ x: number; y: number }>;
    /**
     * `move` over the ground of the world as `camera` looks: ahead is away from the viewer. Only the heading of the camera
     * counts, so a look down makes the way no shorter. For the heading of a hero that walks this way, in degrees:
     * `Math.atan2(step.x, step.z) * 180 / Math.PI`. Each call gives a new object.
     */
    moveSeenFrom(camera: Entity): { x: number; z: number };
    /** Where the mouse is, or the first finger; no other finger counts. `scene.pick(input.mousePosition)` finds what is there. */
    readonly mousePosition: ScreenPoint;
    /**
     * How far the mouse moved since the last frame, in CSS pixels: `x` to the right and `y` down. It is a way: do not multiply it
     * by `dt`. A look adds a part of both to the camera, in degrees: `camera.rotation.y += 0.1 * x` and `camera.rotation.x += 0.1 * y`.
     * It goes on while the page has the pointer locked (`canvas.requestPointerLock()`).
     */
    readonly mouseDelta: Readonly<{ x: number; y: number }>;
    /**
     * How far the wheel turned since the last frame, in notches: `y` above 0 away from the visitor, and `x` above 0 to the
     * right, both the other way round where the visitor's system scrolls naturally. A trackpad gives parts of a notch in many
     * frames, so move by the amount and do not count the turns. It is a way: do not multiply it by `dt`.
     */
    readonly mouseScroll: Readonly<{ x: number; y: number }>;
    /** Whether the button is down. A finger on the canvas is the left button. */
    isMouseButtonDown(button: MouseButton): boolean;
    /** Whether the button went down since the last frame. */
    wasMouseButtonPressed(button: MouseButton): boolean;
    /**
     * Whether the button went up since the last frame. It is also true when the browser takes the finger to scroll or zoom
     * the page (its `pointercancel`): `mousePosition.inView` is false then. For a tap, ask both.
     */
    wasMouseButtonReleased(button: MouseButton): boolean;
}

/** The running engine. */
export interface Engine {
    readonly scene: Scene;
    /** The keys and the mouse. */
    readonly input: Input;
    /**
     * Starts the frames: one for each animation frame while the tab is visible, as many as the
     * browser allows while it is hidden (about one a second in Chrome), none while the canvas has no
     * size. The first picture comes when all that the scene has can be drawn, and `onFrame` runs before it: start an
     * intro after `await engine.whenReady()`. Throws after a failure (`EngineOptions.onError`).
     */
    run(): void;
    /** Stops the frames, the page's `onFrame` and the sound; `run` goes on, and a sound goes on where it stopped. */
    stop(): void;
    /**
     * Calls `callback` once per frame, before the controls of the camera and the engine's systems run. Both times are in seconds,
     * and 0 in the first frame after a stop. `dt` is the step for what the page moves: at most 0.25, so nothing jumps after a
     * slow frame or in a hidden tab. `realDt` is the time that passed, for a clock. An error that `callback` throws goes to
     * the console once, also when each frame throws it, and the frames go on: `describe()` says how often it came. The engine
     * waits for no promise, so an async callback runs outside the frame after its first `await`: load before `run`. Returns
     * a function that unsubscribes.
     */
    onFrame(callback: (dt: number, realDt: number) => void): () => void;
    /**
     * Calls `callback` once per frame after all that moves: the `onFrame` callbacks, the controls of the camera, the animations and
     * the engine's systems. The picture is next, so a read here says where a thing stands in it: the place for a label of
     * `scene.project`. The callback only reads the scene. A change of it throws and belongs in `onFrame`. The arguments, the
     * errors and the returned function are as those of `onFrame`.
     */
    onBeforeRender(callback: (dt: number, realDt: number) => void): () => void;
    /**
     * Resolves when the picture is complete: nothing that the page set or asked for still loads, compiles or uploads, and
     * the frame shows it, a new hour with its light on the objects. It is the moment to take a cover off the canvas:
     *
     *     await engine.scene.load('robot.glb');
     *     engine.run();
     *     await engine.whenReady();
     *     cover.remove();
     *
     * Before `run` the canvas shows nothing yet. The scene is loaded and its programs are ready then: the next picture shows it
     * whole.
     *
     *     await engine.whenReady();
     *     cover.remove();
     *     engine.run();
     *
     * A game of `project` plays only after `run`. A call after `run` and before the first picture of the game resolves when the
     * game shows that picture: its world, its menu, or its own loading screen. A game whose first scene only loads the next one
     * has nothing to show before, so call `run` first:
     *
     *     const engine = await Engine.create({ canvas, project: './game/' });
     *     engine.run();
     *     await engine.whenReady();
     *     cover.remove();
     *
     * Each call waits anew, so a page can use it again after a change of the scene. When nothing of the picture moves for 60
     * seconds, it resolves as well and a warning in the console names what is still open. Rejects when the engine ends or fails.
     */
    whenReady(): Promise<void>;
    /**
     * The scene as a picture, in the size of the drawing buffer. The page's own HTML over the canvas is not in it.
     *
     *     const picture = await engine.screenshot();
     *     link.href = URL.createObjectURL(picture);
     *     link.download = 'robot.png';
     *
     * It is the first frame that shows all that the page set before the call: a new background or a new material can need a
     * program first, and a model or a `baseColorTexture` can still be on its way. So it takes some frames, and what moves
     * goes on in them. Directly after a jump of `scene.sky.timeOfDay` from day to night the picture is too dark: let the
     * engine run for ten seconds before the call, so that the camera has adapted.
     * A browser that cannot write `type` writes a PNG, and `picture.type` says so. Rejects with the code `CallOrder` when
     * no frame comes: the engine does not run, or the canvas has no size. Rejects with `Engine` when the engine's work
     * for the picture does not go on for 10 seconds, and names that work.
     */
    screenshot(options?: ScreenshotOptions): Promise<Blob>;
    /**
     * What is on the page, in plain text for a person or an agent: `console.log(engine.describe())`. First the errors of
     * the page, then whether the engine draws, the camera of the picture, the light in numbers, the terrain with its size and
     * how high the camera is over its ground, the height of the sea, and each object with its size, its place, and where it
     * stands in the picture or why it does not show. A model and a terrain that still load come last. It answers at once
     * and changes nothing. A loaded model is one object with all its parts, and what the page puts below it is another one.
     * It has 20 lines for objects: copies and what stands below one entity get one line when there are more. Of more than
     * 200 objects it reads the nearest 200.
     *
     *     No errors.
     *     Running, 240 frames drawn, canvas 1280 x 720.
     *     Camera at [0, 1.5, 6], looks toward [0, 0.5, 0].
     *     Sun on, 100000 lux, 16.5 h, 17 degrees high. Sky on. Exposure: Auto. No lamp.
     *     'car' (car.glb): 1.9 m along x, 1.4 m tall, 4.9 m along z. Stands from y 0 to 1.4 at [0, 0, 0]. In view, 337 x 245 pixels, 3.55 m away, seen from its front.
     *
     * It is for looking, and not for each frame. The words can change in each release: a page that needs a value reads
     * `entity.bounds`, `scene.project` or `error.code`. It says where an object stands in the picture from the first frame
     * on. An exposure that the page set gets its distance from what the sun and the sky ask for, and the line that follows
     * them; a night can be dark on purpose. The light is that of the picture: after a change write `await engine.whenReady()`
     * first, or the text says that the light is not measured yet.
     *
     * In the errors are those of the library's calls that end later, such as
     * `scene.load`, also when the page caught them, and each error that the page did not catch. An error that the page
     * caught around a call that answers at once is not in it, and neither is one from before the engine. Throws inside
     * `query.forEachChunk` and after `dispose()`.
     */
    describe(): string;
    /**
     * Whether the browser keeps the saves of the game (`project`); null on a page without a game.
     *
     * - `'Kept'`: what the game saves is there at the next visit, in this browser and on this site.
     * - `'Refused'`: the browser keeps nothing, for example because cookies are blocked: the saves end with the page. Or
     *   it did not give the saves at the start: the save calls of the game then fail, and a reload of the page can help.
     *   Or it did not take the last save, for another reason than its room: the saves before it are whole, and the next
     *   one tries again.
     * - `'Full'`: there was no room for the last save. The saves before it are whole, and the next one tries again.
     * - `'Off'`: the page gave `saves: false`.
     *
     * Nobody reads the console of a player, so tell them yourself:
     *
     *     if (engine.savesState === 'Refused') showMessage('This browser does not keep your progress.');
     */
    readonly savesState: 'Kept' | 'Refused' | 'Full' | 'Off' | null;
    /**
     * Ends the engine: its frames, GPU device, worker threads, memory and page listeners. The
     * canvas gets the size back that the page gave it, and can have a new engine. Resolves when
     * all of it is gone and the last save of a game is with the browser. The open loads reject
     * and every handle throws from the moment it is called.
     * A second call gives the same promise, also after the page aborted `signal`.
     */
    dispose(): Promise<void>;
}

/**
 * Whether this browser and this GPU can run the engine. `reason` is a sentence for the visitor that says why not, and
 * what helps; `code` is for a page that writes its own. `'CallOrder'`: a server that renders the page asked.
 */
export type SupportReport =
    | { readonly supported: true; readonly code?: undefined; readonly reason?: undefined }
    | { readonly supported: false; readonly code: 'NoWebGPU' | 'UnsupportedGpu' | 'CallOrder'; readonly reason: string };

export declare const Engine: {
    /**
     * Loads the engine module, brings up WebGPU on the canvas and creates a world with a
     * camera and the light of `options.look`. Rejects with one sentence that says the cause and
     * the fix: without WebGPU or a GPU for it (the download then stops), on a canvas that has an
     * engine already, when `options.signal` aborts, and when the library and the engine module
     * come from different releases.
     */
    create(options: EngineOptions): Promise<Engine>;
    /**
     * Whether `Engine.create` can draw on this page, without a download: for a page that shows a
     * text or a still picture instead. It asks for WebGPU, a GPU, and the feature and the number of
     * textures that the engine needs. The answer is an object: read its `supported`.
     * `Engine.create` can still fail, for example without a network: catch its error too.
     */
    checkSupport(): Promise<SupportReport>;
};

/** Where the camera stands to show an entity (`controls.frame`). */
export interface FrameOptions {
    /** The side that it shows, in degrees around the entity as it stands: 0, the default, is its front (+Z), and 90 its +X side. */
    heading?: number;
    /** Degrees above the entity, 15 by default: 0 is level with it, and 90 looks straight down. */
    elevation?: number;
    /** The time that the camera takes to get there; 0, the default, is at once. */
    seconds?: number;
}

/**
 * Orbit, zoom and pan of a camera around a target. `target`, `distance`, `heading` and `elevation` say where the camera
 * goes, and the controls write its position and rotation in every frame, after the page's `onFrame` callbacks. A drag and
 * a move of `frame` change the four at once too, and the camera follows on a smooth way. A page that writes the position of
 * the camera puts it there, and the controls go on from that place. The camera always looks at `target`. A camera below a
 * parent counts in the space of its parent. While another camera draws, the controls wait: the pointer is for the one in
 * the picture.
 *
 * The camera stays 0.5 m over the land of the scene: where `elevation` and `distance` would put it into a hill, it stands on
 * the hill, and the two keep their values. Below a parent it can go into the land.
 */
export declare class OrbitControls {
    /**
     * Orbits `camera` with the pointer on the canvas: left drag rotates, right drag or shift-drag pans, the wheel zooms. One
     * finger rotates, and two fingers pan and pinch to zoom. The click that ends a drag does not reach the page's listeners.
     * Starts from the camera's current position, orbiting the origin. `element` gets the pointer in place of the canvas:
     * give the element that holds the canvas and the labels over it. A camera has one set of controls: a second one throws
     * until `dispose()` ends the first.
     */
    constructor(camera: Entity, element?: HTMLElement);
    /**
     * Shows the whole of an entity with all that is below it, from its front or as `view` says, at a distance where it stays
     * in the picture while the camera goes around. With `seconds` the camera moves there until a drag, the wheel or a pinch
     * ends the move, and `controls.frame(model, { seconds: 1 }).distance *= 1.5` ends farther back. Throws for one that draws nothing.
     */
    frame(target: Entity, view?: FrameOptions): this;
    /**
     * True by default. While it is false the controls write no camera and leave the pointer, the wheel and the fingers to the
     * page, which can move and turn the camera then. When it is true again they go on from where the camera stands and look at
     * `target` again, or go to what the page gave `frame` and the members meanwhile.
     */
    enabled: boolean;
    /** The point the camera orbits and looks at. `controls.target = cube.position` copies the three numbers. */
    get target(): Vector3View;
    set target(point: PointInput);
    /**
     * Meters from the target, above 0. For a camera with `perspective: false` it sets the height of the picture: the controls
     * write `orthographicSize` too, with the height that a camera with the same `fovY` sees at this distance.
     */
    distance: number;
    /**
     * The side of the target where the camera stands, in degrees: 0 on its +Z side, 90 on its +X side. It goes on past 360,
     * so a page can add to it for ever. `autoRotate` does that until the visitor drags.
     */
    heading: number;
    /** Degrees above the target: 0 is level with it, 90 looks straight down, and below 0 the camera looks up at it. */
    elevation: number;
    /** Meters; 0, no limit, by default. */
    minDistance: number;
    /** Meters; `Infinity`, no limit, by default. Below `minDistance` it does not count, and the console says so. */
    maxDistance: number;
    /** Degrees; -90 by default. 0 keeps the camera from looking up from below a floor. */
    minElevation: number;
    /** Degrees; 90 by default. Below `minElevation` it does not count, and the console says so. */
    maxElevation: number;
    /** Left drag and one finger turn the camera around the target. True by default, like the two below. */
    enableRotate: boolean;
    /**
     * The wheel and a pinch zoom. While it is false (or `zoomSpeed` is 0) they are the page's: the wheel scrolls it, and so
     * does a swipe up or down on the canvas; a swipe to the side still turns the camera.
     */
    enableZoom: boolean;
    /** Right drag, shift-drag and two fingers move the target. While it is false, a right click opens the browser's menu. */
    enablePan: boolean;
    /** Lets the camera follow a drag, the wheel and a pinch on a smooth way; on by default. */
    enableDamping: boolean;
    /** The part of that way that the camera goes in 1/60 s, above 0 and up to 1; 0.1 by default. */
    dampingFactor: number;
    /** 1 by default, like the two below. 0 switches the gesture off, and a number below 0 turns it around. */
    rotateSpeed: number;
    zoomSpeed: number;
    panSpeed: number;
    /**
     * Degrees per second that the camera goes around the target by itself; 0, off, by default, and below 0 the other way.
     * A drag of the visitor that turns or moves the camera sets it to 0; the wheel does not.
     */
    autoRotate: number;
    /**
     * Writes the camera's position and rotation now. The engine does it in every frame, also for a page that holds the world
     * still, so a page needs this call only to have the camera in its new place before the next frame. A page that gives the
     * seconds that passed takes the time of the frame over from the engine: `controls.update(dt)` in `engine.onFrame` moves
     * the camera as fast as no call, and `controls.update(dt / 2)` half as fast.
     */
    update(dt?: number): void;
    /** Gives the pointer, the wheel and the camera back to the page. A later write or call throws. `engine.dispose()` calls it too. */
    dispose(): void;
}

/** Where the camera of `FollowControls` stands. Without them the size of the target gives a distance and a height that show it with room around it. */
export interface FollowOptions {
    /** Meters behind the middle of the target, along the ground. */
    distance?: number;
    /** Meters above the place of the target. */
    height?: number;
}

/**
 * Flight through a scene. The keys W, A, S and D fly along the look and to the sides, E goes up and Q down, and Shift is the
 * boost. A drag turns the camera, and the wheel flies ahead and back. One finger turns the camera, and two fingers fly: a
 * pinch ahead and back, a swipe to the sides and up and down. The controls go on from the place and the rotation that the
 * camera has, so a page can write both. With a `speed` of 0 a drag only looks around, for a page that moves the camera itself,
 * such as a walk with `engine.input.moveSeenFrom(camera)`. A camera below a parent counts in the space of its parent. While
 * another camera draws, the controls wait: the pointer and the keys are for the one in the picture.
 */
export declare class FlyControls {
    /**
     * Flies `camera` with the keys of the page and the pointer on the canvas. A key that goes into a field of the page is the
     * page's. `element` gets the pointer in place of the canvas: give the element that holds the canvas and the labels over
     * it. A camera has one set of controls: a second one throws until `dispose()` ends the first.
     */
    constructor(camera: Entity, element?: HTMLElement);
    /** True by default. While it is false the controls write no camera and leave the pointer and the keys to the page. What is left of a pan, the wheel or a pinch ends with it. */
    enabled: boolean;
    /** Meters a second; 20 by default. 0 leaves the camera at its place, and the wheel to the page. */
    speed: number;
    /** The factor of the speed while Shift is down; 5 by default. */
    boost: number;
    /** 1 by default, where a drag over the height of the canvas turns the camera by 180 degrees. 0 is off, and below 0 it turns the other way. */
    lookSpeed: number;
    /**
     * Moves the camera now. The engine does it in every frame, after the page's `onFrame` callbacks. A page that gives the
     * seconds that passed takes the time of the frame over from the engine: after `controls.update(dt)` in `engine.onFrame`
     * the camera has its place for this frame.
     */
    update(dt?: number): void;
    /** Gives the pointer, the keys and the camera back to the page. A later write or call throws. `engine.dispose()` calls it too. */
    dispose(): void;
}

/**
 * A camera that stays behind an entity which steers, such as a car, and looks at the middle of it. A character that walks where
 * the camera looks needs `OrbitControls`. The controls write the position and the rotation in every frame, after the page's
 * `onFrame` callbacks. When the target turns, the camera swings behind it on a smooth way. A page that writes the position of
 * the camera puts it there, and it goes back behind the target from that place. The controls go on while another camera draws,
 * so a cut to this one shows the target at once.
 *
 * The camera stays 0.5 m over the land of the scene while the middle of the target is over it, and does not go around what
 * stands between them. Below a parent it counts in the space of the parent, and can go into the land. For a camera without
 * perspective the controls set its `orthographicSize` once, so that the picture has the target; a larger one shows more
 * around it.
 */
export declare class FollowControls {
    /**
     * Puts `camera` behind `target`, the side opposite to its +Z, in the next frame and at once. When the target is destroyed,
     * the camera stays where it is. A camera has one set of controls: a second one throws until `dispose()` ends the first.
     */
    constructor(camera: Entity, target: Entity, options?: FollowOptions);
    /** True by default. While it is false the camera is the page's. When it is true again the camera goes behind the target from where it stands. */
    enabled: boolean;
    /** Meters behind the middle of the target, along the ground. */
    distance: number;
    /** Meters above the place of the target. */
    height: number;
    /** Seconds in which the camera goes about two thirds of its way behind a target that turned; 0.25 by default, and 0 is no smoothing. */
    smoothing: number;
    /** As `update` of `FlyControls`. */
    update(dt?: number): void;
    /** Gives the camera back to the page. A later write or call throws. `engine.dispose()` calls it too. */
    dispose(): void;
}

/**
 * What went wrong, so a page can branch on it.
 *
 * For the visitor of the page:
 * - `'NoWebGPU'`: the browser has no WebGPU, or gives it only to a page over https.
 * - `'UnsupportedGpu'`: the browser has WebGPU and no GPU for it, or one that lacks a feature or the number of textures that
 *   the engine needs.
 * - `'LoadFailed'`: a file did not arrive or cannot be read: a model, a picture, a color table, a sound, or a file of the
 *   engine. Loading it again can help.
 * - `'DeviceLost'`: the browser took the GPU away from the running engine. End the engine and make a new one.
 * - `'OutOfMemory'`: the GPU or the engine has no memory left for something. When `onError` or `Engine.create` gives it, the
 *   engine ended: start it once more with a lower `maxDrawingBufferPixels` and smaller models. From a load or another call
 *   alone, the engine runs on without it.
 * - `'GameEnded'`: the exported game that the page opened ended itself, for example with its Quit button. Nothing failed.
 *   Call `engine.dispose()`, in which the systems of the game run their end, and show your page again. The next
 *   `Engine.create` starts the game anew.
 *
 * For the code of the page:
 * - `'InvalidArgument'`: a call or an assignment got a value that it does not take, or a name that does not exist.
 * - `'CallOrder'`: a call at a time when it cannot run: a second engine on one canvas, a change of the world inside
 *   `query.forEachChunk`, `Engine.create` on a server that renders the page,
 *   a read of `scene.camera` or `scene.sun` while the scene of a game has none.
 * - `'Destroyed'`: the entity is gone. `'Disposed'`: the page ended the engine or the material with `dispose()`.
 * - `'Aborted'`: the page aborted the `signal` of the call, or the one of `Engine.create`, which ends the start and later
 *   the engine. The error's `name` is `'AbortError'`, as the browser's own aborted calls have it.
 * - `'VersionMismatch'`: the library and the engine module are from different releases, or the engine of the exported game
 *   does not answer the calls of this library.
 * - `'Engine'`: each other failure inside the engine.
 */
export type OpenEngineErrorCode =
    | 'NoWebGPU' | 'UnsupportedGpu' | 'LoadFailed' | 'DeviceLost' | 'OutOfMemory' | 'GameEnded'
    | 'InvalidArgument' | 'CallOrder' | 'Destroyed' | 'Disposed' | 'Aborted' | 'VersionMismatch' | 'Engine';

/** Every error the library throws or rejects with. The message states the fix. */
export declare class OpenEngineError extends Error {
    private constructor();
    readonly code: OpenEngineErrorCode;
}
