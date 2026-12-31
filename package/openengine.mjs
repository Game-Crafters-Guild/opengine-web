// src/abi.ts
var kInvalidEntity = 0n;
var kNoVoice = 0n;
function entityText(id) {
  return `${id & 0xffffffffn}:${id >> 32n}`;
}
var kOk = 0;
var kDeviceLost = -2;
var kOutOfMemory = -3;
var kGameEnded = -4;
var kNoFileMaterial = 1;
var kNoDaylight = 2;
var kLightOnItsWay = 2;
var kInvalidAsset = 0;
var LogLevel = { Info: 2, Warning: 3, Error: 4 };
var EntrySceneState = { Loading: 0, InWorld: 1 };
var SceneEntity = { Camera: 0, Sun: 1, Sky: 2, Volume: 3 };
var AssetStatus = {
  Loading: 0,
  Ready: 1,
  Failed: 2,
  /** Failed, because the module has no memory for the file, or the GPU none for what it holds. */
  OutOfMemory: 3
};
var InputOffset = {
  /** Two float32: where the mouse is, in CSS pixels from the top left corner of the picture. */
  mouse: 0,
  /** Two float32: its way since the last frame. */
  mouseDelta: 8,
  /** Two float32: the notches that the wheel turned since the last frame, to the right and away from the visitor. */
  mouseScroll: 16,
  /** uint8: 1 while the mouse is on the picture. */
  inView: 24,
  /** The InputFlag bits of each mouse button, a uint8 by its number. */
  buttons: 25,
  /** The InputFlag bits of each key, a uint8 by the number of ge_input_key. */
  keys: 28
};
var InputFlag = { down: 1, pressed: 2, released: 4 };
var kSoundStartBytes = 40;
var SoundStartOffset = {
  /** Three float64, in meters: where the entity stands. */
  position: 0,
  /** Three float32. */
  volume: 24,
  pitch: 28,
  minDistance: 32,
  /** uint32: 1 for a loop. */
  loop: 36
};
var kScreenPointBytes = 12;
var ScreenPointOffset = {
  /** Two float32: CSS pixels from the top left corner of the canvas. */
  x: 0,
  y: 4,
  /** int32: 1 while the point is in the picture. */
  inView: 8
};
var kPickHitBytes = 56;
var PickHitOffset = {
  /** uint64: the part that the surface belongs to. */
  entity: 0,
  /** uint64: the entity that draws the mesh of the surface. */
  mesh: 8,
  /** Three float64, in meters. */
  point: 16,
  /** Three float32, of length 1. */
  normal: 40,
  /** float32: meters from the camera to the point. */
  distance: 52
};
var kReliefs = { Flat: 0, Rolling: 1, Smooth: 2, Rugged: 3, Mountain: 4 };
var kSurfaces = { Temperate: 0, Snow: 1 };
var kSceneLooks = { Afternoon: 0 };
var kButtons = { Left: 0, Right: 1, Middle: 2 };
var kAbiCalls = {
  ge_request_gpu: "Engine.create",
  ge_create: "Engine.create",
  ge_entry_scene_state: "Engine.create",
  ge_reflection_json: "Engine.create",
  ge_shutdown: "engine.dispose",
  ge_tick: "a frame",
  ge_update_world: "a load",
  ge_rest: "engine.stop",
  ge_resize: "the resize of the canvas",
  ge_is_phone_or_tablet: "Engine.create",
  ge_last_error: "a call",
  ge_last_script_error: "a call",
  ge_load_asset: "scene.load",
  ge_asset_status: "a load",
  ge_end_asset_load: "the end of a load",
  ge_load_color_table: "scene.loadColorTable",
  ge_color_table_guid: "scene.loadColorTable",
  ge_instantiate_model: "scene.load",
  ge_model_emissive_strength: "scene.load",
  ge_mount_content: "the load of an engine pack",
  ge_end_content_request: "the load of an engine pack",
  ge_ground_defaults: "scene.createTerrain",
  ge_ground_create_terrain: "scene.createTerrain",
  ge_ground_try_get_height: "scene.heightAt",
  ge_wind_sample_now: "scene.windAt",
  ge_sea_set_pictures: "scene.createSea",
  ge_scene_looks_apply: "scene.setLook",
  ge_sun_color: "scene.sun.color",
  ge_sky_set_sun_tint: "scene.sun.color",
  ge_sun_shadow_map_size: "scene.sun.shadowMapSize",
  ge_sun_set_shadow_map_size: "scene.sun.shadowMapSize",
  ge_scene_set_background: "scene.background",
  ge_frame_is_whole: "engine.screenshot",
  ge_game_has_shown_picture: "engine.whenReady",
  ge_light_meter: "engine.describe",
  ge_input_key: "engine.input",
  ge_input_frame: "engine.input",
  ge_scene_pick: "scene.pick",
  ge_scene_project: "scene.project",
  ge_scene_entity: "a read of the scene",
  ge_scene_set_camera: "scene.camera",
  ge_scene_clear: "scene.clear",
  ge_entity_create: "scene.create",
  ge_entity_mark_made: "the making of an entity",
  ge_entity_clone: "entity.clone",
  ge_entity_find: "find",
  ge_entity_destroy: "entity.destroy",
  ge_entity_bounds: "entity.bounds",
  ge_entity_own_box: "a read of an entity",
  ge_entity_children: "entity.children",
  ge_entity_descendants: "a walk of the entities below",
  ge_entity_surfaces: "entity.material",
  ge_entity_parent: "entity.parent",
  ge_entity_enabled: "entity.enabled",
  ge_entity_set_enabled: "entity.enabled",
  ge_entity_set_mesh: "scene.create",
  ge_entity_set_material: "entity.material",
  ge_component_has: "a read of an entity",
  ge_fields_get: "a read of an entity",
  ge_field_set: "a write of an entity",
  ge_light_write: "a write of an entity",
  ge_component_add: "adding a component",
  ge_light_add: "adding a component",
  ge_component_remove: "entity.remove",
  ge_material_create: "scene.createMaterial",
  ge_material_of_file: "entity.material",
  ge_material_name_of_file: "material.name",
  ge_material_copy_of_file: "material.set",
  ge_material_set: "material.set",
  ge_material_release: "material.dispose",
  ge_load_picture: "baseColorTexture",
  ge_material_set_texture: "baseColorTexture",
  ge_query_begin: "query.forEachChunk",
  ge_query_next_chunk: "query.forEachChunk",
  ge_query_end: "query.forEachChunk",
  ge_query_leave_out: "scene.setLook",
  ge_animation_clips: "entity.animation.clips",
  ge_animation_play: "entity.animation.play",
  ge_animation_pause: "entity.animation.pause",
  ge_animation_play_section: "entity.animation.playSection",
  ge_animation_resume: "entity.animation.resume",
  ge_animation_state: "entity.animation.time",
  ge_animation_set_time: "entity.animation.time",
  ge_load_sound: "playSound",
  ge_sound_play: "playSound",
  ge_sound_has_output: "engine.describe",
  ge_sound_set: "a write of a sound",
  ge_sound_is_playing: "sound.isPlaying",
  ge_sound_stop: "sound.stop"
};
var kCallsThatMoveEntities = [
  "ge_entity_create",
  "ge_entity_clone",
  "ge_entity_destroy",
  "ge_entity_parent",
  "ge_entity_set_enabled",
  "ge_component_add",
  "ge_light_add",
  "ge_component_remove",
  "ge_query_leave_out",
  "ge_ground_create_terrain",
  "ge_scene_clear",
  "ge_entity_mark_made"
];
var kCallsThatChangeTheScene = [
  ...kCallsThatMoveEntities,
  "ge_field_set",
  "ge_light_write",
  "ge_instantiate_model",
  "ge_model_emissive_strength",
  "ge_scene_looks_apply",
  "ge_sea_set_pictures",
  "ge_entity_set_mesh",
  "ge_entity_set_material",
  "ge_material_create",
  "ge_material_copy_of_file",
  "ge_material_set",
  "ge_material_set_texture",
  "ge_material_release",
  "ge_load_picture",
  "ge_animation_play",
  "ge_animation_play_section",
  "ge_animation_pause",
  "ge_animation_resume",
  "ge_animation_set_time",
  "ge_sky_set_sun_tint",
  "ge_sun_set_shadow_map_size",
  "ge_scene_set_background",
  "ge_scene_set_camera"
];

// src/errors.ts
var OpenEngineError = class extends Error {
  code;
  constructor(code, message, options) {
    super(message, options);
    this.name = code === "Aborted" ? "AbortError" : "OpenEngineError";
    this.code = code;
  }
};
function abortedError(what, signal) {
  return new OpenEngineError("Aborted", `${what}; a page that did so on purpose ignores this error.`, signal && { cause: signal.reason });
}
var clearedError = (call) => abortedError(`${call} ended because the page called scene.clear()`);
var kMemoryEnd = "Out of memory: ";
var startAgain = (call, how = "") => call === "Engine.create" ? `Call Engine.create${how} to start again.` : `Call engine.dispose(), then Engine.create${how}, to start again.`;
function gameEndedError(call) {
  return new OpenEngineError("GameEnded", `The game ended itself. ${startAgain(call)}`);
}
function endedError({ code, message }, call) {
  return new OpenEngineError(code, `${message} ${startAgain(call, code === "OutOfMemory" ? " with a lower maxDrawingBufferPixels or smaller pictures" : "")}`);
}
function stoppedError(call, reason, cause = reason) {
  const why = reason.replace(/\.$/, ""), again = startAgain(call);
  if (reason.startsWith(kMemoryEnd)) return new OpenEngineError("OutOfMemory", `The engine stopped in ${call}. ${why}. ${again}`, { cause });
  return new OpenEngineError("Engine", `The engine stopped on an internal error in ${call}: ${why}. ${again}`, { cause });
}
function asEngineError(error, call) {
  if (error instanceof OpenEngineError) return error;
  const reason = error instanceof Error ? error.message : String(error);
  return new OpenEngineError("Engine", `${call} failed: ${reason.replace(/\.$/, "")}.`, { cause: error });
}

// src/contract.ts
var kMostChanges = 1073741823;
var kWorkerStopped = "unwind";
var CallContract = class {
  /** What ended the engine: the signal that the page aborted, or engine.dispose(); null while the engine lives. */
  m_End = null;
  /** The error that ended the engine's frames and loads, or null: it takes engine.dispose() and a new engine to go on. */
  failure = null;
  /** The stop inside the module (a wasm trap, an abort), whose stack no later call may run on. */
  m_Trap = null;
  /** True while query.forEachChunk walks the world. */
  queryRunning = false;
  /** True while engine.onBeforeRender calls the page: the engine is done with the world of this frame, and the picture is next. */
  pictureIsNext = false;
  /** From a change of the scene by the page until the next frame: the engine measured its last frame before that change. */
  changedSinceFrame = false;
  /** Counts the calls that can have changed the world, and the end of the engine; starts again after kMostChanges. */
  m_Changes = 0;
  /**
   * The state of the world that a read finds: the read holds while the stamp stays the same. Only calls into the engine
   * change the world, and the callback of a query, which writes the engine's memory itself: NaN there, which no stamp equals.
   */
  get worldStamp() {
    return this.queryRunning ? NaN : this.m_Changes;
  }
  /** Ends what every read before this found: a call that can change the world was made. */
  markWorldChanged() {
    this.m_Changes = this.m_Changes + 1 & kMostChanges;
  }
  get disposed() {
    return this.m_End !== null;
  }
  /** From now on every call throws; `signal` when its abort ends the engine. */
  markDisposed(signal) {
    this.markWorldChanged();
    this.m_End ??= signal ?? "dispose";
  }
  get trapped() {
    return this.m_Trap !== null;
  }
  /**
   * Records what the module threw inside `call`, a stop of the engine: every later call throws the returned error.
   * `reason` is what the module said before it threw (Abi.stopReason), or null.
   */
  trap(call, error, reason = null) {
    this.markWorldChanged();
    this.m_Trap = stoppedError(call, reason ?? (error === kWorkerStopped ? "a worker thread of the engine stopped" : String(error)), error);
    return this.m_Trap;
  }
  /** True after a call that waited for a worker thread which stopped, until recordStop gives the reason. */
  get awaitsReason() {
    return this.m_Trap?.cause === kWorkerStopped;
  }
  /**
   * Records why the module stopped (Abi.stopped), and returns the error: that of the call which it stopped in, if there was
   * one. Without one it stopped on a worker thread, or on the page's thread when the browser called it.
   */
  recordStop(reason) {
    return this.m_Trap && !this.awaitsReason ? this.m_Trap : this.trap("its background work", reason);
  }
  /** Throws when the engine was disposed. */
  checkAlive(call) {
    if (this.disposed) throw this.lateError(call);
  }
  /** The error of a call that needs frames, or null: the engine was disposed, or it failed. */
  refusal(call) {
    return this.disposed ? this.lateError(call) : this.failure ?? this.m_Trap;
  }
  /** Throws when the engine can run no more frames. */
  checkRuns(call) {
    const refusal = this.refusal(call);
    if (refusal) throw refusal;
  }
  /** The error of a `call` that was still open when the engine ended or failed, or null while it runs. */
  interruption(call) {
    if (this.m_End === null) return this.failure ?? this.m_Trap;
    if (this.m_End === "dispose") return new OpenEngineError("Disposed", `${call} ended because the page called engine.dispose().`);
    return abortedError(`${call} ended because the page aborted the signal of its engine`, this.m_End);
  }
  lateError(call) {
    if (this.m_End && this.m_End !== "dispose") return abortedError(`${call} came after the page aborted the signal of its engine`, this.m_End);
    return new OpenEngineError("Disposed", `${call} came after engine.dispose(). Create a new engine with Engine.create.`);
  }
  /** Throws while a query walks the world. */
  checkNoQuery(call) {
    if (!this.queryRunning || this.disposed) return;
    throw new OpenEngineError(
      "CallOrder",
      `${call} cannot run inside query.forEachChunk: the world holds still while a query walks it. Do it after forEachChunk returns.`
    );
  }
  /**
   * Throws for a `call` that changes the scene while the picture is next. The places of the children and of what a
   * skeleton carries are computed for this frame, so the picture would have a part of the change.
   */
  checkMayChange(call) {
    if (!this.pictureIsNext) return;
    throw new OpenEngineError("CallOrder", `engine.onBeforeRender only reads the scene, and ${call} changes it. Do it in engine.onFrame.`);
  }
  /** Throws when `call` may not run now. */
  check(call) {
    this.checkAlive(call);
    if (this.m_Trap) throw this.m_Trap;
  }
};
var kWorldReads = /* @__PURE__ */ new Set([
  "ge_fields_get",
  "ge_component_has",
  "ge_scene_entity",
  "ge_ground_try_get_height",
  "ge_wind_sample_now"
]);
var kSceneChanges = new Set(kCallsThatChangeTheScene);
function guardAbi(module, contract) {
  const calls = {};
  for (const [name, work] of Object.entries(kAbiCalls)) calls[name] = guardCall(name, work, module, contract);
  for (const name of kCallsThatMoveEntities) calls[name] = guardFromQuery(kAbiCalls[name], calls[name], contract);
  return {
    ...calls,
    get HEAPU8() {
      return module().HEAPU8;
    },
    get gpu() {
      return module().gpu;
    },
    get stopped() {
      return module().stopped;
    },
    stopReason: () => module().stopReason(),
    get downloadTerrain() {
      return module().downloadTerrain;
    },
    _malloc: (size) => module()._malloc(size),
    _free: (ptr) => module()._free(ptr),
    giveContentPack: (pack) => module().giveContentPack(pack),
    giveSaves: (saves) => module().giveSaves(saves),
    contentDownload: (name) => module().contentDownload(name),
    onContentNeeded: (callback) => module().onContentNeeded(callback),
    onBeforeRender: (callback) => module().onBeforeRender(callback),
    fetchFilesWith: (start) => module().fetchFilesWith(start),
    placeOnCanvas: (clientX, clientY) => module().placeOnCanvas(clientX, clientY),
    silence: () => module().silence(),
    end: () => module().end()
  };
}
function guardCall(name, work, module, contract) {
  const changesWorld = !kWorldReads.has(name), changesScene = kSceneChanges.has(name);
  return (a, b, c, d, e, f) => {
    contract.check(work);
    if (changesScene) {
      contract.checkMayChange(work);
      contract.changedSinceFrame = true;
    }
    const target = module();
    try {
      return target[name](a, b, c, d, e, f);
    } catch (error) {
      throw contract.trap(work, error, target.stopReason());
    } finally {
      if (changesWorld) contract.markWorldChanged();
    }
  };
}
function guardFromQuery(work, call, contract) {
  return (a, b, c, d, e, f) => {
    contract.checkNoQuery(work);
    return call(a, b, c, d, e, f);
  };
}

// src/css-colors.ts
var kCssColors = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
};

// src/values.ts
var kShownElements = 8;
var kShownLevels = 3;
var kShownCharacters = 120;
function shortened(text) {
  return text.length <= kShownCharacters ? text : `${text.slice(0, kShownCharacters)}... (${text.length} characters)`;
}
function shownList(list, level) {
  const elements = Array.from({ length: Math.min(list.length, kShownElements) }, (_, i) => shown(list[i], level + 1));
  if (list.length > kShownElements) elements.push(`... ${list.length} in all`);
  return `[${elements.join(", ")}]`;
}
function shown(value, level = 0) {
  if (typeof value === "string") return `'${shortened(value)}'`;
  if (typeof value === "function") return "a function";
  if (typeof value !== "object" || value === null) return String(value);
  if (level === kShownLevels) return "...";
  if (Array.isArray(value)) return shownList(value, level);
  if (ArrayBuffer.isView(value) && !(value instanceof DataView)) return `a ${value.constructor.name}, ${shownList(value, level)}`;
  if (Object.getPrototypeOf(value) === Object.prototype)
    return `{ ${Object.entries(value).map(([key, element]) => `${key}: ${shown(element, level + 1)}`).join(", ")} }`;
  const kind = Object.prototype.toString.call(value).slice("[object ".length, -1), text = String(value);
  if (kind === "Promise") return "a Promise: write await before the call that gave it";
  if (text !== `[object ${kind}]`) return `${kind} ${text}`;
  return kind === "Object" ? "an object" : `an object of the kind ${kind}`;
}
function isList(value) {
  return Array.isArray(value) || value instanceof Float32Array || value instanceof Float64Array;
}
function invalidValue(what, expected, value) {
  return new OpenEngineError("InvalidArgument", `${what} takes ${expected}; got ${shown(value)}.`);
}
function addressText(value) {
  const text = value instanceof URL ? value.href : value;
  return typeof text === "string" && text !== "" ? text : null;
}
function checkSignal(signal, what) {
  if (signal === void 0 || signal === null || typeof signal.addEventListener === "function") return;
  throw new OpenEngineError(
    "InvalidArgument",
    `${what} takes an AbortSignal: pass controller.signal of an AbortController; got ${String(signal)}.`
  );
}
function isPromise(value) {
  return typeof value === "object" && value !== null && "then" in value && typeof value.then === "function";
}
function checkCallback(value, what, example) {
  if (value !== void 0 && typeof value !== "function") throw invalidValue(what, `a function, such as ${example}`, value);
}
var kProgressCallback = "({ loaded, total }) => { ... }";
function readWord(value, words, what) {
  if (typeof value === "string" && Object.hasOwn(words, value)) return words[value];
  const names = Object.keys(words).map((word) => `'${word}'`), last = names.pop();
  throw invalidValue(what, names.length > 0 ? `${names.join(", ")} or ${last}` : last, value);
}
function wordFor(value, words) {
  return Object.keys(words).find((word) => words[word] === value);
}
function readPoint(value, what, out, expected = "[x, y, z] or { x, y, z } with three finite numbers") {
  const isArray = isList(value);
  const point = value;
  const x = isArray ? value[0] : point?.x, y = isArray ? value[1] : point?.y, z = isArray ? value[2] : point?.z;
  if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z) || isArray && value.length !== 3)
    throw invalidValue(what, expected, value);
  out[0] = x;
  out[1] = y;
  out[2] = z;
}
function readScale(value, what, out) {
  if (Number.isFinite(value)) out[0] = out[1] = out[2] = value;
  else readPoint(value, what, out, "a finite number, [x, y, z] or { x, y, z }");
}
function readNumbers(value, axes, what, out) {
  const list = isList(value) ? value : axes.map((axis) => value?.[axis]);
  if (list.length !== axes.length || !axes.every((_, i) => Number.isFinite(list[i])))
    throw invalidValue(what, `[${axes.join(", ")}] or { ${axes.join(", ")} } with finite numbers`, value);
  for (let i = 0; i < axes.length; ++i) out[i] = list[i];
}
function isRotation(x, y, z, w) {
  return Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(z) && Number.isFinite(w) && (x !== 0 || y !== 0 || z !== 0 || w !== 0);
}
function readQuaternion(value, what, out) {
  const isArray = isList(value);
  const q = value;
  const x = isArray ? value[0] : q?.x, y = isArray ? value[1] : q?.y;
  const z = isArray ? value[2] : q?.z, w = isArray ? value[3] : q?.w;
  if (!isRotation(x, y, z, w) || isArray && value.length !== 4)
    throw invalidValue(what, "[x, y, z, w] or { x, y, z, w } with four finite numbers that are not all 0", value);
  out[0] = x;
  out[1] = y;
  out[2] = z;
  out[3] = w;
}
function partOf(text, whole) {
  const part = text.endsWith("%") ? Number(text.slice(0, -1)) / 100 : Number(text) / whole;
  return Math.min(1, Math.max(0, part));
}
function channelsFromHsl(hue, saturation, lightness) {
  const reach = saturation * Math.min(lightness, 1 - lightness);
  const channel = (offset) => {
    const k = ((offset + hue / 30) % 12 + 12) % 12;
    return lightness - reach * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return [channel(0), channel(8), channel(4)];
}
function channelsFromCss(css) {
  const text = css.trim().toLowerCase();
  if (Object.hasOwn(kCssColors, text)) return channelsFromNumber(kCssColors[text]);
  if (text === "transparent") return [0, 0, 0, 0];
  const hex = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(text)?.[1];
  if (hex) {
    const digits = hex.length < 6 ? hex.replace(/./g, "$&$&") : hex;
    const [red2, green2, blue2, alpha2] = [0, 2, 4, 6].map((at) => parseInt(digits.slice(at, at + 2) || "ff", 16) / 255);
    return [red2, green2, blue2, alpha2];
  }
  const call = /^(rgb|hsl)a?\(([^()]*)\)$/.exec(text);
  const parts = call?.[2].split(/[\s,/]+/).filter((part) => part !== "") ?? [];
  if (!call || parts.length < 3 || parts.length > 4) return null;
  const alpha = parts.length === 4 ? partOf(parts[3], 1) : 1;
  const [red, green, blue] = call[1] === "rgb" ? [partOf(parts[0], 255), partOf(parts[1], 255), partOf(parts[2], 255)] : channelsFromHsl(Number(parts[0].replace(/deg$/, "")), partOf(parts[1], 100), partOf(parts[2], 100));
  return [red, green, blue, alpha].every(Number.isFinite) ? [red, green, blue, alpha] : null;
}
function channelsFromNumber(rgb) {
  return [(rgb >> 16) / 255, (rgb >> 8 & 255) / 255, (rgb & 255) / 255, 1];
}
function linearFromSrgb(channel) {
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}
function readColor(value, what, out) {
  const srgb = typeof value === "string" ? channelsFromCss(value) : typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 16777215 ? channelsFromNumber(value) : null;
  if (srgb) {
    for (let i = 0; i < 3; ++i) out[i] = linearFromSrgb(srgb[i]);
    out[3] = srgb[3];
    return;
  }
  const color = value;
  const linear = isList(value) ? value : [color?.r, color?.g, color?.b, color?.a ?? 1];
  let valid = linear.length === 3 || linear.length === 4;
  for (let i = 0; valid && i < linear.length; ++i) valid = Number.isFinite(linear[i]);
  if (!valid) {
    throw invalidValue(what, "a CSS color ('red', '#ff8800', 'rgb(255 136 0)'), a number from 0 to 0xffffff, or linear light as [r, g, b] or { r, g, b }", value);
  }
  for (let i = 0; i < 3; ++i) out[i] = linear[i];
  out[3] = linear.length === 4 ? linear[3] : 1;
}
function readUnitColor(value, what, out) {
  readColor(value, what, out);
  for (let i = 0; i < 4; ++i) {
    if (out[i] >= 0 && out[i] <= 1) continue;
    throw invalidValue(what, "a color with each channel from 0 to 1; numbers to 255 go into a CSS color, such as 'rgb(30 30 40)'", value);
  }
}

// src/closed-names.ts
var kShortestSlip = 5;
function isOneSlipFrom(name, written) {
  const a = name.toLowerCase(), b = written.toLowerCase();
  if (a === b) return true;
  if (Math.min(a.length, b.length) < kShortestSlip || Math.abs(a.length - b.length) > 1) return false;
  let start = 0;
  while (start < a.length && a[start] === b[start]) ++start;
  let end = 0;
  while (end < Math.min(a.length, b.length) - start && a[a.length - 1 - end] === b[b.length - 1 - end]) ++end;
  const left = a.slice(start, a.length - end), right = b.slice(start, b.length - end);
  return Math.max(left.length, right.length) <= 1 || left.length === 2 && left === right[1] + right[0];
}
function suggestion(members, written) {
  const meant = members.find((member) => isOneSlipFrom(member, written));
  return meant === void 0 ? null : `Did you mean '${meant}'?`;
}
function closeNames(type, names) {
  const members = Object.keys(names.members);
  const wrong = (object, text) => new OpenEngineError("InvalidArgument", `${names.nameOf(object)} ${text}`);
  const adviceFor = (name) => Object.hasOwn(names.instead, name) ? names.instead[name] : suggestion(members, name);
  for (const [member, call] of Object.entries(names.members)) {
    const found = Object.getOwnPropertyDescriptor(type.prototype, member);
    if (!found || found.set) continue;
    const refusal = call === true ? ["is read-only.", names.instead[member]].filter(Boolean).join(" ") : `is a method: call ${call}.`;
    const method = found.value;
    Object.defineProperty(type.prototype, member, {
      get: found.get ?? (() => method),
      set() {
        throw new OpenEngineError("InvalidArgument", `${names.nameOf(this)}.${member} ${refusal}`);
      }
    });
  }
  Object.defineProperty(type.prototype, Symbol.toStringTag, { value: names.tag });
  Object.setPrototypeOf(type.prototype, new Proxy({}, {
    get(target, name, object) {
      if (typeof name === "symbol" || name in target) return Reflect.get(target, name, object);
      const advice = adviceFor(name);
      if (advice !== null) throw wrong(object, `has no '${name}'. ${advice}`);
      return void 0;
    },
    set(target, name, value, object) {
      if (typeof name === "symbol" || Object.hasOwn(names.members, name)) return Reflect.set(target, name, value, object);
      throw wrong(object, `has no '${name}'. ${adviceFor(name) ?? names.ownValue(name)}`);
    }
  }));
}
function isPlainObject(value) {
  if (typeof value !== "object" || value === null) return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === null || Object.getPrototypeOf(prototype) === null;
}
function checkOptions(options, known, call, example, instead = {}) {
  if (!isPlainObject(options)) throw invalidValue(call, `an object of options, such as ${example}`, options);
  for (const option in options) {
    if (!Object.hasOwn(options, option) || Object.hasOwn(known, option)) continue;
    const names = Object.keys(known);
    const advice = Object.hasOwn(instead, option) ? instead[option] : suggestion(names, option);
    throw new OpenEngineError("InvalidArgument", `${call} has no option '${option}'. ${advice ?? `Its options are ${names.join(", ")}.`}`);
  }
}

// src/read-values.ts
var ReadonlyVec2 = class {
  x;
  y;
  constructor(x, y) {
    this.x = x;
    this.y = y;
    Object.freeze(this);
  }
  [Symbol.iterator]() {
    return [this.x, this.y].values();
  }
};
var ReadonlyVec3 = class {
  x;
  y;
  z;
  constructor(x, y, z) {
    this.x = x;
    this.y = y;
    this.z = z;
    Object.freeze(this);
  }
  [Symbol.iterator]() {
    return [this.x, this.y, this.z].values();
  }
};
var ReadonlyVec4 = class {
  x;
  y;
  z;
  w;
  constructor(x, y, z, w) {
    this.x = x;
    this.y = y;
    this.z = z;
    this.w = w;
    Object.freeze(this);
  }
  [Symbol.iterator]() {
    return [this.x, this.y, this.z, this.w].values();
  }
};
var ReadonlyColor = class {
  r;
  g;
  b;
  a;
  constructor(r, g, b, a) {
    this.r = r;
    this.g = g;
    this.b = b;
    this.a = a;
    Object.freeze(this);
  }
  [Symbol.iterator]() {
    return [this.r, this.g, this.b, this.a].values();
  }
};
var arithmeticNames = (advice) => ({
  add: advice,
  sub: advice,
  multiplyScalar: advice,
  addScaledVector: advice,
  lerp: advice,
  normalize: advice,
  distanceTo: "Use Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z)."
});
var kIsCopy = "It is a copy: assign the whole value to change it.";
var kVec2Instead = { 0: "Use 'x'.", 1: "Use 'y'.", set: kIsCopy, copy: kIsCopy };
var kVec3Instead = {
  ...kVec2Instead,
  2: "Use 'z'.",
  ...arithmeticNames("Compute with x, y and z."),
  clone: "It is a copy already.",
  toArray: "Take [...v] for a list."
};
closeNames(ReadonlyVec2, {
  tag: "ReadonlyVec2",
  members: { x: true, y: true },
  nameOf: () => "This value",
  ownValue: () => "It has x and y.",
  instead: kVec2Instead
});
closeNames(ReadonlyVec3, {
  tag: "ReadonlyVec3",
  members: { x: true, y: true, z: true },
  nameOf: () => "This value",
  ownValue: () => "It has x, y and z.",
  instead: kVec3Instead
});
closeNames(ReadonlyVec4, {
  tag: "ReadonlyVec4",
  members: { x: true, y: true, z: true, w: true },
  nameOf: () => "This value",
  ownValue: () => "It has x, y, z and w.",
  instead: { ...kVec3Instead, 3: "Use 'w'." }
});
closeNames(ReadonlyColor, {
  tag: "ReadonlyColor",
  members: { r: true, g: true, b: true, a: true },
  nameOf: () => "A color",
  ownValue: () => "It has r, g, b and a.",
  instead: { 0: "Use 'r'.", 1: "Use 'g'.", 2: "Use 'b'.", 3: "Use 'a'.", red: "Use 'r'.", green: "Use 'g'.", blue: "Use 'b'.", alpha: "Use 'a'.", set: kIsCopy, copy: kIsCopy }
});

// src/field-codec.ts
var kElementSize = {
  Bool: 1,
  Int8: 1,
  Int16: 2,
  Int32: 4,
  Int64: 8,
  UInt8: 1,
  UInt16: 2,
  UInt32: 4,
  UInt64: 8,
  Float: 4,
  Double: 8,
  Vec2: 8,
  Vec3: 12,
  Vec4: 16,
  Quat: 16,
  Mat4: 64,
  Color: 16,
  AssetGuid: 16,
  EntityHandle: 8,
  RenderLayerMask: 4,
  WorldPosition: 24
};
var kIntegerLimits = {
  Int8: [-128, 127],
  Int16: [-32768, 32767],
  Int32: [-2147483648, 2147483647],
  UInt8: [0, 255],
  UInt16: [0, 65535],
  UInt32: [0, 4294967295],
  // 32 bits in either form: JavaScript's bit operations give the last bit as a minus sign, `mask |= 1 << 31`.
  RenderLayerMask: [-2147483648, 4294967295]
};
var kLongLimits = {
  Int64: [-(2n ** 63n), 2n ** 63n - 1n],
  UInt64: [0n, 2n ** 64n - 1n],
  EntityHandle: [0n, 2n ** 64n - 1n]
};
var kVec2Axes = ["x", "y"];
var kVec4Axes = ["x", "y", "z", "w"];
var kGuidBytes = 16;
var g_Numbers = new Float64Array(4);
function guidText(guid) {
  return Array.from(guid, (byte) => byte.toString(16).padStart(2, "0")).join("");
}
function nameOf(field) {
  return `${field.component}.${field.jsName}`;
}
function invalidValue2(field, value, expected) {
  return invalidValue(nameOf(field), expected, value);
}
function finiteNumber(field, value) {
  if (typeof value !== "number" || !Number.isFinite(value)) throw invalidValue2(field, value, "a finite number");
  if (!field.range) return value;
  const { min, max } = field.range;
  const stored = Math.fround(value);
  if (stored < Math.fround(min) || stored > Math.fround(max))
    throw invalidValue2(field, value, Number.isFinite(max) ? `a number from ${min} to ${max}` : `a number of ${min} or more`);
  return value;
}
function wholeNumber(field, value) {
  const [least, greatest] = kIntegerLimits[field.kind], { range } = field;
  const min = range ? Math.max(least, range.min) : least, max = range ? Math.min(greatest, range.max) : greatest;
  if (typeof value !== "number" || !Number.isInteger(value) || value < min || value > max) throw invalidValue2(field, value, `a whole number from ${min} to ${max}`);
  return value;
}
function longNumber(field, value) {
  const [least, greatest] = kLongLimits[field.kind];
  if (typeof value !== "bigint" || value < least || value > greatest) throw invalidValue2(field, value, `a bigint from ${least}n to ${greatest}n`);
  return value;
}
function readVec3(view, offset, isDouble) {
  return isDouble ? new ReadonlyVec3(view.getFloat64(offset, true), view.getFloat64(offset + 8, true), view.getFloat64(offset + 16, true)) : new ReadonlyVec3(view.getFloat32(offset, true), view.getFloat32(offset + 4, true), view.getFloat32(offset + 8, true));
}
function readColorValue(view, offset, hasAlpha) {
  return new ReadonlyColor(
    view.getFloat32(offset, true),
    view.getFloat32(offset + 4, true),
    view.getFloat32(offset + 8, true),
    hasAlpha ? view.getFloat32(offset + 12, true) : 1
  );
}
function decodeElement(kind, view, offset) {
  switch (kind) {
    case "Bool":
      return view.getUint8(offset) !== 0;
    case "Int8":
      return view.getInt8(offset);
    case "Int16":
      return view.getInt16(offset, true);
    case "Int32":
      return view.getInt32(offset, true);
    case "UInt8":
      return view.getUint8(offset);
    case "UInt16":
      return view.getUint16(offset, true);
    case "UInt32":
    case "RenderLayerMask":
      return view.getUint32(offset, true);
    case "Int64":
      return view.getBigInt64(offset, true);
    case "UInt64":
    case "EntityHandle":
      return view.getBigUint64(offset, true);
    case "Float":
      return view.getFloat32(offset, true);
    case "Double":
      return view.getFloat64(offset, true);
    case "Mat4":
      return Object.freeze(Array.from({ length: 16 }, (_, i) => view.getFloat32(offset + 4 * i, true)));
    case "Vec2":
      return new ReadonlyVec2(view.getFloat32(offset, true), view.getFloat32(offset + 4, true));
    case "Vec3":
      return readVec3(view, offset, false);
    case "WorldPosition":
      return readVec3(view, offset, true);
    case "Vec4":
    case "Quat":
      return new ReadonlyVec4(view.getFloat32(offset, true), view.getFloat32(offset + 4, true), view.getFloat32(offset + 8, true), view.getFloat32(offset + 12, true));
    case "Color":
      return readColorValue(view, offset, true);
    case "AssetGuid":
      return Object.freeze({ guid: guidText(new Uint8Array(view.buffer, view.byteOffset + offset, kGuidBytes)) });
    default:
      throw new Error(`no reader for a field of the kind ${kind}`);
  }
}
function enumValue(field, value) {
  if (!field.enumByName) return value;
  const number2 = typeof value === "string" ? field.enumByName.get(value) : void 0;
  if (number2 === void 0) throw invalidValue2(field, value, `one of ${[...field.enumByName.keys()].map((n) => `'${n}'`).join(", ")}`);
  return number2;
}
function encodeElement(field, value, view, offset) {
  const kind = field.kind;
  switch (kind) {
    case "Bool":
      if (typeof value !== "boolean") throw invalidValue2(field, value, "true or false");
      view.setUint8(offset, value ? 1 : 0);
      return;
    case "Int8":
      view.setInt8(offset, wholeNumber(field, value));
      return;
    case "Int16":
      view.setInt16(offset, wholeNumber(field, value), true);
      return;
    case "Int32":
      view.setInt32(offset, wholeNumber(field, value), true);
      return;
    case "UInt8":
      view.setUint8(offset, wholeNumber(field, value));
      return;
    case "UInt16":
      view.setUint16(offset, wholeNumber(field, value), true);
      return;
    case "UInt32":
    case "RenderLayerMask":
      view.setUint32(offset, wholeNumber(field, value), true);
      return;
    case "Int64":
      view.setBigInt64(offset, longNumber(field, value), true);
      return;
    case "UInt64":
    case "EntityHandle":
      view.setBigUint64(offset, longNumber(field, value), true);
      return;
    case "Float":
      view.setFloat32(offset, finiteNumber(field, value), true);
      return;
    case "Double":
      view.setFloat64(offset, finiteNumber(field, value), true);
      return;
    case "Mat4":
      if (!isList(value) || value.length !== 16) throw invalidValue2(field, value, "an array of 16 finite numbers");
      for (let i = 0; i < 16; ++i) {
        const element = value[i];
        if (typeof element !== "number" || !Number.isFinite(element)) throw invalidValue2(field, value, "an array of 16 finite numbers");
        view.setFloat32(offset + 4 * i, element, true);
      }
      return;
    case "WorldPosition":
      readPoint(value, nameOf(field), g_Numbers);
      for (let i = 0; i < 3; ++i) view.setFloat64(offset + 8 * i, g_Numbers[i], true);
      return;
    case "Vec3":
      readPoint(value, nameOf(field), g_Numbers);
      for (let i = 0; i < 3; ++i) view.setFloat32(offset + 4 * i, g_Numbers[i], true);
      return;
    case "Quat":
      readQuaternion(value, nameOf(field), g_Numbers);
      for (let i = 0; i < 4; ++i) view.setFloat32(offset + 4 * i, g_Numbers[i], true);
      return;
    case "Color":
      readColor(value, nameOf(field), g_Numbers);
      for (let i = 0; i < 4; ++i) view.setFloat32(offset + 4 * i, g_Numbers[i], true);
      return;
    case "AssetGuid": {
      const text = value?.guid;
      const guid = typeof text === "string" && /^[0-9a-fA-F]{8}(-?[0-9a-fA-F]{4}){3}-?[0-9a-fA-F]{12}$/.test(text) ? text.replaceAll("-", "").toLowerCase() : null;
      if (guid === null) throw invalidValue2(field, value, "a reference to an asset: what scene.loadColorTable(url) resolves to, a material, or { guid } with 32 hex digits, dashed (8-4-4-4-12) or not");
      for (let i = 0; i < kGuidBytes; ++i) view.setUint8(offset + i, parseInt(guid.slice(2 * i, 2 * i + 2), 16));
      return;
    }
    case "Vec2":
    case "Vec4": {
      const axes = kind === "Vec2" ? kVec2Axes : kVec4Axes;
      readNumbers(value, axes, nameOf(field), g_Numbers);
      for (let i = 0; i < axes.length; ++i) view.setFloat32(offset + 4 * i, g_Numbers[i], true);
      return;
    }
    default:
      throw invalidValue2(field, value, "nothing: the field cannot be written from a page");
  }
}
function isOpaque(kind) {
  return kind === "Unknown" || kind === "Bytes" || kind === "Text";
}
function elementStep(field) {
  return kElementSize[field.kind] ?? field.size / field.count;
}
function decodeNamed(field, view, offset) {
  const value = decodeElement(field.kind, view, offset);
  return field.enumByValue?.get(value) ?? value;
}
function decodeField(field, view, offset) {
  if (field.kind === "String") {
    const bytes = new Uint8Array(view.buffer, view.byteOffset + offset, field.size);
    const end = bytes.indexOf(0);
    return new TextDecoder().decode(bytes.slice(0, end < 0 ? bytes.length : end));
  }
  if (isOpaque(field.kind)) {
    return new Uint8Array(view.buffer.slice(view.byteOffset + offset, view.byteOffset + offset + field.size));
  }
  if (field.count === 1) return decodeNamed(field, view, offset);
  if (field.isColor) return readColorValue(view, offset, field.count === 4);
  if (isPoint(field)) return readVec3(view, offset, field.kind === "Double");
  return Object.freeze(Array.from({ length: field.count }, (_, i) => decodeNamed(field, view, offset + i * elementStep(field))));
}
function isPoint(field) {
  return field.count === 3 && !field.isColor && (field.kind === "Float" || field.kind === "Double");
}
function readLightColor(value, what, out) {
  (value instanceof ReadonlyColor ? readColor : readUnitColor)(value, what, out);
}
function arrayElements(field, value) {
  if (field.isColor) {
    (field.isLightColor ? readLightColor : readColor)(value, nameOf(field), g_Numbers);
    if (field.count === 3 && g_Numbers[3] !== 1) throw invalidValue2(field, value, "a color without an alpha");
    return g_Numbers;
  }
  if (isPoint(field)) {
    readPoint(value, nameOf(field), g_Numbers);
    return g_Numbers;
  }
  if (!isList(value) || value.length !== field.count) throw invalidValue2(field, value, `an array of ${field.count} values`);
  return value;
}
function encodeField(field, value, view, offset) {
  if (field.kind === "String") {
    if (typeof value !== "string") throw invalidValue2(field, value, "a string");
    const bytes = new TextEncoder().encode(value);
    if (bytes.length >= field.size) throw invalidValue2(field, value, `a string under ${field.size} bytes`);
    const target = new Uint8Array(view.buffer, view.byteOffset + offset, field.size);
    target.fill(0);
    target.set(bytes);
    return;
  }
  if (isOpaque(field.kind)) throw invalidValue2(field, value, "nothing: the field cannot be written from a page");
  if (field.count === 1) {
    encodeElement(field, enumValue(field, value), view, offset);
    return;
  }
  const elements = arrayElements(field, value);
  for (let i = 0; i < field.count; ++i) encodeElement(field, enumValue(field, elements[i]), view, offset + i * elementStep(field));
}

// src/query.ts
var kFloatKinds = /* @__PURE__ */ new Set(["Float", "Vec2", "Vec3", "Vec4", "Quat", "Color", "Mat4"]);
var kDoubleKinds = /* @__PURE__ */ new Set(["Double", "WorldPosition"]);
var kMaxQueryColumns = 16;
var kQueryBlockBytes = 8 * kMaxQueryColumns + 4 * kMaxQueryColumns + 4 * (kMaxQueryColumns + 1) + 4;
var QueryImpl = class {
  #owner;
  /** Reads first, then writes: the order ge_query_begin and ge_query_next_chunk use. */
  #columns;
  #readCount;
  #includesDisabled;
  #onEmpty;
  /** `onEmpty` runs once, after the first walk that found no entity. */
  constructor(owner, read, write, includeDisabled, onEmpty = null) {
    this.#onEmpty = onEmpty;
    this.#owner = owner;
    this.#includesDisabled = includeDisabled;
    const reflection = owner.bridge.reflection;
    const columns = [...read.map((c) => ({ c, write: false })), ...write.map((c) => ({ c, write: true }))];
    if (columns.length === 0) throw new OpenEngineError("InvalidArgument", "scene.query needs at least one component.");
    if (columns.length > kMaxQueryColumns) {
      throw new OpenEngineError(
        "InvalidArgument",
        `scene.query takes at most ${kMaxQueryColumns} components; this one lists ${columns.length}.`
      );
    }
    const names = /* @__PURE__ */ new Set();
    this.#columns = columns.map(({ c, write: isWrite }) => {
      if (names.has(c.name)) {
        throw new OpenEngineError(
          "InvalidArgument",
          `scene.query lists ${c.name} twice; name it once, in read or in write (a written component can also be read).`
        );
      }
      names.add(c.name);
      const info = reflection.component(c.name);
      if (isWrite) reflection.requireWritable(info);
      return { info, write: isWrite, stride: 0 };
    });
    this.#readCount = read.length;
  }
  /** The walk is over before the first entity comes out, so the body of the loop can create and destroy. */
  *[Symbol.iterator]() {
    const found = [];
    this.#walk("A loop over a query", this.#columns.length, (chunk) => {
      for (let i = 0; i < chunk.count; ++i) found.push(chunk.entity(i));
    });
    for (const entity of found) if (!entity.destroyed) yield entity;
  }
  /** forEachChunk for the library: `visit` gets the ids of the entities too, over the engine's memory, and no handle is made for them. */
  static walk(query, visit) {
    query.#walk("A walk of the entities", query.#columns.length, (chunk) => visit(chunk, ChunkImpl.idsOf(chunk)));
  }
  /** The ids in a field of a chunk that names an entity. */
  static entitiesOf(chunk, component, fieldName) {
    return ChunkImpl.entitiesOf(chunk, component, fieldName);
  }
  forEachChunk(visit) {
    this.#walk("query.forEachChunk", this.#readCount, visit);
  }
  #walk(call, readCount, visit) {
    if (this.#visitChunks(call, readCount, visit) || !this.#onEmpty) return;
    const onEmpty = this.#onEmpty;
    this.#onEmpty = null;
    onEmpty();
  }
  /**
   * The columns from `readCount` on count as written, so each system that waits for a change of one looks at every
   * entity. Returns whether there was a chunk.
   */
  #visitChunks(call, readCount, visit) {
    const bridge = this.#owner.bridge;
    bridge.contract.checkAlive(call);
    bridge.contract.checkNoQuery(call);
    const abi = bridge.abi;
    const n = this.#columns.length;
    if (readCount < n) {
      bridge.contract.checkMayChange("query.forEachChunk with 'write'");
      bridge.contract.changedSinceFrame = true;
    }
    const ids = bridge.queryBlock(), strides = ids + 8 * n, addresses = strides + 4 * n, count2 = addresses + 4 * (n + 1);
    const typeIds = new BigUint64Array(abi.HEAPU8.buffer, ids, n);
    this.#columns.forEach((column, i) => {
      typeIds[i] = column.info.typeId;
    });
    bridge.check(abi.ge_query_begin(ids, readCount, ids + 8 * readCount, n - readCount, strides, this.#includesDisabled ? 1 : 0), call);
    const heapStrides = new Uint32Array(abi.HEAPU8.buffer, strides, n);
    this.#columns.forEach((column, i) => {
      column.stride = heapStrides[i];
    });
    const place2 = { count: 0, addresses: [], ended: false };
    const chunk = new ChunkImpl(this.#owner, this.#columns, place2);
    bridge.contract.queryRunning = true;
    try {
      for (; ; ) {
        const more = abi.ge_query_next_chunk(addresses, count2);
        if (more < 0) throw bridge.failure(call);
        if (more === 0) return place2.count > 0;
        const buffer = abi.HEAPU8.buffer;
        place2.addresses = Array.from(new Uint32Array(buffer, addresses, n + 1));
        place2.count = new Uint32Array(buffer, count2, 1)[0];
        if (isPromise(visit(chunk))) {
          throw new OpenEngineError(
            "InvalidArgument",
            "query.forEachChunk does not wait for a promise, and the callback returned one (an async function does). Read what you need before the first await."
          );
        }
        if (bridge.contract.disposed) return true;
      }
    } catch (error) {
      if (!bridge.contract.disposed && abi.ge_query_end() !== kOk) throw bridge.failure(call);
      throw error;
    } finally {
      place2.ended = true;
      bridge.contract.queryRunning = false;
    }
  }
};
var ChunkImpl = class _ChunkImpl {
  #owner;
  #columns;
  #place;
  constructor(owner, columns, place2) {
    this.#owner = owner;
    this.#columns = columns;
    this.#place = place2;
  }
  get count() {
    return this.#place.count;
  }
  /** The ids of the chunk's entities, over the engine's memory. */
  static idsOf(chunk) {
    return new BigUint64Array(chunk.#owner.bridge.abi.HEAPU8.buffer, chunk.#place.addresses[0], chunk.count);
  }
  static entitiesOf(chunk, component, fieldName) {
    const { stride, field, address } = chunk.#column(component, fieldName), heap = chunk.#owner.bridge.abi.HEAPU8;
    const memory = new DataView(heap.buffer, address, chunk.count * stride);
    return Array.from({ length: chunk.count }, (_, i) => memory.getBigUint64(field.offset + i * stride, true));
  }
  entity(index) {
    this.#checkWalk("chunk.entity");
    if (!Number.isInteger(index) || index < 0 || index >= this.count) {
      throw new OpenEngineError("InvalidArgument", `chunk.entity takes 0 to ${this.count - 1}; got ${String(index)}.`);
    }
    return this.#owner.entityFor(_ChunkImpl.idsOf(this)[index]).page;
  }
  // A written column is the engine's memory, so an assignment to it meets no check of the field's range: a check of
  // each element would cost the call per element that a column saves.
  floats(component, fieldName) {
    this.#checkWalk("chunk.floats");
    const { info, write, stride, field, address } = this.#column(component, fieldName);
    if (!kFloatKinds.has(field.kind)) {
      const instead = kDoubleKinds.has(field.kind) ? `Use chunk.doubles(${info.name}, '${field.jsName}')` : `Use entity.get(${info.name})`;
      throw new OpenEngineError(
        "InvalidArgument",
        `chunk.floats reads float fields; ${info.name}.${field.jsName} is ${field.kind}. ${instead} for it.`
      );
    }
    if (stride % 4 !== 0 || field.offset % 4 !== 0) {
      throw new OpenEngineError("InvalidArgument", `${info.name} is not laid out in whole floats; use entity.get(${info.name}) for it.`);
    }
    const heap = this.#owner.bridge.abi.HEAPU8;
    const bytes = this.count * stride;
    const values = write ? new Float32Array(heap.buffer, address, bytes / 4) : new Float32Array(heap.buffer.slice(address, address + bytes));
    return { values, offset: field.offset / 4, stride: stride / 4 };
  }
  doubles(component, fieldName) {
    this.#checkWalk("chunk.doubles");
    const { info, write, stride, field, address } = this.#column(component, fieldName);
    if (!kDoubleKinds.has(field.kind)) {
      const instead = kFloatKinds.has(field.kind) ? `Use chunk.floats(${info.name}, '${field.jsName}')` : `Use entity.get(${info.name})`;
      throw new OpenEngineError(
        "InvalidArgument",
        `chunk.doubles reads double fields; ${info.name}.${field.jsName} is ${field.kind}. ${instead} for it.`
      );
    }
    if (stride % 8 !== 0 || field.offset % 8 !== 0 || write && address % 8 !== 0) {
      throw new OpenEngineError("InvalidArgument", `${info.name} is not laid out in whole doubles; use entity.get(${info.name}) for it.`);
    }
    const heap = this.#owner.bridge.abi.HEAPU8;
    const bytes = this.count * stride;
    const values = write ? new Float64Array(heap.buffer, address, bytes / 8) : new Float64Array(heap.buffer.slice(address, address + bytes));
    return { values, offset: field.offset / 8, stride: stride / 8 };
  }
  #checkWalk(call) {
    if (!this.#place.ended) return;
    throw new OpenEngineError("CallOrder", `${call} came after query.forEachChunk returned. A chunk is there only inside the callback: read what you need there.`);
  }
  /** The query's column for `component`, the reflected field and the column's address in this chunk. */
  #column(component, fieldName) {
    const at = this.#columns.findIndex((c) => c.info.name === component.name);
    if (at < 0) {
      const names = this.#columns.map((c) => c.info.name).join(", ");
      throw new OpenEngineError("InvalidArgument", `This query's components are ${names}; ${component.name} is not one of them.`);
    }
    const column = this.#columns[at];
    const field = this.#owner.bridge.reflection.field(column.info, fieldName);
    return { ...column, field, address: this.#place.addresses[1 + at] };
  }
};
var kLoop = "Use for (const entity of query) { ... }.";
var kList = "Take a list first: Array.from(query).";
var kCount = "Use Array.from(query).length.";
closeNames(QueryImpl, {
  tag: "Query",
  members: { forEachChunk: "query.forEachChunk((chunk) => { ... })" },
  nameOf: () => "Query",
  ownValue: () => "It has forEachChunk.",
  instead: {
    forEach: kLoop,
    map: "Use Array.from(query, (entity) => ...).",
    filter: kLoop,
    entities: kLoop,
    count: kCount,
    size: kCount,
    first: kList,
    at: kList,
    find: kList,
    some: kList,
    every: kList,
    reduce: kList,
    toArray: "Use Array.from(query)."
  }
});
closeNames(ChunkImpl, {
  tag: "QueryChunk",
  members: { count: true, entity: "chunk.entity(i)", floats: "chunk.floats(Transform, 'basis')", doubles: "chunk.doubles(Transform, 'position')" },
  nameOf: () => "QueryChunk",
  ownValue: () => "Keep the page's own values in its own variables.",
  instead: { entities: "Use 'entity(i)' for each i below 'count'." }
});

// src/fog-color.ts
var kFogColorAdvice = "The haze has the color of the sky. For a color of its own, write { colorMode: 'FixedColor', emissive: [9, 9, 9] }, a gray for the late afternoon: the color is light, so noon takes more and the night far less.";
var kNamesOfAColor = /* @__PURE__ */ new Set(["color", "fogColor", "albedo", "tint"]);
function fogColorAdvice(component, jsName) {
  return component === "HeightFogEffect" && kNamesOfAColor.has(jsName) ? kFogColorAdvice : null;
}

// src/switched-fields.ts
var kSwitches = /* @__PURE__ */ new Map([
  ["HeightFogEffect.emissive", { by: "colorMode", words: ["FixedColor"], advice: kFogColorAdvice }],
  ["Camera.exposure", {
    by: "exposureControl",
    words: ["Fixed"],
    advice: "Write exposureCompensation, in stops, which counts in every mode, or both: { exposureControl: 'Fixed', exposure: 1 }."
  }],
  ["Camera.shutterTime", { by: "exposureControl", words: ["Physical"], advice: "Write both: { exposureControl: 'Physical', shutterTime: 0.01 }." }],
  ["Camera.iso", { by: "exposureControl", words: ["Physical"], advice: "Write both: { exposureControl: 'Physical', iso: 100 }." }],
  ["Camera.manualExposureEV", { by: "exposureControl", words: ["Manual"], advice: "Write both: { exposureControl: 'Manual', manualExposureEV: 15 }." }],
  // The engine's own mode is MSAA.
  ["Camera.msaaSamples", { by: "antiAliasing", words: ["MSAA", "Default"], advice: "Write both: { antiAliasing: 'MSAA', msaaSamples: 4 }." }]
]);
function switchOf(component, jsName) {
  return kSwitches.get(`${component}.${jsName}`) ?? null;
}
var isOn = (entity, field, { by, words }) => words.includes(entity.readField(entity.component(field.component), by));
function valueText(entity, field) {
  const value = entity.readField(entity.component(field.component), field.jsName);
  return typeof value === "number" ? String(value) : String([...value]);
}
var SwitchedFieldCheck = class {
  m_Owner;
  /** The fields that the console has a line for, and those that wait for the next frame. */
  m_Asked = /* @__PURE__ */ new Set();
  constructor(owner) {
    this.m_Owner = owner;
  }
  /** What `field` of `entity` has before the page writes it; null when there is nothing to ask. */
  valueBefore(entity, field) {
    const { switchedBy } = field;
    if (!switchedBy || this.m_Asked.has(field) || !entity.hasInfo(entity.component(field.component)) || isOn(entity, field, switchedBy)) return null;
    return valueText(entity, field);
  }
  /** The page wrote the field of `valueBefore`. The value that was there asks nothing: `{ ...view, maxDistance: 80 }` writes it too. */
  wasWritten(entity, field, before) {
    if (before === null || before === valueText(entity, field)) return;
    this.m_Asked.add(field);
    const end = this.m_Owner.onControlFrame(() => {
      end();
      if (!this.warn(entity, field, field.switchedBy)) this.m_Asked.delete(field);
    });
  }
  /** Returns whether the field still counts for nothing. */
  warn(entity, field, fieldSwitch) {
    if (entity.destroyed || !entity.hasInfo(entity.component(field.component)) || isOn(entity, field, fieldSwitch)) return false;
    this.m_Owner.logWarning(`${nameOf(field)} changes nothing now. ${fieldSwitch.advice}`);
    return true;
  }
};

// src/reflection.ts
var kColorName = /(color|tint|albedo|emissive|emission)$/i;
var kPageSetsInstead = /* @__PURE__ */ new Map([
  ["Parent", "entity.parent"],
  ["WorldTransform", "entity.position, entity.rotation or entity.scale"]
]);
function checkCalls(abi, version) {
  const absent = Object.keys(kAbiCalls).filter((name) => typeof abi[name] !== "function");
  if (absent.length === 0) return;
  throw new OpenEngineError(
    "VersionMismatch",
    `The engine module has no ${absent.join(", ")}, which this library (${version}) calls: it is from another release. Serve the engine module that ships with @game-crafters-guild/openengine-web ${version}.`
  );
}
var Reflection = class {
  m_ByName = /* @__PURE__ */ new Map();
  constructor(document2) {
    for (const component of document2.components) {
      const fields = component.fields.map((field, id) => ({
        id,
        component: component.name,
        name: field.name,
        jsName: field.tsName,
        kind: field.kind,
        offset: field.offset,
        size: field.size,
        count: field.count,
        enumByName: field.enum ? new Map(field.enum.map((e) => [e.name, e.value])) : null,
        enumByValue: field.enum ? new Map(field.enum.map((e) => [e.value, e.name])) : null,
        isColor: field.kind === "Color" || field.kind === "Float" && (field.count === 3 || field.count === 4) && kColorName.test(field.tsName),
        isLightColor: component.name === "Light" && field.tsName === "color",
        switchedBy: switchOf(component.name, field.tsName),
        range: field.min === void 0 ? null : { min: field.min, max: field.max ?? Infinity },
        readOnly: field.readOnly === true,
        bindingOnly: field.bindingOnly === true,
        isPreset: field.preset === true
      }));
      this.m_ByName.set(component.name, {
        name: component.name,
        typeId: BigInt(component.typeId),
        fields,
        fieldsByJsName: new Map(fields.filter((f) => !f.bindingOnly).map((f) => [f.jsName, f])),
        readOnly: component.readOnly === true
      });
    }
  }
  /** The component named `name`; throws naming the fix when this engine does not reflect it. */
  component(name) {
    const info = this.m_ByName.get(name);
    if (!info) {
      throw new OpenEngineError(
        "InvalidArgument",
        `This engine module has no reflected component named '${name}'. Check the name against generated/components.d.ts, or serve the engine module that ships with this library.`
      );
    }
    return info;
  }
  /** The field `jsName` of `component`; throws listing the valid names when it is missing. */
  field(component, jsName) {
    const field = component.fieldsByJsName.get(jsName);
    if (!field) {
      const advice = fogColorAdvice(component.name, jsName) ?? `Its fields are: ${[...component.fieldsByJsName.keys()].join(", ")}.`;
      throw new OpenEngineError("InvalidArgument", `${component.name} has no field '${jsName}'. ${advice}`);
    }
    return field;
  }
  /** The bindingOnly field `jsName` of `component`, which the library reads and writes for the page. */
  libraryField(component, jsName) {
    const field = component.fields.find((f) => f.bindingOnly && f.jsName === jsName);
    if (!field) {
      throw new OpenEngineError("VersionMismatch", `${component.name} has no field '${jsName}', which this library needs: the engine module is from another release. Serve the engine module that ships with this library.`);
    }
    return field;
  }
  /** Throws when the engine writes `component`: plain JavaScript gets the type check at runtime. */
  requireWritable(component) {
    if (!component.readOnly) return;
    const instead = kPageSetsInstead.get(component.name);
    throw new OpenEngineError("InvalidArgument", `A page cannot write ${component.name}: the engine writes it. ` + (instead ? `Set ${instead} instead.` : `entity.get(${component.name}) reads it.`));
  }
  /** The field `jsName` of `component` for a write; throws also when the engine writes it. */
  writableField(component, jsName) {
    const field = this.field(component, jsName);
    this.requireWritable(component);
    if (field.readOnly) throw new OpenEngineError("InvalidArgument", `${component.name}.${jsName} is read-only: the engine writes it.`);
    return field;
  }
};

// src/bridge.ts
var kErrorCodes = { [kDeviceLost]: "DeviceLost", [kOutOfMemory]: "OutOfMemory" };
var kMinimumScratchBytes = 1024;
var kPositionAxes = 3;
var kBasisElements = 9;
var kClipState = { time: 0, duration: 4, isPlaying: 8 };
function destroyedError(entity) {
  return new OpenEngineError("Destroyed", `Entity ${entityText(entity)} was destroyed; create a new one with scene.create.`);
}
var Bridge = class {
  contract = new CallContract();
  /** Every `ge_` call goes through this guarded view. */
  abi;
  /** The saves of the game; null without a game, and for a page that keeps none. */
  saves;
  m_Raw;
  m_Reflection = null;
  m_Transform = null;
  m_Parent = null;
  /** The module's memory (memory()). */
  m_Memory = new DataView(new ArrayBuffer(0));
  m_Scratch = 0;
  m_ScratchSize = 0;
  m_QueryBlock = 0;
  constructor(raw, saves) {
    this.m_Raw = raw;
    this.saves = saves;
    this.abi = guardAbi(() => this.module, this.contract);
  }
  /** The module itself, for its memory and for what the bridge calls after the contract ended. It is gone after shutdown. */
  get module() {
    if (!this.m_Raw) throw this.contract.refusal("The engine");
    return this.m_Raw;
  }
  get reflection() {
    if (!this.m_Reflection) throw new Error("the registry is read after ge_create");
    return this.m_Reflection;
  }
  /** Reads the components and their fields from the started engine (ge_reflection_json). */
  loadReflection() {
    this.m_Reflection = new Reflection(JSON.parse(this.readString(this.abi.ge_reflection_json())));
  }
  /** A scratch block of at least `size` bytes; valid until the next call to scratch. */
  scratch(size) {
    if (size > this.m_ScratchSize) {
      const bytes = Math.max(size, kMinimumScratchBytes), block = this.allocate(bytes);
      if (this.m_Scratch !== 0) this.module._free(this.m_Scratch);
      this.m_Scratch = block;
      this.m_ScratchSize = bytes;
    }
    return this.m_Scratch;
  }
  /**
   * The block a running query's calls use, allocated once for the module's lifetime. Not the
   * scratch arena: a query callback's own calls may reallocate that between two chunks.
   */
  queryBlock() {
    if (this.m_QueryBlock === 0) this.m_QueryBlock = this.allocate(kQueryBlockBytes);
    return this.m_QueryBlock;
  }
  /** A new block of the module's memory. A module without room gives the address 0, where the program's own data is. */
  allocate(bytes) {
    const block = this.module._malloc(bytes);
    if (block === 0) throw new OpenEngineError("OutOfMemory", `The engine has no memory left for the ${bytes} bytes of a call. Load fewer or smaller files.`);
    return block;
  }
  /** Writes `text` as NUL-terminated UTF-8 into the scratch arena. */
  writeString(text) {
    const bytes = new TextEncoder().encode(text);
    const ptr = this.scratch(bytes.length + 1);
    const heap = this.module.HEAPU8;
    heap.set(bytes, ptr);
    heap[ptr + bytes.length] = 0;
    return ptr;
  }
  readString(ptr) {
    const heap = this.module.HEAPU8;
    let end = ptr;
    while (heap[end] !== 0) ++end;
    return new TextDecoder().decode(heap.slice(ptr, end));
  }
  /** Ends the engine, whatever its start or its run left of it, and gives the GPU back to the browser. */
  shutdown() {
    const { module } = this;
    this.contract.markDisposed();
    try {
      if (!this.contract.trapped) {
        const code = module.ge_shutdown();
        this.saves?.takeLast();
        this.check(code, "engine.dispose");
      }
    } finally {
      this.m_Raw = null;
      module.end();
    }
  }
  /** Throws the engine's message when `code` is not kOk; `entities` as in refusal. */
  check(code, call, ...entities) {
    if (code !== kOk) throw this.refusal(kErrorCodes[code] ?? "Engine", call, ...entities);
  }
  /** Throws the end of the engine when `code`, which a frame in `call` returned, is not kOk: no later frame runs. */
  checkFrame(code, call) {
    if (code === kGameEnded) throw gameEndedError(call);
    if (code !== kOk) throw endedError(this.refusal(kErrorCodes[code] ?? "Engine", call), call);
  }
  /** The error for a load that ended with `status`, which is not Ready. */
  loadFailure(status, call) {
    return this.refusal(status === AssetStatus.OutOfMemory ? "OutOfMemory" : "LoadFailed", call);
  }
  /** The error for a call that just failed inside the engine; `entities` as in refusal. */
  failure(call, ...entities) {
    return this.refusal("Engine", call, ...entities);
  }
  /**
   * The error for the call that just failed: that one of `entities`, which the call named, is gone, or else the
   * engine's message with `code`. It asks the module itself, so a failed shutdown, which runs after the contract is
   * marked disposed, reports its own message.
   */
  refusal(code, call, ...entities) {
    const message = this.readString(this.module.ge_last_error());
    const destroyed = entities.find((entity) => entity !== kInvalidEntity && !this.exists(entity));
    if (destroyed !== void 0) return destroyedError(destroyed);
    const [, isApart, text] = /^(?:ge_\w+(:?) )?(.*)$/s.exec(message);
    return new OpenEngineError(code, isApart === "" ? `${call} ${text}` : `${call} failed: ${text}`);
  }
  /** The error for the generated script export that just failed: those keep their message apart from ge_last_error. */
  scriptFailure(call, code = "Engine") {
    const reason = this.readString(this.module.ge_last_script_error()).replace(/^\w+\.\w+ failed: /, "").replace(/\.$/, "");
    return new OpenEngineError(code, `${call} failed: ${reason}.`);
  }
  /** False for an entity that was destroyed, also by the engine or with its parent. */
  exists(entity) {
    return this.abi.ge_component_has(entity, this.transform.info.typeId) >= 0;
  }
  hasComponent(entity, component) {
    const result = this.abi.ge_component_has(entity, component.typeId);
    if (result < 0) throw this.failure(`has(${component.name})`, entity);
    return result === 1;
  }
  /** Writes the two halves of the parent's id, the index first; false for an entity without a parent. */
  readParent(entity, out) {
    const { info, entity: field } = this.parent;
    if (!this.hasComponent(entity, info)) return false;
    const ptr = this.fetchField(entity, info, field);
    const memory = this.memory();
    out[0] = memory.getUint32(ptr, true);
    out[1] = memory.getUint32(ptr + 4, true);
    return out[0] !== 0 || out[1] !== 0;
  }
  getField(entity, component, field) {
    const ptr = this.fetchField(entity, component, field);
    return decodeField(field, this.memory(), ptr);
  }
  /** Whether the field, which holds a GUID, holds the one with the bytes `guid`. */
  fieldHasGuid(entity, component, field, guid) {
    const ptr = this.fetchField(entity, component, field);
    const heap = this.module.HEAPU8;
    let i = 0;
    while (i < kGuidBytes && heap[ptr + i] === guid[i]) ++i;
    return i === kGuidBytes;
  }
  /** The entity's position relative to its parent, in meters. */
  readPosition(entity, out) {
    const { info, position } = this.transform;
    const ptr = this.fetchField(entity, info, position);
    const memory = this.memory();
    for (let i = 0; i < kPositionAxes; ++i) out[i] = memory.getFloat64(ptr + 8 * i, true);
  }
  writePosition(entity, value) {
    const { info, position } = this.transform;
    const ptr = this.scratch(position.size);
    const memory = this.memory();
    for (let i = 0; i < kPositionAxes; ++i) memory.setFloat64(ptr + 8 * i, value[i], true);
    this.storeField(entity, info, position, ptr);
  }
  /**
   * The entity's rotation times its scale, column-major. Returns the signs of the scale that made it, with a check of
   * the basis (checkedSigns): they lie behind the basis, so one call reads both.
   */
  readBasis(entity, out) {
    const { info, basis, scaleSigns: scaleSigns2 } = this.transform;
    const ptr = this.fetchFields(entity, info, basis, scaleSigns2);
    const memory = this.memory();
    for (let i = 0; i < kBasisElements; ++i) out[i] = memory.getFloat32(ptr + 4 * i, true);
    return memory.getUint32(ptr + scaleSigns2.offset - basis.offset, true);
  }
  /** Writes the basis, and gives `value` the numbers that a read has from now on. */
  writeBasis(entity, value) {
    const { info, basis } = this.transform;
    const ptr = this.scratch(basis.size);
    const memory = this.memory();
    for (let i = 0; i < kBasisElements; ++i) memory.setFloat32(ptr + 4 * i, value[i], true);
    if (this.storeField(entity, info, basis, ptr) === kOk) return;
    for (let i = 0; i < kBasisElements; ++i) value[i] = this.memory().getFloat32(ptr + 4 * i, true);
  }
  /** The signs that readBasis returns. */
  writeCheckedSigns(entity, signs) {
    const { info, scaleSigns: scaleSigns2 } = this.transform;
    const ptr = this.scratch(scaleSigns2.size);
    this.memory().setUint32(ptr, signs, true);
    this.storeField(entity, info, scaleSigns2, ptr);
  }
  /** The corners of the box in the world around the entity and everything below it, or null when nothing in there has a box. */
  entityBounds(entity) {
    const ptr = this.scratch(48);
    const result = this.abi.ge_entity_bounds(entity, ptr);
    if (result < 0) throw this.failure("entity.bounds", entity);
    if (result === 0) return null;
    const memory = this.memory();
    const read = (first) => [memory.getFloat64(ptr + 8 * first, true), memory.getFloat64(ptr + 8 * first + 8, true), memory.getFloat64(ptr + 8 * first + 16, true)];
    return { min: read(0), max: read(3) };
  }
  /** The box of what the entity itself draws, or null when it draws nothing. */
  entityOwnBox(entity) {
    const ptr = this.scratch(144);
    const result = this.abi.ge_entity_own_box(entity, ptr);
    if (result < 0) throw this.failure("a read of an entity", entity);
    if (result === 0) return null;
    const memory = this.memory(), at = (i) => memory.getFloat64(ptr + 8 * i, true);
    const read = (first) => [at(first), at(first + 1), at(first + 2)];
    return { position: read(0), basis: Float64Array.from({ length: 9 }, (_, i) => at(3 + i)), center: read(12), half: read(15) };
  }
  /** Gives the entity the built-in mesh `mesh` with the material of a GUID, or the default one for null; false when the engine refuses. */
  setMesh(entity, mesh, material) {
    const bytes = new TextEncoder().encode(mesh);
    const ptr = this.scratch(kGuidBytes + bytes.length + 1), name = ptr + kGuidBytes;
    const heap = this.module.HEAPU8;
    if (material) heap.set(material, ptr);
    heap.set(bytes, name);
    heap[name + bytes.length] = 0;
    return this.abi.ge_entity_set_mesh(entity, name, material ? ptr : 0) === kOk;
  }
  /** Gives the entity's mesh the material of a GUID; for null, the one that the mesh has without a material of the page. */
  setEntityMaterial(entity, guid) {
    this.check(this.abi.ge_entity_set_material(entity, guid ? this.writeGuid(guid) : 0), "entity.material", entity);
  }
  /** Makes a material with `values` (abi.ts, ge_material_create); returns the bytes of its GUID. */
  createMaterial(values, call) {
    const ptr = this.scratch(kGuidBytes + 4 * values.length);
    this.writeFloats(ptr + kGuidBytes, values);
    this.check(this.abi.ge_material_create(ptr + kGuidBytes, ptr), call);
    return this.module.HEAPU8.slice(ptr, ptr + kGuidBytes);
  }
  /** Reads what the model file says about the material of the entity's mesh, its values into `out`; null when no file made the mesh. */
  fileMaterial(entity, out) {
    const ptr = this.scratch(4 * (out.length + 3));
    const result = this.abi.ge_material_of_file(entity, ptr);
    if (result === kNoFileMaterial) return null;
    this.check(result, "entity.material", entity);
    const memory = this.memory(), word = (i) => memory.getUint32(ptr + 4 * (out.length + i), true);
    for (let i = 0; i < out.length; ++i) out[i] = memory.getFloat32(ptr + 4 * i, true);
    return { hasPicture: word(0) !== 0, load: word(1), index: word(2) };
  }
  /** The name that the model file gives the material of the entity's mesh. */
  fileMaterialName(entity) {
    const text = this.abi.ge_material_name_of_file(entity);
    if (text === 0) throw this.failure("material.name", entity);
    return this.readString(text);
  }
  /** Makes the entity's own copy of the material that its file gives its mesh; returns the bytes of its GUID. */
  copyFileMaterial(entity, call) {
    const ptr = this.scratch(kGuidBytes);
    this.check(this.abi.ge_material_copy_of_file(entity, ptr), call, entity);
    return this.module.HEAPU8.slice(ptr, ptr + kGuidBytes);
  }
  /** The bytes of the GUID of the color table that a Ready load brought. */
  colorTableGuid(load, call) {
    const ptr = this.scratch(kGuidBytes);
    if (this.abi.ge_color_table_guid(load, ptr) !== kOk) throw this.refusal("LoadFailed", call);
    return this.module.HEAPU8.slice(ptr, ptr + kGuidBytes);
  }
  /** Writes the values of a material. */
  setMaterial(guid, values, call) {
    const ptr = this.scratch(kGuidBytes + 4 * values.length);
    this.module.HEAPU8.set(guid, ptr);
    this.writeFloats(ptr + kGuidBytes, values);
    this.check(this.abi.ge_material_set(ptr, ptr + kGuidBytes), call);
  }
  /** Gives the material the picture of a load that is Ready, or none for kInvalidAsset; false when the engine refuses. */
  setMaterialTexture(guid, load) {
    return this.abi.ge_material_set_texture(this.writeGuid(guid), load) === kOk;
  }
  releaseMaterial(guid, call) {
    this.check(this.abi.ge_material_release(this.writeGuid(guid)), call);
  }
  /** Plays the sound of a Ready load at the entity, or everywhere for kInvalidEntity; kNoVoice on a machine that plays none. */
  playSound(load, entity, { position, volume, pitch, minDistance, loop }, call) {
    const start = this.scratch(kSoundStartBytes + 8), voice = start + kSoundStartBytes, memory = this.memory();
    for (let i = 0; i < 3; ++i) memory.setFloat64(start + SoundStartOffset.position + 8 * i, position[i], true);
    memory.setFloat32(start + SoundStartOffset.volume, volume, true);
    memory.setFloat32(start + SoundStartOffset.pitch, pitch, true);
    memory.setFloat32(start + SoundStartOffset.minDistance, minDistance, true);
    memory.setUint32(start + SoundStartOffset.loop, loop ? 1 : 0, true);
    this.check(this.abi.ge_sound_play(load, entity, start, voice), call, entity);
    return this.memory().getBigUint64(voice, true);
  }
  /** One value of the clip that the animated model plays now: its time or its duration in seconds, or 1 while it plays. */
  clipState(entity, value) {
    const ptr = this.scratch(12);
    this.check(this.abi.ge_animation_state(entity, ptr), `entity.animation.${value}`, entity);
    return this.memory().getFloat32(ptr + kClipState[value], true);
  }
  /** Gives the world the light of a look (sceneLookValue); returns the entities that hold it. */
  applySceneLook(look) {
    const ptr = this.scratch(32);
    if (this.abi.ge_scene_looks_apply(look, ptr) !== kOk) throw this.scriptFailure("scene.setLook");
    const heap = this.module.HEAPU8;
    const [sun, sky, volume, wind] = new BigUint64Array(heap.buffer, heap.byteOffset + ptr, 4);
    return { sun, sky, volume, wind };
  }
  /** Destroys what the page made or loaded, but none of `kept`. */
  clearScene(kept) {
    const ids = this.scratch(8 * kept.length), memory = this.memory();
    kept.forEach((id, i) => memory.setBigUint64(ids + 8 * i, id, true));
    this.check(this.abi.ge_scene_clear(ids, kept.length), "scene.clear");
  }
  /** From now on no query visits the entity, which the library made by itself. */
  leaveOutOfQueries(entity) {
    this.check(this.abi.ge_query_leave_out(entity), "scene.setLook", entity);
  }
  /** The color of the sun before the air of the sky. */
  sunColor(sun) {
    const ptr = this.scratch(12);
    this.check(this.abi.ge_sun_color(sun, ptr), "scene.sun.color", sun);
    const memory = this.memory();
    return new ReadonlyColor(memory.getFloat32(ptr, true), memory.getFloat32(ptr + 4, true), memory.getFloat32(ptr + 8, true), 1);
  }
  /** The color that the sky gives its sun in the frames to come, before its air. */
  setSunTint(sky, { r, g, b }) {
    this.check(this.abi.ge_sky_set_sun_tint(sky, r, g, b), "scene.sun.color", sky);
  }
  /** The width and height in pixels of each shadow map of the sun. */
  sunShadowMapSize() {
    const size = this.abi.ge_sun_shadow_map_size();
    if (size < 0) throw this.failure("scene.sun.shadowMapSize");
    return size;
  }
  setSunShadowMapSize(size) {
    this.check(this.abi.ge_sun_set_shadow_map_size(size), "scene.sun.shadowMapSize");
  }
  /** The entity whose Camera draws the picture; kInvalidEntity while no camera draws. */
  drawingCamera() {
    return this.abi.ge_scene_entity(SceneEntity.Camera);
  }
  /** The exposure of the Camera of an entity beside the light on the place in the last picture. */
  lightMeter(camera) {
    const ptr = this.scratch(12), found = this.abi.ge_light_meter(camera, ptr);
    if (found < 0) throw this.failure("engine.describe");
    const memory = this.memory(), [setEv, autoEv, manualEv] = [0, 4, 8].map((at) => memory.getFloat32(ptr + at, true));
    return { setEv, light: found === kNoDaylight ? "none" : found === 0 ? "unknown" : { autoEv, manualEv } };
  }
  /** From now on the picture is that of the camera, until it is switched off or another one is chosen. */
  chooseCamera(camera) {
    this.check(this.abi.ge_scene_set_camera(camera), "scene.camera", camera);
  }
  /** The nearest surface that the last picture shows at a point of the canvas, in CSS pixels; null for none. */
  pick(x, y) {
    const ptr = this.scratch(kPickHitBytes);
    const found = this.abi.ge_scene_pick(x, y, ptr);
    if (found < 0) throw this.failure("scene.pick");
    if (found === 0) return null;
    const memory = this.memory();
    const point = ptr + PickHitOffset.point, normal = ptr + PickHitOffset.normal;
    return {
      entity: memory.getBigUint64(ptr + PickHitOffset.entity, true),
      mesh: memory.getBigUint64(ptr + PickHitOffset.mesh, true),
      point: [memory.getFloat64(point, true), memory.getFloat64(point + 8, true), memory.getFloat64(point + 16, true)],
      normal: [memory.getFloat32(normal, true), memory.getFloat32(normal + 4, true), memory.getFloat32(normal + 8, true)],
      distance: memory.getFloat32(ptr + PickHitOffset.distance, true)
    };
  }
  /** Where the camera shows a point of the world, in CSS pixels of the canvas; null while there is no picture. */
  project(point) {
    const ptr = this.scratch(kScreenPointBytes);
    const found = this.abi.ge_scene_project(point[0], point[1], point[2], ptr);
    if (found < 0) throw this.failure("scene.project");
    if (found === 0) return null;
    const memory = this.memory();
    return {
      x: memory.getFloat32(ptr + ScreenPointOffset.x, true),
      y: memory.getFloat32(ptr + ScreenPointOffset.y, true),
      inView: memory.getInt32(ptr + ScreenPointOffset.inView, true) !== 0
    };
  }
  /** The engine's number of the key with the KeyboardEvent.code `code`; below 0 for a name that it does not know. */
  inputKey(code) {
    return this.abi.ge_input_key(this.writeString(code));
  }
  /** The address of the input of the last frame; with `takes`, of the frame that is next (abi.ts, ge_input_frame). */
  inputFrame(takes) {
    const block = this.abi.ge_input_frame(takes ? 1 : 0);
    if (block === 0) throw this.failure("engine.input");
    return block;
  }
  /** Gives the engine the files of a content pack beside those that it has. */
  mountContent({ name, bytes }, call) {
    const { abi } = this;
    abi.giveContentPack(bytes);
    const code = abi.ge_mount_content(this.writeString(name));
    if (code !== kOk) throw this.refusal(kErrorCodes[code] ?? "LoadFailed", call);
  }
  /** Tells the engine that no more content comes for its request of the pack `name`. `reason` says why something can still be missing. */
  endContentRequest(name, reason, call) {
    const text = this.writeString(`${name}\0${reason}`), reasonAt = text + new TextEncoder().encode(name).length + 1;
    this.check(this.abi.ge_end_content_request(text, reasonAt), call);
  }
  /** Makes the terrain of the scene. */
  createTerrain({ size, height, seed, relief, surface }, call) {
    const entity = this.scratch(24), description = entity + 8, memory = this.memory();
    this.abi.ge_ground_defaults(description);
    if (size !== void 0) memory.setFloat32(description, size, true);
    if (height !== void 0) memory.setFloat32(description + 4, height, true);
    if (seed !== void 0) memory.setUint32(description + 8, seed, true);
    if (relief !== void 0) memory.setUint8(description + 12, relief);
    if (surface !== void 0) memory.setUint8(description + 13, surface);
    const made = { relief: memory.getUint8(description + 12), surface: memory.getUint8(description + 13) };
    if (this.abi.ge_ground_create_terrain(description, entity) !== kOk) throw this.scriptFailure(call, "InvalidArgument");
    const id = this.memory().getBigUint64(entity, true);
    this.check(this.abi.ge_entity_mark_made(id), call, id);
    return { id, ...made };
  }
  /** Reads the height of the ground at the x and the z of `place` into `out`, in meters. False where the scene has none, or none yet. */
  readGroundHeight(place2, out, call) {
    const point = this.scratch(29), height = point + 24, found = point + 28, memory = this.memory();
    for (let i = 0; i < 3; ++i) memory.setFloat64(point + 8 * i, place2[i], true);
    if (this.abi.ge_ground_try_get_height(point, height, found) !== kOk) throw this.scriptFailure(call);
    const answer = this.memory();
    if (answer.getUint8(found) !== 1) return false;
    out[0] = answer.getFloat32(height, true);
    return true;
  }
  /** The wind at a point, in meters a second. */
  windAt(point, call) {
    const at = this.scratch(36), velocity = at + 24, memory = this.memory();
    for (let i = 0; i < 3; ++i) memory.setFloat64(at + 8 * i, point[i], true);
    if (this.abi.ge_wind_sample_now(at, velocity) !== kOk) throw this.scriptFailure(call);
    const answer = this.memory();
    return new ReadonlyVec3(answer.getFloat32(velocity, true), answer.getFloat32(velocity + 4, true), answer.getFloat32(velocity + 8, true));
  }
  /** The nearest entity with the name below `root`, or in the whole world for kInvalidEntity; kInvalidEntity for none. */
  findEntity(root, name, call) {
    const bytes = new TextEncoder().encode(name);
    const out = this.scratch(8 + bytes.length + 1);
    const heap = this.module.HEAPU8;
    heap.set(bytes, out + 8);
    heap[out + 8 + bytes.length] = 0;
    const found = this.abi.ge_entity_find(root, out + 8, out);
    if (found < 0) throw this.failure(call, root);
    return found === 0 ? kInvalidEntity : this.memory().getBigUint64(out, true);
  }
  /** The ids of the entity's direct children. */
  entityChildren(entity) {
    return this.entityList("ge_entity_children", entity, "entity.children");
  }
  /** The ids of every entity below the entity, a parent before its children. */
  entityDescendants(entity, call) {
    return this.entityList("ge_entity_descendants", entity, call);
  }
  /** The ids of the meshes that a part of a model with several materials draws; none for every other entity. */
  entitySurfaces(entity) {
    return this.entityList("ge_entity_surfaces", entity, "entity.material");
  }
  entityList(list, entity, call) {
    let capacity = 16;
    for (; ; ) {
      const ptr = this.scratch(8 * capacity);
      const count2 = this.abi[list](entity, ptr, capacity);
      if (count2 < 0) throw this.failure(call, entity);
      if (count2 <= capacity) {
        const heap = this.module.HEAPU8;
        return Array.from(new BigUint64Array(heap.buffer, heap.byteOffset + ptr, count2));
      }
      capacity = count2;
    }
  }
  /** The field's bytes for `value`, encoded on the JavaScript side so a bad value throws before any write. */
  encode(field, value) {
    const bytes = new Uint8Array(field.size);
    encodeField(field, value, new DataView(bytes.buffer), 0);
    return bytes;
  }
  setFieldBytes(entity, component, field, bytes) {
    const ptr = this.scratch(bytes.length);
    this.module.HEAPU8.set(bytes, ptr);
    this.storeField(entity, component, field, ptr);
  }
  setField(entity, component, field, value) {
    const ptr = this.scratch(field.size);
    encodeField(field, value, this.memory(), ptr);
    this.storeField(entity, component, field, ptr);
  }
  /**
   * Gives a light the values of ge_light_add in one call, each as the bytes of its field; one that is undefined stays.
   * `isNew` adds the light. Throws for a unit that the type cannot have, with nothing written.
   */
  writeLight(entity, isNew, values, call) {
    const ptr = this.scratch(4 * values.length), heap = this.module.HEAPU8;
    const [type, unit, intensity, innerCone, outerCone] = values.map((bytes, i) => {
      if (bytes) heap.set(bytes, ptr + 4 * i);
      return bytes ? ptr + 4 * i : 0;
    });
    const code = isNew ? this.abi.ge_light_add(entity, type, unit, intensity, innerCone, outerCone) : this.abi.ge_light_write(entity, type, unit, intensity, innerCone, outerCone);
    if (code !== kOk) throw this.refusal("InvalidArgument", call, entity);
  }
  entityEnabled(entity) {
    const enabled = this.abi.ge_entity_enabled(entity);
    if (enabled < 0) throw this.failure("entity.enabled", entity);
    return enabled === 1;
  }
  setEntityEnabled(entity, enabled) {
    this.check(this.abi.ge_entity_set_enabled(entity, enabled ? 1 : 0), "entity.enabled", entity);
  }
  /** Has the engine copy the field into the scratch block; returns its address there. */
  fetchField(entity, component, field) {
    return this.fetchFields(entity, component, field, field);
  }
  /** As fetchField for the bytes from `first` to the end of `last`, which has the higher offset. */
  fetchFields(entity, component, first, last) {
    const ptr = this.scratch(last.offset + last.size - first.offset);
    if (this.abi.ge_fields_get(entity, component.typeId, first.id, last.id, ptr) !== kOk)
      throw this.failure(`reading ${component.name}.${first.jsName}`, entity);
    return ptr;
  }
  /** Has the engine copy the field from `ptr`; returns the code of ge_field_set. */
  storeField(entity, component, field, ptr) {
    const code = this.abi.ge_field_set(entity, component.typeId, field.id, ptr);
    if (code < kOk) throw this.failure(`writing ${component.name}.${field.jsName}`, entity);
    return code;
  }
  get parent() {
    if (!this.m_Parent) {
      const info = this.reflection.component("Parent");
      this.m_Parent = { info, entity: this.reflection.field(info, "entity") };
    }
    return this.m_Parent;
  }
  get transform() {
    if (!this.m_Transform) {
      const info = this.reflection.component("Transform");
      this.m_Transform = {
        info,
        position: this.reflection.field(info, "position"),
        basis: this.reflection.field(info, "basis"),
        scaleSigns: this.reflection.libraryField(info, "scaleSigns")
      };
    }
    return this.m_Transform;
  }
  /** Writes a GUID into the scratch block; returns its address there. */
  writeGuid(guid) {
    const ptr = this.scratch(kGuidBytes);
    this.module.HEAPU8.set(guid, ptr);
    return ptr;
  }
  writeFloats(ptr, values) {
    const memory = this.memory();
    for (let i = 0; i < values.length; ++i) memory.setFloat32(ptr + 4 * i, values[i], true);
  }
  /** The module's memory. A heap growth replaces its buffer, so the view is made again then. */
  memory() {
    const heap = this.module.HEAPU8;
    if (this.m_Memory.buffer !== heap.buffer) this.m_Memory = new DataView(heap.buffer, heap.byteOffset, heap.byteLength);
    return this.m_Memory;
  }
};

// src/build-stamp.ts
var kPackageVersion = "2026.12.31-alpha.1";
var kEngineVersion = "2026.12.1-alpha.2";
var kCallsKey = "c2129631a027aa1f";

// src/canvas-claim.ts
var kSizeAttributes = ["width", "height"];
var kClaim = Symbol.for("openengine-web.canvas-claim");
var CanvasClaim = class {
  /** True once the engine goes away: a new start may then wait for the canvas. */
  ending = false;
  /** Resolves when nothing of this engine is left on the canvas. */
  ended;
  m_Canvas;
  m_Free;
  m_PageSize = [];
  m_End;
  /** `free` resolves when the canvas's earlier engine is gone. */
  constructor(canvas, free) {
    this.m_Canvas = canvas;
    this.m_Free = free;
    this.ended = new Promise((resolve) => {
      this.m_End = resolve;
    });
  }
  /** Waits for the end of the canvas's earlier engine, then keeps the size that the page gave the canvas. */
  async take() {
    await this.m_Free;
    this.m_PageSize = kSizeAttributes.map((name) => [name, this.m_Canvas.getAttribute(name)]);
  }
  /** Writes the page's size back. */
  restoreSize() {
    for (const [name, value] of this.m_PageSize) {
      if (value === null) this.m_Canvas.removeAttribute(name);
      else this.m_Canvas.setAttribute(name, value);
    }
  }
  /** Gives the canvas back to the page. */
  end() {
    this.ending = true;
    this.restoreSize();
    if (this.m_Canvas[kClaim] === this) delete this.m_Canvas[kClaim];
    this.m_End();
  }
};
function claimCanvas(canvas) {
  const earlier = canvas[kClaim];
  if (earlier && !earlier.ending) {
    throw new OpenEngineError(
      "CallOrder",
      "Engine.create: this canvas has an engine already, and one canvas has one engine. End that engine first: give Engine.create a `signal` and abort it when the page takes the canvas away (in React, in the cleanup of the effect), or call engine.dispose()."
    );
  }
  const claim = new CanvasClaim(canvas, earlier?.ended ?? Promise.resolve());
  canvas[kClaim] = claim;
  return claim;
}

// src/engine-files.ts
var kPackageHelp = `Load the page again: an old copy of a page asks for files that a newer release replaced. If the error stays, publish the openengine-* files of @game-crafters-guild/openengine-web ${kPackageVersion} (the release of this library). Vite, webpack 5 and Next.js copy them by themselves. When the development server of Vite 7 or older does not find them, put optimizeDeps: { exclude: ['@game-crafters-guild/openengine-web'] } in vite.config. With another bundler, copy the files to a folder of your site and pass its address as coreUrl.`;
var kGlue = {
  st: { name: "openengine-core.st.52f3f5cc25.js", bytes: 251596, url: () => new URL("./openengine-core.st.52f3f5cc25.js", import.meta.url) },
  mt: { name: "openengine-core.mt.ac96ae4a29.js", bytes: 273828, url: () => new URL("./openengine-core.mt.ac96ae4a29.js", import.meta.url) }
};
var kWasm = {
  st: { name: "openengine-core.st.7217797ade.wasm", bytes: 23698424, url: () => new URL("./openengine-core.st.7217797ade.wasm", import.meta.url) },
  mt: { name: "openengine-core.mt.bb567b48c1.wasm", bytes: 23850405, url: () => new URL("./openengine-core.mt.bb567b48c1.wasm", import.meta.url) }
};
var kMixerScript = { name: "openengine-mixer.67fcc449ec.js", bytes: 2322, url: () => new URL("./openengine-mixer.67fcc449ec.js", import.meta.url) };
var kMixerWasm = { name: "openengine-mixer.0929ad92c1.wasm", bytes: 58203, url: () => new URL("./openengine-mixer.0929ad92c1.wasm", import.meta.url) };
var kPack = [{ name: "openengine-core.pack.5b8e98826b.wasm", bytes: 2829651, url: () => new URL("./openengine-core.pack.5b8e98826b.wasm", import.meta.url) }];
var kTerrain = [{ name: "openengine-terrain.pack.731c6887a3.wasm", bytes: 275446, url: () => new URL("./openengine-terrain.pack.731c6887a3.wasm", import.meta.url) }];
var kByNeed = {
  layers: [{ name: "openengine-layers.pack.e406b8f2f5.wasm", bytes: 1434301, url: () => new URL("./openengine-layers.pack.e406b8f2f5.wasm", import.meta.url) }],
  moon: [{ name: "openengine-moon.pack.52fbdc6191.wasm", bytes: 1160575, url: () => new URL("./openengine-moon.pack.52fbdc6191.wasm", import.meta.url) }],
  "lens-dirt": [{ name: "openengine-lens-dirt.pack.da285fbbf8.wasm", bytes: 3084799, url: () => new URL("./openengine-lens-dirt.pack.da285fbbf8.wasm", import.meta.url) }],
  sea: [{ name: "openengine-sea.pack.90a35619d8.wasm", bytes: 440169, url: () => new URL("./openengine-sea.pack.90a35619d8.wasm", import.meta.url) }]
};
var kViteScripts = /\/node_modules\/\.(?:[^/]+\/)+deps\/(?=[^/]+$)/;
var kPackageFolder = "/node_modules/@game-crafters-guild/openengine-web/";
var kCdnFolder = /^https:\/\/cdn\.jsdelivr\.net\/npm\/@game-crafters-guild\/openengine-web(?:@[^/]*)?\//;
var kOwnCdnFolder = `https://cdn.jsdelivr.net/npm/@game-crafters-guild/openengine-web@${kPackageVersion}/`;
function ownAddress(file) {
  try {
    return file.url().href.replace(kViteScripts, kPackageFolder).replace(kCdnFolder, kOwnCdnFolder);
  } catch {
    throw new OpenEngineError(
      "LoadFailed",
      `The library cannot tell where ${file.name} is, because this script has no import.meta.url (a bundle in the iife or CommonJS form). Write the bundle as an ES module, or copy the openengine-* files of the package to a folder of your site and pass its address as coreUrl.`
    );
  }
}
function folderAddress(named2, resolveUrl, expected) {
  try {
    const folder = new URL(resolveUrl(named2));
    if (!folder.pathname.endsWith("/")) folder.pathname += "/";
    return folder.href;
  } catch {
    throw new OpenEngineError("InvalidArgument", `${expected} (got '${named2}').`);
  }
}
function engineFiles(build, coreUrl, resolveUrl) {
  const folder = coreUrl === void 0 ? null : folderAddress(
    String(coreUrl),
    resolveUrl,
    "coreUrl takes the address of the folder that holds the openengine-* files, such as '/openengine/'"
  );
  const located = (file) => ({ ...file, url: folder ? new URL(file.name, folder).href : ownAddress(file), help: kPackageHelp });
  return {
    glue: located(kGlue[build]),
    wasm: located(kWasm[build]),
    mixer: { script: located(kMixerScript), wasm: located(kMixerWasm) },
    pack: kPack.map(located),
    terrain: kTerrain.map(located),
    byNeed: Object.fromEntries(Object.entries(kByNeed).map(([name, files]) => [name, files.map(located)]))
  };
}

// src/engine-abi.ts
var kUnsignedExports = [
  "ge_load_asset",
  "ge_load_picture",
  "ge_load_color_table",
  "ge_load_sound",
  "ge_reflection_json",
  "ge_last_error",
  "ge_last_script_error",
  "ge_animation_clips",
  "ge_material_name_of_file",
  "ge_input_frame"
];
var kEntityExports = ["ge_instantiate_model", "ge_entity_create", "ge_entity_clone", "ge_scene_entity"];
var kSignedExports = [
  "ge_request_gpu",
  "ge_mount_content",
  "ge_end_content_request",
  "ge_entry_scene_state",
  "ge_tick",
  "ge_update_world",
  "ge_rest",
  "ge_resize",
  "ge_shutdown",
  "ge_asset_status",
  "ge_end_asset_load",
  "ge_color_table_guid",
  "ge_model_emissive_strength",
  "ge_entity_bounds",
  "ge_entity_own_box",
  "ge_entity_destroy",
  "ge_entity_mark_made",
  "ge_entity_parent",
  "ge_entity_children",
  "ge_entity_descendants",
  "ge_entity_surfaces",
  "ge_entity_set_mesh",
  "ge_entity_set_material",
  "ge_entity_find",
  "ge_entity_enabled",
  "ge_entity_set_enabled",
  "ge_material_create",
  "ge_material_of_file",
  "ge_material_copy_of_file",
  "ge_material_set",
  "ge_material_set_texture",
  "ge_material_release",
  "ge_component_add",
  "ge_component_remove",
  "ge_component_has",
  "ge_fields_get",
  "ge_field_set",
  "ge_light_add",
  "ge_light_write",
  "ge_query_begin",
  "ge_query_next_chunk",
  "ge_query_end",
  "ge_query_leave_out",
  "ge_animation_play",
  "ge_animation_play_section",
  "ge_animation_pause",
  "ge_animation_resume",
  "ge_animation_state",
  "ge_animation_set_time",
  "ge_scene_looks_apply",
  "ge_scene_pick",
  "ge_scene_project",
  "ge_sun_color",
  "ge_sky_set_sun_tint",
  "ge_sun_shadow_map_size",
  "ge_sun_set_shadow_map_size",
  "ge_is_phone_or_tablet",
  "ge_scene_set_background",
  "ge_scene_set_camera",
  "ge_scene_clear",
  "ge_frame_is_whole",
  "ge_game_has_shown_picture",
  "ge_light_meter",
  "ge_sound_play",
  "ge_sound_has_output",
  "ge_sound_set",
  "ge_sound_is_playing",
  "ge_sound_stop",
  "ge_input_key",
  "ge_ground_defaults",
  "ge_ground_create_terrain",
  "ge_ground_try_get_height",
  "ge_sea_set_pictures",
  "ge_wind_sample_now"
];
var kEntityArguments = {
  ge_instantiate_model: [1],
  ge_entity_clone: [0, 1],
  ge_entity_bounds: [0],
  ge_entity_own_box: [0],
  ge_entity_destroy: [0],
  ge_entity_children: [0],
  ge_entity_descendants: [0],
  ge_entity_set_mesh: [0],
  ge_entity_set_material: [0],
  ge_entity_parent: [0, 1],
  ge_entity_find: [0],
  ge_entity_enabled: [0],
  ge_entity_set_enabled: [0],
  ge_material_of_file: [0],
  ge_material_name_of_file: [0],
  ge_material_copy_of_file: [0],
  ge_entity_surfaces: [0],
  ge_component_add: [0],
  ge_component_remove: [0],
  ge_component_has: [0],
  ge_fields_get: [0],
  ge_field_set: [0],
  ge_light_add: [0],
  ge_light_write: [0],
  ge_sound_play: [1],
  ge_animation_clips: [0],
  ge_animation_play: [0],
  ge_animation_play_section: [0],
  ge_animation_pause: [0],
  ge_animation_resume: [0],
  ge_animation_state: [0],
  ge_animation_set_time: [0],
  ge_sun_color: [0],
  ge_sky_set_sun_tint: [0],
  ge_sea_set_pictures: [0],
  ge_query_leave_out: [0],
  ge_scene_set_camera: [0],
  ge_entity_mark_made: [0]
};
var kNamedArguments = 6;
function requireEntityId(name, value) {
  if (typeof value === "bigint" && BigInt.asUintN(64, value) === value) return;
  const shown2 = typeof value === "bigint" ? `${value}n` : String(value);
  throw new TypeError(`${name}: an entity id is a bigint from 0n to 2n ** 64n - 1n, as ge_entity_create returns it; got ${shown2} (${typeof value}).`);
}
function checkEntityArguments(name, call, count2) {
  if (count2 > kNamedArguments) throw new Error(`${name} has ${count2} arguments, and checkEntityArguments passes ${kNamedArguments} on: name the others there.`);
  const isFirst = kEntityArguments[name].includes(0), isSecond = kEntityArguments[name].includes(1);
  return (a, b, c, d, e, f) => {
    if (isFirst) requireEntityId(name, a);
    if (isSecond) requireEntityId(name, b);
    return call(a, b, c, d, e, f);
  };
}
function endModule(module, drew = false) {
  module.geReleasePage?.();
  silence(module);
  for (const device of module.miniaudio?.devices ?? []) void device?.webaudio?.close();
  module.PThread?.terminateRuntime();
  if (drew) module.canvas.getContext("webgpu")?.getConfiguration?.()?.device.destroy();
}
function silence({ geSound, miniaudio }) {
  geSound?.end();
  if (!miniaudio) return;
  for (const type of miniaudio.unlock_event_types) document.removeEventListener(type, miniaudio.unlock, true);
  for (const device of miniaudio.devices) {
    if (!device?.webaudio) continue;
    device.scriptNode.onaudioprocess = null;
    device.webaudio.suspend().catch(() => {
    });
  }
}
function memoryReader(module) {
  const { wasmMemory } = module;
  if (!wasmMemory) return () => module.HEAPU8;
  let view = module.HEAPU8;
  return () => {
    const { buffer } = wasmMemory;
    if (view.buffer !== buffer) view = new Uint8Array(buffer);
    return view;
  };
}
function watchForStop() {
  let told = null, settle;
  const stopped = new Promise((resolve) => {
    settle = resolve;
  });
  return { stopped, stopReason: () => told, tell: (reason) => settle(told ??= String(reason || "abort() with no reason")) };
}
function adaptModule(module, answers, downloads) {
  let drew = false;
  const abi = {
    _malloc: (size) => module._malloc(size) >>> 0,
    _free: module._free,
    ge_create: (ownsPage, logLevel) => {
      drew = true;
      const code = module._ge_create(ownsPage, logLevel);
      drew = code === 0;
      return code;
    },
    giveContentPack: (pack) => {
      module.geContentPack = pack;
    },
    giveSaves: (saves) => {
      module.geSaves = saves;
    },
    onBeforeRender: (callback) => {
      module.onBeforeRender = callback;
    },
    onContentNeeded: (callback) => {
      module.onContentNeeded = callback;
    },
    fetchFilesWith: (start) => {
      module.fetchFile = start;
    },
    placeOnCanvas: (clientX, clientY) => module.gePlaceOnCanvas(clientX, clientY),
    silence: () => silence(module),
    end: () => endModule(module, drew)
  };
  for (const name of kSignedExports) abi[name] = module[`_${name}`];
  for (const name of kUnsignedExports) {
    const exported = module[`_${name}`];
    abi[name] = exported && ((...args) => exported(...args) >>> 0);
  }
  for (const name of kEntityExports) {
    const exported = module[`_${name}`];
    abi[name] = exported && ((...args) => BigInt.asUintN(64, exported(...args)));
  }
  for (const name of Object.keys(kEntityArguments)) {
    const call = abi[name];
    abi[name] = call && checkEntityArguments(name, call, module[`_${name}`].length);
  }
  Object.defineProperty(abi, "HEAPU8", { get: memoryReader(module), enumerable: true });
  return Object.assign(abi, answers, downloads);
}

// src/file-bytes.ts
var kFirstBytes = 64 * 1024;
var FileBytes = class {
  m_Block;
  m_Used = 0;
  constructor(expected) {
    this.m_Block = new Uint8Array(expected || kFirstBytes);
  }
  add(piece) {
    const end = this.m_Used + piece.byteLength;
    if (end > this.m_Block.byteLength) {
      const larger = new Uint8Array(Math.max(end, 2 * this.m_Block.byteLength));
      larger.set(this.whole);
      this.m_Block = larger;
    }
    this.m_Block.set(piece, this.m_Used);
    this.m_Used = end;
  }
  get whole() {
    return this.m_Block.subarray(0, this.m_Used);
  }
};

// src/save-database.ts
var kFiles = "files";
var kVersion = 1;
var kPartBytes = 1024 * 1024;
function entriesOf({ path, bytes, time }) {
  const size = bytes?.byteLength ?? 0;
  if (size <= kPartBytes) return [{ path, part: 0, bytes, size, time }];
  return Array.from({ length: Math.ceil(size / kPartBytes) }, (_, part) => ({ path, part, bytes: bytes.slice(part * kPartBytes, (part + 1) * kPartBytes), size, time }));
}
function filesOf(entries) {
  const files = [];
  let end = 0;
  for (const { path, part, bytes, size, time } of entries) {
    const isWhole = !bytes || bytes.byteLength === size;
    if (part === 0) {
      files.push({ path, bytes: isWhole ? bytes : new Uint8Array(size), time });
      end = 0;
    }
    if (isWhole) continue;
    files.at(-1).bytes.set(bytes, end);
    end += bytes.byteLength;
  }
  return files;
}
function openConnection(name) {
  return new Promise((resolve, reject) => {
    if (!globalThis.indexedDB) throw new DOMException("the page has no indexedDB", "SecurityError");
    const request = indexedDB.open(name, kVersion);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(kFiles, { keyPath: ["path", "part"] });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
function transact(connection, changes) {
  return new Promise((resolve, reject) => {
    const transaction = connection.transaction(kFiles, "readwrite"), files = transaction.objectStore(kFiles);
    transaction.oncomplete = () => resolve();
    transaction.onabort = () => reject(transaction.error);
    try {
      for (const { path, file } of changes) {
        files.delete(IDBKeyRange.bound([path], [path, []]));
        if (!file || file.bytes) files.delete(IDBKeyRange.bound([`${path}/`], [`${path}0`]));
        if (file) for (const entry of entriesOf(file)) files.put(entry);
      }
    } catch (error) {
      transaction.abort();
      throw error;
    }
    transaction.commit();
  });
}
var BrowserSaveDatabase = class {
  m_Name;
  /** Null after the browser closed it, for example because the visitor deleted the data of the site. */
  m_Connection = null;
  m_Opening = null;
  constructor(name, connection) {
    this.m_Name = name;
    this.follow(connection);
  }
  read() {
    return new Promise((resolve, reject) => {
      const request = this.m_Connection.transaction(kFiles).objectStore(kFiles).getAll();
      request.onsuccess = () => {
        try {
          resolve(filesOf(request.result));
        } catch (error) {
          reject(error);
        }
      };
      request.onerror = () => reject(request.error);
    });
  }
  async write(changes) {
    if (this.m_Connection) {
      try {
        return await transact(this.m_Connection, changes);
      } catch (error) {
        if (!(error instanceof DOMException) || error.name !== "InvalidStateError") throw error;
        this.m_Connection = null;
      }
    }
    return transact(await this.connect(), changes);
  }
  close() {
    this.m_Connection?.close();
    this.m_Connection = null;
  }
  connect() {
    this.m_Opening ??= openConnection(this.m_Name).then((connection) => this.follow(connection)).finally(() => {
      this.m_Opening = null;
    });
    return this.m_Opening;
  }
  follow(connection) {
    const forget = () => {
      if (this.m_Connection === connection) this.m_Connection = null;
    };
    connection.onclose = forget;
    connection.onversionchange = () => {
      forget();
      connection.close();
    };
    this.m_Connection = connection;
    return connection;
  }
};
async function openSaveDatabase(name) {
  return new BrowserSaveDatabase(name, await openConnection(name));
}

// src/host.ts
function adapterOptions() {
  const ignored = navigator.userAgentData?.platform === "Windows";
  return ignored ? { featureLevel: "core" } : { featureLevel: "core", powerPreference: "high-performance" };
}
function observePixelRatio(callback) {
  let query;
  const watch = () => {
    query = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
    query.addEventListener("change", changed, { once: true });
  };
  const changed = () => {
    watch();
    callback();
  };
  watch();
  return () => query.removeEventListener("change", changed);
}
function browserHost() {
  return {
    requestAnimationFrame: (callback) => requestAnimationFrame(callback),
    cancelAnimationFrame: (handle) => cancelAnimationFrame(handle),
    setTimeout: (callback, delayMs) => window.setTimeout(callback, delayMs),
    clearTimeout: (handle) => window.clearTimeout(handle),
    nowMs: () => performance.now(),
    isHidden: () => document.visibilityState === "hidden",
    onVisibilityChange(callback) {
      document.addEventListener("visibilitychange", callback);
      return () => document.removeEventListener("visibilitychange", callback);
    },
    onPageHide(callback) {
      window.addEventListener("pagehide", callback);
      return () => window.removeEventListener("pagehide", callback);
    },
    openSaveDatabase,
    isStorageBlocked() {
      try {
        return !globalThis.indexedDB || !globalThis.localStorage;
      } catch {
        return true;
      }
    },
    observeResize(element, callback) {
      const observer = new ResizeObserver(() => callback());
      observer.observe(element);
      const endRatio = observePixelRatio(callback);
      return () => {
        observer.disconnect();
        endRatio();
      };
    },
    devicePixelRatio: () => window.devicePixelRatio || 1,
    crossOriginIsolated: () => globalThis.crossOriginIsolated === true,
    async startsBlobWorkers() {
      const address = URL.createObjectURL(new Blob(["postMessage(null)"], { type: "text/javascript" }));
      let worker;
      try {
        return await new Promise((resolve) => {
          worker = new Worker(address, { type: "module" });
          worker.onmessage = () => resolve(true);
          worker.onerror = () => resolve(false);
        });
      } catch {
        return false;
      } finally {
        worker?.terminate();
        URL.revokeObjectURL(address);
      }
    },
    hasDocument: () => typeof document !== "undefined",
    isSecureContext: () => globalThis.isSecureContext !== false,
    pageOrigin: () => location.origin,
    hasWebGPU: () => navigator.gpu !== void 0,
    requestAdapter: async () => await navigator.gpu?.requestAdapter(adapterOptions()).catch(() => null) ?? null,
    resolveUrl: (url) => new URL(url, document.baseURI).href,
    log: (message) => console.info(message),
    logWarning: (message) => console.warn(message),
    logError: (message) => console.error(message),
    reportError: (error) => globalThis.reportError(error),
    elementOver(canvas) {
      const { left, top, width, height } = canvas.getBoundingClientRect(), root = canvas.getRootNode();
      const over = getComputedStyle(canvas).pointerEvents === "none" ? null : root.elementFromPoint(left + width / 2, top + height / 2);
      if (!over || over === canvas || over.contains(canvas)) return null;
      const name = over.id ? ` id="${over.id}"` : over.classList.length > 0 ? ` class="${over.classList}"` : "";
      return `<${over.localName}${name}>`;
    },
    onUncaughtError(callback) {
      const onThrow = (event) => callback(event.error ?? event.message);
      const onReject = (event) => callback(event.reason);
      window.addEventListener("error", onThrow);
      window.addEventListener("unhandledrejection", onReject);
      return () => {
        window.removeEventListener("error", onThrow);
        window.removeEventListener("unhandledrejection", onReject);
      };
    }
  };
}

// src/html-page.ts
var kPageStartBytes = 1024;
function isHtmlPage(type, body) {
  const saysPage = type?.toLowerCase().startsWith("text/html") ?? false;
  if (!body) return saysPage;
  const start = new TextDecoder().decode(body.subarray(0, kPageStartBytes)).trimStart();
  return saysPage ? start.startsWith("<") : /^<(?:!doctype\s+html|html)\b/i.test(start);
}

// src/linked-signal.ts
function linkedController(outer) {
  const controller = new AbortController(), end = () => controller.abort(outer.reason);
  if (outer?.aborted) end();
  outer?.addEventListener("abort", end);
  return { controller, release: () => outer?.removeEventListener("abort", end) };
}

// src/gltf-files.ts
var kNoFolder = "a file that the visitor opened has no folder. Save the model as one .glb file";
var kNoAddress = "the name makes no address. Correct it in the model";
var kOnADisk = "the name is a path on the disk of its author. Put the file beside the model, and correct the name in the model";
var kOtherSite = "a model gets files from its own site only. Put the file beside the model, and correct the name in the model";
var kEmpty = "the file is empty";
function addressOf(name, url) {
  if (/^(?:blob|data):/i.test(url)) return kNoFolder;
  const model = new URL(url);
  let address;
  try {
    address = new URL(name, model);
  } catch {
    return kNoAddress;
  }
  if (address.protocol === model.protocol && address.host === model.host) {
    address.hash = "";
    return address;
  }
  return /^(?:file|[a-z]):$/.test(address.protocol) ? kOnADisk : kOtherSite;
}
var NamedFile = class {
  /** Null for a file that the page does not ask for. */
  address;
  m_Name;
  m_Bytes = null;
  m_WhyNot;
  /** What the model reads of it as a buffer; null while only pictures lie in it. */
  m_NeededBytes = null;
  constructor(name, address) {
    const isRefused = typeof address === "string";
    this.address = isRefused ? null : address.href;
    this.m_Name = shortened(name);
    this.m_WhyNot = isRefused ? address : "";
  }
  get bytes() {
    return this.m_Bytes;
  }
  /** The model reads the first `bytes` of the file as a buffer. A size that is no number asks for none: the engine reports it. */
  holdBuffer(bytes) {
    this.m_NeededBytes = Math.max(this.m_NeededBytes ?? 0, Number(bytes) || 0);
  }
  /** The least size of the file, which the model says; 0 for a picture. */
  get bufferBytes() {
    return this.m_NeededBytes ?? 0;
  }
  /** What came of `address`: the bytes, or why there are none. */
  take(answer) {
    if (typeof answer === "string") this.m_WhyNot = answer;
    else if (answer.byteLength === 0) this.m_WhyNot = kEmpty;
    else this.m_Bytes = answer;
  }
  /** Why there are no bytes, as a sentence without its period. */
  get absence() {
    return `'${this.m_Name}' ${this.address ? `did not come from ${this.address}` : "was not fetched"}: ${this.m_WhyNot}`;
  }
  /** Why the model cannot load with what came, as the end of a sentence; null when it can, as without a picture. */
  get refusal() {
    if (this.m_NeededBytes === null) return null;
    if (!this.m_Bytes) return `its file ${this.absence}`;
    if (this.m_Bytes.byteLength >= this.m_NeededBytes) return null;
    return `its file '${this.m_Name}' holds ${this.m_Bytes.byteLength} bytes, and the model needs ${this.m_NeededBytes}. Export the model again, or copy the whole file`;
  }
};
function streamOf(view) {
  const stream = view.extensions?.EXT_meshopt_compression;
  return typeof stream === "object" ? stream : null;
}
function placesOf(view) {
  const stream = streamOf(view);
  return stream ? [view, stream] : [view];
}
function unreadBuffers(views) {
  const unread = /* @__PURE__ */ new Set(), read = /* @__PURE__ */ new Set();
  for (const view of views) {
    const stream = streamOf(view);
    (stream ? unread : read).add(view.buffer);
    if (stream) read.add(stream.buffer);
  }
  for (const buffer of read) unread.delete(buffer);
  return unread;
}
function pictureType(bytes) {
  if (bytes[0] === 137 && bytes[1] === 80) return "image/png";
  return bytes[0] === 255 && bytes[1] === 216 ? "image/jpeg" : void 0;
}
var kMagic = 1179937895;
var kVersion2 = 2;
var kJsonType = 1313821514;
var kBinaryType = 5130562;
var kChunkHeaderBytes = 8;
var kBlank = 32;
var kGlbHeaderBytes = 12;
function glbSize(header) {
  const [magic, version, size] = [0, 4, 8].map((at) => new DataView(header.buffer, header.byteOffset).getUint32(at, true));
  return magic === kMagic && version === kVersion2 ? size : 0;
}
var paddingOf = (size) => -size & 3;
function headOf(document2, size) {
  const json = new TextEncoder().encode(JSON.stringify(document2));
  const start = kGlbHeaderBytes + kChunkHeaderBytes, end = start + json.byteLength + paddingOf(json.byteLength);
  const head = new Uint8Array(end + (size > 0 ? kChunkHeaderBytes : 0)), view = new DataView(head.buffer);
  const write = (at, words) => words.forEach((word, index) => view.setUint32(at + 4 * index, word, true));
  write(0, [kMagic, kVersion2, head.byteLength + size, end - start, kJsonType]);
  head.fill(kBlank, start, end).set(json, start);
  if (size > 0) write(end, [size, kBinaryType]);
  return head;
}
var LinkedGltf = class {
  /** In the order in which the model names them. */
  files;
  m_Document;
  m_FileOf = /* @__PURE__ */ new Map();
  /** `document` is what the page got from `url`. */
  constructor(document2, url) {
    this.m_Document = document2;
    const { buffers = [], bufferViews = [], images = [] } = document2;
    const unread = unreadBuffers(bufferViews), files = /* @__PURE__ */ new Map();
    const link = (owner) => {
      const name = owner.uri;
      if (typeof name !== "string" || name === "" || name.startsWith("data:")) return null;
      const address = addressOf(name, url), key = typeof address === "string" ? name : address.href;
      const file = files.get(key) ?? new NamedFile(name, address);
      files.set(key, file);
      this.m_FileOf.set(owner, file);
      return file;
    };
    buffers.forEach((buffer, index) => {
      if (!unread.has(index)) link(buffer)?.holdBuffer(buffer.byteLength);
    });
    for (const { buffer, byteOffset = 0, byteLength } of bufferViews.flatMap(placesOf)) {
      this.m_FileOf.get(buffers[buffer])?.holdBuffer(byteOffset + byteLength);
    }
    for (const image of images) if (image.bufferView === void 0) link(image);
    this.files = [...files.values()];
  }
  /**
   * The .glb with the same content, once each file has its answer, in pieces: the module makes one block of them, so the
   * page holds each file once. The files are the binary chunk, which is a new buffer 0. The images keep their order, and one
   * that did not come stays in the list without bytes.
   */
  toGlb() {
    const document2 = this.m_Document, { buffers = [], bufferViews = [], images = [] } = document2;
    const pieces = [], starts = /* @__PURE__ */ new Map();
    let size = 0;
    for (const file of this.files) {
      if (!file.bytes) continue;
      const padding = new Uint8Array(paddingOf(file.bytes.byteLength));
      pieces.push(file.bytes, padding);
      starts.set(file, size);
      size += file.bytes.byteLength + padding.byteLength;
    }
    const move = (place2) => {
      const file = this.m_FileOf.get(buffers[place2.buffer]);
      if (file) Object.assign(place2, { buffer: 0, byteOffset: (place2.byteOffset ?? 0) + starts.get(file) });
      else if (size > 0) ++place2.buffer;
    };
    for (const place2 of bufferViews.flatMap(placesOf)) move(place2);
    for (const buffer of buffers) if (this.m_FileOf.has(buffer)) delete buffer.uri;
    for (const image of images) {
      const file = this.m_FileOf.get(image);
      if (!file) continue;
      delete image.uri;
      if (!file.bytes) continue;
      image.bufferView = bufferViews.push({ buffer: 0, byteOffset: starts.get(file), byteLength: file.bytes.byteLength }) - 1;
      image.mimeType ??= pictureType(file.bytes);
    }
    if (size > 0) Object.assign(document2, { buffers: [{ byteLength: size }, ...buffers], bufferViews });
    return [headOf(document2, size), ...pieces];
  }
};
var isWellFormed = (list) => list === void 0 || Array.isArray(list) && list.every((item) => typeof item === "object" && item !== null);
function readLinkedGltf(file, url) {
  let document2;
  try {
    document2 = JSON.parse(new TextDecoder().decode(file));
  } catch {
    return null;
  }
  if (!document2 || ![document2.buffers, document2.bufferViews, document2.images].every(isWellFormed)) return null;
  const model = new LinkedGltf(document2, url);
  return model.files.length > 0 ? model : null;
}

// src/progress.ts
function downloadedPart({ loaded, total }) {
  return loaded / total;
}
function downloadTracker(onProgress) {
  return onProgress && ((files, signal) => trackDownload(files, onProgress, signal));
}
var FileCount = class {
  m_Decoded = 0;
  m_IsWhole = false;
  /** Content-Length: 0 without one, and null until the server has answered. */
  m_Length = null;
  /** The decompressed size, which the page knows beforehand or the header of a .glb says; 0 while nothing says it. */
  m_DecodedBytes;
  /** The response says that it is compressed. A host on another origin can hide that from the page. */
  m_SaysEncoded = false;
  m_Header = new Uint8Array(kGlbHeaderBytes);
  constructor(decodedBytes = 0) {
    this.m_DecodedBytes = decodedBytes;
  }
  /** The server answered, and the body follows. */
  start({ headers }) {
    const length2 = Number(headers.get("Content-Length")), encoding = headers.get("Content-Encoding");
    this.m_Length = length2 > 0 ? length2 : 0;
    this.m_SaysEncoded = !!encoding && encoding !== "identity";
  }
  get isWhole() {
    return this.m_IsWhole;
  }
  add(piece) {
    const missing = kGlbHeaderBytes - this.m_Decoded;
    if (missing > 0) this.m_Header.set(piece.subarray(0, missing), this.m_Decoded);
    this.m_Decoded += piece.byteLength;
    if (missing > 0 && this.m_Decoded >= kGlbHeaderBytes) this.m_DecodedBytes ||= glbSize(this.m_Header);
  }
  /** The whole body arrived, or no more of it comes and the download is complete without the rest. */
  end() {
    this.m_IsWhole = true;
  }
  /**
   * Against Content-Length, to which the bytes of a compressed body are scaled by its decompressed size; without
   * Content-Length, against the decompressed size. Null while the size is unknown: before the server answered, and for a
   * compressed file of unknown decompressed size until it has arrived. A file without a byte ends with 0 of 0.
   */
  get progress() {
    const decoded = this.m_Decoded, length2 = this.m_Length, decodedBytes = this.m_DecodedBytes;
    if (this.m_IsWhole) {
      const size = length2 && decodedBytes ? length2 : decoded;
      return { loaded: size, total: size };
    }
    if (length2 === null) return null;
    if (length2 === 0) return decodedBytes ? { loaded: Math.min(decodedBytes, decoded), total: decodedBytes } : null;
    const isEncoded = this.m_SaysEncoded || Math.max(decoded, decodedBytes) > length2;
    if (!isEncoded) return { loaded: decoded, total: length2 };
    return decodedBytes ? { loaded: Math.min(length2, Math.round(decoded * length2 / decodedBytes)), total: length2 } : null;
  }
};
var DownloadReport = class {
  m_Files = [];
  m_OnProgress;
  m_Signal;
  m_Reported = -1;
  constructor(onProgress, signal) {
    this.m_OnProgress = onProgress;
    this.m_Signal = signal;
  }
  /** One more file of the download, with its decompressed size when the page knows it beforehand. */
  add(decodedBytes = 0) {
    const file = new FileCount(decodedBytes);
    this.m_Files.push(file);
    return file;
  }
  /** Tells the page the bytes that arrived since the last call. */
  update() {
    if (this.m_Signal.aborted) return;
    let loaded = 0, total = 0;
    for (const { progress } of this.m_Files) {
      if (!progress) return;
      loaded += progress.loaded;
      total += progress.total;
    }
    const isDone = this.m_Files.every(({ isWhole }) => isWhole);
    if (isDone ? total === 0 : loaded <= this.m_Reported || loaded >= total) return;
    this.m_Reported = loaded;
    this.m_OnProgress({ loaded, total });
  }
};
async function trackDownload(files, onProgress, signal) {
  const report = new DownloadReport(onProgress, signal);
  const counts = files.map(({ copy, decodedBytes }) => {
    const count2 = report.add(decodedBytes);
    count2.start(copy);
    return count2;
  });
  report.update();
  await Promise.all(files.map(async ({ copy }, index) => {
    const count2 = counts[index];
    const broken = await readChunks(copy, (piece) => {
      count2.add(piece);
      report.update();
    });
    if (!broken) count2.end();
    if (counts.every(({ isWhole }) => isWhole)) report.update();
  }));
}
function dropAnswer(response) {
  response.body?.cancel().catch(() => {
  });
}
async function readChunks(response, onChunk) {
  const reader = response.body?.getReader();
  while (reader) {
    const chunk = await reader.read().catch((cause) => ({ cause }));
    if ("cause" in chunk) return chunk;
    if (chunk.done) break;
    onChunk(chunk.value);
  }
  return null;
}

// src/worker-pool.ts
var kFewestWorkers = 5;
var kSecondTryMilliseconds = 500;
function watchWorkers(module, signal, { stop: stop2, lose }) {
  const pool = module.PThread;
  const load = pool.loadWasmModuleToWorker, loaded = /* @__PURE__ */ new Set();
  const waits = /* @__PURE__ */ new Map();
  pool.loadWasmModuleToWorker = (worker) => new Promise((resolve) => {
    waits.set(worker, resolve);
    void load(worker).then(() => {
      waits.delete(worker);
      loaded.add(worker);
      resolve(worker);
    });
  });
  const watch = (worker, isSecond) => worker.addEventListener("error", (event) => {
    if (event.message || loaded.has(worker)) return stop2(event.message || "a worker thread stopped");
    event.stopImmediatePropagation();
    if (signal.aborted) return;
    if (isSecond) goOnWithout(worker);
    else setTimeout(() => {
      if (!signal.aborted) replace(worker);
    }, kSecondTryMilliseconds);
  });
  const remove = (worker) => {
    worker.terminate();
    pool.unusedWorkers.splice(pool.unusedWorkers.indexOf(worker), 1);
  };
  const goOnWithout = (worker) => {
    if (module.threadPoolSize <= kFewestWorkers) return lose();
    --module.threadPoolSize;
    remove(worker);
    waits.get(worker)?.();
  };
  const replace = (worker) => {
    const second = pool.allocateUnusedWorker();
    remove(worker);
    watch(second, true);
    const resolve = waits.get(worker);
    if (resolve) void pool.loadWasmModuleToWorker(second).then(resolve);
  };
  for (const worker of pool.unusedWorkers) watch(worker, false);
}

// src/engine-loader.ts
function missingFile({ name, url, help }, reason) {
  return new OpenEngineError("LoadFailed", `Could not load ${name} from ${url}: ${reason}. ${help}`);
}
var kStartAgain = "Load the page again.";
function brokenDownload({ name, url }, cause, again) {
  return new OpenEngineError("LoadFailed", `The download of ${name} from ${url} broke off (${String(cause)}). ${again}`, { cause });
}
function lostWorker({ name, url }) {
  return new OpenEngineError("LoadFailed", `Could not load ${name} from ${url} for a worker thread, also at a second try: the server refused it, the connection broke off, or the page's Content-Security-Policy does not name this address in its worker-src. Call Engine.create to start again.`);
}
async function requestFile(file, signal, cache = "default") {
  const response = await fetch(file.url, { signal, cache }).catch((error) => {
    throw signal.aborted ? error : missingFile(file, String(error));
  });
  const isPage = isHtmlPage(response.headers.get("Content-Type"));
  if (response.ok && !isPage) return response;
  dropAnswer(response);
  throw missingFile(file, response.ok ? "the server sent a web page in its place" : `HTTP ${response.status}`);
}
async function requestFiles(files, signal, track) {
  const responses = await Promise.all(files.map((file) => requestFile(file, signal)));
  return { responses, tracked: track ? responses.map((response, i) => ({ copy: response.clone(), decodedBytes: files[i].bytes })) : [] };
}
async function importGlue(file) {
  try {
    const glue = await import(
      /* @vite-ignore */
      /* webpackIgnore: true */
      /* turbopackIgnore: true */
      file.url
    );
    return glue.default;
  } catch (error) {
    throw missingFile(file, String(error));
  }
}
function readPack(files, responses, signal, again, onBytes) {
  return Promise.all(responses.map(async (response, i) => {
    const file = files[i], bytes = new FileBytes(file.bytes ?? 0);
    const broken = await readChunks(response, (piece) => {
      bytes.add(piece);
      onBytes?.(piece.byteLength);
    });
    if (broken) throw signal.aborted ? broken.cause : brokenDownload(file, broken.cause, again);
    const { whole } = bytes;
    if (file.bytes !== void 0 && whole.byteLength !== file.bytes) throw missingFile(file, `it has ${whole.byteLength} of its ${file.bytes} bytes`);
    return whole;
  }));
}
async function downloadPack(files, pageSignal, track, again, onBytes) {
  const { controller, release } = linkedController(pageSignal), { signal } = controller;
  try {
    const { responses, tracked } = await requestFiles(files, signal, track);
    const [bytes] = await Promise.all([readPack(files, responses, signal, again, onBytes), track?.(tracked, signal)]);
    return { name: files[0].name, bytes };
  } catch (error) {
    controller.abort(error);
    throw error;
  } finally {
    release();
  }
}
function downloadOf(files, again) {
  return files.length === 0 ? null : (signal, track, onBytes) => downloadPack(files, signal, track, again, onBytes);
}
function compilable({ name }, response, log) {
  const type = response.headers.get("Content-Type");
  if (type?.toLowerCase() === "application/wasm") return response;
  log.warning(`the server sends ${name} with the content type ${type ?? "(none)"}, so the browser cannot keep the compiled engine for the next visit. Send .wasm files as application/wasm.`);
  return new Response(response.body, { headers: { "Content-Type": "application/wasm" } });
}
async function compileModule(file, response, signal, log) {
  try {
    return await WebAssembly.compileStreaming(compilable(file, response, log));
  } catch (error) {
    if (signal.aborted) throw error;
    if (!(error instanceof WebAssembly.CompileError)) throw brokenDownload(file, error, kStartAgain);
    throw new OpenEngineError("LoadFailed", `The browser could not compile ${file.name} from ${file.url} (${error.message}). Publish the files as they are. A page with a Content-Security-Policy needs 'wasm-unsafe-eval' in its script-src.`, { cause: error });
  }
}
async function instantiateModule({ glue, wasm }, module, imports) {
  try {
    return await WebAssembly.instantiate(module, imports);
  } catch (error) {
    if (!(error instanceof WebAssembly.LinkError || error instanceof TypeError)) throw error;
    throw new OpenEngineError("VersionMismatch", `${wasm.name} and ${glue.name} are from different releases (${error.message}). Publish all files of one release together, and load the page without its cache.`, { cause: error });
  }
}
function requestGpu(module) {
  const answer = new Promise((resolve) => {
    module.onGpuAnswer = resolve;
  });
  module._ge_request_gpu?.();
  return answer;
}
var isPooled = (module) => module.PThread !== void 0;
function endStart(module) {
  module._ge_shutdown?.();
  endModule(module);
}
function startModule(createModule, files, wasm, canvas, signal, log) {
  return new Promise((resolve, reject) => {
    let started = null;
    const { stopped, stopReason, tell } = watchForStop();
    void stopped.then((reason) => reject(stoppedError("Engine.create", reason)));
    let workers = 0;
    const module = {
      canvas,
      geMixerFiles: { script: files.mixer.script.url, wasm: files.mixer.wasm.url, help: files.mixer.wasm.help },
      onAbort: tell,
      gpuPowerPreference: adapterOptions().powerPreference,
      // The glue waits on the callback alone: a failed compile rejects through here.
      instantiateWasm(imports, receive) {
        if (isPooled(module)) {
          workers = module.threadPoolSize;
          watchWorkers(module, signal, { stop: tell, lose: () => reject(lostWorker(files.glue)) });
        }
        compileModule(files.wasm, wasm, signal, log).then(async (compiled) => {
          const instance = await instantiateModule(files, compiled, imports);
          if (!signal.aborted) receive(instance, compiled);
        }).catch(reject);
        return {};
      }
    };
    signal.addEventListener("abort", () => {
      if (started) endStart(started);
      else module.PThread?.terminateAllThreads();
    });
    createModule(module).then((running) => {
      started = running;
      if (signal.aborted) return endStart(running);
      if (isPooled(module) && module.threadPoolSize < workers) {
        log.warning(`the engine runs with ${module.threadPoolSize} of its ${workers} worker threads, so a load can take longer: the browser did not get ${files.glue.name} from ${files.glue.url} for the others, also at a second try. A reload of the page asks for all of them again.`);
      }
      resolve({ module: running, answers: { gpu: requestGpu(running), stopped, stopReason } });
    }).catch(reject);
  });
}
async function loadCore(files, { canvas, signal: pageSignal, log, track }) {
  pageSignal.throwIfAborted();
  const { controller: downloads, release } = linkedController(pageSignal);
  const { signal } = downloads;
  const aborted = new Promise((_, reject) => signal.addEventListener("abort", () => reject(signal.reason)));
  const glueImport = importGlue(files.glue);
  const wasmStart = requestFiles([files.wasm], signal, track);
  const packStart = requestFiles(files.pack, signal, track);
  const started = Promise.all([
    Promise.all([glueImport, wasmStart]).then(([createModule, { responses }]) => {
      signal.throwIfAborted();
      return startModule(createModule, files, responses[0], canvas, signal, log);
    }),
    packStart.then(({ responses }) => readPack(files.pack, responses, signal, kStartAgain)),
    track && Promise.all([packStart, wasmStart]).then(([packFiles, wasmFiles]) => track([...packFiles.tracked, ...wasmFiles.tracked], signal))
  ]);
  try {
    const [{ module, answers }, pack] = await Promise.race([started, aborted]);
    const abi = adaptModule(module, answers, {
      downloadTerrain: downloadOf(files.terrain, "Call scene.createTerrain again."),
      contentDownload: (name) => downloadOf(files.byNeed[name] ?? [], kStartAgain)
    });
    abi.giveContentPack(pack);
    return abi;
  } catch (error) {
    downloads.abort(error);
    throw error;
  } finally {
    release();
  }
}

// src/page-log.ts
var PageLog = class {
  m_Host;
  /** The least that a line must be to reach the console, as ge_create takes it: the engine's own lines follow the same rule. */
  level;
  constructor(host, logLevel = "Warning") {
    this.m_Host = host;
    this.level = LogLevel[logLevel];
  }
  info(message) {
    if (this.level <= LogLevel.Info) this.m_Host.log(`OpenEngine: ${message}`);
  }
  warning(message) {
    if (this.level <= LogLevel.Warning) this.m_Host.logWarning(`OpenEngine: ${message}`);
  }
  error(message) {
    this.m_Host.logError(`OpenEngine: ${message}`);
  }
};

// src/project-files.ts
var kManifestName = "game-manifest.json";
var kDevelopmentMark = "-dev.";
var kPackage = "@game-crafters-guild/openengine-web";
var kExpected = "project takes the address of the folder of an exported game, such as './game/'";
var kManifestHelp = `The option ${kExpected}: the folder that has ${kManifestName} in it. An older editor exports a game without this file: export the game again.`;
var kGameFileHelp = "Load the page again: an old copy of a page asks for files that a newer export replaced. If the error stays, publish all files of the exported game again, as they are.";
function misfit(folder, release, engine, library) {
  const isSameVersion = engine === library.engine;
  const install = release && !release.includes(kDevelopmentMark) ? `, or install ${kPackage}@${release}` : !engine ? "" : `, or install ${isSameVersion ? "another" : "the"} version of the package whose entry in CHANGELOG.md names engine ${engine}`;
  return `The game in ${folder} does not fit this library: the game has ${engine ? `engine ${engine}` : release ? `the engine of release ${release}` : "an older engine"}, and ${kPackage} ${library.version} calls ${isSameVersion ? "another build of that engine" : `engine ${library.engine}`}. Export the game again with ${isSameVersion ? "the build of the editor that this library is from" : `the editor ${library.engine}`}${install}.`;
}
async function readManifest(folder, signal) {
  const file = { name: kManifestName, url: new URL(kManifestName, folder).href, help: kManifestHelp };
  const response = await requestFile(file, signal, "no-cache");
  try {
    return await response.json();
  } catch (error) {
    if (signal.aborted) throw error;
    throw new OpenEngineError("LoadFailed", `Could not read ${kManifestName} from ${file.url} (${String(error)}). ${kGameFileHelp}`, { cause: error });
  }
}
async function projectFiles(build, project2, resolveUrl, library, signal) {
  const folder = folderAddress(String(project2), resolveUrl, kExpected);
  const { release, engine, calls, gameId, cores, mixer, pack, byNeed } = await readManifest(folder, signal);
  if (calls !== library.calls) throw new OpenEngineError("VersionMismatch", misfit(folder, release, engine, library));
  const core = cores[build];
  if (!core) {
    throw new OpenEngineError("LoadFailed", build === "st" ? `The game in ${folder} has only the threaded build, and this page runs no threads. Serve the page with the headers Cross-Origin-Opener-Policy: same-origin and Cross-Origin-Embedder-Policy: require-corp, as the serve.py in that folder does, or export the game with both builds.` : `The game in ${folder} has only the single-threaded build. Give Engine.create threads: 'Off', or export the game with both builds.`);
  }
  const located = ({ name, bytes }) => ({ name, bytes, url: new URL(name, folder).href, help: kGameFileHelp });
  return {
    gameId,
    files: {
      glue: located(core.glue),
      wasm: located(core.wasm),
      mixer: { script: located(mixer.script), wasm: located(mixer.wasm) },
      pack: pack.map(located),
      terrain: [],
      byNeed: Object.fromEntries(Object.entries(byNeed).map(([name, files]) => [name, files.map(located)]))
    }
  };
}

// src/component-token.ts
var ComponentToken = class {
  name;
  constructor(name) {
    this.name = name;
  }
};
var FixedComponentToken = class extends ComponentToken {
};
function componentToken(name) {
  return new ComponentToken(name);
}
function fixedComponentToken(name) {
  return new FixedComponentToken(name);
}
function isFixedToken(token) {
  return token instanceof FixedComponentToken;
}

// generated/components.js
var AmbientOcclusionEffect = /* @__PURE__ */ componentToken("AmbientOcclusionEffect");
var BloomEffect = /* @__PURE__ */ componentToken("BloomEffect");
var BoneSocket = /* @__PURE__ */ componentToken("BoneSocket");
var Camera = /* @__PURE__ */ componentToken("Camera");
var ChromaticAberrationEffect = /* @__PURE__ */ componentToken("ChromaticAberrationEffect");
var ColorFilterEffect = /* @__PURE__ */ componentToken("ColorFilterEffect");
var ColorGradeEffect = /* @__PURE__ */ componentToken("ColorGradeEffect");
var ContrastAdaptiveSharpenEffect = /* @__PURE__ */ componentToken("ContrastAdaptiveSharpenEffect");
var CrtEffect = /* @__PURE__ */ componentToken("CrtEffect");
var CubeLutEffect = /* @__PURE__ */ componentToken("CubeLutEffect");
var DDGIVolume = /* @__PURE__ */ componentToken("DDGIVolume");
var DebandEffect = /* @__PURE__ */ componentToken("DebandEffect");
var DepthOfFieldEffect = /* @__PURE__ */ componentToken("DepthOfFieldEffect");
var ExposureAdjustmentEffect = /* @__PURE__ */ componentToken("ExposureAdjustmentEffect");
var FastBlurEffect = /* @__PURE__ */ componentToken("FastBlurEffect");
var FilmSimulationEffect = /* @__PURE__ */ componentToken("FilmSimulationEffect");
var HeatDistortionEffect = /* @__PURE__ */ componentToken("HeatDistortionEffect");
var HeightFogEffect = /* @__PURE__ */ componentToken("HeightFogEffect");
var Light = /* @__PURE__ */ componentToken("Light");
var MeshRenderer = /* @__PURE__ */ componentToken("MeshRenderer");
var OceanSurface = /* @__PURE__ */ componentToken("OceanSurface");
var OceanWaveSpectrum = /* @__PURE__ */ componentToken("OceanWaveSpectrum");
var PostProcessVolume = /* @__PURE__ */ componentToken("PostProcessVolume");
var ScreenSpaceReflectionsEffect = /* @__PURE__ */ componentToken("ScreenSpaceReflectionsEffect");
var ShadowSettingsEffect = /* @__PURE__ */ componentToken("ShadowSettingsEffect");
var SkyEnvironment = /* @__PURE__ */ componentToken("SkyEnvironment");
var Transform = /* @__PURE__ */ fixedComponentToken("Transform");
var VhsEffect = /* @__PURE__ */ componentToken("VhsEffect");
var VignetteEffect = /* @__PURE__ */ componentToken("VignetteEffect");
var VolumetricClouds = /* @__PURE__ */ componentToken("VolumetricClouds");
var VolumetricFogEffect = /* @__PURE__ */ componentToken("VolumetricFogEffect");
var WorldTransform = /* @__PURE__ */ fixedComponentToken("WorldTransform");

// generated/library-components.js
var LocalBounds = /* @__PURE__ */ componentToken("LocalBounds");
var Name = /* @__PURE__ */ componentToken("Name");
var Parent = /* @__PURE__ */ fixedComponentToken("Parent");
var WindVolume = /* @__PURE__ */ componentToken("WindVolume");

// src/math.ts
var kRadiansPerDegree = Math.PI / 180;
var kStraightUpCosine = 1e-6;
var kStraightUpSine = 1e-6;
var kFlatVolume = 1e-12;
function lengthOf(x, y, z) {
  return Math.sqrt(x * x + y * y + z * z);
}
function rotationFromAngles(angles, out) {
  const sinX = Math.sin(angles[0] * kRadiansPerDegree), cosX = Math.cos(angles[0] * kRadiansPerDegree);
  const sinY = Math.sin(angles[1] * kRadiansPerDegree), cosY = Math.cos(angles[1] * kRadiansPerDegree);
  const sinZ = Math.sin(angles[2] * kRadiansPerDegree), cosZ = Math.cos(angles[2] * kRadiansPerDegree);
  out[0] = cosY * cosZ + sinY * sinX * sinZ;
  out[1] = cosX * sinZ;
  out[2] = cosY * sinX * sinZ - sinY * cosZ;
  out[3] = sinY * sinX * cosZ - cosY * sinZ;
  out[4] = cosX * cosZ;
  out[5] = cosY * sinX * cosZ + sinY * sinZ;
  out[6] = sinY * cosX;
  out[7] = -sinX;
  out[8] = cosY * cosX;
}
function nearestTurn(angle, last) {
  return angle + 360 * Math.round((last - angle) / 360);
}
function headingStraightUp(rotation, lastY, lastZ) {
  const isNoseDown = rotation[7] < 0;
  const shown2 = Math.atan2(isNoseDown ? rotation[3] : -rotation[3], rotation[0]) / kRadiansPerDegree;
  const change = shown2 - (isNoseDown ? lastY - lastZ : lastY + lastZ);
  return lastY + (change - 360 * Math.round(change / 360)) / 2;
}
function anglesFromRotation(rotation, angles) {
  const lastX = angles[0], lastY = angles[1], lastZ = angles[2];
  const heading = lengthOf(rotation[6], 0, rotation[8]) < kStraightUpCosine ? headingStraightUp(rotation, lastY, lastZ) * kRadiansPerDegree : Math.atan2(rotation[6], rotation[8]);
  const sinY = Math.sin(heading), cosY = Math.cos(heading);
  const x = Math.atan2(-rotation[7], sinY * rotation[6] + cosY * rotation[8]) / kRadiansPerDegree;
  const y = heading / kRadiansPerDegree;
  const z = Math.atan2(sinY * rotation[5] - cosY * rotation[3], cosY * rotation[0] - sinY * rotation[2]) / kRadiansPerDegree;
  const nearX = nearestTurn(x, lastX), nearY = nearestTurn(y, lastY), nearZ = nearestTurn(z, lastZ);
  const overX = nearestTurn(180 - x, lastX), overY = nearestTurn(y + 180, lastY), overZ = nearestTurn(z + 180, lastZ);
  const near = (nearX - lastX) ** 2 + (nearY - lastY) ** 2 + (nearZ - lastZ) ** 2;
  const over = (overX - lastX) ** 2 + (overY - lastY) ** 2 + (overZ - lastZ) ** 2;
  angles[0] = over < near ? overX : nearX;
  angles[1] = over < near ? overY : nearY;
  angles[2] = over < near ? overZ : nearZ;
}
function rotationFromQuaternion(x, y, z, w, out) {
  const s = 2 / (x * x + y * y + z * z + w * w);
  out[0] = 1 - s * (y * y + z * z);
  out[1] = s * (x * y + w * z);
  out[2] = s * (x * z - w * y);
  out[3] = s * (x * y - w * z);
  out[4] = 1 - s * (x * x + z * z);
  out[5] = s * (y * z + w * x);
  out[6] = s * (x * z + w * y);
  out[7] = s * (y * z - w * x);
  out[8] = 1 - s * (x * x + y * y);
}
function quaternionFromAngles(angles, out) {
  const halfDegree = 0.5 * kRadiansPerDegree;
  const sinX = Math.sin(angles[0] * halfDegree), cosX = Math.cos(angles[0] * halfDegree);
  const sinY = Math.sin(angles[1] * halfDegree), cosY = Math.cos(angles[1] * halfDegree);
  const sinZ = Math.sin(angles[2] * halfDegree), cosZ = Math.cos(angles[2] * halfDegree);
  const w = cosY * cosX * cosZ + sinY * sinX * sinZ;
  const sign = w < 0 ? -1 : 1;
  out[0] = sign * (cosY * sinX * cosZ + sinY * cosX * sinZ);
  out[1] = sign * (sinY * cosX * cosZ - cosY * sinX * sinZ);
  out[2] = sign * (cosY * cosX * sinZ - sinY * sinX * cosZ);
  out[3] = sign * w;
}
function turnAboutOwnAxis(rotation, axis, degrees) {
  const sin = Math.sin(degrees * kRadiansPerDegree), cos = Math.cos(degrees * kRadiansPerDegree);
  const first = 3 * ((axis + 1) % 3), second = 3 * ((axis + 2) % 3);
  for (let row = 0; row < 3; ++row) {
    const a = rotation[first + row], b = rotation[second + row];
    rotation[first + row] = cos * a + sin * b;
    rotation[second + row] = cos * b - sin * a;
  }
}
function turnAboutAxis(rotation, axis, degrees) {
  const sin = Math.sin(degrees * kRadiansPerDegree), cos = Math.cos(degrees * kRadiansPerDegree);
  const ax = axis[0], ay = axis[1], az = axis[2];
  for (let column = 0; column < 9; column += 3) {
    const x = rotation[column], y = rotation[column + 1], z = rotation[column + 2];
    const along = (ax * x + ay * y + az * z) * (1 - cos);
    rotation[column] = x * cos + (ay * z - az * y) * sin + ax * along;
    rotation[column + 1] = y * cos + (az * x - ax * z) * sin + ay * along;
    rotation[column + 2] = z * cos + (ax * y - ay * x) * sin + az * along;
  }
}
function aimRotation(forward, up, rotation) {
  const fx = forward[0], fy = forward[1], fz = forward[2];
  let x = up[1] * fz - up[2] * fy, y = up[2] * fx - up[0] * fz, z = up[0] * fy - up[1] * fx;
  let length2 = lengthOf(x, y, z);
  if (length2 < kStraightUpSine) {
    const along = rotation[0] * fx + rotation[1] * fy + rotation[2] * fz;
    x = rotation[0] - along * fx;
    y = rotation[1] - along * fy;
    z = rotation[2] - along * fz;
    length2 = lengthOf(x, y, z);
  }
  if (length2 < kStraightUpSine) {
    x = rotation[4] * fz - rotation[5] * fy;
    y = rotation[5] * fx - rotation[3] * fz;
    z = rotation[3] * fy - rotation[4] * fx;
    length2 = lengthOf(x, y, z);
  }
  rotation[0] = x / length2;
  rotation[1] = y / length2;
  rotation[2] = z / length2;
  rotation[6] = fx;
  rotation[7] = fy;
  rotation[8] = fz;
  crossOfOtherAxes(rotation, 1);
}
function basisFromRotation(rotation, scale, out) {
  for (let i = 0; i < 9; ++i) out[i] = rotation[i] * scale[i / 3 | 0];
}
function determinant(b) {
  return b[0] * (b[4] * b[8] - b[7] * b[5]) - b[3] * (b[1] * b[8] - b[7] * b[2]) + b[6] * (b[1] * b[5] - b[4] * b[2]);
}
function columnLength(basis, column) {
  return lengthOf(basis[3 * column], basis[3 * column + 1], basis[3 * column + 2]);
}
var kSignBits = 7;
var kCheckFactors = [
  2654435761,
  2246822519,
  3266489917,
  668265263,
  374761393,
  3432918353,
  461845907,
  3864292197,
  625341585
];
var g_StoredBasis = new Float32Array(9);
var g_StoredBits = new Uint32Array(g_StoredBasis.buffer);
function withCheck(signs, basis) {
  let check = 0;
  for (let i = 0; i < 9; ++i) {
    g_StoredBasis[i] = basis[i];
    const turn = 3 * i + 1;
    const turned = g_StoredBits[i] << turn | g_StoredBits[i] >>> 32 - turn;
    check = check + Math.imul(turned, kCheckFactors[i]) | 0;
  }
  return (signs | check & ~kSignBits) >>> 0;
}
function checkedSigns(scale, basis) {
  const signs = (scale[0] < 0 ? 1 : 0) | (scale[1] < 0 ? 2 : 0) | (scale[2] < 0 ? 4 : 0);
  return signs === 0 ? 0 : withCheck(signs, basis);
}
function scaleSigns(basis, stored) {
  const signs = stored & kSignBits;
  if (signs !== 0 && stored === withCheck(signs, basis)) return signs;
  if (!(determinant(basis) < 0)) return 0;
  const signsMirror = ((signs ^ signs >> 1 ^ signs >> 2) & 1) === 1;
  return signsMirror ? signs : 1;
}
function splitBasis(basis, stored, scale, rotation) {
  const x = columnLength(basis, 0), y = columnLength(basis, 1), z = columnLength(basis, 2);
  const signs = scaleSigns(basis, stored);
  const isSolid = x > 0 && y > 0 && z > 0;
  scale[0] = (signs & 1) !== 0 ? -x : x;
  scale[1] = (signs & 2) !== 0 ? -y : y;
  scale[2] = (signs & 4) !== 0 ? -z : z;
  const flat = x === 0 ? 0 : y === 0 ? 1 : 2;
  if (!isSolid && (x > 0 ? 1 : 0) + (y > 0 ? 1 : 0) + (z > 0 ? 1 : 0) < 2) return false;
  for (let i = 0; i < 9; ++i) {
    const length2 = scale[i / 3 | 0];
    rotation[i] = length2 === 0 ? 0 : basis[i] / length2;
  }
  if (!isSolid) crossOfOtherAxes(rotation, flat);
  return true;
}
function crossOfOtherAxes(rotation, axis) {
  const a = 3 * ((axis + 1) % 3), b = 3 * ((axis + 2) % 3), out = 3 * axis;
  rotation[out] = rotation[a + 1] * rotation[b + 2] - rotation[a + 2] * rotation[b + 1];
  rotation[out + 1] = rotation[a + 2] * rotation[b] - rotation[a] * rotation[b + 2];
  rotation[out + 2] = rotation[a] * rotation[b + 1] - rotation[a + 1] * rotation[b];
}
function carryBasis(outer, inner) {
  for (let column = 0; column < 9; column += 3) carryDirection(outer, inner, column);
}
function carryDirection(basis, v, first = 0) {
  const x = v[first], y = v[first + 1], z = v[first + 2];
  v[first] = basis[0] * x + basis[3] * y + basis[6] * z;
  v[first + 1] = basis[1] * x + basis[4] * y + basis[7] * z;
  v[first + 2] = basis[2] * x + basis[5] * y + basis[8] * z;
}
function carryBack(basis, v) {
  const volume = determinant(basis);
  const box = columnLength(basis, 0) * columnLength(basis, 1) * columnLength(basis, 2);
  if (!(Math.abs(volume) > kFlatVolume * box)) return false;
  const b = basis, x = v[0], y = v[1], z = v[2];
  v[0] = (x * (b[4] * b[8] - b[7] * b[5]) - b[3] * (y * b[8] - b[7] * z) + b[6] * (y * b[5] - b[4] * z)) / volume;
  v[1] = (b[0] * (y * b[8] - b[7] * z) - x * (b[1] * b[8] - b[7] * b[2]) + b[6] * (b[1] * z - y * b[2])) / volume;
  v[2] = (b[0] * (b[4] * z - y * b[5]) - b[3] * (b[1] * z - y * b[2]) + x * (b[1] * b[5] - b[4] * b[2])) / volume;
  return true;
}
function carryDirectionBack(basis, v) {
  return carryBack(basis, v) && makeUnit(v);
}
function makeUnit(v) {
  const length2 = lengthOf(v[0], v[1], v[2]);
  if (!(length2 > 0)) return false;
  v[0] /= length2;
  v[1] /= length2;
  v[2] /= length2;
  return true;
}
function transformBox(position, basis, center, half) {
  const outCenter = [position[0], position[1], position[2]];
  const outHalf = [0, 0, 0];
  for (let row = 0; row < 3; ++row) {
    for (let column = 0; column < 3; ++column) {
      const element = basis[column * 3 + row];
      outCenter[row] += element * center[column];
      outHalf[row] += Math.abs(element) * half[column];
    }
  }
  return { center: outCenter, half: outHalf };
}

// src/describe/bodies.ts
var g_ParentId = new Uint32Array(2);
function readBodies(scene) {
  const bodies = /* @__PURE__ */ new Map(), outside = /* @__PURE__ */ new Map(), belowNode = [];
  QueryImpl.walk(new QueryImpl(scene, [Transform], [], true), (chunk, ids) => {
    const positions = chunk.doubles(Transform, "position"), bases = chunk.floats(Transform, "basis");
    ids.forEach((id, i) => {
      const at = positions.offset + i * positions.stride, first = bases.offset + i * bases.stride;
      bodies.set(id, {
        id,
        position: [positions.values[at], positions.values[at + 1], positions.values[at + 2]],
        basis: Float64Array.from(bases.values.subarray(first, first + 9)),
        parent: null,
        children: [],
        isModel: scene.fileOf(id) !== "",
        isOn: false,
        draws: false,
        box: null
      });
    });
  });
  QueryImpl.walk(new QueryImpl(scene, [Transform], [], false), (_, ids) => ids.forEach((id) => {
    bodies.get(id).isOn = true;
  }));
  QueryImpl.walk(new QueryImpl(scene, [LocalBounds], [], true), (_, ids) => ids.forEach((id) => {
    bodies.get(id).draws = true;
  }));
  QueryImpl.walk(new QueryImpl(scene, [Parent], [], true), (chunk, ids) => {
    const parents = QueryImpl.entitiesOf(chunk, Parent, "entity");
    ids.forEach((id, i) => {
      const body = bodies.get(id), above = bodies.get(parents[i]);
      if (above) putBelow(above, body);
      else if (parents[i] !== kInvalidEntity) belowNode.push([body, parents[i]]);
    });
  });
  for (const [body, node] of belowNode) {
    const above = bodies.get(parentOf(scene, body.id));
    if (!above) {
      outside.set(body, node);
      continue;
    }
    putBelow(above, body);
    above.isModel = true;
  }
  for (const body of bodies.values()) if (!body.parent) for (const below of bodiesBelow(body)) standInWorld(scene, below, outside.get(below));
  for (const body of bodies.values()) if (body.parent?.isOn && scene.isMadeForPage(body.id)) putBesideModel(scene, body, body.parent);
  return bodies;
}
function putBelow(above, body) {
  body.parent = above;
  above.children.push(body);
}
function parentOf({ bridge }, id) {
  return bridge.readParent(id, g_ParentId) ? BigInt(g_ParentId[1]) << 32n | BigInt(g_ParentId[0]) : kInvalidEntity;
}
function modelOf(scene, body) {
  let top = body;
  while (!top.isModel && top.parent && !scene.isMadeForPage(top.id)) top = top.parent;
  return top.isModel ? top : null;
}
function putBesideModel(scene, body, above) {
  let home = above;
  for (let model = modelOf(scene, above); model; model = home && modelOf(scene, home)) home = model.parent;
  if (home === above) return;
  above.children.splice(above.children.indexOf(body), 1);
  body.parent = home;
  home?.children.push(body);
}
function standInWorld(scene, body, outside) {
  const { position, basis } = body;
  const above = outside === void 0 ? body.parent : poseOf(scene, outside);
  if (above) {
    carryBasis(above.basis, basis);
    carryDirection(above.basis, position);
    for (let i = 0; i < 3; ++i) position[i] += above.position[i];
  }
  if (body.isOn && body.draws) body.box = boxOf(scene, body.id);
}
function boxOf({ bridge }, id) {
  const own = bridge.entityOwnBox(id);
  if (!own) return null;
  const { center, half } = transformBox(own.position, own.basis, own.center, own.half);
  return { min: [center[0] - half[0], center[1] - half[1], center[2] - half[2]], max: [center[0] + half[0], center[1] + half[1], center[2] + half[2]] };
}
function poseOf(scene, id) {
  const entity = scene.entityFor(id), position = [0, 0, 0], basis = new Float64Array(9);
  entity.readWorldPosition(position);
  entity.readWorldBasis(basis);
  return { position, basis };
}
function* bodiesBelow(top) {
  const open = [top];
  for (let body = open.pop(); body; body = open.pop()) {
    yield body;
    for (let i = body.children.length - 1; i >= 0; --i) open.push(body.children[i]);
  }
}
function boxAround(boxes) {
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  let isEmpty = true;
  for (const box of boxes) {
    isEmpty = false;
    for (let i = 0; i < 3; ++i) {
      min[i] = Math.min(min[i], box.min[i]);
      max[i] = Math.max(max[i], box.max[i]);
    }
  }
  return isEmpty ? null : { min, max };
}
function distanceTo({ min, max }, point) {
  return Math.hypot(...point.map((at, i) => Math.max(min[i] - at, at - max[i], 0)));
}

// src/describe/words.ts
function count(amount, thing) {
  return `${amount} ${thing}${amount === 1 ? "" : "s"}`;
}
function number(value) {
  return String(Math.round(value * 100) / 100 + 0);
}
function factor(value) {
  return Math.abs(value) < 0.1 ? String(Number(value.toPrecision(2))) : number(value);
}
function length(value) {
  return value > 0 && value < 0.01 ? String(Number(value.toPrecision(1))) : number(value);
}
function byteSize(bytes) {
  const kilobytes = bytes / 1024;
  return kilobytes < 1e3 ? `${number(Math.ceil(kilobytes))} KB` : `${(kilobytes / 1024).toFixed(1)} MB`;
}
function place(point) {
  return `[${number(point[0])}, ${number(point[1])}, ${number(point[2])}]`;
}
function partText(part) {
  return part === null ? "" : `, ${Math.round(100 * part)} %`;
}
function oneLine(text) {
  return text.replace(/\s+/g, " ").trim();
}
function named(name, kind) {
  return name ? `'${oneLine(name)}'` : `${kind} without a name`;
}
function rangeOf(values) {
  let low = Infinity, high = -Infinity;
  for (const value of values) {
    low = Math.min(low, value);
    high = Math.max(high, value);
  }
  return [low, high];
}

// src/describe/view.ts
var kFewPixels = 8;
var kSteep = 60;
var kLevelFront = 0.5;
var kResting = 0.05;
function readEye(camera) {
  const position = [0, 0, 0], basis = new Float64Array(9), { farZ, visibleLayers } = camera.page.get(Camera);
  camera.readWorldPosition(position);
  camera.readWorldBasis(basis);
  return { camera, position, forward: forwardOf(basis), farZ, visibleLayers };
}
function forwardOf(basis) {
  const size = Math.hypot(basis[6], basis[7], basis[8]) || 1;
  return [basis[6] / size, basis[7] / size, basis[8] / size];
}
function readView({ bridge, canvas }, { position, forward, farZ }, box, distance) {
  const { clientWidth, clientHeight } = canvas, corners = cornersOf(box);
  const away = distance === 0 ? "the camera is inside its box" : `${number(distance)} m away`;
  const notInView = (why) => ({ inView: false, text: `Not in view: ${why}, ${away}` });
  const [near, far] = rangeOf(corners.map((corner) => corner.reduce((depth, at, i) => depth + (at - position[i]) * forward[i], 0)));
  if (far <= 0) return notInView("behind the camera");
  const places = corners.flatMap((corner) => bridge.project(corner) ?? []);
  if (places.length === 0) return null;
  const [left, right] = rangeOf(places.map(({ x }) => x)), [top, bottom] = rangeOf(places.map(({ y }) => y));
  const beside = right < 0 ? "left of" : left > clientWidth ? "right of" : bottom < 0 ? "above" : top > clientHeight ? "below" : null;
  if (beside) return notInView(`${beside} the picture`);
  if (near > farZ) return notInView(`too far for the camera, whose farZ is ${number(farZ)}`);
  const width = Math.min(right, clientWidth) - Math.max(left, 0), height = Math.min(bottom, clientHeight) - Math.max(top, 0);
  const pixels = Math.max(width, height);
  if (pixels < 1) return { inView: false, text: `Too small to see: ${length(pixels)} pixels, ${away}` };
  const [across, up] = [width, height].map((side) => Math.max(1, Math.round(side)));
  const size = `${across} x ${up} pixels`, isWhole = places.length === corners.length && places.every(({ inView }) => inView);
  return { inView: true, text: `${pixels < kFewPixels ? "In view, but only" : isWhole ? "In view," : "Partly in view,"} ${size}, ${away}` };
}
function cornersOf({ min, max }) {
  return [min[0], max[0]].flatMap((x) => [min[1], max[1]].flatMap((y) => [min[2], max[2]].map((z) => [x, y, z])));
}
function centerOf({ min, max }) {
  return [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2];
}
var kSolid = { hiddenBy: null, opacity: 1 };
function readLook(scene, top, { visibleLayers }) {
  let hiddenBy = null, opacity = 0;
  for (const body of bodiesBelow(top)) {
    if (!body.box) continue;
    const entity = scene.entityFor(body.id), meshes = entity.meshes();
    if (meshes.length === 0 && !body.isModel) return kSolid;
    for (const mesh of meshes) {
      const { renderLayers, shadowCasting } = mesh.page.get(MeshRenderer);
      if ((renderLayers & visibleLayers) === 0) hiddenBy ??= `the camera leaves out its layer (MeshRenderer.renderLayers is ${renderLayers}, Camera.visibleLayers ${visibleLayers})`;
      else if (shadowCasting === "ShadowsOnly") hiddenBy ??= "it throws a shadow only (MeshRenderer.shadowCasting is 'ShadowsOnly')";
      else {
        const { meshOpacity } = mesh;
        if (meshOpacity === 1) return kSolid;
        if (meshOpacity === 0) hiddenBy ??= "the opacity of its material is 0";
        opacity = Math.max(opacity, meshOpacity);
      }
    }
  }
  return opacity > 0 ? { hiddenBy: null, opacity } : hiddenBy ? { hiddenBy, opacity } : kSolid;
}
function sideOf({ basis }, box, { position }) {
  const center = centerOf(box), [x, y, z] = position.map((at, i) => at - center[i]), [frontX, , frontZ] = forwardOf(basis);
  if (Math.hypot(frontX, frontZ) < kLevelFront) return null;
  const height = Math.atan2(y, Math.hypot(x, z)) / kRadiansPerDegree;
  if (Math.abs(height) > kSteep) return height > 0 ? "seen from above" : "seen from below";
  const turn = Math.atan2(x * frontZ - z * frontX, x * frontX + z * frontZ) / kRadiansPerDegree;
  if (Math.abs(turn) <= 45) return "seen from its front";
  if (Math.abs(turn) >= 135) return "seen from its back";
  return turn > 0 ? "seen from its right side" : "seen from its left side";
}
function coveredBy({ bridge }, { position }, box) {
  const center = centerOf(box), middle = bridge.project(center), hit = middle?.inView ? bridge.pick(middle.x, middle.y) : null;
  if (!hit || hit.distance >= Math.hypot(...center.map((at, i) => at - position[i]))) return null;
  const shown2 = bridge.project(hit.point);
  return shown2 && Math.hypot(shown2.x - middle.x, shown2.y - middle.y) <= 1 ? hit.entity : null;
}
function standsOn(upper, lower) {
  const isNarrower = [0, 2].some((axis) => upper.max[axis] - upper.min[axis] < lower.max[axis] - lower.min[axis]);
  return isNarrower && Math.abs(upper.min[1] - lower.max[1]) < kResting;
}

// src/describe/light.ts
var kMostLamps = 5;
var kTilt = 23.44;
var kMarchEquinox = 80;
var kDaysPerYear = 365;
var kDegreesPerHour = 15;
var kEvHint = "(a lower number is brighter)";
var kStopsThatFit = 1;
var kUnits = { Lux: "lux", Lumen: "lm", Candela: "cd", Nit: "nits" };
var kWithReach = /* @__PURE__ */ new Set(["Point", "Spot", "Area"]);
function lightLines(scene, bodies, camera, hasFrame, hasPicture) {
  const on = lamps(scene, false), off = lamps(scene, true).length - on.length;
  const lampText = `${on.length === 0 ? "No lamp" : count(on.length, "lamp")}${on.length === 0 && off > 0 ? " is on" : ""}${off > 0 ? `, ${off} switched off` : ""}.`;
  return [
    `${sunText(scene, hasFrame)} ${skyText(scene)} ${exposureText(scene, camera, hasPicture)} ${lampText}`,
    ...on.slice(0, kMostLamps).map((id) => lampLine(scene, bodies, id)),
    ...on.length > kMostLamps ? [`  and ${count(on.length - kMostLamps, "more lamp")}`] : []
  ];
}
function lamps(scene, withDisabled) {
  const found = [];
  QueryImpl.walk(new QueryImpl(scene, [Light], [], withDisabled), (_, ids) => found.push(...ids));
  return found;
}
function sunText(scene, hasFrame) {
  const sun = scene.findPart("sun"), light = !sun || sun.destroyed ? null : sun.page.get(Light);
  if (!sun || !light) return "No sun.";
  if (!sun.page.enabled) return "The sun is off.";
  const sky = skyOf(scene), hour = sky ? `${number(sky.timeOfDayHours)} h` : "", isTurned = sky !== null && turnsLight(sky);
  const basis = new Float64Array(9);
  sun.readWorldBasis(basis);
  const lightHeight = Math.asin(-forwardOf(basis)[1]) / kRadiansPerDegree, height = isTurned ? sunHeight(sky) : lightHeight;
  if (height > 0) return `Sun on, ${number(light.intensity)} lux${hour && `, ${hour}`}, ${count(Math.round(height), "degree")} high.`;
  const moon = isTurned && hasFrame && lightHeight > 0 ? `, the moon is ${count(Math.round(lightHeight), "degree")} high` : "";
  return `The sun is down${hour && ` at ${hour}`}${moon}.`;
}
function skyOf(scene) {
  const sky = scene.findPart("sky");
  return !sky || sky.destroyed || !sky.page.enabled ? null : sky.page.get(SkyEnvironment);
}
function skyText(scene) {
  return skyOf(scene) ? "Sky on." : scene.findPart("sky") ? "The sky is off." : "No sky.";
}
function turnsLight({ autoSunMoon, timeOfDayDrivesSunLight }) {
  return autoSunMoon && timeOfDayDrivesSunLight;
}
function sunHeight({ sunPath, latitude, dayOfYear, customAxisAltitude, customNoonHeight, timeOfDayHours }) {
  const isEarth = sunPath === "Earth", pole = kRadiansPerDegree * (isEarth ? latitude : customAxisAltitude);
  const declination = kRadiansPerDegree * (isEarth ? kTilt * Math.sin(2 * Math.PI * (dayOfYear - kMarchEquinox) / kDaysPerYear) : Math.min(90, Math.max(-90, customNoonHeight + customAxisAltitude - 90)));
  const hour = kRadiansPerDegree * kDegreesPerHour * (timeOfDayHours - 12);
  const up = Math.sin(pole) * Math.sin(declination) + Math.cos(pole) * Math.cos(declination) * Math.cos(hour);
  return Math.asin(Math.min(1, Math.max(-1, up))) / kRadiansPerDegree;
}
function exposureText(scene, camera, hasPicture) {
  const settings = camera.page.get(Camera), { exposureControl, exposureCompensation } = settings;
  const meter = exposureControl === "Auto" ? null : scene.bridge.lightMeter(camera.engineId);
  const light = meter && hasPicture && !scene.bridge.contract.changedSinceFrame ? meter.light : "unknown";
  const volumes = typeof light === "object" ? tenth(light.manualEv - light.autoEv - exposureCompensation) : 0;
  const more = `${compensation(exposureCompensation)}${volumes === 0 ? "" : `${compensation(volumes)} from the volumes here`}`;
  return `Exposure: ${exposureControl}${meter ? exposureValue(settings, meter.setEv) : ""}${more}.${meter && hasPicture ? meterText(camera, { ...meter, light }) : ""}`;
}
function compensation(stops) {
  return stops === 0 ? "" : `, ${stops > 0 ? "+" : ""}${number(stops)} EV of compensation`;
}
function exposureValue({ exposureControl, exposure, manualExposureEV, aperture, shutterTime, iso }, setEv) {
  switch (exposureControl) {
    case "Fixed":
      return exposure > 0 ? `, times ${factor(exposure)}, as ${ev(setEv)}` : `, times ${number(exposure)}, which is black`;
    case "Manual":
      return `, ${ev(manualExposureEV)}`;
    case "Physical":
      return `, f/${number(aperture)}, ${length(shutterTime)} s, ISO ${number(iso)}, as ${ev(setEv)}`;
    case "Auto":
      return "";
  }
}
function meterText(camera, { setEv, light }) {
  if (light === "unknown") return " The light here is not measured yet. For its number write in one line: await engine.whenReady(); console.log(engine.describe());";
  if (light === "none") return ` Neither the sun nor the sky lights the place, and the meter does not count lamps. For an exposure that follows the picture, lamps too: ${lineFor(followPicture(camera))}.`;
  const stops = setEv - light.manualEv, asks = `EV ${stop(light.autoEv)}, lamps not counted`;
  if (Math.abs(stops) <= kStopsThatFit) return ` The light here asks for about ${asks}.`;
  const far = Number.isFinite(stops) ? `${stop(Math.abs(stops))} stops ${stops > 0 ? "darker" : "brighter"}` : "darker";
  const line = lineFor(`exposureControl: 'Manual', manualExposureEV: ${stop(light.manualEv)}`);
  return ` The picture is ${far} than the light here asks for (about ${asks}). To follow the light: ${line}.`;
}
function followPicture(camera) {
  return `exposureControl: 'Auto'${camera.page.get(Camera).autoExposureMeter === "Lights" ? ", autoExposureMeter: 'Picture'" : ""}`;
}
function lineFor(values) {
  return `scene.camera.set(Camera, { ${values} })`;
}
function tenth(value) {
  return Math.round(value * 10) / 10 + 0;
}
function stop(value) {
  return String(tenth(value));
}
function ev(value) {
  return `EV ${number(value)} ${kEvHint}`;
}
function lampLine(scene, bodies, id) {
  const { page } = scene.entityFor(id), { type, intensity, intensityUnit, range, castsLight } = page.get(Light), { position } = bodies.get(id);
  const article = /^A/.test(type) ? "an" : "a";
  const hasPlace = kWithReach.has(type) || type === "Volume";
  let reach = "";
  if (kWithReach.has(type)) {
    const reaches = [...bodies.values()].some((body) => body.id !== id && body.box && distanceTo(body.box, position) <= range);
    reach = `, reaches ${length(range)} m${reaches ? "" : " and no object"}`;
  }
  return `  ${named(page.name, "a lamp")}: ${article} ${type} light${hasPlace ? ` at ${place(position)}` : ""}, ${length(intensity)} ${kUnits[intensityUnit]}${reach}${castsLight ? "" : ", but it lights nothing: castsLight is false"}.`;
}

// src/describe/terrain.ts
var kLayers = {
  Temperate: "grass, dirt, rock on steep ground, snow on high ground",
  Snow: "snow, rock on steep ground"
};
var kUntilThen = "Until scene.createTerrain resolves, scene.heightAt(x, z) gives null.";
function terrainLines(scene, bodies, eye, hasPicture) {
  const { standing } = scene.terrain;
  if (!standing) return [];
  const { id, relief, surface } = standing, body = bodies.get(id), name = terrainName(scene, id);
  if (!body.isOn) return [`${name}: Switched off.`];
  const box = boxOf(scene, id);
  if (!box) return [`${name}: It has no ground yet.`];
  const { min, max } = box, [x, , z] = centerOf(box), distance = distanceTo(box, eye.position);
  const view = hasPicture && distance >= 0 ? readView(scene, eye, box, distance) : null;
  return [`${name}: ${length(max[0] - min[0])} m along x, ${length(max[2] - min[2])} m along z, with its middle at x ${number(x)}, z ${number(z)}. Its ground goes from y ${number(min[1])} to ${number(max[1])}. Relief '${relief}', surface '${surface}': ${kLayers[surface]}.${view ? ` ${view.inView ? "In view" : view.text}.` : ""} ${groundText(scene, box, eye.position)} scene.heightAt(x, z) gives the ground for what stands on it.`];
}
function terrainLoadLines({ terrain }) {
  const { waiting } = terrain;
  if (!waiting) return [];
  return [`${terrain.isMaking ? "The terrain is loaded, and the engine makes its ground" : `Loading: the terrain${partText(waiting.part)}`}. ${kUntilThen}`];
}
function terrainName(scene, id) {
  return named(scene.entityFor(id).page.name, "a terrain");
}
function groundText(scene, { min, max }, [x, y, z]) {
  if (!(x >= min[0] && x <= max[0] && z >= min[2] && z <= max[2])) return "The camera is beside it.";
  const ground = scene.heightAt(x, z);
  if (ground === null) return "The height of the ground below the camera is not known.";
  const isUnder = y < ground;
  return `The camera is ${length(Math.abs(y - ground))} m ${isUnder ? "under" : "over"} the ground, which is at y ${number(ground)} there${isUnder ? ": move the camera up" : ""}.`;
}

// src/describe/objects.ts
var kMostLines = 20;
var kMostRead = 200;
var kApart = 0.5;
function objectLines(scene, bodies, eye, hasPicture, hasSea) {
  const groups = [];
  let tops = [...bodies.values()].filter((body) => !body.parent && drawsBelow(body));
  while (tops.length === 1 && tops[0].isOn && isGroup(scene, tops[0])) {
    groups.push(labelOf(scene.entityFor(tops[0].id)));
    tops = tops[0].children.filter(drawsBelow);
  }
  const placed = openGroups(scene, tops);
  if (tops.length === 0) {
    const grounds = [...scene.terrain.standing ? ["the terrain"] : [], ...hasSea ? ["the sea"] : []].join(" and ");
    return [`No object is in the scene${grounds && ` but ${grounds}`}.${scene.openLoads > 0 ? "" : " Make one with scene.create({ mesh: 'Cube' }) or await scene.load(url)."}`];
  }
  const items = placed.map((each) => measure(scene, each, eye)).sort((a, b) => a.distance === b.distance ? 0 : a.distance - b.distance);
  const read = items.slice(0, kMostRead).map((item) => readItem(scene, item, eye, hasPicture));
  read.sort((a, b) => Number(isBehind(a)) - Number(isBehind(b)));
  const lines = read.length <= kMostLines ? read.map((item) => [item]) : joinCopies(read);
  const left = lines.slice(kMostLines).flat(), notRead = items.slice(kMostRead), tellsAll = notRead.length === 0;
  return [
    ...groups.length > 0 ? [`All objects are in ${groups.join(" > ")}${tellsAll ? ":" : "."}`] : [],
    ...tellsAll ? [] : [`The nearest ${read.length} of ${items.length} objects${offText(notRead, "the others")}:`],
    ...lines.slice(0, kMostLines).map((copies) => copies.length === 1 ? objectLine(scene, bodies, read, copies[0], eye) : copiesLine(copies)),
    ...left.length > 0 ? [`and ${left.length} more${offText(left, "them")}`] : []
  ];
}
function openGroups(scene, tops) {
  const placed = tops.map((body) => ({ body, within: "" }));
  for (let i = 0; i < placed.length && placed.length <= kMostLines; ) {
    const { body, within } = placed[i], inside = body.isOn && isGroup(scene, body) ? body.children.filter(drawsBelow) : [];
    if (inside.length === 0 || placed.length - 1 + inside.length > kMostLines) {
      ++i;
      continue;
    }
    const path = (within && `${within} > `) + labelOf(scene.entityFor(body.id));
    placed.splice(i, 1);
    placed.push(...inside.map((child) => ({ body: child, within: path })));
  }
  return placed;
}
function offText(items, them) {
  const off = items.filter(({ body }) => !body.isOn).length;
  return off > 0 ? `, ${off} of ${them} switched off` : "";
}
function drawsBelow(top) {
  for (const body of bodiesBelow(top)) if (body.draws) return true;
  return false;
}
function isGroup(scene, { id, draws }) {
  return !draws && !scene.fileOf(id);
}
function isBehind({ distance, view }) {
  return distance >= 0 && view !== null && !view.inView;
}
function measure(scene, { body, within }, eye) {
  const parts = [...bodiesBelow(body)].filter(({ draws }) => draws);
  const isEmpty = parts.length > 1 && body.isModel && parts.every((part) => part === body || !part.isOn);
  const box = isEmpty ? null : boxAround(parts.flatMap((part) => part.box ?? []));
  const isNumber2 = !box || [...box.min, ...box.max].every(Number.isFinite);
  return { body, within, box, distance: !box ? Infinity : isNumber2 ? distanceTo(box, eye.position) : -1 };
}
function readItem(scene, item, eye, hasPicture) {
  const { body, box, distance } = item, entity = scene.entityFor(body.id);
  const view = hasPicture && box && distance >= 0 ? readView(scene, eye, box, distance) : null;
  if (!view?.inView) return { ...item, entity, view, fade: "" };
  const { hiddenBy, opacity } = readLook(scene, body, eye);
  if (hiddenBy) return { ...item, entity, view: { inView: false, text: `Not drawn: ${hiddenBy}` }, fade: "" };
  return { ...item, entity, view, fade: opacity < 1 ? `, opacity ${number(opacity)}` : "" };
}
function joinCopies(items) {
  const groups = /* @__PURE__ */ new Map();
  for (const item of items) {
    const { page, file, mesh } = item.entity, key = [page.name, file, mesh].join("\n"), copies = groups.get(key);
    if (copies) copies.push(item);
    else groups.set(key, [item]);
  }
  return [...groups.values()];
}
function objectLine(scene, bodies, items, item, eye) {
  const { entity, body, within, box, view, fade } = item, { file } = entity;
  const inside = isGroup(scene, body) ? `, with ${count(body.children.filter(drawsBelow).length, "object")}` : "";
  const label = labelOf(entity) + (file && ` (${file})`) + inside + (within && ` in ${within}`);
  if (!body.isOn) return `${label}: Switched off.`;
  if (!box) return `${label}: Each part of it is switched off.`;
  if (item.distance < 0) return `${label}: Its place or its size is not a number, so it cannot show. Look for NaN in what the page writes.`;
  const { min, max } = box, [along, tall, across] = max.map((far, i) => far - min[i]);
  const isApart = distanceTo(box, body.position) > kApart * Math.max(along, tall, across);
  const side = file && view?.inView && item.distance > 0 ? sideOf(body, box, eye) : null;
  const cover = view?.inView ? coverOf(scene, bodies, items, item, eye) : null;
  return `${label}: ${length(along)} m along x, ${length(tall)} m tall, ${length(across)} m along z. Stands from y ${number(min[1])} to ${number(max[1])} at ${place(body.position)}${isApart ? `, but its middle is at ${place(centerOf(box))}` : ""}.` + (view ? ` ${view.text}${fade}${side ? `, ${side}` : ""}${cover ? `, with ${cover} in front of its middle` : ""}.` : "") + clipText(entity) + offParts(scene, body);
}
function offParts(scene, top) {
  const off = [...bodiesBelow(top)].filter((body) => !body.isOn && body.parent.isOn && drawsBelow(body));
  if (off.length === 0) return "";
  const name = labelOf(scene.entityFor(off[0].id));
  return off.length === 1 ? ` ${name} in it is switched off.` : ` ${name} and ${off.length - 1} more in it are switched off.`;
}
function coverOf(scene, bodies, items, { body, box }, eye) {
  const found = coveredBy(scene, eye, box);
  if (found === null) return null;
  const cover = itemWith(bodies, items, found);
  if (!cover && found === scene.terrain.standing?.id) return terrainName(scene, found);
  return !cover?.view?.inView || cover.body === body || standsOn(cover.box, box) ? null : labelOf(cover.entity);
}
function itemWith(bodies, items, id) {
  for (let body = bodies.get(id) ?? null; body; body = body.parent) {
    const item = items.find((other) => other.body === body);
    if (item) return item;
  }
  return null;
}
function clipText({ file, page }) {
  const clips = file ? page.animation.clips : [];
  if (clips.length === 0) return "";
  const { time, duration } = page.animation, names = `${count(clips.length, "clip")} (${clips.join(", ")})`;
  return duration > 0 ? ` ${names}, now at ${number(time)} s.` : ` ${names}, and none plays: animation.play('${clips[0]}') starts one, and it moves from the next frame on.`;
}
function copiesLine(copies) {
  const { entity } = copies[0], { file } = entity, off = copies.filter(({ body }) => !body.isOn).length;
  const [low, high] = rangeOf(copies.flatMap(({ box }) => box ? [box.max[1] - box.min[1]] : [])).map(length);
  const tall = off === copies.length ? "" : low === high ? `each ${low} m tall` : `${low} to ${high} m tall`;
  const seen = copies.filter(({ view }) => view?.inView).length, nearest = copies.find(({ view }) => view)?.view;
  const states = [...nearest ? [`${seen} in view`] : [], ...off > 0 ? [`${off} switched off`] : []].join(", ");
  const why = nearest && seen === 0 ? ` The nearest one: ${nearest.text}.` : "";
  return `${labelOf(entity)} (${file && `${file}, `}${copies.length} times): ${[tall, states].filter(Boolean).join(", ")}.${why}`;
}
function labelOf({ page, mesh }) {
  return named(page.name, mesh ? `a ${mesh}` : "an object");
}

// src/live-quaternion.ts
var kName = "entity.quaternion";
var kElements = ["x", "y", "z", "w"];
var g_Input = new Float64Array(4);
var LiveQuaternion = class _LiveQuaternion {
  #read;
  #write;
  static #elements = Object.fromEntries(kElements.map((name, index) => [name, _LiveQuaternion.#element(name, index)]));
  /** `read` gives the four numbers now, in an array that the next read may write over. */
  constructor(read, write) {
    this.#read = read;
    this.#write = write;
    Object.defineProperties(this, _LiveQuaternion.#elements);
  }
  static #element(name, index) {
    return {
      enumerable: true,
      get() {
        return this.#read()[index];
      },
      set() {
        throw new OpenEngineError("InvalidArgument", `${kName}.${name} is read-only. Write the four numbers together: set(x, y, z, w).`);
      }
    };
  }
  set(x, y, z, w) {
    if (!isRotation(x, y, z, w))
      throw invalidValue(`${kName}.set`, "four finite numbers that are not all 0 (copy takes them in one value)", [x, y, z, w]);
    this.#write(x, y, z, w);
    return this;
  }
  copy(q) {
    readQuaternion(q, kName, g_Input);
    this.#write(g_Input[0], g_Input[1], g_Input[2], g_Input[3]);
    return this;
  }
  [Symbol.iterator]() {
    const q = this.#read();
    return [q[0], q[1], q[2], q[3]].values();
  }
};
var kMath = "Compute with x, y, z and w, and assign [x, y, z, w].";
closeNames(LiveQuaternion, {
  tag: "QuaternionView",
  members: { x: true, y: true, z: true, w: true, set: "set(x, y, z, w)", copy: "copy(q)" },
  nameOf: () => kName,
  ownValue: () => "It has x, y, z and w, and the methods set and copy.",
  instead: {
    setFromEuler: "Set entity.rotation, in degrees.",
    setFromAxisAngle: "Use entity.rotateX, rotateY, rotateZ or rotateWorldY, in degrees.",
    multiply: kMath,
    premultiply: kMath,
    invert: kMath,
    slerp: kMath,
    clone: "Take { ...q } for a copy.",
    toArray: "Take [...q] for a copy.",
    fromArray: "Use copy([x, y, z, w])."
  }
});

// src/live-vector3.ts
var g_Input2 = new Float64Array(3);
var LiveVector3 = class _LiveVector3 {
  #name;
  #read;
  #write;
  static #axes = { x: _LiveVector3.#axis("x", 0), y: _LiveVector3.#axis("y", 1), z: _LiveVector3.#axis("z", 2) };
  static {
    closeNames(_LiveVector3, {
      tag: "Vector3View",
      members: { x: true, y: true, z: true, set: "set(x, y, z)", copy: "copy([x, y, z])" },
      nameOf: (view) => #name in view ? view.#name : "A vector",
      ownValue: () => "It has x, y and z, and the methods set and copy.",
      instead: {
        0: "Use 'x'.",
        1: "Use 'y'.",
        2: "Use 'z'.",
        ...arithmeticNames("Compute with x, y and z, and assign [x, y, z]."),
        setX: "Assign it: x = 2.",
        setY: "Assign it: y = 2.",
        setZ: "Assign it: z = 2.",
        setScalar: "A scale takes one number: cube.scale = 2. For the three numbers use set(2, 2, 2).",
        fromArray: "Use copy([x, y, z]).",
        clone: "Take { ...v } for a copy.",
        toArray: "Take [...v] for a copy.",
        order: "The order is fixed: the bank z turns first, then x, and the heading y last."
      }
    });
  }
  /**
   * `name` is the member that an error names, such as 'entity.position'. `read` gives the three numbers now, in an
   * array that the next read of any view may write over.
   */
  constructor(name, read, write) {
    this.#name = name;
    this.#read = read;
    this.#write = write;
    Object.defineProperties(this, _LiveVector3.#axes);
  }
  static #axis(name, index) {
    return {
      enumerable: true,
      get() {
        return this.#read()[index];
      },
      set(value) {
        if (!Number.isFinite(value)) throw invalidValue(`${this.#name}.${name}`, "a finite number", value);
        const v = this.#read();
        this.#write(index === 0 ? value : v[0], index === 1 ? value : v[1], index === 2 ? value : v[2]);
      }
    };
  }
  set(x, y, z) {
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z))
      throw invalidValue(`${this.#name}.set`, "three finite numbers, x, y and z (copy takes them in one value)", [x, y, z]);
    this.#write(x, y, z);
    return this;
  }
  copy(point) {
    readPoint(point, this.#name, g_Input2);
    this.#write(g_Input2[0], g_Input2[1], g_Input2[2]);
    return this;
  }
  [Symbol.iterator]() {
    const v = this.#read();
    return [v[0], v[1], v[2]].values();
  }
};

// src/entity-pose.ts
var g_Point = new Float64Array(3);
var g_Quaternion = new Float64Array(4);
var g_Angles = new Float64Array(3);
var g_Scale = new Float64Array(3);
var g_Basis = new Float64Array(9);
var g_Rotation = new Float64Array(9);
var g_ParentBasis = new Float64Array(9);
var kIdentity = [1, 0, 0, 0, 1, 0, 0, 0, 1];
var EntityPose = class {
  m_Store;
  m_Angles = new Float64Array(3);
  m_Scale = new Float64Array([1, 1, 1]);
  /** The basis that the angles and the scale stand for, as the engine holds it (float32 values). */
  m_Basis = new Float64Array(kIdentity);
  /** The checked signs that the engine holds beside m_Basis. */
  m_Signs = 0;
  m_Position = new Float64Array(3);
  /** The store's worldStamp at the last read of the position and of the basis; the first read finds none. */
  m_PositionStamp = -1;
  m_BasisStamp = -1;
  constructor(store) {
    this.m_Store = store;
  }
  position() {
    const stamp = this.m_Store.worldStamp;
    if (stamp !== this.m_PositionStamp) {
      this.m_Store.readPosition(this.m_Position);
      this.m_PositionStamp = stamp;
    }
    return this.m_Position;
  }
  setPosition(x, y, z) {
    g_Point[0] = x;
    g_Point[1] = y;
    g_Point[2] = z;
    this.m_Store.writePosition(g_Point);
  }
  /** Degrees. */
  angles() {
    this.refresh();
    return this.m_Angles;
  }
  setAngles(x, y, z) {
    g_Angles[0] = x;
    g_Angles[1] = y;
    g_Angles[2] = z;
    this.writeAngles(g_Angles);
  }
  writeAngles(angles) {
    this.refresh();
    this.write(angles, this.m_Scale);
  }
  /** A negative element mirrors its axis. */
  scale() {
    this.refresh();
    return this.m_Scale;
  }
  setScale(x, y, z) {
    this.refresh();
    g_Scale[0] = x;
    g_Scale[1] = y;
    g_Scale[2] = z;
    this.write(this.m_Angles, g_Scale);
  }
  quaternion() {
    this.refresh();
    quaternionFromAngles(this.m_Angles, g_Quaternion);
    return g_Quaternion;
  }
  setQuaternion(x, y, z, w) {
    this.refresh();
    rotationFromQuaternion(x, y, z, w, g_Rotation);
    this.writeRotation(this.m_Angles);
  }
  /** Turns about the entity's own axis 0 (x), 1 (y) or 2 (z). */
  turnAboutOwnAxis(axis, degrees) {
    this.refresh();
    rotationFromAngles(this.m_Angles, g_Rotation);
    turnAboutOwnAxis(g_Rotation, axis, degrees);
    this.writeRotation(this.m_Angles);
  }
  /**
   * Turns about the world's up axis through the entity's own position; the scale stays, and with it a mirror. A
   * parent that mirrors reverses the sense of a turn, so the angle flips with it. Under a flat parent, or one scaled
   * to zero, there is no such axis: no turn.
   */
  turnAboutWorldUp(degrees) {
    this.refresh();
    if (!this.m_Store.readParentBasis(g_ParentBasis)) {
      this.setAngles(this.m_Angles[0], this.m_Angles[1] + degrees, this.m_Angles[2]);
      return;
    }
    g_Point[0] = 0;
    g_Point[1] = 1;
    g_Point[2] = 0;
    if (!carryDirectionBack(g_ParentBasis, g_Point)) return;
    rotationFromAngles(this.m_Angles, g_Rotation);
    turnAboutAxis(g_Rotation, g_Point, determinant(g_ParentBasis) < 0 ? -degrees : degrees);
    this.writeRotation(this.m_Angles);
  }
  /**
   * Turns the entity so that its +Z looks along `direction` in the world and its +Y is as near to world up as it can
   * be, without a bank. Straight up or down the heading stays. No direction, or a flat parent: no turn.
   */
  lookAlong(direction) {
    this.refresh();
    if (!this.m_Store.readParentBasis(g_ParentBasis)) g_ParentBasis.set(kIdentity);
    g_Point[0] = 0;
    g_Point[1] = 1;
    g_Point[2] = 0;
    if (!carryDirectionBack(g_ParentBasis, direction) || !carryDirectionBack(g_ParentBasis, g_Point)) return;
    for (let i = 0; i < 3; ++i) {
      if (this.m_Scale[2] < 0) direction[i] = -direction[i];
      if (this.m_Scale[1] < 0) g_Point[i] = -g_Point[i];
    }
    rotationFromAngles(this.m_Angles, g_Rotation);
    aimRotation(direction, g_Point, g_Rotation);
    g_Angles[0] = 0;
    g_Angles[1] = this.m_Angles[1];
    g_Angles[2] = 0;
    this.writeRotation(g_Angles);
  }
  /**
   * Carries the unit direction `v` from the entity's space to its parent's, and it stays a unit direction. A scale of 0
   * that takes its whole length away counts as 1.
   */
  carryUp(v) {
    this.refresh();
    const x = v[0], y = v[1], z = v[2];
    carryDirection(this.m_Basis, v);
    if (makeUnit(v)) return;
    v[0] = x;
    v[1] = y;
    v[2] = z;
    rotationFromAngles(this.m_Angles, g_Rotation);
    carryDirection(g_Rotation, v);
  }
  /** Brings the angles and the scale to the basis and the signs that the engine holds now. */
  refresh() {
    const stamp = this.m_Store.worldStamp;
    if (stamp === this.m_BasisStamp) return;
    const signs = this.m_Store.readBasis(g_Basis);
    this.m_BasisStamp = stamp;
    let isSame = signs === this.m_Signs;
    for (let i = 0; i < 9; ++i) isSame = isSame && g_Basis[i] === this.m_Basis[i];
    if (isSame) return;
    if (splitBasis(g_Basis, signs, this.m_Scale, g_Rotation)) anglesFromRotation(g_Rotation, this.m_Angles);
    this.m_Basis.set(g_Basis);
    this.m_Signs = signs;
  }
  /** Writes the rotation in g_Rotation, in the angles nearest to `hint`, with the scale that the entity has. */
  writeRotation(hint) {
    for (let i = 0; i < 3; ++i) g_Angles[i] = hint[i];
    anglesFromRotation(g_Rotation, g_Angles);
    this.write(g_Angles, this.m_Scale);
  }
  /**
   * Writes the basis of the angles and the scale, and keeps them once the engine has it: a write that it refuses
   * leaves the pose as it was. Each caller refreshed before, so m_Signs is what the engine holds.
   */
  write(angles, scale) {
    rotationFromAngles(angles, g_Rotation);
    basisFromRotation(g_Rotation, scale, g_Basis);
    for (let i = 0; i < 9; ++i) g_Basis[i] = Math.fround(g_Basis[i]);
    this.m_Store.writeBasis(g_Basis);
    this.m_Basis.set(g_Basis);
    for (let i = 0; i < 3; ++i) {
      this.m_Angles[i] = angles[i];
      this.m_Scale[i] = scale[i];
    }
    const signs = checkedSigns(this.m_Scale, this.m_Basis);
    if (signs === this.m_Signs) return;
    this.m_Store.writeCheckedSigns(signs);
    this.m_Signs = signs;
  }
};
var positionView = (pose) => new LiveVector3("entity.position", () => pose.position(), (x, y, z) => pose.setPosition(x, y, z));
var rotationView = (pose) => new LiveVector3("entity.rotation", () => pose.angles(), (x, y, z) => pose.setAngles(x, y, z));
var scaleView = (pose) => new LiveVector3("entity.scale", () => pose.scale(), (x, y, z) => pose.setScale(x, y, z));
var quaternionView = (pose) => new LiveQuaternion(() => pose.quaternion(), (x, y, z, w) => pose.setQuaternion(x, y, z, w));

// src/page-material.ts
var materialOf;
var g_Values = {};
var PageMaterial = class {
  #material;
  static {
    materialOf = (value) => typeof value === "object" && value !== null && #material in value ? value.#material : null;
  }
  constructor(material) {
    this.#material = material;
    Object.defineProperties(this, g_Values);
  }
  get guid() {
    return this.#material.guid;
  }
  get name() {
    return this.#material.name;
  }
  get baseColor() {
    return this.#material.baseColor;
  }
  get metallic() {
    return this.#material.metallic;
  }
  get roughness() {
    return this.#material.roughness;
  }
  get opacity() {
    return this.#material.opacity;
  }
  get transparent() {
    return this.#material.transparent;
  }
  get baseColorTexture() {
    return this.#material.baseColorTexture;
  }
  set(options) {
    this.#material.set(options);
    return this;
  }
  reset() {
    this.#material.reset();
    return this;
  }
  dispose() {
    this.#material.dispose();
  }
};
var kSet = "Change it with material.set({ baseColor: 'blue' }).";
var kOpacity = "Change it with material.set({ opacity: 0.5 }).";
var kNoGlow = "A page cannot make a glowing material yet: a .glb file can bring one.";
var kNoPicture = "A page cannot give a material this picture yet: a .glb file can bring it.";
closeNames(PageMaterial, {
  tag: "Material",
  members: {
    guid: true,
    name: true,
    baseColor: true,
    metallic: true,
    roughness: true,
    opacity: true,
    transparent: true,
    baseColorTexture: true,
    set: "material.set({ baseColor: 'blue' })",
    reset: "material.reset()",
    dispose: "material.dispose()"
  },
  nameOf: () => "Material",
  ownValue: () => "Keep the page's own values in its own variables.",
  instead: {
    color: kSet,
    map: kSet,
    texture: kSet,
    metalness: kSet,
    needsUpdate: "A change shows on the next frame by itself.",
    alpha: kOpacity,
    emissive: kNoGlow,
    normalMap: kNoPicture,
    roughnessMap: kNoPicture,
    clone: "Call scene.createMaterial again.",
    // Members that are read-only.
    baseColor: kSet,
    metallic: kSet,
    roughness: kSet,
    opacity: kOpacity,
    transparent: "Change it with material.set({ transparent: true }).",
    baseColorTexture: kSet
  }
});
for (const name of ["baseColor", "metallic", "roughness", "opacity", "transparent", "baseColorTexture"])
  g_Values[name] = { ...Object.getOwnPropertyDescriptor(PageMaterial.prototype, name), enumerable: true };

// src/material.ts
var kMaterialOptions = {
  baseColor: true,
  metallic: true,
  roughness: true,
  opacity: true,
  transparent: true,
  baseColorTexture: true
};
var kNoGlow2 = "A page cannot make a glowing material yet: a .glb file can bring one.";
var kNoPicture2 = "A page cannot give a material this picture yet: a .glb file can bring it.";
var kNoHoles = "A page cannot cut holes in a material yet: a .glb file can bring them.";
var kInstead = {
  color: "Use 'baseColor'.",
  map: "Use 'baseColorTexture'.",
  texture: "Use 'baseColorTexture'.",
  metalness: "Use 'metallic'.",
  emissive: kNoGlow2,
  normalMap: kNoPicture2,
  roughnessMap: kNoPicture2,
  alphaMap: kNoHoles,
  alphaTest: kNoHoles,
  alpha: "Use 'opacity', from 0 to 1."
};
var kPlainChannel = 0.8;
var kChannelUnderPicture = 1;
var kStartValues = new Float64Array([kPlainChannel, kPlainChannel, kPlainChannel, 0, 0.5, 1, 0]);
var kColorChannels = 3;
var kMetallic = 3;
var kRoughness = 4;
var kOpacity2 = 5;
var kTransparent = 6;
function filePictureMark(modelUrl, material) {
  return `${modelUrl}#/materials/${material}/baseColorTexture`;
}
function isFilePictureMark(picture) {
  return /#\/materials\/\d+\/baseColorTexture$/.test(picture);
}
var g_Color = new Float64Array(4);
var g_Values2 = new Float64Array(kStartValues.length);
function textsOf(call) {
  return {
    call,
    baseColor: `${call}: baseColor`,
    metallic: `${call}: metallic`,
    roughness: `${call}: roughness`,
    opacity: `${call}: opacity`,
    transparent: `${call}: transparent`,
    baseColorTexture: `${call}: baseColorTexture`
  };
}
var kCreate = textsOf("scene.createMaterial");
var kSet2 = textsOf("material.set");
function checkPart(value, what) {
  if (typeof value !== "number" || !(value >= 0 && value <= 1)) throw invalidValue(what, "a number from 0 to 1", value);
}
function changedValues(values, options, texts) {
  checkOptions(options, kMaterialOptions, texts.call, "{ baseColor: 'red' }", kInstead);
  const { baseColor, metallic, roughness, opacity, transparent } = options;
  g_Values2.set(values);
  if (baseColor !== void 0) {
    readColor(baseColor, texts.baseColor, g_Color);
    const alpha = g_Color[3];
    if (alpha !== 1) {
      throw invalidValue(
        texts.baseColor,
        `a color without an alpha: write opacity: ${Math.round(alpha * 1e3) / 1e3} beside it`,
        baseColor
      );
    }
    for (let i = 0; i < kColorChannels; ++i) {
      if (!(g_Color[i] >= 0 && g_Color[i] <= 1)) {
        throw invalidValue(
          texts.baseColor,
          "a color with each channel from 0 to 1: a surface reflects no more light than it gets",
          baseColor
        );
      }
      g_Values2[i] = g_Color[i];
    }
  }
  if (metallic !== void 0) {
    checkPart(metallic, texts.metallic);
    g_Values2[kMetallic] = metallic;
  }
  if (roughness !== void 0) {
    checkPart(roughness, texts.roughness);
    g_Values2[kRoughness] = roughness;
  }
  if (opacity !== void 0) {
    checkPart(opacity, texts.opacity);
    g_Values2[kOpacity2] = opacity;
  }
  if (transparent !== void 0) {
    if (typeof transparent !== "boolean") throw invalidValue(texts.transparent, "true or false", transparent);
    g_Values2[kTransparent] = transparent ? 1 : 0;
  }
  if (g_Values2[kOpacity2] < 1) {
    if (transparent === false && opacity === void 0) {
      throw invalidValue(texts.transparent, `true for an opacity of ${g_Values2[kOpacity2]}, or opacity: 1 beside it for a solid surface`, transparent);
    }
    g_Values2[kTransparent] = 1;
  }
  return g_Values2;
}
function resolvePicture(owner, picture, texts) {
  if (picture === void 0 || picture === null) return null;
  if (typeof picture === "string" && isFilePictureMark(picture)) {
    throw invalidValue(texts.baseColorTexture, "the URL of a .png or .jpg picture; this text stands for the picture inside a model file, and entity.material.reset() gives a part that one back", picture);
  }
  return owner.host.resolveUrl(picture, texts.baseColorTexture, "the URL of a .png or .jpg picture, or null for none");
}
function startPicture(owner, picture, texts) {
  const absolute = resolvePicture(owner, picture, texts), { bridge } = owner;
  if (absolute === null) return null;
  const what = `${texts.baseColorTexture} '${shortened(absolute)}'`;
  const handle = bridge.abi.ge_load_picture(bridge.writeString(absolute));
  if (handle === kInvalidAsset) throw bridge.refusal("LoadFailed", what);
  return { handle, url: String(picture), what };
}
function readMaterial(value, what, owner, mesh) {
  if (value === null) return null;
  const material = materialOf(value);
  if (!material) throw invalidValue(what, "a material of scene.createMaterial({ baseColor: 'red' }), or null for none", value);
  if (material.owner !== owner)
    throw new OpenEngineError("InvalidArgument", `${what} takes a material of the same engine; this one belongs to another.`);
  material.assertAlive(what);
  return material.forMesh(mesh, what);
}
var MaterialImpl = class {
  owner;
  page;
  /** As the page gave them; a 32-bit float would read 0.3 back as another number. */
  m_Values;
  /** Whether the page or the file named a color. */
  m_HasColor;
  /** The picture that is on its way. */
  m_Picture = null;
  /** The URL of the picture that the surface has, and its load. */
  m_ShownUrl = null;
  m_ShownLoad = kInvalidAsset;
  constructor(owner, values, hasColor) {
    this.owner = owner;
    this.m_Values = new Float64Array(values);
    this.m_HasColor = hasColor;
    this.page = new PageMaterial(this);
  }
  get guid() {
    this.assertAlive("material.guid");
    return guidText(this.engineGuid);
  }
  get baseColor() {
    this.assertAlive("material.baseColor");
    const [red, green, blue] = this.m_Values;
    return new ReadonlyColor(red, green, blue, 1);
  }
  get metallic() {
    this.assertAlive("material.metallic");
    return this.m_Values[kMetallic];
  }
  get roughness() {
    this.assertAlive("material.roughness");
    return this.m_Values[kRoughness];
  }
  get opacity() {
    this.assertAlive("material.opacity");
    return this.m_Values[kOpacity2];
  }
  /** The opacity that a mesh with this material has, also after dispose(). */
  get drawnOpacity() {
    return this.m_Values[kOpacity2];
  }
  get transparent() {
    this.assertAlive("material.transparent");
    return this.m_Values[kTransparent] !== 0;
  }
  get baseColorTexture() {
    this.assertAlive("material.baseColorTexture");
    return this.m_Picture ? this.m_Picture.url : this.m_ShownUrl;
  }
  /** The picture that the page named and the surface does not show yet; an object of its own for each. */
  get pictureOnItsWay() {
    return this.m_Picture;
  }
  /** Throws what `set` throws for these options, and changes nothing. */
  checkSet(options) {
    changedValues(this.m_Values, options, kSet2);
    if (!this.keepsPicture(options.baseColorTexture)) resolvePicture(this.owner, options.baseColorTexture, kSet2);
  }
  set(options) {
    const { call } = kSet2, { bridge } = this.owner;
    this.assertAlive(call);
    bridge.contract.check(call);
    const values = changedValues(this.m_Values, options, kSet2);
    const keepsPicture = this.keepsPicture(options.baseColorTexture);
    const picture = keepsPicture ? null : startPicture(this.owner, options.baseColorTexture, kSet2);
    this.prepareWrite(call);
    bridge.setMaterial(this.engineGuid, values, call);
    this.m_Values.set(values);
    if (options.baseColor !== void 0) this.m_HasColor = true;
    if (picture) this.waitForPicture(picture);
    else if (options.baseColorTexture === null || keepsPicture) {
      this.m_Picture = null;
      if (!keepsPicture && !this.showPicture(kInvalidAsset, null)) throw bridge.failure(call);
    }
  }
  /** Whether `picture` names the one that the surface has from its file. */
  keepsPicture(_picture) {
    return false;
  }
  /**
   * Gives the material its picture when the load of it is done; true while it is not. The call that named the picture
   * returned long ago, so a failure goes to the page as an error that no code caught.
   */
  pollPicture() {
    const picture = this.m_Picture, { bridge, host } = this.owner;
    if (!picture) return false;
    const status = bridge.abi.ge_asset_status(picture.handle);
    if (status === AssetStatus.Loading) return true;
    this.m_Picture = null;
    const shows = status === AssetStatus.Ready && this.showPicture(picture.handle, picture.url);
    if (!shows) host.reportError(bridge.loadFailure(status, picture.what));
    return this.m_Picture !== null;
  }
  /** Covers the surface with the picture of a load that is Ready, or with none for kInvalidAsset; false when the engine refuses. */
  showPicture(load, url) {
    const { bridge } = this.owner;
    if (!bridge.setMaterialTexture(this.engineGuid, load)) return false;
    this.m_ShownUrl = url;
    this.m_ShownLoad = load;
    if (!this.m_HasColor) {
      this.m_Values.fill(url === null ? kPlainChannel : kChannelUnderPicture, 0, kColorChannels);
      bridge.setMaterial(this.engineGuid, this.m_Values, kSet2.call);
    }
    return true;
  }
  waitForPicture(picture) {
    this.m_Picture = picture;
    if (this.pollPicture()) this.owner.awaitPicture(this);
  }
};

// src/file-material.ts
var kNoGuid = new Uint8Array(16);
var FileMaterial = class _FileMaterial extends MaterialImpl {
  m_Entity;
  m_Copy = null;
  /** The load of the model file, and the place of the material in its list. */
  m_Load = kInvalidAsset;
  m_Index = 0;
  m_Name = null;
  constructor(entity) {
    super(entity.owner, kStartValues, true);
    this.m_Entity = entity;
  }
  /** The one of the mesh of `entity`; null when no model file made the mesh. */
  static of(entity) {
    const material = new _FileMaterial(entity);
    return material.readFile() ? material : null;
  }
  get engineGuid() {
    return this.m_Copy ?? kNoGuid;
  }
  /** As the file has it. */
  get name() {
    this.assertAlive();
    return this.m_Name ??= this.owner.bridge.fileMaterialName(this.m_Entity.engineId);
  }
  /** Whether the page changed it, so that the mesh has a material of its own. */
  get changed() {
    return this.m_Copy !== null;
  }
  assertAlive() {
    this.m_Entity.assertAlive();
  }
  forMesh(mesh, what) {
    if (mesh === this.m_Entity.engineId) return this;
    throw new OpenEngineError("InvalidArgument", `${what}: ${this.origin()}. Set the same values on the material of the other mesh, or make one material for both with scene.createMaterial.`);
  }
  checkEnd(call) {
    this.assertAlive();
    if (call === "material.reset") return;
    throw new OpenEngineError("InvalidArgument", `${call}: ${this.origin()}. material.reset() takes your changes back, and destroy() of the model frees it.`);
  }
  dispose() {
    this.checkEnd("material.dispose");
  }
  /** Takes the changes of the page back: the mesh has the look of its file again. */
  reset() {
    const call = "material.reset";
    this.checkEnd(call);
    this.owner.bridge.contract.check(call);
    if (this.m_Copy) this.m_Entity.takeOff(this);
    this.endCopy();
  }
  /** Ends the copy, which the mesh does not draw: the values are those of the file. */
  endCopy() {
    this.m_Picture = null;
    if (!this.m_Copy) return;
    this.forgetCopy();
    this.owner.bridge.releaseMaterial(this.m_Copy, "entity.material");
    this.m_Copy = null;
    this.readFile();
  }
  /** The entity went, and the engine frees the copy. */
  forgetCopy() {
    if (this.m_Copy) this.owner.fileCopies.delete(guidText(this.m_Copy));
  }
  /** Whether `other` is the same material of the same file, for another mesh. */
  isTwinOf(other) {
    return this.m_Load !== kInvalidAsset && this.m_Load === other.m_Load && this.m_Index === other.m_Index;
  }
  /** Gives this mesh a copy of its own with the look of `twin`, a picture that is on its way too. */
  startFrom(twin) {
    const { bridge } = this.owner, call = "entity.material";
    this.endCopy();
    this.prepareWrite(call);
    this.m_Values.set(twin.m_Values);
    this.m_HasColor = twin.m_HasColor;
    bridge.setMaterial(this.engineGuid, this.m_Values, call);
    if (this.m_ShownUrl !== twin.m_ShownUrl) {
      if (!bridge.setMaterialTexture(this.engineGuid, twin.m_ShownLoad)) throw bridge.failure(call);
      this.m_ShownUrl = twin.m_ShownUrl;
      this.m_ShownLoad = twin.m_ShownLoad;
    }
    if (twin.m_Picture) this.waitForPicture(twin.m_Picture);
  }
  /** A picture that arrives after the entity went, also when the engine destroyed it, has no surface to cover. */
  pollPicture() {
    if (this.m_Picture && !this.owner.bridge.exists(this.m_Entity.engineId)) this.m_Picture = null;
    return super.pollPicture();
  }
  prepareWrite(call) {
    if (this.m_Copy) return;
    this.m_Copy = this.owner.bridge.copyFileMaterial(this.m_Entity.engineId, call);
    this.owner.fileCopies.set(guidText(this.m_Copy), this);
  }
  keepsPicture(picture) {
    return typeof picture === "string" && picture === this.m_ShownUrl && isFilePictureMark(picture);
  }
  origin() {
    return `this material came with the model file and belongs to '${this.m_Entity.page.name}'`;
  }
  readFile() {
    const { owner, m_Entity: entity } = this;
    const file = owner.bridge.fileMaterial(entity.engineId, this.m_Values);
    if (!file) return false;
    if (this.m_Values[kTransparent] === 0) this.m_Values[kOpacity2] = 1;
    this.m_Load = file.load;
    this.m_Index = file.index;
    this.m_ShownUrl = file.hasPicture ? filePictureMark(shortened(owner.modelUrl(file.load)), file.index) : null;
    return true;
  }
};

// src/light-write.ts
var kFields = ["type", "intensityUnit", "intensity", "innerConeAngle", "outerConeAngle"];
function hasLightRule({ component, jsName }) {
  return component === Light.name && (jsName === "type" || jsName === "intensityUnit");
}
function lightWithoutType() {
  return new OpenEngineError(
    "InvalidArgument",
    "A new Light needs a type: entity.set(Light, { type: 'Point' }) for a lamp, 'Spot' for a cone. The scene has its sun: scene.sun."
  );
}
function writeLight(entity, isNew, writes, call) {
  const values = kFields.map((name) => writes.find(({ field }) => field.jsName === name)?.bytes);
  const [type, unit, intensity] = values;
  if (isNew && !type) throw lightWithoutType();
  if (!type && !unit && !intensity) return writes;
  entity.bridge.writeLight(entity.engineId, isNew, values, call);
  return writes.filter(({ bytes }) => !values.includes(bytes));
}

// src/material-group.ts
function groupOf(members, last = null) {
  if (members.length === 0) return null;
  if (members.every(({ material }) => material === members[0].material)) return members[0].material;
  return last?.hasMembers(members) ? last : new MaterialGroup(members);
}
function sameColor(a, b) {
  return a.r === b.r && a.g === b.g && a.b === b.b;
}
var MaterialGroup = class {
  owner;
  page;
  m_Members;
  constructor(members) {
    this.owner = members[0].material.owner;
    this.m_Members = members;
    this.page = new PageMaterial(this);
  }
  hasMembers(members) {
    return members.length === this.m_Members.length && members.every(({ mesh, material }, i) => mesh === this.m_Members[i].mesh && material === this.m_Members[i].material);
  }
  /** The name that all of them have; '' for different ones. */
  get name() {
    const [first, ...others] = this.materials("material.name");
    return others.every((other) => other.name === first.name) ? first.name : "";
  }
  get guid() {
    return this.shared("guid", (material) => material.guid);
  }
  get baseColor() {
    return this.shared("baseColor", (material) => material.baseColor, sameColor);
  }
  get metallic() {
    return this.shared("metallic", (material) => material.metallic);
  }
  get roughness() {
    return this.shared("roughness", (material) => material.roughness);
  }
  get opacity() {
    return this.shared("opacity", (material) => material.opacity);
  }
  get transparent() {
    return this.shared("transparent", (material) => material.transparent);
  }
  get baseColorTexture() {
    return this.shared("baseColorTexture", (material) => material.baseColorTexture);
  }
  set(options) {
    const materials = this.materials("material.set");
    for (const material of materials) material.checkSet(options);
    for (const material of materials) material.set(options);
  }
  dispose() {
    for (const material of this.materialsToEnd("material.dispose")) material.dispose();
  }
  reset() {
    for (const material of this.materialsToEnd("material.reset")) material.reset();
  }
  assertAlive(what) {
    this.materials(what);
  }
  forMesh(mesh, what) {
    const member = this.m_Members.find((one) => one.mesh.engineId === mesh);
    if (member) return member.material;
    throw new OpenEngineError(
      "InvalidArgument",
      `${what}: this material belongs to ${this.meshNames()}. Make one material for all with scene.createMaterial.`
    );
  }
  /** The materials of the meshes that are still there; throws when none is. */
  materials(what) {
    const living = this.m_Members.filter(({ mesh }) => !mesh.destroyed);
    for (const { material } of living.length > 0 ? living : this.m_Members) material.assertAlive(what);
    return new Set(living.map(({ material }) => material));
  }
  /** The materials for `call`: one that has no such call ends none. */
  materialsToEnd(call) {
    const materials = this.materials(call);
    for (const material of materials) material.checkEnd(call);
    return materials;
  }
  /** The value that all of them have. */
  shared(member, read, same = Object.is) {
    const what = `material.${member}`, [first, ...others] = this.materials(what), value = read(first);
    if (others.every((other) => same(read(other), value))) return value;
    throw new OpenEngineError("InvalidArgument", `${what}: the materials of ${this.meshNames()} have different values. Read it from one of them: car.find('${this.m_Members[0].mesh.page.name}').material. material.set changes all of them.`);
  }
  meshNames() {
    const names = this.m_Members.map(({ mesh }) => mesh.destroyed ? "a destroyed part" : `'${mesh.page.name}'`);
    const shown2 = names.slice(0, 3).join(", ");
    return names.length > 3 ? `${shown2} and ${names.length - 3} more` : shown2;
  }
};

// src/animation-view.ts
var kSeconds = "seconds of 0 or more";
var kPlayOptions = { speed: true, fade: true, loop: true };
var kPlayInstead = { timeScale: "Use 'speed'.", fadeDuration: "Use 'fade'.", crossFade: "Use 'fade'." };
var kSectionOptions = { speed: true, loop: true };
var kNoSectionFade = "A section starts with a cut. For a fade, play the whole clip: play('Run', { fade: 0.3 }).";
var kSectionInstead = { timeScale: "Use 'speed'.", fade: kNoSectionFade, fadeDuration: kNoSectionFade, crossFade: kNoSectionFade };
var kFade = "Give play a fade in seconds: play('Run', { fade: 0.3 }).";
var isSeconds = (value) => Number.isFinite(value) && value >= 0;
function checkClip(call, clipName, speed, loop) {
  if (typeof clipName !== "string") throw invalidValue(call, "the name of a clip, such as 'Run'", clipName);
  if (!(Number.isFinite(speed) && speed >= 0)) throw invalidValue(`${call}: speed`, "a number of 0 or more", speed);
  if (typeof loop !== "boolean") throw invalidValue(`${call}: loop`, "true or false", loop);
}
var AnimationViewImpl = class {
  #bridge;
  #entity;
  #assertAlive;
  constructor(bridge, entity, assertAlive) {
    this.#bridge = bridge;
    this.#entity = entity;
    this.#assertAlive = assertAlive;
  }
  get clips() {
    this.#assertAlive();
    const text = this.#bridge.abi.ge_animation_clips(this.#entity);
    if (text === 0) throw this.#bridge.failure("entity.animation.clips", this.#entity);
    return Object.freeze(JSON.parse(this.#bridge.readString(text)));
  }
  play(clipName, options = {}) {
    this.#assertAlive();
    checkOptions(options, kPlayOptions, "entity.animation.play", "{ fade: 0.3 }", kPlayInstead);
    const bridge = this.#bridge, { speed = 1, fade = 0, loop = true } = options;
    checkClip("entity.animation.play", clipName, speed, loop);
    if (!isSeconds(fade)) throw invalidValue("entity.animation.play: fade", kSeconds, fade);
    if (bridge.abi.ge_animation_play(this.#entity, bridge.writeString(clipName), speed, fade, Number(loop)) !== kOk)
      throw bridge.refusal("InvalidArgument", `entity.animation.play('${clipName}')`, this.#entity);
  }
  playSection(clipName, start, end, options = {}) {
    this.#assertAlive();
    const name = "entity.animation.playSection", bridge = this.#bridge;
    checkOptions(options, kSectionOptions, name, "{ loop: false }", kSectionInstead);
    const { speed = 1, loop = true } = options;
    checkClip(name, clipName, speed, loop);
    if (!isSeconds(start)) throw invalidValue(`${name}: start`, kSeconds, start);
    if (!(isSeconds(end) && end > start)) throw invalidValue(`${name}: end`, `seconds after the start at ${start}`, end);
    if (bridge.abi.ge_animation_play_section(this.#entity, bridge.writeString(clipName), start, end, speed, Number(loop)) !== kOk)
      throw bridge.refusal("InvalidArgument", `${name}('${clipName}', ${start}, ${end})`, this.#entity);
  }
  pause() {
    this.#assertAlive();
    this.#bridge.check(this.#bridge.abi.ge_animation_pause(this.#entity), "entity.animation.pause()", this.#entity);
  }
  resume() {
    this.#assertAlive();
    this.#bridge.check(this.#bridge.abi.ge_animation_resume(this.#entity), "entity.animation.resume()", this.#entity);
  }
  get time() {
    this.#assertAlive();
    return this.#bridge.clipState(this.#entity, "time");
  }
  set time(seconds) {
    this.#assertAlive();
    if (!isSeconds(seconds)) throw invalidValue("entity.animation.time", kSeconds, seconds);
    if (this.#bridge.abi.ge_animation_set_time(this.#entity, seconds) !== kOk)
      throw this.#bridge.refusal(this.clips.length === 0 ? "InvalidArgument" : "CallOrder", "entity.animation.time", this.#entity);
  }
  get duration() {
    this.#assertAlive();
    return this.#bridge.clipState(this.#entity, "duration");
  }
  get isPlaying() {
    this.#assertAlive();
    return this.#bridge.clipState(this.#entity, "isPlaying") === 1;
  }
};
closeNames(AnimationViewImpl, {
  tag: "AnimationView",
  members: { clips: true, time: true, duration: true, isPlaying: true, play: "play('Run')", playSection: "playSection('Run', 0.2, 0.6)", pause: "pause()", resume: "resume()" },
  nameOf: () => "entity.animation",
  ownValue: () => "It has clips, play, playSection, pause, resume, time, duration and isPlaying.",
  instead: {
    stop: "Use 'pause'.",
    currentTime: "Use 'time'.",
    seek: "Assign 'time'.",
    speed: "Give it to play: play('Run', { speed: 2 }).",
    timeScale: "Give it to play: play('Run', { speed: 2 }).",
    loop: "Give it to play: play('Jump', { loop: false }).",
    crossFade: kFade,
    crossFadeTo: kFade,
    fadeIn: kFade,
    paused: "Read 'isPlaying', and call pause() and resume().",
    // Members that are read-only.
    isPlaying: "Call pause() or resume().",
    duration: "Give play a speed: play('Run', { speed: 2 })."
  }
});

// src/place.ts
var kPlaceOptions = { name: true, position: true, rotation: true, scale: true, parent: true };
var kSwitchAfter = "Set entity.enabled = false after the call.";
function readPlace(place2, call, owner) {
  const read = (name2, values) => {
    if (place2[name2] === void 0) return null;
    const out = [0, 0, 0];
    values(place2[name2], `${call}: ${name2}`, out);
    return out;
  };
  const { name } = place2;
  if (name !== void 0) requireName(name, `${call}: name`);
  return {
    name,
    position: read("position", readPoint),
    rotation: read("rotation", readPoint),
    scale: read("scale", readScale),
    parent: place2.parent === void 0 ? kInvalidEntity : engineIdOf(place2.parent, `${call}: parent`, owner)
  };
}
function applyPlace(entity, { name, position, rotation, scale }) {
  if (name !== void 0) entity.name = name;
  if (position) entity.position = position;
  if (rotation) entity.rotation = rotation;
  if (scale) entity.scale = scale;
}
var kAnchors = { Origin: "Origin", Bottom: "Bottom", Center: "Center" };
function readAnchor(anchor, call) {
  return anchor === void 0 ? "Origin" : readWord(anchor, kAnchors, `${call}: anchor`);
}
function standAt(anchor, model, call) {
  if (anchor === "Origin") return;
  const box = model.bridge.entityOwnBox(model.engineId);
  if (!box) {
    throw new OpenEngineError(
      "InvalidArgument",
      `${call}: this file draws nothing, so it has no box and no anchor '${anchor}'. Load it without 'anchor': its origin is then at 'position'.`
    );
  }
  const position = [0, 0, 0], basis = new Float64Array(9);
  model.readPosition(position);
  model.readBasis(basis);
  const { center, half } = transformBox(position, basis, box.center, box.half);
  if (anchor === "Bottom") center[1] -= half[1];
  model.writePosition(position.map((value, i) => 2 * value - center[i]));
}

// src/clone.ts
var kNewLook = "Give the copy its look after the call: const copy = part.clone(); copy.material = scene.createMaterial({ baseColor: 'red' }).";
var kInstead2 = {
  material: kNewLook,
  color: kNewLook,
  mesh: "The copy draws the same mesh.",
  enabled: kSwitchAfter,
  visible: kSwitchAfter
};
function refuseSingle(entity) {
  const single = entity.owner.singleAt(entity);
  if (!single) return;
  const text = single.isBelow ? `${single.name} is below this entity, and a scene has one. Set its parent to null first.` : `this is ${single.name}, and a scene has one.`;
  throw new OpenEngineError("InvalidArgument", `entity.clone: ${text}`);
}
function copyFiles(entity, copy, call) {
  const { bridge, owner } = entity;
  copy.file = entity.file;
  if (entity.file || entity.mesh) return;
  const below = bridge.entityDescendants(entity.engineId, call);
  if (!below.some((id) => owner.fileOf(id))) return;
  const copies = bridge.entityDescendants(copy.engineId, call);
  if (copies.length !== below.length) return;
  below.forEach((id, i) => {
    const file = owner.fileOf(id);
    if (file) owner.entityFor(copies[i]).file = file;
  });
}
function cloneEntity(entity, options) {
  const { bridge, engineId, owner } = entity, call = "entity.clone";
  entity.assertAlive();
  checkOptions(options, kPlaceOptions, call, "{ position: [2, 0, 0] }", kInstead2);
  const place2 = readPlace(options, call, owner);
  bridge.contract.checkNoQuery(call);
  bridge.contract.checkMayChange(call);
  refuseSingle(entity);
  const id = bridge.abi.ge_entity_clone(engineId, place2.parent);
  if (id === kInvalidEntity) throw bridge.failure(call, engineId, place2.parent);
  const copy = owner.entityFor(id);
  copy.madeForPage = true;
  try {
    applyPlace(copy.page, place2);
    copy.takeOwnMaterials();
    copyFiles(entity, copy, call);
    return copy.page;
  } catch (error) {
    copy.destroy();
    throw error;
  }
}

// src/component-view.ts
var kComponent = Symbol("component");
var kAccess = Symbol("access");
var kInspect = Symbol.for("nodejs.util.inspect.custom");
var kNamesThatToolsRead = /* @__PURE__ */ new Set(["then", "toJSON", "href", "length", "nodeType", "tagName", "asymmetricMatch"]);
function isMisspelledField(key) {
  return typeof key === "string" && /^[A-Za-z]/.test(key) && !kNamesThatToolsRead.has(key);
}
var ViewTarget = class {
  [kComponent];
  [kAccess];
  constructor(component, access) {
    this[kComponent] = component;
    this[kAccess] = access;
  }
  /** `Light { type: 'Point', intensity: 3 }`: the values that the engine holds now, or why it holds none. `this` is the view. */
  [kInspect](depth, options, inspect) {
    const { name } = this[kComponent];
    if (depth < 0) return `[${name}]`;
    let values;
    try {
      values = { ...this };
    } catch (error) {
      return `${name} <${error instanceof Error ? error.message : String(error)}>`;
    }
    return `${name} ${inspect(values, { ...options, depth })}`;
  }
};
var kFieldsOfView = {
  get(target, key) {
    const component = target[kComponent];
    if (typeof key === "string" && (component.fieldsByJsName.has(key) || !(key in target) && isMisspelledField(key)))
      return target[kAccess].readField(component, key);
    return Reflect.get(target, key);
  },
  set(target, key, value) {
    target[kAccess].writeField(target[kComponent], String(key), value);
    return true;
  },
  has: (target, key) => target[kComponent].fieldsByJsName.has(key) || key in target,
  ownKeys: (target) => [...target[kComponent].fieldsByJsName.keys()],
  getOwnPropertyDescriptor(target, key) {
    const component = target[kComponent];
    if (!component.fieldsByJsName.has(key)) return void 0;
    return { configurable: true, enumerable: true, writable: true, value: target[kAccess].readField(component, key) };
  }
};
function componentView(component, access) {
  return new Proxy(new ViewTarget(component, access), kFieldsOfView);
}

// src/page-entity.ts
var entityOf;
var g_Position = new Float64Array(3);
var g_Scale2 = new Float64Array(3);
var g_Axis = new Float64Array(3);
var g_Eye = new Float64Array(3);
var g_Target = new Float64Array(3);
function refuseFixed(component, { name, readOnly }) {
  if (!isFixedToken(component)) return;
  const instead = kPageSetsInstead.get(name);
  throw new OpenEngineError("InvalidArgument", `A page cannot add or remove ${name}: the engine does it. ` + (instead ? `Set ${instead} instead.` : readOnly ? `entity.get(${name}) reads the one that the entity has.` : `Use entity.set(${name}, values) to change the one that the entity has.`));
}
function requireDegrees(degrees, call) {
  if (!Number.isFinite(degrees)) throw invalidValue(call, "a finite number of degrees", degrees);
}
var PageEntity = class {
  #entity;
  #position = null;
  #rotation = null;
  #quaternion = null;
  #scale = null;
  #animation = null;
  #data = null;
  static {
    entityOf = (value) => typeof value === "object" && value !== null && #entity in value ? value.#entity : null;
  }
  constructor(entity) {
    this.#entity = entity;
  }
  get id() {
    return this.#entity.text;
  }
  get scene() {
    return this.#entity.owner.page;
  }
  get destroyed() {
    return this.#entity.destroyed;
  }
  toString() {
    return this.id;
  }
  /** What console.log prints in Node. */
  [kInspect]() {
    return `Entity ${this.id}`;
  }
  toJSON() {
    const { id, name, position, rotation, scale } = this;
    return { id, name, position: { ...position }, rotation: { ...rotation }, scale: { ...scale } };
  }
  get name() {
    const entity = this.#entity, name = entity.component("Name");
    return entity.hasInfo(name) ? entity.readField(name, "value") : "";
  }
  set name(name) {
    requireName(name, "entity.name");
    this.set(Name, { value: name });
  }
  get enabled() {
    const entity = this.#entity;
    entity.assertAlive();
    return entity.bridge.entityEnabled(entity.engineId);
  }
  set enabled(enabled) {
    const entity = this.#entity;
    entity.assertAlive();
    if (typeof enabled !== "boolean") throw invalidValue("entity.enabled", "true or false", enabled);
    entity.bridge.setEntityEnabled(entity.engineId, enabled);
  }
  /** The page's own values: they end with the entity, also when the engine destroyed it. */
  get data() {
    const { bridge, engineId } = this.#entity;
    this.#entity.assertAlive();
    bridge.contract.check("entity.data");
    if (!bridge.exists(engineId)) throw destroyedError(engineId);
    return this.#data ??= {};
  }
  get position() {
    return this.#position ??= positionView(this.#entity.pose);
  }
  set position(point) {
    this.position.copy(point);
  }
  get worldPosition() {
    this.#entity.readWorldPosition(g_Position);
    return new ReadonlyVec3(g_Position[0], g_Position[1], g_Position[2]);
  }
  get rotation() {
    return this.#rotation ??= rotationView(this.#entity.pose);
  }
  set rotation(degrees) {
    this.rotation.copy(degrees);
  }
  get quaternion() {
    return this.#quaternion ??= quaternionView(this.#entity.pose);
  }
  set quaternion(q) {
    this.quaternion.copy(q);
  }
  get scale() {
    return this.#scale ??= scaleView(this.#entity.pose);
  }
  set scale(scale) {
    readScale(scale, "entity.scale", g_Scale2);
    this.#entity.pose.setScale(g_Scale2[0], g_Scale2[1], g_Scale2[2]);
  }
  get right() {
    return this.#worldAxis(0);
  }
  get up() {
    return this.#worldAxis(1);
  }
  get forward() {
    return this.#worldAxis(2);
  }
  get material() {
    const material = this.#entity.material;
    return material && material.page;
  }
  set material(material) {
    this.#entity.setMaterial(material);
  }
  findMaterial(name) {
    const material = this.#entity.findMaterial(name);
    return material && material.page;
  }
  get parent() {
    const parent = this.#entity.parent;
    return parent && parent.page;
  }
  set parent(parent) {
    const { bridge, engineId, owner } = this.#entity;
    this.#entity.assertAlive();
    const parentId = engineIdOf(parent, "entity.parent", owner);
    if (bridge.abi.ge_entity_parent(engineId, parentId) !== kOk) throw bridge.refusal("InvalidArgument", "entity.parent", engineId, parentId);
  }
  get children() {
    const { bridge, engineId, owner } = this.#entity;
    this.#entity.assertAlive();
    return Object.freeze(bridge.entityChildren(engineId).map((id) => owner.entityFor(id).page));
  }
  find(name) {
    this.#entity.assertAlive();
    return findBelow(this.#entity.owner, this.#entity.engineId, name, "entity.find");
  }
  traverse(visit) {
    const { bridge, engineId, owner } = this.#entity;
    this.#entity.assertAlive();
    if (typeof visit !== "function") throw invalidValue("entity.traverse", "a function, such as (part) => { ... }", visit);
    for (const id of [engineId, ...bridge.entityDescendants(engineId, "entity.traverse")]) {
      if (bridge.exists(id)) visit(owner.entityFor(id).page);
    }
  }
  rotateX(degrees) {
    return this.#rotateOwn(0, degrees, "entity.rotateX");
  }
  rotateY(degrees) {
    return this.#rotateOwn(1, degrees, "entity.rotateY");
  }
  rotateZ(degrees) {
    return this.#rotateOwn(2, degrees, "entity.rotateZ");
  }
  rotateWorldY(degrees) {
    requireDegrees(degrees, "entity.rotateWorldY");
    this.#entity.pose.turnAboutWorldUp(degrees);
    return this;
  }
  lookAt(target) {
    const entity = this.#entity;
    readWorldPoint(target, "entity.lookAt", entity.owner, g_Target);
    entity.readWorldPosition(g_Eye);
    for (let i = 0; i < 3; ++i) g_Target[i] -= g_Eye[i];
    entity.pose.lookAlong(g_Target);
    return this;
  }
  get animation() {
    const entity = this.#entity;
    return this.#animation ??= new AnimationViewImpl(entity.bridge, entity.engineId, () => entity.assertAlive());
  }
  playSound(url, options) {
    return this.#entity.owner.playSound(this.#entity, url, options);
  }
  get bounds() {
    const entity = this.#entity;
    entity.assertAlive();
    const box = entity.bridge.entityBounds(entity.engineId);
    if (!box) return null;
    const { min, max } = box;
    return Object.freeze({
      center: new ReadonlyVec3((min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2),
      size: new ReadonlyVec3(max[0] - min[0], max[1] - min[1], max[2] - min[2]),
      min: new ReadonlyVec3(...min),
      max: new ReadonlyVec3(...max)
    });
  }
  get(component) {
    const entity = this.#entity, info = entity.component(requireComponent(component, "entity.get").name);
    return entity.hasInfo(info) ? componentView(info, entity) : null;
  }
  set(component, values) {
    const entity = this.#entity, { bridge, engineId } = entity;
    const info = entity.component(requireComponent(component, "entity.set").name);
    if (typeof values !== "object" || values === null || Array.isArray(values))
      throw invalidValue(`entity.set(${info.name}, values)`, `the fields to write, such as { ${info.fields[0]?.jsName}: ... }, or {} for none`, values);
    bridge.reflection.requireWritable(info);
    refuseMaterialAlone(info, Object.keys(values));
    let writes = Object.entries(values).map(([jsName, value]) => {
      const field = bridge.reflection.writableField(info, jsName);
      return { field, bytes: bridge.encode(field, entity.toEngineValue(field, value)) };
    });
    if (info.name === Light.name) {
      writes = writeLight(entity, !entity.hasInfo(info), writes, "entity.set(Light)");
    } else if (!entity.hasInfo(info)) {
      if (isFixedToken(component)) {
        throw new OpenEngineError("InvalidArgument", `The entity has no ${info.name}, and a page cannot add one: the engine does it. entity.has(${info.name}) says which entities have one.`);
      }
      bridge.check(bridge.abi.ge_component_add(engineId, info.typeId), `entity.set(${info.name})`, engineId);
    }
    const ordered = [...writes].sort((a, b) => Number(b.field.isPreset) - Number(a.field.isPreset));
    for (const { field, bytes } of ordered) {
      const before = entity.owner.switchedFields.valueBefore(entity, field);
      entity.writeBytes(info, field, bytes);
      entity.owner.switchedFields.wasWritten(entity, field, before);
    }
    entity.wasWritten(info);
    return componentView(info, entity);
  }
  add(component, ...values) {
    if (entityOf(component))
      throw new OpenEngineError("InvalidArgument", "entity.add adds a component. To attach an entity, set child.parent = entity.");
    requireComponent(component, "entity.add");
    if (values.length > 0)
      throw new OpenEngineError(
        "InvalidArgument",
        `entity.add(${component.name}) takes no values. entity.set(${component.name}, values) adds the component and writes them.`
      );
    const entity = this.#entity, { bridge, engineId } = entity;
    const info = entity.component(component.name);
    refuseFixed(component, info);
    if (entity.hasInfo(info)) {
      throw new OpenEngineError("InvalidArgument", `The entity already has ${info.name}; use entity.set(${info.name}, values) to change it.`);
    }
    if (info.name === Light.name) throw lightWithoutType();
    bridge.check(bridge.abi.ge_component_add(engineId, info.typeId), `entity.add(${info.name})`, engineId);
    entity.wasWritten(info);
    return componentView(info, entity);
  }
  remove(component) {
    if (component === void 0 || entityOf(component))
      throw new OpenEngineError("InvalidArgument", "entity.remove takes a component off. To take an entity away, call its destroy().");
    const entity = this.#entity, { bridge, engineId } = entity;
    const info = entity.component(requireComponent(component, "entity.remove").name);
    refuseFixed(component, info);
    if (info.name === Camera.name) entity.refuseForCamera("entity.remove(Camera)");
    if (!entity.hasInfo(info)) return;
    bridge.check(bridge.abi.ge_component_remove(engineId, info.typeId), `entity.remove(${info.name})`);
  }
  has(component) {
    return this.#entity.hasInfo(this.#entity.component(requireComponent(component, "entity.has").name));
  }
  clone(place2 = {}) {
    return cloneEntity(this.#entity, place2);
  }
  destroy() {
    this.#entity.destroy();
  }
  #worldAxis(axis) {
    this.#entity.readWorldAxis(axis, g_Axis);
    return new ReadonlyVec3(g_Axis[0], g_Axis[1], g_Axis[2]);
  }
  #rotateOwn(axis, degrees, call) {
    requireDegrees(degrees, call);
    this.#entity.pose.turnAboutOwnAxis(axis, degrees);
    return this;
  }
};
var kMesh = "The mesh is chosen when the entity is made: scene.create({ mesh: 'Sphere' }).";
var kColor = "The color of a mesh is in its material: entity.material = scene.createMaterial({ baseColor: 'red' }). A light has its color in entity.get(Light).color.";
var kOpacity3 = "It is in the material: entity.material.set({ opacity: 0.5 }).";
var kLens = "The lens is a component: entity.set(Camera, { fovY: 40, nearZ: 0.1, farZ: 500 }).";
var kAntiAliasing = "It is in the component of the camera: scene.camera.set(Camera, { antiAliasing: 'TAA' }).";
var kLamp = "The values of a lamp are in its component: entity.set(Light, { type: 'Point', intensity: 2_000_000 }).";
var kSound = "Use 'playSound'.";
var kListen = "Listen on the canvas, and scene.pick(event) says which entity is there.";
closeNames(PageEntity, {
  tag: "Entity",
  members: {
    id: true,
    name: true,
    enabled: true,
    scene: true,
    data: true,
    position: true,
    worldPosition: true,
    rotation: true,
    quaternion: true,
    scale: true,
    forward: true,
    right: true,
    up: true,
    material: true,
    parent: true,
    children: true,
    animation: true,
    bounds: true,
    destroyed: true,
    toString: "entity.toString()",
    toJSON: "entity.toJSON()",
    find: "entity.find(name)",
    findMaterial: "entity.findMaterial('Paint')",
    traverse: "entity.traverse((part) => { ... })",
    lookAt: "entity.lookAt(target)",
    rotateX: "entity.rotateX(degrees)",
    rotateY: "entity.rotateY(degrees)",
    rotateZ: "entity.rotateZ(degrees)",
    rotateWorldY: "entity.rotateWorldY(degrees)",
    get: "entity.get(Light)",
    set: 'entity.set(Light, { color: "red" })',
    add: "entity.add(Camera)",
    has: "entity.has(Light)",
    remove: "entity.remove(Light)",
    playSound: "entity.playSound('sounds/horn.mp3')",
    clone: "entity.clone({ position: [2, 0, 0] })",
    destroy: "entity.destroy()"
  },
  nameOf: () => "Entity",
  ownValue: (name) => `A value of the page's own, which changes nothing in the picture, goes in 'data': entity.data.${name} = ...`,
  instead: {
    playAudio: kSound,
    playMusic: kSound,
    loadSound: kSound,
    sound: kSound,
    audio: kSound,
    visible: "Use 'enabled'.",
    visibility: "Use 'enabled'.",
    active: "Use 'enabled'.",
    show: "Use 'enabled'.",
    hide: "Use 'enabled'.",
    userData: "Use 'data'.",
    transform: "Use 'position', 'rotation' and 'scale' of the entity itself.",
    getObjectByName: "Use 'find'.",
    attach: "Set child.parent = entity. Its position, rotation and scale then count from there, so write them again when it must stay where it is.",
    addChild: "Set child.parent = entity.",
    setParent: "Set child.parent = entity.",
    removeFromParent: "Set entity.parent = null.",
    translateX: "Change 'position'.",
    translateY: "Change 'position'.",
    translateZ: "Change 'position'.",
    translate: "Change 'position'.",
    move: "Change 'position'.",
    rotateOnWorldAxis: "Use 'rotateWorldY' for the world's up axis.",
    dispose: "Use 'destroy'.",
    delete: "Use 'destroy'.",
    duplicate: "Use 'clone'.",
    copy: "Use 'clone'.",
    getWorldPosition: "Use 'worldPosition'.",
    globalPosition: "Use 'worldPosition'.",
    matrixWorld: "Use 'worldPosition' for the place in the world.",
    getWorldDirection: "Use 'forward'.",
    direction: "Use 'forward'.",
    back: "Use 'forward' with the opposite signs.",
    left: "Use 'right' with the opposite signs.",
    down: "Use 'up' with the opposite signs.",
    boundingBox: "Use 'bounds'.",
    getSize: "Use 'bounds'.",
    heightAt: "Use scene.heightAt(x, z).",
    getHeightAt: "Use scene.heightAt(x, z).",
    fov: kLens,
    fovY: kLens,
    near: kLens,
    far: kLens,
    light: kLamp,
    intensity: kLamp,
    antiAliasing: kAntiAliasing,
    antialias: kAntiAliasing,
    msaa: kAntiAliasing,
    on: kListen,
    addEventListener: kListen,
    onClick: kListen,
    onclick: kListen,
    animations: "Use 'animation'.",
    mixer: "Use 'animation'.",
    pos: "Use 'position'.",
    rot: "Use 'rotation', in degrees.",
    mesh: kMesh,
    geometry: kMesh,
    color: kColor,
    materials: "Use 'findMaterial', or traverse and read 'material' of each part.",
    opacity: kOpacity3,
    alpha: kOpacity3,
    transparent: kOpacity3,
    mass: "The library has no physics for a page yet.",
    castShadow: "Use entity.get(MeshRenderer).shadowCasting.",
    receiveShadow: "Use entity.get(MeshRenderer).receiveShadows.",
    // Members that are read-only.
    worldPosition: "Set 'position', which counts from the parent: from the world for an entity without one.",
    forward: "Set 'rotation', or call lookAt with a point.",
    right: "Set 'rotation'.",
    up: "Set 'rotation'.",
    children: "Set child.parent = entity.",
    data: "Set its fields: entity.data.score = 3.",
    bounds: "Change 'position' and 'scale'.",
    destroyed: "Use entity.destroy()."
  }
});

// src/entity.ts
function requireComponent(component, call) {
  if (typeof component !== "object" || component === null || entityOf(component) || typeof component.name !== "string")
    throw invalidValue(call, "a component of the package, such as Light", component);
  return component;
}
function engineIdOf(value, what, owner) {
  if (value === null) return kInvalidEntity;
  const entity = entityOf(value);
  if (!entity) throw invalidValue(what, "an Entity or null", value);
  requireOwner(entity, what, owner);
  entity.assertAlive();
  return entity.engineId;
}
function readWorldPoint(at, what, owner, out) {
  const entity = entityOf(at);
  if (!entity) return readPoint(at, what, out, "[x, y, z], { x, y, z } or an Entity");
  requireOwner(entity, what, owner);
  entity.readWorldPosition(out);
}
function requireOwner(entity, what, owner) {
  if (entity.owner !== owner)
    throw new OpenEngineError("InvalidArgument", `${what} takes an entity of the same engine; entity ${entity.text} belongs to another one.`);
}
var g_Position2 = new Float64Array(3);
var g_Basis2 = new Float64Array(9);
var g_ParentId2 = new Uint32Array(2);
var kMaterialOfFile = "0".repeat(32);
var kLongestNameBytes = 63;
function requireName(name, what) {
  if (typeof name !== "string" || new TextEncoder().encode(name).length > kLongestNameBytes)
    throw invalidValue(what, `a string of at most ${kLongestNameBytes} bytes in UTF-8`, name);
}
function refuseMaterialAlone(component, names) {
  if (component.name !== "MeshRenderer" || !names.includes("material") || names.includes("model")) return;
  throw new OpenEngineError("InvalidArgument", "MeshRenderer.material is written only with the model of the same copy, as in entity.set(MeshRenderer, { ...other.get(MeshRenderer) }). To give the mesh another material, set entity.material.");
}
function findBelow(owner, root, name, call) {
  if (typeof name !== "string" || name === "") throw invalidValue(call, "the name of an entity", name);
  const id = owner.findOfPage(root, name, call);
  return id === kInvalidEntity ? null : owner.entityFor(id).page;
}
function materialsOf(meshes, read) {
  return meshes.flatMap((mesh) => {
    const material = read(mesh);
    return material ? [{ mesh, material }] : [];
  });
}
var EntityImpl = class {
  /** The id every engine call takes. */
  engineId;
  owner;
  bridge;
  /** The object that the page has for this entity. */
  page;
  /** The two halves of the id: a number compares without making a bigint. */
  m_Index;
  m_Version;
  /** scene.create or scene.load gave the page this entity. */
  madeForPage = false;
  /** The name of the file that scene.load made this entity from, or the one that it is a copy of; empty for every other one. */
  file = "";
  /** The built-in mesh that scene.create gave this entity; empty for every other one. */
  mesh = "";
  /** The point that the controls of this camera look at; null for an entity without controls. It gives null while the page holds them. */
  lookTarget = null;
  m_Alive = true;
  m_Text = null;
  m_Pose = null;
  /** The parent that the last read found, which the next one compares with. */
  m_LastParent = null;
  /**
   * The material that the page gave last or that the last read found, which the next read compares with. It also finds
   * a material that the page disposed and the mesh still draws with.
   */
  m_LastMaterial = null;
  /** The material that the model file gave the mesh, from the first read of it on. */
  m_FileMaterial = null;
  /** The materials of a part with several meshes, as the last read found them. */
  m_Group = null;
  constructor(owner, id) {
    this.owner = owner;
    this.bridge = owner.bridge;
    this.engineId = id;
    this.m_Index = Number(BigInt.asUintN(32, id));
    this.m_Version = Number(id >> 32n);
    this.page = new PageEntity(this);
  }
  /** The entity's text, "index:version": made on the first read, then kept. */
  get text() {
    this.m_Text ??= entityText(this.engineId);
    return this.m_Text;
  }
  get pose() {
    return this.m_Pose ??= new EntityPose(this);
  }
  get parent() {
    this.assertAlive();
    if (!this.bridge.readParent(this.engineId, g_ParentId2)) return null;
    const last = this.m_LastParent;
    if (last && last.m_Index === g_ParentId2[0] && last.m_Version === g_ParentId2[1]) return last;
    this.m_LastParent = this.owner.entityFor(BigInt(g_ParentId2[1]) << 32n | BigInt(g_ParentId2[0]));
    return this.m_LastParent;
  }
  /** The mesh was made with `material`. */
  madeWith(material) {
    this.m_LastMaterial = material;
  }
  /** What the entity looks like; null for a mesh with the default material and for an entity that draws nothing. */
  get material() {
    const meshes = this.meshes();
    if (meshes[0] === this) return this.meshMaterial();
    const group = groupOf(materialsOf(meshes, (mesh) => mesh.meshMaterial()), this.m_Group);
    if (group instanceof MaterialGroup) this.m_Group = group;
    return group;
  }
  /**
   * Gives what the entity draws the material that a page gave as `value`. Null takes the page's material off, and a
   * part of a model has the material of its file again, with the changes of the page.
   */
  setMaterial(value) {
    this.assertAlive();
    const what = "entity.material", meshes = this.meshes();
    if (meshes.length === 0) {
      if (!readMaterial(value, what, this.owner, this.engineId)) return;
      throw new OpenEngineError(
        "InvalidArgument",
        "entity.material: this entity draws no mesh that a material could cover. scene.create({ mesh: 'Cube', material }) makes one that does. For the meshes of a loaded model: model.traverse((part) => { if (part.has(MeshRenderer)) part.material = red; })."
      );
    }
    const materials = meshes.map((mesh) => readMaterial(value, what, this.owner, mesh.engineId));
    meshes.forEach((mesh, i) => mesh.coverMesh(materials[i]));
  }
  /** The materials with the name `name` in a model file that the meshes at and below this entity have from it; null for none. */
  findMaterial(name) {
    const call = "entity.findMaterial";
    this.assertAlive();
    if (typeof name !== "string" || name === "") throw invalidValue(call, "the name of a material in the model file, such as 'Paint'", name);
    const entities = [this.engineId, ...this.bridge.entityDescendants(this.engineId, call)].map((id) => this.owner.entityFor(id));
    return groupOf(materialsOf(entities, (mesh) => mesh.fileMaterial).filter(({ material }) => material.name === name));
  }
  /** Ends the changes `material` of the page: a mesh that draws them has the look of its file again. */
  takeOff(material) {
    if (this.meshMaterial() === material) this.bridge.setEntityMaterial(this.engineId, null);
  }
  /** The page wrote into `component`. A read of the material makes no change, so what the write asks for comes here. */
  wasWritten(component) {
    if (this.owner.fileCopies.size > 0 && component === this.component("MeshRenderer")) this.settleMaterial(component);
    if (component === this.component("Light")) this.owner.lightWasWritten(this.engineId);
  }
  /**
   * A mesh that has the changed material of the same mesh of another entity gets one of its own with that look, or a
   * change of the first would show on both. A mesh that has the material of its file again loses the changes of the page.
   */
  settleMaterial(renderer) {
    const { guid } = this.bridge.getField(this.engineId, renderer, this.bridge.reflection.field(renderer, "material"));
    if (guid === kMaterialOfFile) return this.m_FileMaterial?.endCopy();
    const twin = this.owner.fileCopies.get(guid);
    if (!twin || twin === this.m_FileMaterial) return;
    const own = this.m_FileMaterial ?? FileMaterial.of(this);
    if (!own?.isTwinOf(twin)) return;
    own.startFrom(twin);
    this.bridge.setEntityMaterial(this.engineId, own.engineGuid);
    this.m_FileMaterial = own;
  }
  /**
   * Gives each painted part at and below this copy a material of its own, which starts from what the mesh draws. Without
   * it a change of the first part would show on the copy. Does nothing for every other mesh.
   */
  takeOwnMaterials() {
    const { bridge, engineId, owner } = this;
    if (owner.fileCopies.size === 0) return;
    for (const id of [engineId, ...bridge.entityDescendants(engineId, "entity.clone")]) {
      const part = owner.entityFor(id), renderer = part.component("MeshRenderer");
      if (part.hasInfo(renderer)) part.settleMaterial(renderer);
    }
  }
  /** The entities whose meshes are the look of this one: itself, or the meshes of a part with several materials; none without a mesh. */
  meshes() {
    if (this.hasInfo(this.component("MeshRenderer"))) return [this];
    return this.bridge.entitySurfaces(this.engineId).map((id) => this.owner.entityFor(id));
  }
  /** The opacity of what the mesh of this entity draws with now. */
  get meshOpacity() {
    return this.meshMaterial()?.drawnOpacity ?? 1;
  }
  meshMaterial() {
    const { bridge, engineId } = this, renderer = this.component("MeshRenderer");
    const field = bridge.reflection.field(renderer, "material");
    if (this.m_LastMaterial && bridge.fieldHasGuid(engineId, renderer, field, this.m_LastMaterial.engineGuid)) return this.m_LastMaterial;
    const { guid } = bridge.getField(engineId, renderer, field);
    const isOfFile = guid === kMaterialOfFile || this.m_FileMaterial?.guid === guid;
    this.m_LastMaterial = isOfFile ? this.m_FileMaterial ??= FileMaterial.of(this) : this.owner.materialWith(guid);
    return this.m_LastMaterial;
  }
  /** The material that the file gave the mesh, also while another one covers it; null when no file made the mesh. */
  get fileMaterial() {
    if (!this.hasInfo(this.component("MeshRenderer"))) return null;
    return this.m_FileMaterial ??= FileMaterial.of(this);
  }
  coverMesh(material) {
    const drawn = material ?? this.m_FileMaterial;
    const isOfFile = drawn === null || drawn === this.m_FileMaterial && !this.m_FileMaterial.changed;
    this.bridge.setEntityMaterial(this.engineId, isOfFile ? null : drawn.engineGuid);
    this.m_LastMaterial = drawn;
  }
  destroy() {
    this.assertAlive();
    const { bridge, engineId, owner } = this;
    this.refuseForCamera("entity.destroy");
    const below = bridge.entityDescendants(engineId, "entity.destroy"), { id: kept, is } = owner.keptCamera;
    if (below.includes(kept)) {
      throw new OpenEngineError("InvalidArgument", `entity.destroy: below this entity is ${is}. Set its parent to null first.`);
    }
    bridge.check(bridge.abi.ge_entity_destroy(engineId), "entity.destroy", engineId);
    owner.forget(engineId);
    for (const id of below) owner.forget(id);
  }
  /** Throws for a `call` that would take away the kept camera of the scene. */
  refuseForCamera(call) {
    const { id, is } = this.owner.keptCamera;
    if (id !== this.engineId) return;
    throw new OpenEngineError("InvalidArgument", `${call}: this is ${is}. Move it, or draw from another one: scene.camera = other.`);
  }
  /** From now on each use of this handle throws. */
  end() {
    this.m_FileMaterial?.forgetCopy();
    this.m_Alive = false;
  }
  /** The entity is gone: destroyed by the page, with its parent or by the engine, or with the end of the engine. */
  get destroyed() {
    const { contract } = this.bridge;
    return !this.m_Alive || contract.disposed || contract.trapped || !this.bridge.exists(this.engineId);
  }
  readField(component, jsName) {
    this.assertAlive();
    const field = this.bridge.reflection.field(component, jsName);
    const value = this.bridge.getField(this.engineId, component, field);
    if (field.kind !== "EntityHandle") return value;
    return Array.isArray(value) ? Object.freeze(value.map((id) => this.pageEntity(id))) : this.pageEntity(value);
  }
  writeField(component, jsName, value) {
    this.assertAlive();
    const field = this.bridge.reflection.writableField(component, jsName);
    refuseMaterialAlone(component, [jsName]);
    const before = this.owner.switchedFields.valueBefore(this, field);
    if (hasLightRule(field)) writeLight(this, false, [{ field, bytes: this.bridge.encode(field, value) }], nameOf(field));
    else this.bridge.setField(this.engineId, component, field, this.toEngineValue(field, value));
    this.owner.switchedFields.wasWritten(this, field, before);
    this.wasWritten(component);
  }
  /** Writes the encoded value of a field of a component that the entity has. */
  writeBytes(component, field, bytes) {
    this.bridge.setFieldBytes(this.engineId, component, field, bytes);
  }
  /** An EntityHandle field takes an Entity (or null for none); every other field its value as is, a material of this engine too. */
  toEngineValue(field, value) {
    if (field.kind === "EntityHandle") {
      const name = nameOf(field);
      return field.count > 1 && Array.isArray(value) ? value.map((entity) => engineIdOf(entity, name, this.owner)) : engineIdOf(value, name, this.owner);
    }
    if (field.kind === "AssetGuid" && materialOf(value)) {
      const name = nameOf(field), ofMesh = name === "MeshRenderer.material";
      const material = readMaterial(value, name, this.owner, ofMesh ? this.engineId : null);
      if (ofMesh) this.m_LastMaterial = material;
      return material.page;
    }
    return value;
  }
  pageEntity(id) {
    return id === kInvalidEntity ? null : this.owner.entityFor(id).page;
  }
  get worldStamp() {
    return this.bridge.contract.worldStamp;
  }
  readPosition(out) {
    this.assertAlive();
    this.bridge.readPosition(this.engineId, out);
  }
  writePosition(position) {
    this.assertAlive();
    this.bridge.writePosition(this.engineId, position);
  }
  readBasis(out) {
    this.assertAlive();
    return this.bridge.readBasis(this.engineId, out);
  }
  writeBasis(basis) {
    this.assertAlive();
    this.bridge.writeBasis(this.engineId, basis);
  }
  writeCheckedSigns(signs) {
    this.assertAlive();
    this.bridge.writeCheckedSigns(this.engineId, signs);
  }
  readParentBasis(out) {
    const { parent } = this;
    parent?.readWorldBasis(out);
    return parent !== null;
  }
  /** The basis of the entity in the world, by the poses of its parents now. */
  readWorldBasis(out) {
    this.readBasis(out);
    for (let parent = this.parent; parent; parent = parent.parent) {
      parent.readBasis(g_Basis2);
      carryBasis(g_Basis2, out);
    }
  }
  /** Where the entity stands in the world, by the poses of its parents now. */
  readWorldPosition(out) {
    this.readPosition(out);
    for (let parent = this.parent; parent; parent = parent.parent) {
      parent.readBasis(g_Basis2);
      carryDirection(g_Basis2, out);
      parent.readPosition(g_Position2);
      for (let i = 0; i < 3; ++i) out[i] += g_Position2[i];
    }
  }
  /** Where the entity's own axis 0 (x), 1 (y) or 2 (z) looks in the world, of length 1, by the poses of its parents now. */
  readWorldAxis(axis, out) {
    for (let i = 0; i < 3; ++i) out[i] = i === axis ? 1 : 0;
    this.pose.carryUp(out);
    for (let parent = this.parent; parent; parent = parent.parent) parent.pose.carryUp(out);
  }
  component(name) {
    return this.bridge.reflection.component(name);
  }
  hasInfo(info) {
    this.assertAlive();
    return this.bridge.hasComponent(this.engineId, info);
  }
  /** Throws after destroy(). An entity that the engine destroyed is known by the call that fails (Bridge.failure). */
  assertAlive() {
    if (!this.m_Alive) throw destroyedError(this.engineId);
  }
};

// src/page-sea.ts
var kCreateSea = "scene.createSea";
var kSeaOptions = { name: true, level: true };
var kWaves = "Set the height of the waves on the sea that the call gives: sea.set(OceanWaveSpectrum, { multiplier: 0.5 }) makes them half as high.";
var kSeaInstead = {
  position: "The sea lies everywhere at one height: use 'level'.",
  height: "Use 'level' for the height of the calm water.",
  y: "Use 'level'.",
  size: "The sea goes to the horizon. Land above its level is dry.",
  color: "Set the color of deep water on the sea that the call gives: sea.set(OceanSurface, { deepColor }).",
  wind: "The wind of the scene moves the waves, and a page cannot change it yet. sea.set(OceanWaveSpectrum, { multiplier: 0.5 }) makes the waves half as high.",
  waves: kWaves,
  waveHeight: kWaves
};
function seasOf(scene, includeDisabled) {
  const seas = [];
  QueryImpl.walk(new QueryImpl(scene, [OceanSurface, Transform], [], includeDisabled), (_, ids) => seas.push(...ids));
  return seas;
}
function createSea(scene, options = {}) {
  checkOptions(options, kSeaOptions, kCreateSea, "{ level: 2 }", kSeaInstead);
  const { name = "Sea", level = 0 } = options, { bridge } = scene, { contract } = bridge;
  requireName(name, `${kCreateSea}: name`);
  if (!Number.isFinite(level)) throw invalidValue(`${kCreateSea}: level`, "the height of the calm water, a finite number of meters", level);
  contract.checkNoQuery(kCreateSea);
  contract.check(kCreateSea);
  contract.checkMayChange(kCreateSea);
  const [other] = seasOf(scene, true);
  if (other !== void 0) {
    const howToSee = bridge.entityEnabled(other) ? "" : " It is switched off: sea.enabled = true.";
    throw new OpenEngineError(
      "InvalidArgument",
      `${kCreateSea}: the scene has a sea already, entity ${scene.entityFor(other).text}, and the engine draws one. Move that one, sea.position.y = 2, or call its destroy() first.${howToSee}`
    );
  }
  const sea = scene.create({ name, position: [0, level, 0] }), { engineId } = entityOf(sea);
  sea.add(OceanSurface);
  sea.add(OceanWaveSpectrum);
  bridge.check(bridge.abi.ge_sea_set_pictures(engineId), kCreateSea);
  return sea;
}

// src/describe/sea.ts
function seaLines(scene, bodies, { position: [, y] }) {
  const areOn = new Set(seasOf(scene, false));
  const lines = seasOf(scene, true).map((id) => {
    const name = named(scene.entityFor(id).page.name, "a sea"), [, level] = bodies.get(id).position;
    if (!areOn.has(id)) return `${name}: Switched off.`;
    return `${name}: Its calm water is at y ${number(level)}. The camera is ${length(Math.abs(y - level))} m ${y < level ? "under" : "over"} it.`;
  });
  return areOn.size < 2 ? lines : [...lines, `${areOn.size} seas are on, and a scene draws one of them: switch the others off.`];
}

// src/describe/describe.ts
var kCall = "engine.describe";
var kNewestErrors = 4;
var kNoSoundOutput = "No sound is heard: this machine has no sound output, or the browser gives the page none. Each sound of playSound has ended.";
var kNoCamera = "Nothing is drawn, because the scene of the game has no camera now.";
function describe(state, scene) {
  const { bridge, canvas } = scene, { contract } = bridge, errors = errorLines(state.errors);
  contract.checkAlive(kCall);
  contract.checkNoQuery(kCall);
  const failure = contract.refusal(kCall);
  if (failure) return [...errors, failure.code === "GameEnded" ? failure.message : `The engine failed with the code '${failure.code}' and draws no more. Call engine.dispose(), then Engine.create.`].join("\n");
  const start = [
    ...errors,
    pictureLine(state, canvas),
    ...state.elementOver ? [`Another element is over the middle of the canvas: ${state.elementOver}.`] : []
  ];
  const last = [...soundLines(scene), ...loadLines(scene), ...terrainLoadLines(scene), ...state.saves === null ? [] : [state.saves]];
  const camera = scene.findPart("camera");
  if (!camera) return [...start, kNoCamera, ...last].join("\n");
  const draws = scene.draws(camera.engineId), eye = readEye(camera), bodies = readBodies(scene);
  const seas = seaLines(scene, bodies, eye), hasFrame = state.framesDrawn > 0, hasPicture = draws && hasFrame && hasSize(canvas);
  return [
    ...start,
    cameraLine(scene, eye, draws),
    ...lightLines(scene, bodies, eye.camera, hasFrame, hasPicture),
    ...terrainLines(scene, bodies, eye, hasPicture),
    ...seas,
    ...objectLines(scene, bodies, eye, hasPicture, seas.length > 0),
    ...hasFrame || bodies.size === 0 ? [] : ["Where the objects stand in the picture is known after the first frame."],
    ...last
  ].join("\n");
}
function errorLines(errors) {
  const { newestFirst: all, first, isWhole } = errors;
  if (!first) return ["No errors."];
  const line = ({ text, count: times }) => `  ${oneLine(text)}${times > 1 ? ` (${times} times)` : ""}`;
  const newest = all.slice(0, all.length > kNewestErrors + 1 ? kNewestErrors : all.length), left = all.length - newest.length;
  const older = `  and ${isWhole ? "" : "more than "}${left} older ones`, isFirstShown = newest.some(({ text }) => text === first.text);
  return [
    `${isWhole ? "" : "More than "}${count(all.length, "error")}:`,
    ...newest.map(line),
    ...left === 0 ? [] : isFirstShown ? [older] : [`${older}. The first of all:`, line(first)]
  ];
}
function hasSize({ clientWidth, clientHeight }) {
  return clientWidth > 0 && clientHeight > 0;
}
function pictureLine({ running, framesDrawn }, canvas) {
  const size = `${canvas.clientWidth} x ${canvas.clientHeight}`;
  if (!hasSize(canvas)) {
    const why = canvas.isConnected ? `The canvas measures ${size}: give it a size in CSS, such as height: 100vh` : "The canvas is not in the page: document.body.append(canvas)";
    return `${running ? "No picture" : "Not running: call engine.run()"}. ${why}.`;
  }
  if (!running) return `Not running: call engine.run(). The canvas is ${size}.`;
  return `Running, ${framesDrawn === 0 ? "no frame drawn yet" : `${count(framesDrawn, "frame")} drawn`}, canvas ${size}.`;
}
function isOn2({ bridge }, camera) {
  for (let entity = camera; entity; entity = entity.parent) if (!bridge.entityEnabled(entity.engineId)) return false;
  return true;
}
function cameraLine(scene, { camera, position, forward }, draws) {
  const target = camera.lookTarget?.() ?? position.map((at, i) => at + forward[i]);
  const name = scene.isOwnCamera(camera.engineId) ? "" : camera.page.name ? ` '${oneLine(camera.page.name)}'` : " without a name";
  return `Camera${name} at ${place(position)}, looks toward ${place(target)}.${draws ? otherCameras(scene, camera) : noCamera(scene, camera)}`;
}
function noCamera(scene, camera) {
  if (isOn2(scene, camera)) return "";
  return ` Nothing is drawn, because ${camera.page.enabled ? "an entity above the camera is off: switch it on" : "the camera is off: set scene.camera.enabled = true"}.`;
}
function otherCameras(scene, drawing) {
  const others = [];
  QueryImpl.walk(new QueryImpl(scene, [Camera], [], false), (_, found) => others.push(...Array.from(found).filter((id) => id !== drawing.engineId)));
  if (others.length === 0) return "";
  if (others.length > 1) return ` ${others.length} other cameras are on too. One of them draws when the page sets scene.camera to it.`;
  return ` ${named(scene.entityFor(others[0]).page.name, "An entity")} has a Camera too. It draws when the page sets scene.camera to it.`;
}
function soundLines(scene) {
  return scene.missesSoundOutput ? [kNoSoundOutput] : [];
}
function loadLines(scene) {
  return Array.from(scene.waitingLoads, ({ file, part }) => `Loading: ${file}${partText(part)}.`);
}

// src/error-log.ts
var kMostTexts = 50;
var kFirstTexts = 10;
var kLongestText = 500;
var ErrorLog = class {
  /** The one that came longest ago first. */
  m_Counts = /* @__PURE__ */ new Map();
  m_First = /* @__PURE__ */ new Set();
  /** One error can come here twice: when a call rejects, and again when no code of the page takes it. */
  m_Noted = /* @__PURE__ */ new WeakSet();
  /** False from the first text on that the log dropped. */
  m_IsWhole = true;
  note(error) {
    if (error instanceof OpenEngineError && (error.code === "Aborted" || error.code === "GameEnded")) return;
    if (typeof error === "object" && error !== null) {
      if (this.m_Noted.has(error)) return;
      this.m_Noted.add(error);
    }
    this.count(textOf(error));
  }
  /** One more error with `text`. */
  count(text) {
    const count2 = this.m_Counts.get(text) ?? 0;
    this.m_Counts.delete(text);
    this.m_Counts.set(text, count2 + 1);
    if (this.m_First.size < kFirstTexts) this.m_First.add(text);
    if (this.m_Counts.size <= kMostTexts) return;
    this.m_IsWhole = false;
    for (const old of this.m_Counts.keys()) if (!this.m_First.has(old)) {
      this.m_Counts.delete(old);
      return;
    }
  }
  get newestFirst() {
    return [...this.m_Counts].map(([text, count2]) => ({ text, count: count2 })).reverse();
  }
  /** The first error of all; null for none. */
  get first() {
    const [text] = this.m_First;
    return text === void 0 ? null : { text, count: this.m_Counts.get(text) };
  }
  get isWhole() {
    return this.m_IsWhole;
  }
};
function textOf(error) {
  try {
    const text = error instanceof OpenEngineError ? error.message : `The page: ${String(error)}`;
    return text.length > kLongestText ? `${text.slice(0, kLongestText)}...` : text;
  } catch {
    return "The page: an error without a text";
  }
}

// src/framing.ts
var kFitMargin = 1.15;
var kUprightLevel = 1e-6;
function readHeading(direction, out) {
  const x = direction[0], y = direction[1], z = direction[2];
  if (Math.sqrt(x * x + z * z) <= kUprightLevel * Math.sqrt(x * x + y * y + z * z)) return false;
  out[0] = Math.atan2(x, z) / kRadiansPerDegree;
  return true;
}
function addCorners(entity, corners) {
  const { bridge, owner, engineId } = entity, box = bridge.entityOwnBox(engineId);
  const isOn3 = (child) => bridge.entityEnabled(child);
  for (const child of bridge.entityChildren(engineId).filter(isOn3)) addCorners(owner.entityFor(child), corners);
  if (!box) return;
  const { position, basis, center, half } = box;
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) {
    const corner = [center[0] + x * half[0], center[1] + y * half[1], center[2] + z * half[2]];
    carryDirection(basis, corner);
    corners.push([corner[0] + position[0], corner[1] + position[1], corner[2] + position[2]]);
  }
}
function subjectOf(entity, space) {
  const corners = [], origin = [0, 0, 0], basis = new Float64Array(9);
  addCorners(entity, corners);
  entity.readWorldBasis(basis);
  const front = [basis[6], basis[7], basis[8]];
  if (space) {
    space.readWorldPosition(origin);
    space.readWorldBasis(basis);
    for (const corner of corners) {
      for (let i = 0; i < 3; ++i) corner[i] -= origin[i];
      carryBack(basis, corner);
    }
    carryDirectionBack(basis, front);
  }
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (const corner of corners) for (let i = 0; i < 3; ++i) {
    min[i] = Math.min(min[i], corner[i]);
    max[i] = Math.max(max[i], corner[i]);
  }
  const center = [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2];
  const radius = corners.reduce((most, corner) => Math.max(most, Math.hypot(corner[0] - center[0], corner[2] - center[2])), 0);
  const halfHeight = (max[1] - min[1]) / 2, size = Math.hypot(radius, halfHeight);
  if (corners.length === 0 || size === 0) return null;
  const heading = [0];
  readHeading(front, heading);
  const h = heading[0] * kRadiansPerDegree, ahead = [Math.sin(h), Math.cos(h)];
  const reach = (x, z) => corners.reduce((most, corner) => Math.max(most, Math.abs((corner[0] - center[0]) * x + (corner[2] - center[2]) * z)), 0);
  return { center, radius, halfHeight, halfWidth: reach(ahead[1], -ahead[0]), halfLength: reach(ahead[0], ahead[1]), size, front: heading[0] };
}
function fitDistance(subject, elevation, height, aspect) {
  const { radius, halfHeight } = subject, e = elevation * kRadiansPerDegree, cos = Math.cos(e), sin = Math.sin(e);
  const up = height / 2 / kFitMargin, side = up * aspect;
  return Math.max(
    radius * Math.hypot(1 / side, cos) + halfHeight * Math.abs(sin),
    radius * Math.abs(cos - sin / up) + halfHeight * Math.abs(sin + cos / up),
    radius * Math.abs(cos + sin / up) + halfHeight * Math.abs(sin - cos / up)
  );
}

// src/page-input.ts
var kKeys = "KeyboardEvent.code, such as 'KeyW', 'Space' or 'ArrowUp'";
var g_Move = new Float64Array(2);
var g_Basis3 = new Float64Array(9);
var g_Up = g_Basis3.subarray(3, 6);
var g_Front = g_Basis3.subarray(6, 9);
var g_Heading = new Float64Array(1);
function liveValues(values) {
  const object = {};
  for (const name of Object.keys(values)) Object.defineProperty(object, name, { get: values[name], enumerable: true });
  return Object.freeze(object);
}
function headingOfLook(camera, { owner }) {
  const entity = entityOf(camera);
  if (!entity) throw invalidValue("input.moveSeenFrom", "an entity, such as input.moveSeenFrom(scene.camera)", camera);
  requireOwner(entity, "input.moveSeenFrom", owner);
  entity.readWorldBasis(g_Basis3);
  if (readHeading(g_Front, g_Heading)) return g_Heading[0] * kRadiansPerDegree;
  readHeading(g_Up, g_Heading);
  return (g_Heading[0] + (g_Front[1] < 0 ? 0 : 180)) * kRadiansPerDegree;
}
var PageInput = class {
  #frame;
  #move;
  #mousePosition;
  #mouseDelta;
  #mouseScroll;
  constructor(frame) {
    this.#frame = frame;
    const moveOn = (axis) => {
      frame.readMove(g_Move);
      return g_Move[axis];
    };
    const wayAt = (offset) => liveValues({ x: () => frame.mouseWay(offset), y: () => frame.mouseWay(offset + 4) });
    this.#move = liveValues({ x: () => moveOn(0), y: () => moveOn(1) });
    this.#mousePosition = liveValues({
      x: () => frame.mousePlace(InputOffset.mouse),
      y: () => frame.mousePlace(InputOffset.mouse + 4),
      inView: () => frame.isMouseInView
    });
    this.#mouseDelta = wayAt(InputOffset.mouseDelta);
    this.#mouseScroll = wayAt(InputOffset.mouseScroll);
  }
  isKeyDown(key) {
    return this.#key(key, InputFlag.down, "input.isKeyDown");
  }
  wasKeyPressed(key) {
    return this.#key(key, InputFlag.pressed, "input.wasKeyPressed");
  }
  wasKeyReleased(key) {
    return this.#key(key, InputFlag.released, "input.wasKeyReleased");
  }
  get move() {
    return this.#move;
  }
  moveSeenFrom(camera) {
    const heading = headingOfLook(camera, this.#frame), sin = Math.sin(heading), cos = Math.cos(heading);
    this.#frame.readMove(g_Move);
    const right = g_Move[0], ahead = g_Move[1];
    return right === 0 && ahead === 0 ? { x: 0, z: 0 } : { x: right * cos + ahead * sin, z: ahead * cos - right * sin };
  }
  get mousePosition() {
    return this.#mousePosition;
  }
  get mouseDelta() {
    return this.#mouseDelta;
  }
  get mouseScroll() {
    return this.#mouseScroll;
  }
  isMouseButtonDown(button) {
    return this.#button(button, InputFlag.down, "input.isMouseButtonDown");
  }
  wasMouseButtonPressed(button) {
    return this.#button(button, InputFlag.pressed, "input.wasMouseButtonPressed");
  }
  wasMouseButtonReleased(button) {
    return this.#button(button, InputFlag.released, "input.wasMouseButtonReleased");
  }
  #key(key, flag, call) {
    if (typeof key !== "string") throw invalidValue(call, kKeys, key);
    return this.#frame.key(key, flag);
  }
  #button(button, flag, call) {
    return this.#frame.button(readWord(button, kButtons, call), flag);
  }
};
var kIsDown = "Use isKeyDown('KeyW').";
var kPressed = "Use wasKeyPressed('Space').";
var kReleased = "Use wasKeyReleased('Space').";
var kMove = "Use 'move'.";
var kMouse = "Use 'mousePosition', 'mouseDelta' and 'mouseScroll'.";
var kScroll = "Use 'mouseScroll', where y above 0 is away from the visitor.";
var kDelta = "Use 'mouseDelta', for an angle in degrees.";
var kButtonDown = "Use isMouseButtonDown('Left').";
var kGamepad = "Read navigator.getGamepads() in engine.onFrame.";
var kFingers = "The first finger is the mouse. For two fingers use the controls, or the browser's own pointer events.";
var kLock = "Call canvas.requestPointerLock() in a click: 'mouseDelta' goes on while the pointer is locked.";
var kEvents = "Ask in engine.onFrame: input.wasKeyPressed('Space'). For an event of the browser use canvas.addEventListener.";
closeNames(PageInput, {
  tag: "Input",
  members: {
    isKeyDown: "input.isKeyDown('KeyW')",
    wasKeyPressed: "input.wasKeyPressed('Space')",
    wasKeyReleased: "input.wasKeyReleased('Space')",
    move: true,
    moveSeenFrom: "input.moveSeenFrom(scene.camera)",
    mousePosition: true,
    mouseDelta: true,
    mouseScroll: true,
    isMouseButtonDown: "input.isMouseButtonDown('Left')",
    wasMouseButtonPressed: "input.wasMouseButtonPressed('Left')",
    wasMouseButtonReleased: "input.wasMouseButtonReleased('Left')"
  },
  nameOf: () => "engine.input",
  ownValue: () => "Keep the page's own values in its own variables.",
  instead: {
    keys: kIsDown,
    keyboard: kIsDown,
    isDown: kIsDown,
    isPressed: kIsDown,
    pressed: kIsDown,
    getKey: kIsDown,
    isKeyPressed: kIsDown,
    isHeld: kIsDown,
    isKeyUp: "A key is up when isKeyDown('KeyW') is false.",
    getKeyDown: kPressed,
    wasPressed: kPressed,
    justPressed: kPressed,
    isKeyJustPressed: kPressed,
    pressedKey: kPressed,
    getKeyUp: kReleased,
    wasReleased: kReleased,
    justReleased: kReleased,
    axis: kMove,
    getAxis: kMove,
    axes: kMove,
    movement: kMove,
    direction: kMove,
    horizontal: "Use 'move.x'.",
    vertical: "Use 'move.y'.",
    mouse: kMouse,
    pointer: kMouse,
    pointerPosition: "Use 'mousePosition'.",
    mouseX: "Use 'mousePosition.x'.",
    mouseY: "Use 'mousePosition.y'.",
    mouseMovement: kDelta,
    movementX: kDelta,
    movementY: kDelta,
    pointerDelta: kDelta,
    wheel: kScroll,
    scroll: kScroll,
    mouseWheel: kScroll,
    scrollDelta: kScroll,
    mouseScrollDelta: kScroll,
    wheelDelta: kScroll,
    deltaX: kScroll,
    deltaY: kScroll,
    isMouseDown: kButtonDown,
    getMouseButton: kButtonDown,
    mouseButtons: kButtonDown,
    isMousePressed: kButtonDown,
    isPointerDown: kButtonDown,
    isButtonDown: kButtonDown,
    getMouseButtonDown: "Use wasMouseButtonPressed('Left').",
    getMouseButtonUp: "Use wasMouseButtonReleased('Left').",
    touch: kFingers,
    touches: kFingers,
    fingers: kFingers,
    pinch: kFingers,
    gamepad: kGamepad,
    gamepads: kGamepad,
    getGamepads: kGamepad,
    on: kEvents,
    addEventListener: kEvents,
    onKeyDown: kEvents,
    lockPointer: kLock,
    requestPointerLock: kLock,
    pointerLock: kLock,
    lock: kLock,
    isLocked: "The pointer is locked while document.pointerLockElement is the canvas.",
    exitPointerLock: "Call document.exitPointerLock()."
  }
});

// src/input-frame.ts
var kShortcutKeys = ["ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight"];
var kRight = ["KeyD", "ArrowRight"];
var kLeft = ["KeyA", "ArrowLeft"];
var kAhead = ["KeyW", "ArrowUp"];
var kBack = ["KeyS", "ArrowDown"];
var kOtherNames = {
  " ": "Space",
  spacebar: "Space",
  left: "ArrowLeft",
  right: "ArrowRight",
  up: "ArrowUp",
  down: "ArrowDown",
  shift: "ShiftLeft",
  ctrl: "ControlLeft",
  control: "ControlLeft",
  alt: "AltLeft",
  meta: "MetaLeft",
  cmd: "MetaLeft",
  esc: "Escape",
  return: "Enter"
};
var inCapitals = (text) => text.slice(0, 1).toUpperCase() + text.slice(1).toLowerCase();
function meantKey(name) {
  const other = name.toLowerCase();
  if (Object.hasOwn(kOtherNames, other)) return kOtherNames[other];
  if (name.length === 1) return (/\d/.test(name) ? "Digit" : "Key") + name.toUpperCase();
  const [, group, key] = /^(key|digit|arrow|numpad)(\w+)$/.exec(other) ?? [];
  return group === void 0 ? inCapitals(name) : inCapitals(group) + inCapitals(key);
}
var InputFrame = class {
  /** engine.input. */
  page = new PageInput(this);
  #host;
  #block = 0;
  /** The number of each key that somebody asked for, below 0 for a name that the engine does not know. */
  #keys = /* @__PURE__ */ new Map();
  /** The input of the last frame, or with `takes` that of the frame that is next. */
  constructor(host, takes) {
    this.#host = host;
    this.#block = host.bridge.inputFrame(takes);
  }
  get owner() {
    return this.#host.scene;
  }
  /** Has the engine take the input of the frame, which its tick then does not take again. */
  take() {
    this.#block = this.#host.bridge.inputFrame(true);
  }
  /** Whether the key with the KeyboardEvent.code `code` has `flag` of InputFlag. The first question with an unknown name tells the console. */
  key(code, flag) {
    const key = this.#keys.get(code) ?? this.#findKey(code);
    return key >= 0 && this.#has(InputOffset.keys + key, flag);
  }
  /** Whether the mouse button with the engine's number has `flag` of InputFlag. */
  button(button, flag) {
    return this.#has(InputOffset.buttons + button, flag);
  }
  /** The number at `offset`, one of those of the place of the mouse in InputOffset. */
  mousePlace(offset) {
    return this.#memory().getFloat32(this.#block + offset, true);
  }
  /** The number at `offset`, one of those of the way of the mouse or its wheel in InputOffset; 0 while the engine stands. */
  mouseWay(offset) {
    const way = this.mousePlace(offset);
    return this.#host.ticking ? way : 0;
  }
  get isMouseInView() {
    return this.#memory().getUint8(this.#block + InputOffset.inView) !== 0;
  }
  /** Whether the keys that are down belong to a shortcut of the browser: then none of them moves something. */
  get isShortcut() {
    return this.#isOneDown(kShortcutKeys);
  }
  /** Writes the direction of the keys that move, to the right and ahead, into `out`: its length is 0 or 1. */
  readMove(out) {
    const isShortcut = this.isShortcut;
    const right = isShortcut ? 0 : Number(this.#isOneDown(kRight)) - Number(this.#isOneDown(kLeft));
    const ahead = isShortcut ? 0 : Number(this.#isOneDown(kAhead)) - Number(this.#isOneDown(kBack));
    const part = right !== 0 && ahead !== 0 ? Math.SQRT1_2 : 1;
    out[0] = right * part;
    out[1] = ahead * part;
  }
  /** A press and a release last for a frame: there is none while the engine stands. */
  #has(offset, flag) {
    const flags = this.#memory().getUint8(this.#block + offset);
    return (flags & flag) !== 0 && (flag === InputFlag.down || this.#host.ticking);
  }
  #isOneDown(codes) {
    for (let i = 0; i < codes.length; ++i) if (this.key(codes[i], InputFlag.down)) return true;
    return false;
  }
  #memory() {
    const { bridge } = this.#host;
    bridge.contract.checkAlive("engine.input");
    return bridge.memory();
  }
  #findKey(code) {
    const { bridge } = this.#host, key = bridge.inputKey(code);
    this.#keys.set(code, key);
    if (key >= 0) return key;
    const meant = meantKey(code), hint = bridge.inputKey(meant) < 0 ? "" : ` Did you mean '${meant}'?`;
    this.#host.logError(`engine.input does not know the key '${shortened(code)}'. It takes KeyboardEvent.code, such as 'KeyW', 'Space' or 'ArrowUp'.${hint}`);
    return key;
  }
};

// src/page-engine.ts
var PageEngine = class {
  #engine;
  constructor(engine) {
    this.#engine = engine;
  }
  get scene() {
    return this.#engine.scene.page;
  }
  get input() {
    return this.#engine.input.page;
  }
  get savesState() {
    return this.#engine.savesState;
  }
  run() {
    this.#engine.run();
  }
  stop() {
    this.#engine.stop();
  }
  onFrame(callback) {
    return this.#engine.onFrame(callback);
  }
  onBeforeRender(callback) {
    return this.#engine.onBeforeRender(callback);
  }
  whenReady() {
    return this.#engine.noted(this.#engine.whenReady());
  }
  screenshot(options) {
    return this.#engine.noted(this.#engine.screenshot(options));
  }
  describe() {
    return this.#engine.describe();
  }
  dispose() {
    return this.#engine.dispose();
  }
};
var kAntiAliasing2 = "Use engine.scene.camera.set(Camera, { antiAliasing: 'TAA' }).";
var kKeys2 = "Use engine.input.isKeyDown('KeyW').";
var kSaves = "Give 'saves' to Engine.create. engine.savesState tells whether the browser keeps the saves of the game.";
var kGamepad2 = "Read navigator.getGamepads() in engine.onFrame.";
var kTime = "Add up the first value of engine.onFrame((dt) => ...).";
var kBackground = "Set it on the scene: engine.scene.background = 'white'.";
var kPixels = "For half the width and height use engine.scene.camera.set(Camera, { renderScale: 0.5 }). 'maxDrawingBufferPixels' of Engine.create limits the count of all pixels, and Infinity there gives each pixel of the screen.";
closeNames(PageEngine, {
  tag: "Engine",
  members: {
    scene: true,
    input: true,
    savesState: true,
    run: "engine.run()",
    stop: "engine.stop()",
    onFrame: "engine.onFrame((dt) => { ... })",
    onBeforeRender: "engine.onBeforeRender(() => { ... })",
    whenReady: "await engine.whenReady()",
    screenshot: "await engine.screenshot()",
    describe: "engine.describe()",
    dispose: "engine.dispose()"
  },
  nameOf: () => "Engine",
  ownValue: () => "Keep the page's own values in its own variables.",
  instead: {
    start: "Use 'run'.",
    play: "Use 'run'.",
    pause: "Use 'stop' to stop the frames.",
    destroy: "Use 'dispose'.",
    render: "'run' draws every frame; do the page's own work in 'onFrame'.",
    update: "Use 'onFrame'.",
    tick: "Use 'onFrame'.",
    setAnimationLoop: "Use 'onFrame'.",
    on: "Use 'onFrame'.",
    addEventListener: "Use 'onFrame'.",
    onUpdate: "Use 'onFrame'.",
    loop: "Use 'onFrame'.",
    requestAnimationFrame: "Use 'onFrame'.",
    time: kTime,
    clock: kTime,
    elapsedTime: kTime,
    deltaTime: "It is the first value of engine.onFrame((dt) => ...).",
    resize: "The engine follows the size of the canvas.",
    setSize: "The engine follows the size of the canvas.",
    setPixelRatio: kPixels,
    capture: "Use 'screenshot'.",
    toBlob: "Use 'screenshot'.",
    toDataURL: "Use 'screenshot'.",
    readPixels: "Use 'screenshot'.",
    ready: "Use 'whenReady'.",
    loaded: "Use 'whenReady'.",
    isReady: "Use 'whenReady'.",
    onReady: "Use 'whenReady'.",
    onLoad: "Use 'whenReady'.",
    debug: "Use 'describe'.",
    inspect: "Use 'describe'.",
    status: "Use 'describe'.",
    info: "Use 'describe'.",
    errors: "Use 'describe'.",
    saves: kSaves,
    saveState: kSaves,
    persistent: kSaves,
    camera: "Use 'scene.camera'.",
    load: "Use engine.scene.load(url).",
    keyboard: kKeys2,
    keys: kKeys2,
    isKeyDown: kKeys2,
    mouse: "Use engine.input.mousePosition.",
    pointer: "Use engine.input.mousePosition.",
    touches: "Use engine.input.mousePosition: the first finger is the mouse.",
    gamepad: kGamepad2,
    gamepads: kGamepad2,
    antiAliasing: kAntiAliasing2,
    antialias: kAntiAliasing2,
    msaa: kAntiAliasing2,
    background: kBackground,
    backgroundColor: kBackground,
    clearColor: kBackground,
    create: "Use engine.scene.create({ mesh: 'Cube' }).",
    add: "Use engine.scene.create({ mesh: 'Cube' })."
  }
});

// src/whole-frames.ts
var kWholeFrames = 3;
var kMostUnlitFrames = 64;
var WholeFrames = class {
  m_InARow = 0;
  m_Unlit = 0;
  /** Counts one more frame; true when it shows all that the page set before the call. */
  count(picture) {
    if (picture === "unlit") ++this.m_Unlit;
    this.m_InARow = picture === "whole" || picture === "unlit" && this.m_Unlit > kMostUnlitFrames ? this.m_InARow + 1 : 0;
    return this.m_InARow >= kWholeFrames;
  }
};

// src/ready-waits.ts
var kWhenReady = "engine.whenReady";
var kMaxSecondsWithoutMove = 60;
var kMaxFrameSeconds = 1;
var ReadyWaits = class {
  m_Warn;
  m_Open = [];
  /** The frame before; null before the first one that a call waits for. */
  m_LastFrame = null;
  m_SecondsWithoutMove = 0;
  constructor(warn) {
    this.m_Warn = warn;
  }
  get isWaiting() {
    return this.m_Open.length > 0;
  }
  /** `waitsForGame`: the page opened a game that has shown no picture yet. */
  next(waitsForGame) {
    return new Promise((resolve, reject) => {
      this.m_Open.push({ frames: new WholeFrames(), waitsForGame, resolve, reject });
    });
  }
  /** Resolves the calls that have waited long enough. */
  read(frame) {
    const picture = frame.openFiles.size === 0 ? frame.picture : "open", last = this.m_LastFrame;
    const engineWorks = frame.picture === "open" && frame.heldBy === null;
    const filesMove = frame.arrivedBytes !== last?.arrivedBytes || frame.openFiles.size !== last.openFiles.size;
    this.m_LastFrame = frame;
    this.m_SecondsWithoutMove = picture !== "open" || engineWorks || filesMove || !last ? 0 : this.m_SecondsWithoutMove + Math.min((frame.timeMs - last.timeMs) / 1e3, kMaxFrameSeconds);
    const standsStill = this.m_SecondsWithoutMove >= kMaxSecondsWithoutMove;
    if (standsStill) this.warnOf(frame);
    const gameShows = frame.gameHasShown && frame.openFiles.size === 0;
    const ready = this.m_Open.filter((wait) => wait.frames.count(picture) || standsStill || gameShows && wait.waitsForGame);
    this.m_Open = this.m_Open.filter((wait) => !ready.includes(wait));
    if (!this.isWaiting) this.m_LastFrame = null;
    for (const { resolve } of ready) resolve();
  }
  /** The picture of the open calls does not come. */
  end(error) {
    for (const { reject } of this.m_Open) reject(error);
    this.m_Open = [];
    this.m_LastFrame = null;
  }
  warnOf({ openFiles, heldBy }) {
    const open = [...openFiles.values(), ...heldBy === null ? [] : [heldBy.replace(/\.$/, "")]];
    this.m_Warn(`${kWhenReady}() resolved before the picture was complete, because nothing of it moved for ${kMaxSecondsWithoutMove} seconds. Still open: ${open.join("; ")}.`);
  }
};

// src/library-entities.ts
function isBelow(entity, root) {
  let above = entity.parent;
  while (above !== null && above !== root) above = above.parent;
  return above === root;
}
var LibraryEntities = class {
  m_Scene;
  /** Where a page has each: 'scene.camera'; null for one that no page has. */
  m_Places = /* @__PURE__ */ new Map();
  m_ExplainedPlaces = /* @__PURE__ */ new Set();
  constructor(scene) {
    this.m_Scene = scene;
  }
  add(id, place2) {
    this.m_Scene.bridge.leaveOutOfQueries(id);
    this.m_Places.set(id, place2);
  }
  /** The entity of the page with the name that is nearest below `root`, kInvalidEntity for the scene; kInvalidEntity for none. */
  findOfPage(root, name, call) {
    const found = this.m_Scene.bridge.findEntity(root, name, call);
    if (found !== kInvalidEntity) return found;
    const top = root === kInvalidEntity ? null : this.m_Scene.entityFor(root).page;
    for (const [id, place2] of this.m_Places) {
      if (!this.m_Scene.bridge.exists(id)) continue;
      const { page } = this.m_Scene.entityFor(id);
      if (page.name === name && isBelow(page, top)) this.explain(`${call}('${name}')`, place2);
    }
    return kInvalidEntity;
  }
  /** For a query that found no entity: says where the only one is that the library has with all of `components`. */
  explainEmptyQuery(components) {
    const places = [...this.m_Places].flatMap(([id, place2]) => this.m_Scene.bridge.exists(id) && components.every((component) => this.m_Scene.entityFor(id).page.has(component)) ? [place2] : []);
    if (places.length !== 1 || [...new QueryImpl(this.m_Scene, components, [], true)].length > 0) return;
    this.explain(`scene.query([${components.map(({ name }) => name).join(", ")}])`, places[0]);
  }
  explain(call, place2) {
    if (place2 === null || this.m_ExplainedPlaces.has(place2)) return;
    this.m_ExplainedPlaces.add(place2);
    this.m_Scene.logWarning(`${call} found nothing. It looks among the entities that the page made or loaded. The one that the scene starts with is ${place2}.`);
  }
};

// src/made-material.ts
var MadeMaterial = class _MadeMaterial extends MaterialImpl {
  engineGuid;
  name = "";
  m_Disposed = false;
  constructor(owner, engineGuid, values, hasColor) {
    super(owner, values, hasColor);
    this.engineGuid = engineGuid;
  }
  static create(owner, options) {
    const { bridge } = owner;
    bridge.contract.check(kCreate.call);
    const values = changedValues(kStartValues, options, kCreate);
    const picture = startPicture(owner, options.baseColorTexture, kCreate);
    const material = new _MadeMaterial(owner, bridge.createMaterial(values, kCreate.call), values, options.baseColor !== void 0);
    if (picture) material.waitForPicture(picture);
    return material;
  }
  assertAlive(what) {
    if (this.m_Disposed) throw new OpenEngineError("Disposed", `${what}: the material was disposed. Make a new one with scene.createMaterial.`);
  }
  forMesh() {
    return this;
  }
  checkEnd(call) {
    if (call === "material.dispose") return;
    this.assertAlive(call);
    throw new OpenEngineError(
      "InvalidArgument",
      `${call}: this material is one of scene.createMaterial, so it has no file. To take it off a mesh, set entity.material = null: a part of a model then has its own look again. To change the material, use material.set.`
    );
  }
  reset() {
    this.checkEnd("material.reset");
  }
  /** Ends the page's share of the material; the engine keeps it for the meshes that still draw with it. */
  dispose() {
    const { bridge } = this.owner;
    if (this.m_Disposed || bridge.contract.disposed) return;
    bridge.contract.check("material.dispose");
    if (!this.m_Picture) this.release();
    this.m_Disposed = true;
    this.owner.forgetMaterial(this);
  }
  pollPicture() {
    const waits = super.pollPicture();
    if (!waits && this.m_Disposed) this.release();
    return waits;
  }
  prepareWrite() {
  }
  release() {
    this.owner.bridge.releaseMaterial(this.engineGuid, "material.dispose");
  }
};

// src/picking.ts
var kPlaces = "a pointer or mouse event, scene.pick(event), or a point of the canvas in CSS pixels, scene.pick({ x: 10, y: 20 })";
var g_Point2 = new Float64Array(3);
var kNoPlace = Object.freeze({ x: 0, y: 0, inView: false });
function pick(scene, at) {
  const { bridge } = scene;
  const place2 = placeOnCanvas(at, bridge.abi);
  bridge.contract.checkNoQuery("scene.pick");
  const hit = place2 && bridge.pick(place2.x, place2.y);
  if (!hit) return null;
  const entity = scene.entityFor(hit.entity), mesh = hit.mesh === hit.entity ? entity : scene.entityFor(hit.mesh);
  const material = mesh.material;
  return Object.freeze({
    entity: entity.page,
    root: rootOf(entity).page,
    material: material && material.page,
    point: new ReadonlyVec3(...hit.point),
    normal: new ReadonlyVec3(...hit.normal),
    distance: hit.distance
  });
}
function project(scene, at) {
  readWorldPoint(at, "scene.project", scene, g_Point2);
  const place2 = scene.bridge.project(g_Point2);
  return place2 ? Object.freeze(place2) : kNoPlace;
}
function placeOnCanvas(at, abi) {
  const place2 = at;
  const isEvent = place2?.clientX !== void 0;
  const x = isEvent ? place2.clientX : place2?.x, y = isEvent ? place2.clientY : place2?.y;
  if (!Number.isFinite(x) || !Number.isFinite(y)) throw invalidValue("scene.pick", kPlaces, at);
  if (isEvent) return abi.placeOnCanvas(x, y);
  return place2.inView === false ? null : { x, y };
}
function rootOf(entity) {
  let top = entity;
  for (let above = entity; above; above = above.parent) {
    if (above.madeForPage) return above;
    top = above;
  }
  return top;
}

// src/page-scene.ts
var PageScene = class {
  #scene;
  constructor(scene) {
    this.#scene = scene;
  }
  get engine() {
    return this.#scene.host.page;
  }
  get camera() {
    return this.#scene.camera;
  }
  set camera(camera) {
    this.#scene.camera = camera;
  }
  get sun() {
    return this.#scene.sun;
  }
  get sky() {
    return this.#scene.sky;
  }
  get effects() {
    return this.#scene.effects;
  }
  get background() {
    return this.#scene.background;
  }
  set background(color) {
    this.#scene.background = color;
  }
  find(name) {
    return this.#scene.find(name);
  }
  load(url, options) {
    return this.#scene.host.noted(this.#scene.loads.load(url, options));
  }
  loadColorTable(url, options) {
    return this.#scene.host.noted(this.#scene.loads.loadColorTable(url, options));
  }
  playSound(url, options) {
    return this.#scene.playSound(null, url, options);
  }
  create(options) {
    return this.#scene.create(options);
  }
  createMaterial(options) {
    return this.#scene.createMaterial(options);
  }
  createTerrain(options) {
    return this.#scene.host.noted(this.#scene.terrain.create(options));
  }
  createSea(options) {
    return createSea(this.#scene, options);
  }
  heightAt(x, z) {
    return this.#scene.heightAt(x, z);
  }
  windAt(point) {
    return this.#scene.windAt(point);
  }
  setLook(name) {
    this.#scene.setLook(name);
  }
  clear() {
    this.#scene.clear();
  }
  pick(at) {
    return pick(this.#scene, at);
  }
  project(at) {
    return project(this.#scene, at);
  }
  query(read, options) {
    return this.#scene.query(read, options);
  }
};
var kEach = "Use 'find' for one name, or 'query' for every entity with a component.";
var kSkyLight = "The light from all sides comes from the sky: scene.sky.entity.set(SkyEnvironment, { iblIntensity: 2 }) makes it twice as strong.";
var kAntiAliasing3 = "Use scene.camera.set(Camera, { antiAliasing: 'TAA' }).";
var kLamp2 = "Give an entity of scene.create() a Light: lamp.set(Light, { type: 'Point', intensity: 2_000_000 }).";
var kSetCamera = "Set the property: scene.camera = other.";
var kNoPhysics = "The library has no physics for a page yet.";
var kWind = "Use 'windAt' for the wind at a point.";
var kTerrain2 = "Use 'createTerrain'.";
var kSound2 = "Use 'playSound'.";
var kHeight = "Use 'heightAt'.";
var kSea = "Use 'createSea'. The y of the entity that it gives is the level of the water.";
closeNames(PageScene, {
  tag: "Scene",
  members: {
    engine: true,
    camera: true,
    sun: true,
    sky: true,
    effects: true,
    background: true,
    find: "scene.find(name)",
    load: "scene.load(url)",
    loadColorTable: "scene.loadColorTable('film.cube')",
    playSound: "scene.playSound('music.mp3', { loop: true })",
    create: "scene.create({ mesh: 'Cube' })",
    createMaterial: "scene.createMaterial({ baseColor: 'red' })",
    setLook: "scene.setLook('Afternoon')",
    clear: "scene.clear()",
    query: "scene.query([MeshRenderer])",
    pick: "scene.pick(event)",
    project: "scene.project(entity)",
    createTerrain: "scene.createTerrain({ relief: 'Mountain' })",
    createSea: "scene.createSea({ level: 2 })",
    heightAt: "scene.heightAt(x, z)",
    windAt: "scene.windAt([x, y, z])"
  },
  nameOf: () => "Scene",
  ownValue: () => "Keep the page's own values in its own variables.",
  instead: {
    playAudio: kSound2,
    playMusic: kSound2,
    loadSound: kSound2,
    sound: kSound2,
    audio: kSound2,
    add: "scene.create and scene.load put an entity into the scene.",
    remove: "Use entity.destroy().",
    getObjectByName: "Use 'find'.",
    children: kEach,
    traverse: kEach,
    entities: kEach,
    objects: kEach,
    meshes: kEach,
    lights: kEach,
    describe: "Use engine.describe().",
    raycast: "Use 'pick'.",
    createLight: kLamp2,
    addLight: kLamp2,
    createMesh: "Use 'create'.",
    createEntity: "Use 'create'.",
    instantiate: "Use 'create'.",
    ambient: kSkyLight,
    ambientLight: kSkyLight,
    physics: kNoPhysics,
    gravity: kNoPhysics,
    exposure: "Use scene.camera.set(Camera, { exposureCompensation: 1 }).",
    timeOfDay: "Use scene.sky.timeOfDay.",
    mainCamera: "Use 'camera'.",
    activeCamera: "Use 'camera'.",
    setCamera: kSetCamera,
    setActiveCamera: kSetCamera,
    switchCamera: kSetCamera,
    bloom: "The glow is an effect of the picture: scene.effects.set(BloomEffect, { enabled: false }) switches it off.",
    environment: kSkyLight,
    clearColor: "Use 'background'.",
    backgroundColor: "Use 'background'.",
    fog: "The haze is an effect of the picture: scene.effects.set(HeightFogEffect, { enabled: false }) switches it off, and scene.effects.set(HeightFogEffect, { minDistance: 20, smoothLength: 20, maxDistance: 100 }) makes a fog of it.",
    wind: kWind,
    getWind: kWind,
    getWindAt: kWind,
    terrain: kTerrain2,
    addTerrain: kTerrain2,
    createGround: kTerrain2,
    sea: kSea,
    ocean: kSea,
    water: kSea,
    addWater: kSea,
    addSea: kSea,
    createWater: kSea,
    createOcean: kSea,
    getHeight: kHeight,
    getHeightAt: kHeight,
    getTerrainHeight: kHeight,
    sampleHeight: kHeight,
    groundHeight: kHeight,
    antiAliasing: kAntiAliasing3,
    antialias: kAntiAliasing3,
    msaa: kAntiAliasing3,
    volume: "Use 'effects' for the effects of the whole picture.",
    postProcessing: "Use 'effects'."
  }
});

// src/page-sound.ts
var kSoundOptions = { volume: true, pitch: true, loop: true };
var kEntitySoundOptions = { ...kSoundOptions, minDistance: true };
var kVolume = "Use 'volume': 0.5 is half as loud.";
var kPitch = "Use 'pitch': 2 plays twice as fast and an octave higher.";
var kStart = { gain: kVolume, loudness: kVolume, rate: kPitch, playbackRate: kPitch, speed: kPitch };
var kFromAnEntity = "A sound at a place comes from an entity there: car.playSound('sounds/horn.mp3', { minDistance: 2 }).";
var kSceneInstead = { ...kStart, minDistance: kFromAnEntity, position: kFromAnEntity, entity: kFromAnEntity };
var kMinDistance = "Use 'minDistance': the meters around the entity at full volume.";
var kEntityInstead = { ...kStart, distance: kMinDistance, radius: kMinDistance, refDistance: kMinDistance, position: "The sound comes from the entity and follows it." };
function readVolume(value, what) {
  const volume = Math.fround(value);
  if (typeof value === "number" && volume >= 0 && Number.isFinite(volume)) return value;
  throw invalidValue(what, "a finite number of 0 or more, and 1 is as loud as the file", value);
}
function readAboveZero(value, what, meaning) {
  const number2 = Math.fround(value);
  if (typeof value === "number" && number2 > 0 && Number.isFinite(number2)) return value;
  throw invalidValue(what, `a finite number above 0, ${meaning}`, value);
}
var kPitchMeaning = "and 1 is the speed of the file";
function readLoop(value, what) {
  if (typeof value === "boolean") return value;
  throw invalidValue(what, "true or false", value);
}
var PageSound = class {
  #bridge;
  /** The entity that the sound follows and ends with; null for a sound of the scene. */
  #entity;
  #voice;
  #volume;
  #pitch;
  constructor(bridge, entity, voice, { volume, pitch }) {
    this.#bridge = bridge;
    this.#entity = entity;
    this.#voice = voice;
    this.#volume = volume;
    this.#pitch = pitch;
  }
  get isPlaying() {
    const { abi, contract } = this.#bridge;
    if (this.#voice === kNoVoice || contract.disposed || contract.failure || contract.trapped || this.#entity?.destroyed) return false;
    return abi.ge_sound_is_playing(this.#voice) === 1;
  }
  get volume() {
    return this.#volume;
  }
  set volume(value) {
    const volume = readVolume(value, "sound.volume");
    if (!this.isPlaying) return;
    this.#volume = volume;
    this.#write("sound.volume");
  }
  get pitch() {
    return this.#pitch;
  }
  set pitch(value) {
    const pitch = readAboveZero(value, "sound.pitch", kPitchMeaning);
    if (!this.isPlaying) return;
    this.#pitch = pitch;
    this.#write("sound.pitch");
  }
  stop() {
    if (this.isPlaying) this.#bridge.check(this.#bridge.abi.ge_sound_stop(this.#voice), "sound.stop");
  }
  #write(what) {
    this.#bridge.check(this.#bridge.abi.ge_sound_set(this.#voice, this.#volume, this.#pitch), what);
  }
};
var kAgain = "Call 'playSound' again: each call plays the file from its start.";
var kNoPause = "A sound cannot pause. A 'volume' of 0 makes it silent, and 'stop' ends it.";
var kLoop2 = "Give it to the call: playSound('music.mp3', { loop: true }).";
var kReach = "Give 'minDistance' to the call: car.playSound('sounds/horn.mp3', { minDistance: 2 }).";
var kFromItsStart = "A sound plays from its start.";
var kEnd = "Read 'isPlaying' in engine.onFrame: it is false after the end.";
closeNames(PageSound, {
  tag: "Sound",
  members: { volume: true, pitch: true, isPlaying: true, stop: "sound.stop()" },
  nameOf: () => "Sound",
  ownValue: () => "Keep the page's own values in its own variables.",
  instead: {
    ...kStart,
    setVolume: kVolume,
    setPlaybackRate: kPitch,
    loop: kLoop2,
    setLoop: kLoop2,
    minDistance: kReach,
    refDistance: kReach,
    setRefDistance: kReach,
    play: kAgain,
    start: kAgain,
    pause: kNoPause,
    resume: kNoPause,
    currentTime: kFromItsStart,
    seek: kFromItsStart,
    muted: "Use 'volume': 0 is silent.",
    playing: "Use 'isPlaying'.",
    ended: kEnd,
    onended: kEnd,
    onEnded: kEnd,
    position: "The sound of entity.playSound follows its entity.",
    // A member that is read-only.
    isPlaying: "Use stop() to end it, and playSound to play the file again."
  }
});
var g_Origin = new Float64Array(3);
async function playSound(scene, entity, url, options = {}) {
  const { bridge, host, loads } = scene, name = entity ? "entity.playSound" : "scene.playSound";
  bridge.contract.checkRuns(name);
  entity?.assertAlive();
  const address = host.resolveUrl(url, name, "the URL of a .wav, .mp3 or .ogg file, such as 'sounds/horn.mp3'");
  checkOptions(options, entity ? kEntitySoundOptions : kSoundOptions, name, "{ volume: 0.5 }", entity ? kEntityInstead : kSceneInstead);
  const { volume = 1, pitch = 1, loop = false, minDistance = 1 } = options;
  const start = {
    position: g_Origin,
    volume: readVolume(volume, `${name}: volume`),
    pitch: readAboveZero(pitch, `${name}: pitch`, kPitchMeaning),
    minDistance: readAboveZero(minDistance, `${name}: minDistance`, "in meters"),
    loop: readLoop(loop, `${name}: loop`)
  };
  return loads.loadSound(address, name, (load, call) => {
    if (!entity) return new PageSound(bridge, null, bridge.playSound(load, kInvalidEntity, start, call), start);
    if (entity.destroyed) return new PageSound(bridge, entity, kNoVoice, start);
    const position = new Float64Array(3);
    entity.readWorldPosition(position);
    return new PageSound(bridge, entity, bridge.playSound(load, entity.engineId, { ...start, position }, call), start);
  });
}

// src/file-fetches.ts
var kNoAnswer = "the request failed (a file on another origin loads only when its host sends CORS headers)";
var kFromDisk = "a page cannot read a file from the disk by its address, also not one beside a page that is opened from the disk. Serve the folder, for example with npx http-server, and open the address that it prints";
var kBrokeOff = "the file did not arrive whole. Load it again";
var kNoMemory = "the page has no memory left for it. Load fewer or smaller files";
var kPageOfThisSite = "the server answered with an HTML page and not with the file. Check the path, and that the file is in the folder that the server serves (public/ with Vite)";
var kPageOfAnotherSite = "the address is one of a web page. Use the address of the file itself";
var kIsGltf = /\.gltf(?:[?#]|$)/i;
var RunningFetch = class {
  done = false;
  reason = kNoAnswer;
  pieces = null;
  m_Page;
  m_Report;
  m_End = new AbortController();
  constructor(page, onProgress) {
    this.m_Page = page;
    this.m_Report = onProgress && new DownloadReport(onProgress, this.m_End.signal);
  }
  cancel() {
    this.m_End.abort();
  }
  /** Fetches the file at `url`. It never rejects: `pieces` and `reason` say how it ended. */
  async run(url) {
    const isGltf = kIsGltf.test(url), count2 = this.m_Report?.add();
    const unknown = isGltf ? this.m_Report?.add() : void 0;
    try {
      const file = await this.fetchFile(url, count2);
      if (typeof file === "string") {
        this.reason = file;
        return;
      }
      const model = isGltf ? readLinkedGltf(file, url) : null, counts = model?.files.map(({ bufferBytes }) => this.m_Report?.add(bufferBytes));
      count2?.end();
      unknown?.end();
      this.m_Report?.update();
      if (!model) {
        this.pieces = [file];
        return;
      }
      await Promise.all(model.files.map((named2, index) => this.fetchNamed(named2, counts[index])));
      if (!this.m_End.signal.aborted) this.pieces = this.join(model, url);
    } catch {
      this.reason = kNoMemory;
    } finally {
      this.done = true;
    }
  }
  /** The file at `url`, or why none came. */
  async fetchFile(url, count2) {
    let reason = /^file:/i.test(url) ? kFromDisk : kNoAnswer;
    try {
      const response = await fetch(url, { signal: this.m_End.signal });
      if (!response.ok) {
        dropAnswer(response);
        return `HTTP ${response.status}`;
      }
      reason = kBrokeOff;
      count2?.start(response);
      this.m_Report?.update();
      const bytes = new FileBytes(Number(response.headers.get("Content-Length")));
      const broken = await readChunks(response, (piece) => {
        bytes.add(piece);
        this.m_Page.onBytes(piece.byteLength);
        count2?.add(piece);
        this.m_Report?.update();
      });
      if (broken) return reason;
      if (/^https?:/i.test(url) && isHtmlPage(response.headers.get("Content-Type"), bytes.whole)) {
        return new URL(url).origin === this.m_Page.origin ? kPageOfThisSite : kPageOfAnotherSite;
      }
      return bytes.whole;
    } catch {
      return reason;
    }
  }
  /** Fetches a file of a model. Without a buffer there is no model, so the fetches of its other files end too. */
  async fetchNamed(file, count2) {
    if (file.address) file.take(await this.fetchFile(file.address, count2));
    if (this.m_End.signal.aborted) return;
    const { refusal } = file;
    if (refusal) {
      this.reason = refusal;
      this.m_End.abort();
      return;
    }
    count2?.end();
    this.m_Report?.update();
  }
  /** The .glb of `model`, whose files have all ended. */
  join(model, url) {
    const missing = model.files.filter(({ bytes }) => !bytes);
    if (missing.length > 0) {
      this.m_Page.warn(`the model '${url}' shows without ${missing.length === 1 ? "a picture" : `${missing.length} pictures`} that it names:
${missing.map(({ absence }) => `${absence}.`).join("\n")}`);
    }
    return model.toGlb();
  }
};
var FileFetches = class {
  m_Running = /* @__PURE__ */ new Set();
  m_OnProgress;
  m_ArrivedBytes = 0;
  m_Page;
  /** `origin` is where the page is from; `warn` hears which pictures a model shows without. */
  constructor(origin, warn) {
    this.m_Page = { origin, warn, onBytes: (count2) => {
      this.m_ArrivedBytes += count2;
    } };
  }
  /** The bytes of all files so far. */
  get arrivedBytes() {
    return this.m_ArrivedBytes;
  }
  /** Runs `call`; the fetches that the module starts in it report to `onProgress`, which must not throw. */
  reporting(onProgress, call) {
    this.m_OnProgress = onProgress;
    try {
      return call();
    } finally {
      this.m_OnProgress = void 0;
    }
  }
  /** What Module.fetchFile does. */
  start(url) {
    const running = new RunningFetch(this.m_Page, this.m_OnProgress);
    this.m_Running.add(running);
    void running.run(url).then(() => this.m_Running.delete(running));
    return running;
  }
  /** Ends each fetch that runs, also for a module that stopped inside a call. */
  cancelAll() {
    for (const running of this.m_Running) running.cancel();
  }
};

// src/file-loads.ts
var kLoadOptions = { anchor: true, emissiveStrength: true, signal: true, onProgress: true, ...kPlaceOptions };
var kTransferOptions = { signal: true, onProgress: true };
var kLoadInstead = {
  onGround: "Use anchor: 'Bottom'.",
  center: "Use anchor: 'Center'.",
  material: "Give its meshes a material after the load: model.traverse((part) => { if (part.has(MeshRenderer)) part.material = red; })."
};
function checkTransfer({ signal, onProgress }, given) {
  checkSignal(signal, `${given}: signal`);
  checkCallback(onProgress, `${given}: onProgress`, kProgressCallback);
  if (signal?.aborted) throw abortedError(`${given} got a signal that the page had aborted`, signal);
}
function fileNameOf(url) {
  if (url.startsWith("blob:")) return url.slice(url.indexOf("#") + 1);
  const { pathname } = new URL(url);
  return pathname.slice(pathname.lastIndexOf("/") + 1);
}
var FileLoads = class {
  m_Host;
  m_Entities;
  /** In the order of the calls. */
  m_Open = /* @__PURE__ */ new Set();
  m_Files;
  /** The engine's last load of each address that brought a model. */
  m_Handles = /* @__PURE__ */ new Map();
  constructor(host, entities) {
    this.m_Host = host;
    this.m_Entities = entities;
    this.m_Files = new FileFetches(host.pageOrigin(), (message) => host.logWarning(message));
    host.bridge.abi.fetchFilesWith((url) => this.m_Files.start(url));
  }
  /** The calls that wait for their file. */
  get open() {
    return this.m_Open;
  }
  get arrivedBytes() {
    return this.m_Files.arrivedBytes;
  }
  urlOf(handle) {
    for (const [url, known] of this.m_Handles) if (known === handle) return url;
    return "";
  }
  async load(url, options = {}) {
    this.m_Host.bridge.contract.checkRuns("scene.load");
    const absolute = this.m_Host.resolveUrl(url, "scene.load", "the URL of a .glb or .gltf file, such as 'models/robot.glb'");
    checkOptions(options, kLoadOptions, "scene.load", "{ position: [1, 2, 3] }", kLoadInstead);
    const emissiveStrength = options.emissiveStrength ?? 1;
    const given = `scene.load('${url}')`, place2 = readPlace(options, given, this.m_Entities), anchor = readAnchor(options.anchor, given);
    if (!(Number.isFinite(emissiveStrength) && emissiveStrength >= 0)) {
      throw new OpenEngineError(
        "InvalidArgument",
        `${given}: emissiveStrength takes a finite number of 0 or more (1 shows the file's emission); got ${String(emissiveStrength)}.`
      );
    }
    checkTransfer(options, given);
    const call = `scene.load('${absolute}')`, model = { emissiveStrength, place: place2, anchor };
    return this.begin({ url: absolute, call, file: fileNameOf(absolute), bringsEntity: true }, options, (file) => this.m_Host.bridge.abi.ge_load_asset(file), (handle) => this.instantiate(handle, absolute, call, model));
  }
  async loadColorTable(url, options = {}) {
    const name = "scene.loadColorTable", { bridge } = this.m_Host;
    bridge.contract.checkRuns(name);
    const absolute = this.m_Host.resolveUrl(url, name, "the URL of a .cube file, such as 'looks/film.cube'");
    checkOptions(options, kTransferOptions, name, "{ signal: controller.signal }", {});
    checkTransfer(options, `${name}('${shortened(String(url))}')`);
    const call = `${name}('${shortened(absolute)}')`, file = absolute.startsWith("http") && fileNameOf(absolute) || "a color table";
    return this.begin(
      { url: absolute, call, file, bringsEntity: false },
      options,
      (ptr) => bridge.abi.ge_load_color_table(ptr),
      (handle) => Object.freeze({ guid: guidText(bridge.colorTableGuid(handle, call)) })
    );
  }
  /** Opens the load of a sound for `name`, a call of the page; the promise resolves to what `play` makes of the Ready one. */
  loadSound(url, name, play) {
    const call = `${name}('${shortened(url)}')`, file = url.startsWith("http") && fileNameOf(url) || "a sound";
    return this.begin({ url, call, file, isSound: true }, {}, (ptr) => this.m_Host.bridge.abi.ge_load_sound(ptr), (handle) => play(handle, call));
  }
  /** Opens the load of a file, which `ask` starts; the promise resolves to what `take` makes of the Ready one. */
  begin({ url, call, file, bringsEntity = false, isSound = false }, { signal, onProgress }, ask, take) {
    return new Promise((resolve, reject) => {
      const end = () => this.end(load, abortedError(`${call} ended because the page aborted its signal`, signal));
      const load = {
        url,
        call,
        bringsEntity,
        file: shortened(file),
        part: null,
        isSound,
        onProgress,
        handle: kInvalidAsset,
        release: () => signal?.removeEventListener("abort", end),
        ask,
        take: (handle) => resolve(take(handle)),
        reject
      };
      this.m_Open.add(load);
      signal?.addEventListener("abort", end);
      queueMicrotask(() => this.start(load));
    });
  }
  /** Settles each load that the engine is done with. */
  poll() {
    for (const load of this.m_Open) if (load.handle !== kInvalidAsset) this.advance(load);
    if (this.m_Open.size > 0) this.m_Host.requestLoadPoll();
  }
  /** Rejects the loads that would bring an entity: the page clears the scene. */
  clear() {
    for (const load of this.m_Open) if (load.bringsEntity) this.end(load, clearedError(load.call));
  }
  /** Rejects every open load and ends its download: the engine was disposed, or it failed. */
  abandon() {
    this.m_Files.cancelAll();
    for (const load of this.m_Open) this.settle(load).reject(this.m_Host.bridge.contract.interruption(load.call));
  }
  /** Gives the engine the address of the file. */
  start(load) {
    if (!this.m_Open.has(load)) return;
    const { bridge } = this.m_Host, { onProgress } = load;
    const report = onProgress && ((progress) => {
      load.part = downloadedPart(progress);
      try {
        onProgress(progress);
      } catch (error) {
        this.end(load, error);
      }
    });
    try {
      load.handle = this.m_Files.reporting(report, () => load.ask(bridge.writeString(load.url)));
      if (load.handle === kInvalidAsset) throw bridge.refusal("LoadFailed", load.call);
      this.m_Host.requestLoadPoll();
    } catch (error) {
      this.settle(load).reject(error);
      return;
    }
    if (load.isSound) this.advance(load);
  }
  advance(load) {
    const { bridge } = this.m_Host, { call, handle, reject } = load;
    const status = bridge.abi.ge_asset_status(handle);
    if (status === AssetStatus.Loading) return;
    this.settle(load);
    try {
      if (status !== AssetStatus.Ready) throw bridge.loadFailure(status, call);
      load.take(handle);
    } catch (error) {
      reject(error);
    }
    this.giveBack(load);
  }
  /** A new instance of the model of a Ready load, with what the call asked for. When that fails, it leaves no model behind. */
  instantiate(handle, url, call, { emissiveStrength, place: place2, anchor }) {
    const { bridge } = this.m_Host, id = bridge.abi.ge_instantiate_model(handle, place2.parent);
    if (id === kInvalidEntity) throw bridge.refusal("LoadFailed", call, place2.parent);
    this.m_Handles.set(url, handle);
    const entity = this.m_Entities.entityFor(id), model = entity.page;
    entity.madeForPage = true;
    entity.file = fileNameOf(url);
    try {
      if (bridge.abi.ge_model_emissive_strength(handle, emissiveStrength) !== kOk) throw bridge.failure(call);
      applyPlace(model, place2);
      standAt(anchor, entity, call);
      return model;
    } catch (error) {
      entity.destroy();
      throw error;
    }
  }
  /** Rejects one load. The engine stops the download of the file when no other load waits for it. */
  end(load, error) {
    if (!this.m_Open.has(load)) return;
    this.settle(load).reject(error);
    this.giveBack(load);
  }
  /** Ends the share that the call has of the engine's load. A model that nothing shows leaves memory without one. */
  giveBack({ handle }) {
    const { abi, contract } = this.m_Host.bridge;
    if (handle !== kInvalidAsset && !contract.trapped) abi.ge_end_asset_load(handle);
  }
  /** Nothing more happens to the load but its answer. */
  settle(load) {
    this.m_Open.delete(load);
    load.release();
    return load;
  }
};

// src/needed-content.ts
var kRetryDelaysMs = [2e3, 8e3];
var packTitle = (name) => `The ${name} pack`;
var NeededContent = class {
  m_Host;
  /** The requests of the engine that wait for their answer, by the name of the pack; an abort ends the work for one. */
  m_Requests = /* @__PURE__ */ new Map();
  /** The names of the packs that the engine has. */
  m_Mounted = /* @__PURE__ */ new Set();
  m_ArrivedBytes = 0;
  constructor(host) {
    this.m_Host = host;
    host.bridge.abi.onContentNeeded((name) => {
      const request = new AbortController();
      this.m_Requests.set(name, request);
      queueMicrotask(() => {
        this.answer(name, request).catch((error) => host.reportError(error));
      });
    });
  }
  /** The requests that wait, each with its name: the picture lacks something until they end. */
  get awaited() {
    return this.m_Requests;
  }
  /** The bytes of its downloads so far. */
  get arrivedBytes() {
    return this.m_ArrivedBytes;
  }
  /** Ends the downloads: the engine was disposed, or it failed. */
  abandon() {
    for (const request of this.m_Requests.values()) request.abort();
    this.m_Requests.clear();
  }
  /** Gives the engine the pack, or the reason why it does not come: the engine writes it to the console with what lacks it. */
  async answer(name, request) {
    const { bridge } = this.m_Host, { signal } = request, title = packTitle(name);
    if (signal.aborted) return;
    let reason = `${title} does not hold it.`;
    try {
      if (!this.m_Mounted.has(name)) {
        const pack = await this.download(name, signal);
        signal.throwIfAborted();
        bridge.mountContent(pack, title);
        this.m_Mounted.add(name);
      }
    } catch (error) {
      if (signal.aborted) return;
      reason = asEngineError(error, title).message;
    }
    this.m_Requests.delete(name);
    bridge.endContentRequest(name, reason, title);
  }
  async download(name, signal) {
    const start = this.m_Host.bridge.abi.contentDownload(name), count2 = (bytes) => {
      this.m_ArrivedBytes += bytes;
    };
    if (!start) throw new OpenEngineError("LoadFailed", `The export put no ${name} pack into the game: its render pipeline does not name the picture, or the editor has no file of it. Name it in the render pipeline or reinstall the editor, then export the game again.`);
    for (const delayMs of kRetryDelaysMs) {
      try {
        return await start(signal, void 0, count2);
      } catch {
        await this.pause(delayMs, signal);
      }
    }
    return start(signal, void 0, count2);
  }
  /** Resolves after `delayMs`; rejects when `signal` aborts first, or has aborted. */
  pause(delayMs, signal) {
    return new Promise((resolve, reject) => {
      signal.throwIfAborted();
      const cancel = this.m_Host.after(delayMs, resolve);
      signal.addEventListener("abort", () => {
        cancel();
        reject(signal.reason);
      });
    });
  }
};

// src/scene-look.ts
function sceneLookValue(name, what) {
  return readWord(name, kSceneLooks, what);
}

// src/sky-view.ts
var SkyViewImpl = class {
  #entity;
  /** `entity` gives the entity at each read: a game can change its scene. */
  constructor(entity) {
    this.#entity = entity;
  }
  get entity() {
    return this.#entity();
  }
  get enabled() {
    return this.#entity().enabled;
  }
  set enabled(enabled) {
    this.#entity().enabled = enabled;
  }
  get timeOfDay() {
    return this.#sky().timeOfDayHours;
  }
  set timeOfDay(hours) {
    this.#sky().timeOfDayHours = hours;
  }
  get latitude() {
    return this.#sky().latitude;
  }
  set latitude(degrees) {
    this.#sky().latitude = degrees;
  }
  get dayOfYear() {
    return this.#sky().dayOfYear;
  }
  set dayOfYear(day) {
    this.#sky().dayOfYear = day;
  }
  get northHeading() {
    return this.#sky().northHeading;
  }
  set northHeading(degrees) {
    this.#sky().northHeading = degrees;
  }
  #sky() {
    const sky = this.#entity().get(SkyEnvironment);
    if (!sky) throw new OpenEngineError("InvalidArgument", `scene.sky's entity has no SkyEnvironment any more; add it back with entity.set(SkyEnvironment, {}).`);
    return sky;
  }
};
closeNames(SkyViewImpl, {
  tag: "SkyView",
  members: { entity: true, enabled: true, timeOfDay: true, latitude: true, dayOfYear: true, northHeading: true },
  nameOf: () => "scene.sky",
  ownValue: () => "Every other field is in scene.sky.entity.get(SkyEnvironment).",
  instead: {
    time: "Use 'timeOfDay', in hours.",
    hour: "Use 'timeOfDay', in hours.",
    visible: "Use 'enabled'.",
    clouds: "The clouds are an effect of the picture: scene.effects.set(VolumetricClouds, { enabled: false }) switches them off.",
    sunHeading: "Use 'northHeading': it turns the path of the sun.",
    intensity: "scene.sky.entity.set(SkyEnvironment, { iblIntensity: 2 }) makes the light of the sky twice as strong."
  }
});

// src/sun-view.ts
var g_Color2 = [0, 0, 0, 1];
var kShadowMapSizes = [1024, 2048, 4096];
var SunViewImpl = class {
  #sun;
  /** `sun` gives the entity at each read: a game can change its scene. */
  constructor(sun) {
    this.#sun = sun;
  }
  get entity() {
    return this.#sun().page;
  }
  get enabled() {
    return this.entity.enabled;
  }
  set enabled(enabled) {
    this.entity.enabled = enabled;
  }
  get intensity() {
    return this.#light().intensity;
  }
  set intensity(lux) {
    this.#light().intensity = lux;
  }
  get color() {
    this.#light();
    const { bridge, engineId } = this.#sun();
    return bridge.sunColor(engineId);
  }
  set color(color) {
    readLightColor(color, "scene.sun.color", g_Color2);
    this.#light().color = color;
  }
  get castsShadows() {
    return this.#light().castsShadows;
  }
  set castsShadows(value) {
    this.#light().castsShadows = value;
  }
  get shadowMapSize() {
    return this.#sun().bridge.sunShadowMapSize();
  }
  set shadowMapSize(size) {
    if (!kShadowMapSizes.includes(size)) throw invalidValue("scene.sun.shadowMapSize", "1024, 2048 or 4096", size);
    this.#sun().bridge.setSunShadowMapSize(size);
  }
  #light() {
    const light = this.entity.get(Light);
    if (!light) throw new OpenEngineError("InvalidArgument", `scene.sun's entity has no Light any more; add it back with entity.set(Light, { type: 'Directional' }).`);
    return light;
  }
};
var kPlacedBySky = "The sky places the sun: set scene.sky.timeOfDay and scene.sky.northHeading.";
closeNames(SunViewImpl, {
  tag: "SunView",
  members: { entity: true, enabled: true, intensity: true, color: true, castsShadows: true, shadowMapSize: true },
  nameOf: () => "scene.sun",
  ownValue: () => "Every other field is in scene.sun.entity.get(Light).",
  instead: {
    position: kPlacedBySky,
    rotation: kPlacedBySky,
    direction: kPlacedBySky,
    target: kPlacedBySky,
    elevation: kPlacedBySky,
    azimuth: kPlacedBySky,
    castShadow: "Use 'castsShadows'.",
    shadows: "Use 'castsShadows'.",
    shadow: "Use 'castsShadows' and 'shadowMapSize'.",
    mapSize: "Use 'shadowMapSize'.",
    shadowResolution: "Use 'shadowMapSize'.",
    shadowDistance: "Call scene.effects.set(ShadowSettingsEffect, { maxShadowDistance: 40 }), in meters.",
    brightness: "Use 'intensity', in lux.",
    visible: "Use 'enabled'."
  }
});

// src/terrain.ts
var kCreateTerrain = "scene.createTerrain";
var kHighestSeed = 2 ** 32 - 1;
var kTerrainOptions = { size: true, height: true, seed: true, relief: true, surface: true, signal: true, onProgress: true };
var kTerrainInstead = {
  position: "The land lies around the origin. Put the scene there, and ask scene.heightAt(x, z) for its ground.",
  name: "Set the name of the terrain that the call gives.",
  type: "'relief' picks the shape of the land.",
  preset: "'relief' picks the shape of the land.",
  material: "'surface' says what covers the land.",
  biome: "'surface' says what covers the land.",
  heightmap: "The land comes from 'relief' and 'seed': a page cannot give its own heights yet."
};
function readLength(value, what) {
  if (value !== void 0 && (!Number.isFinite(value) || value <= 0)) throw invalidValue(what, "a number of meters above 0", value);
  return value;
}
function readTerrain(options) {
  checkOptions(options, kTerrainOptions, kCreateTerrain, "{ relief: 'Mountain', surface: 'Snow' }", kTerrainInstead);
  const { size, height, seed, relief, surface } = options;
  checkSignal(options.signal, `${kCreateTerrain}: signal`);
  checkCallback(options.onProgress, `${kCreateTerrain}: onProgress`, kProgressCallback);
  if (seed !== void 0 && (!Number.isInteger(seed) || seed < 0 || seed > kHighestSeed))
    throw invalidValue(`${kCreateTerrain}: seed`, `a whole number from 0 to ${kHighestSeed}`, seed);
  return {
    size: readLength(size, `${kCreateTerrain}: size`),
    height: readLength(height, `${kCreateTerrain}: height`),
    seed,
    relief: relief === void 0 ? void 0 : readWord(relief, kReliefs, `${kCreateTerrain}: relief`),
    surface: surface === void 0 ? void 0 : readWord(surface, kSurfaces, `${kCreateTerrain}: surface`)
  };
}
var endedByPage = (signal) => abortedError(`${kCreateTerrain} ended because the page aborted its signal`, signal);
var SceneTerrain = class {
  m_Host;
  m_Entities;
  /** The oldest first. The page aborted all but the last. */
  m_Creations = [];
  /** The engine has the files that it makes and draws a terrain with. */
  m_HasContent = false;
  m_ArrivedBytes = 0;
  /** The terrain of the last call that resolved. It may be gone. */
  m_Terrain = null;
  constructor(host, entities) {
    this.m_Host = host;
    this.m_Entities = entities;
  }
  /** The calls that wait for their terrain. */
  get open() {
    return this.m_Creations;
  }
  /** The call that waits for its terrain and that the page did not abort, with the part of its download that is there; null for none. */
  get waiting() {
    return this.m_Creations.find(({ signal }) => !signal?.aborted) ?? null;
  }
  /** The terrain of the scene; null for none. */
  get standing() {
    const terrain = this.m_Terrain;
    if (!terrain || !this.m_Host.bridge.exists(terrain.id)) return null;
    return { id: terrain.id, relief: wordFor(terrain.relief, kReliefs), surface: wordFor(terrain.surface, kSurfaces) };
  }
  async create(options = {}) {
    this.m_Host.bridge.contract.checkRuns(kCreateTerrain);
    const values = readTerrain(options), { signal, onProgress } = options;
    if (signal?.aborted) throw abortedError(`${kCreateTerrain} got a signal that the page had aborted`, signal);
    this.checkFree();
    return new Promise((resolve, reject) => {
      const { controller: download, release } = linkedController(signal);
      const creation = { values, signal, download, part: null, terrain: null, resolve, reject };
      const report = onProgress && ((progress) => {
        creation.part = downloadedPart(progress);
        onProgress(progress);
      });
      this.m_Creations.push(creation);
      void this.bringContent(creation, downloadTracker(report)).then(release);
    });
  }
  /** The bytes of its download so far. */
  get arrivedBytes() {
    return this.m_ArrivedBytes;
  }
  /** Whether a call waits for the engine itself, and not for its download. */
  get isMaking() {
    return this.m_Creations.length > 0 && this.m_HasContent;
  }
  /** Moves the open calls on: after each frame, or on the engine's own poll while no frame ticks. */
  poll() {
    while (this.m_Creations.length > 0 && this.settles(this.m_Creations[0])) this.m_Creations.shift();
    if (this.isMaking) this.m_Host.requestLoadPoll();
  }
  /** Rejects the open calls: the page clears the scene. */
  clear() {
    this.end(() => clearedError(kCreateTerrain));
  }
  /** Rejects the open calls: the engine was disposed, or it failed. */
  abandon() {
    this.end(() => this.m_Host.bridge.contract.interruption(kCreateTerrain));
  }
  end(reason) {
    for (const { download, reject } of this.m_Creations.splice(0)) {
      reject(reason());
      download.abort();
    }
  }
  /** Gives the engine the files that it needs for a terrain, which the page downloads once; the call goes on after it. */
  async bringContent(creation, track) {
    const { bridge } = this.m_Host, { signal } = creation.download;
    try {
      const { downloadTerrain } = bridge.abi;
      if (!this.m_HasContent && downloadTerrain) {
        const pack = await downloadTerrain(signal, track, (count2) => {
          this.m_ArrivedBytes += count2;
        });
        if (signal.aborted) throw signal.reason;
        bridge.mountContent(pack, kCreateTerrain);
      }
      this.m_HasContent = true;
    } catch (error) {
      this.m_Creations = this.m_Creations.filter((each) => each !== creation);
      creation.reject(creation.signal?.aborted ? endedByPage(creation.signal) : error);
    }
    this.m_Host.requestLoadPoll();
  }
  /** Refuses a call while the scene has the terrain of an earlier one, or gets it. */
  checkFree() {
    if (this.waiting) {
      throw new OpenEngineError(
        "InvalidArgument",
        `${kCreateTerrain}: an earlier call makes the terrain of the scene. Wait for its promise, or end it with its 'signal'.`
      );
    }
    if (this.standing) {
      throw new OpenEngineError(
        "InvalidArgument",
        `${kCreateTerrain}: the scene has a terrain already, and the engine draws one. Call destroy() on it first.`
      );
    }
  }
  /** Makes the terrain, and resolves the call once the ground at the origin has a height; true when the call settled. */
  settles(creation) {
    const { bridge } = this.m_Host, { signal } = creation;
    try {
      if (signal?.aborted) {
        if (creation.terrain && bridge.exists(creation.terrain.id)) bridge.abi.ge_entity_destroy(creation.terrain.id);
        throw endedByPage(signal);
      }
      if (!this.m_HasContent) return false;
      creation.terrain ??= bridge.createTerrain(creation.values, kCreateTerrain);
      const { id } = creation.terrain;
      if (!bridge.exists(id)) throw destroyedError(id);
      if (!bridge.readGroundHeight([0, 0, 0], [0], kCreateTerrain)) return false;
      this.m_Terrain = creation.terrain;
      const ground = this.m_Entities.entityFor(id);
      ground.madeForPage = true;
      creation.resolve(ground.page);
    } catch (error) {
      creation.reject(error);
    }
    return true;
  }
};

// src/scene.ts
var kMeshNames = { Plane: "plane", Cube: "cube", Sphere: "sphere", Capsule: "capsule" };
var kFirstSweep = 1024;
var kCreateOptions = { mesh: true, material: true, ...kPlaceOptions };
var kNeedsMaterial = "Give the mesh a material: material: scene.createMaterial({ baseColor: 'red' }).";
var kCreateInstead = {
  color: kNeedsMaterial,
  baseColor: kNeedsMaterial,
  type: "Use 'mesh'.",
  geometry: "Use 'mesh'.",
  shape: "Use 'mesh'.",
  size: "Use 'scale': 2 makes a cube of 2 m.",
  visible: kSwitchAfter,
  enabled: kSwitchAfter,
  light: "Give the new entity a Light: lamp.set(Light, { type: 'Point', intensity: 2_000_000 })."
};
var kQueryOptions = { write: true, includeDisabled: true };
var kLightHolders = [Light, SkyEnvironment, PostProcessVolume, WindVolume];
var kLightPlaces = ["scene.sun.entity", "scene.sky.entity", "scene.effects", null];
var kDisabledToo = "Use 'includeDisabled': true gives the entities that are switched off too.";
var kQueryInstead = { disabled: kDisabledToo, enabled: kDisabledToo, includeInactive: kDisabledToo, all: kDisabledToo };
var kNorthHeading = 180;
var kFirstCamera = { name: "Camera", position: [0, 1.5, 5], rotation: [0, 180, 0] };
var kAutomaticShadowDistance = 0;
var g_Point3 = new Float64Array(3);
var g_Height = new Float64Array(1);
var kEngineParts = {
  camera: SceneEntity.Camera,
  sun: SceneEntity.Sun,
  sky: SceneEntity.Sky,
  effects: SceneEntity.Volume
};
var kGiveLight = "scene.setLook('Afternoon') gives it a sun, a sky and effects.";
var kMissingPart = {
  camera: "Read it again when the game has one: a game can change its scene.",
  sun: kGiveLight,
  sky: kGiveLight,
  effects: kGiveLight
};
var kLightParts = ["sun", "sky", "effects"];
var SceneImpl = class {
  host;
  bridge;
  /** The object that the page has for the scene. */
  page = new PageScene(this);
  loads;
  terrain;
  neededContent;
  switchedFields = new SwitchedFieldCheck(this);
  sun = new SunViewImpl(() => this.part("sun"));
  sky = new SkyViewImpl(() => this.part("sky").page);
  /** An exported game makes the scenes: the page has the camera and the light that the engine finds at each read. */
  m_HasGame;
  m_Entities = /* @__PURE__ */ new Map();
  /** How many handles the scene holds when it next forgets those of entities that are gone. */
  m_SweepAt = kFirstSweep;
  /** The camera and the light that the library made. In a game, the parts that the scene had at their last read. */
  m_Parts = /* @__PURE__ */ new Map();
  /** The entity that holds the wind of the last look. */
  m_Wind = kInvalidEntity;
  m_Background = null;
  m_AwaitingPicture = /* @__PURE__ */ new Set();
  /** The page has asked for a sound. */
  m_PlaysSounds = false;
  m_LibraryEntities = new LibraryEntities(this);
  /** The materials that the page made and did not dispose, by GUID. */
  m_Materials = /* @__PURE__ */ new Map();
  fileCopies = /* @__PURE__ */ new Map();
  constructor(host, hasGame) {
    this.host = host;
    this.bridge = host.bridge;
    this.loads = new FileLoads(host, this);
    this.terrain = new SceneTerrain(host, this);
    this.m_HasGame = hasGame;
    this.neededContent = new NeededContent(host);
  }
  /** Makes the camera and the light of `look`, which the empty world starts with, before the first frame. */
  createDefaultWorld(look) {
    this.setLook(look);
    const camera = this.create(kFirstCamera);
    const { engineId } = entityOf(camera);
    this.m_LibraryEntities.add(engineId, "scene.camera");
    camera.add(Camera);
    this.m_Parts.set("camera", this.entityFor(engineId));
    this.bridge.chooseCamera(engineId);
  }
  get canvas() {
    return this.host.canvas;
  }
  /** The camera that draws; while none does, the one of the library, and in a game the last one. */
  get camera() {
    return this.part("camera").page;
  }
  set camera(value) {
    const what = "scene.camera", { bridge } = this, camera = entityOf(value);
    if (!camera) throw invalidValue(what, "an entity with a Camera (to go back to the camera before, switch this one off: scene.camera.enabled = false)", value);
    requireOwner(camera, what, this);
    camera.assertAlive();
    bridge.contract.checkMayChange(what);
    if (!camera.page.has(Camera))
      throw new OpenEngineError("InvalidArgument", `${what}: entity ${camera.text} has no Camera. Give it one first: entity.set(Camera, {}).`);
    const above = switchedOffAbove(camera);
    if (above) throw new OpenEngineError("InvalidArgument", `${what}: entity ${above.text} above the camera is switched off. Switch it on first: enabled = true.`);
    this.requirePicture(camera, what);
    bridge.setEntityEnabled(camera.engineId, true);
    bridge.chooseCamera(camera.engineId);
  }
  /** Throws when the camera that draws keeps the picture: the engine takes the highest priority, and of equal ones the last choice. */
  requirePicture(camera, what) {
    const id = this.bridge.drawingCamera();
    if (id === kInvalidEntity) return;
    const drawing = this.entityFor(id), kept = drawing.page.get(Camera).priority, { priority } = camera.page.get(Camera);
    if (kept <= priority || switchedOffAbove(drawing)) return;
    const { name } = drawing.page;
    throw new OpenEngineError("InvalidArgument", `${what}: ${name ? `'${name}'` : `entity ${drawing.text}`} has the priority ${kept} and keeps the picture. Set it to ${priority}, as this one has: entity.set(Camera, { priority: ${priority} }).`);
  }
  get effects() {
    return this.part("effects").page;
  }
  get background() {
    return this.m_Background;
  }
  set background(color) {
    const what = "scene.background", channels = [0, 0, 0, 0];
    if (color !== null) readUnitColor(color, what, channels);
    const [r, g, b, a] = channels;
    this.bridge.check(this.bridge.abi.ge_scene_set_background(color === null ? 0 : 1, r, g, b, a), what);
    this.m_Background = color === null ? null : new ReadonlyColor(r, g, b, a);
  }
  part(name) {
    const part = this.findPart(name);
    if (!part) throw new OpenEngineError("CallOrder", `scene.${name}: the scene of the game has none now. ${kMissingPart[name]}`);
    return part;
  }
  /** The camera or a holder of the light; null while the scene of a game has none. */
  findPart(name) {
    const last = this.m_Parts.get(name) ?? null;
    if (!this.m_HasGame && name !== "camera") return last;
    const id = this.bridge.abi.ge_scene_entity(kEngineParts[name]);
    if (id === kInvalidEntity) return last && this.bridge.exists(last.engineId) ? last : null;
    const part = this.entityFor(id);
    if (this.m_HasGame) this.m_Parts.set(name, part);
    return part;
  }
  setLook(name) {
    const look = sceneLookValue(name, "scene.setLook");
    this.bridge.contract.checkNoQuery("scene.setLook");
    this.bridge.contract.check("scene.setLook");
    this.bridge.contract.checkMayChange("scene.setLook");
    for (const holder of this.lightHolders())
      if (holder !== kInvalidEntity) this.bridge.setEntityEnabled(holder, true);
    const ofThePage = this.entitiesOfTheLight();
    const light = this.bridge.applySceneLook(look);
    const effects = this.entityFor(light.volume).page;
    if (!effects.has(ShadowSettingsEffect)) effects.set(ShadowSettingsEffect, { maxShadowDistance: kAutomaticShadowDistance });
    this.m_Parts.set("sun", this.entityFor(light.sun)).set("sky", this.entityFor(light.sky)).set("effects", this.entityFor(light.volume));
    this.m_Wind = light.wind;
    if (!this.m_HasGame) this.sky.northHeading = kNorthHeading;
    for (const [index, holder] of [light.sun, light.sky, light.volume, light.wind].entries()) {
      if (!ofThePage.has(this.entityFor(holder).page)) this.m_LibraryEntities.add(holder, kLightPlaces[index]);
    }
  }
  /** Destroys what the page made or loaded, and ends the calls that would bring more of it. */
  clear() {
    const what = "scene.clear", { bridge } = this;
    bridge.contract.checkNoQuery(what);
    bridge.contract.check(what);
    bridge.contract.checkMayChange(what);
    this.loads.clear();
    this.terrain.clear();
    const camera = this.m_HasGame ? kInvalidEntity : this.m_Parts.get("camera").engineId;
    bridge.clearScene(this.m_HasGame ? [] : [camera, ...this.lightHolders()].filter((id) => id !== kInvalidEntity));
    this.forgetDestroyed();
    if (this.m_HasGame) return;
    bridge.setEntityEnabled(camera, true);
    bridge.chooseCamera(camera);
  }
  /** The sky writes the color of its sun in each frame, from the one that it keeps. So it gets what the page wrote. */
  lightWasWritten(id) {
    if (id !== this.findPart("sun")?.engineId) return;
    const sky = this.findPart("sky");
    if (sky && this.bridge.exists(sky.engineId) && sky.page.has(SkyEnvironment)) this.bridge.setSunTint(sky.engineId, this.bridge.sunColor(id));
  }
  /** The entities of the sun, the sky, the effects and the wind, as kLightPlaces names them. */
  lightHolders() {
    return [...kLightParts.map((name) => this.findPart(name)?.engineId ?? kInvalidEntity), this.m_Wind].map((id) => id !== kInvalidEntity && this.bridge.exists(id) ? id : kInvalidEntity);
  }
  /** The page's own entities that a look can give the light to; for what is missing it makes an entity of its own. */
  entitiesOfTheLight() {
    return new Set(kLightHolders.flatMap((component) => [...new QueryImpl(this, [component], [], true)]));
  }
  create(options = {}) {
    checkOptions(options, kCreateOptions, "scene.create", "{ mesh: 'Cube' }", kCreateInstead);
    const mesh = readMesh(options.mesh);
    const material = options.material === void 0 ? null : readMaterial(options.material, "scene.create: material", this, null);
    if (material && !mesh)
      throw new OpenEngineError("InvalidArgument", "scene.create: a material needs a mesh to cover: scene.create({ mesh: 'Cube', material }).");
    const place2 = readPlace(options, "scene.create", this);
    const { bridge } = this, { abi } = bridge;
    const id = abi.ge_entity_create();
    if (id === kInvalidEntity) throw bridge.failure("scene.create");
    const hasMesh = !mesh || bridge.setMesh(id, mesh, material && material.engineGuid);
    if (!hasMesh || place2.parent !== kInvalidEntity && abi.ge_entity_parent(id, place2.parent) !== kOk) {
      const error = hasMesh ? bridge.refusal("InvalidArgument", "scene.create", place2.parent) : bridge.failure("scene.create");
      abi.ge_entity_destroy(id);
      throw error;
    }
    const made = this.entityFor(id), entity = made.page;
    made.madeForPage = true;
    made.mesh = options.mesh ?? "";
    made.madeWith(material);
    applyPlace(entity, place2);
    return entity;
  }
  createMaterial(options = {}) {
    const material = MadeMaterial.create(this, options);
    this.m_Materials.set(guidText(material.engineGuid), material);
    return material.page;
  }
  playSound(entity, url, options) {
    this.m_PlaysSounds = true;
    return this.host.noted(playSound(this, entity, url, options));
  }
  /** The page has asked for a sound, and there is no output that plays it. */
  get missesSoundOutput() {
    return this.m_PlaysSounds && this.bridge.abi.ge_sound_has_output() === 0;
  }
  /** Whether the entity is the camera of the library. */
  isOwnCamera(id) {
    return !this.m_HasGame && this.m_Parts.get("camera")?.engineId === id;
  }
  get keptCamera() {
    return this.m_HasGame ? { id: this.bridge.drawingCamera(), is: "scene.camera, and the canvas renders from it" } : { id: this.m_Parts.get("camera")?.engineId ?? kInvalidEntity, is: "the scene's first camera, and it draws when no other one does" };
  }
  draws(id) {
    return this.bridge.drawingCamera() === id;
  }
  singleAt(entity) {
    for (const [name, id] of this.singles()) {
      const single = this.entityFor(id);
      for (let above = single; above; above = above.parent) if (above === entity) return { name, isBelow: single !== entity };
    }
    return null;
  }
  /** What a scene has one of, with the name that a page knows it by. */
  *singles() {
    for (const [index, id] of this.lightHolders().entries()) if (id !== kInvalidEntity) yield [kLightPlaces[index] ?? "the wind", id];
    const { standing } = this.terrain;
    if (standing) yield ["the terrain", standing.id];
    for (const sea of seasOf(this, true)) yield ["the sea", sea];
  }
  materialWith(guid) {
    return this.m_Materials.get(guid) ?? null;
  }
  forgetMaterial(material) {
    this.m_Materials.delete(guidText(material.engineGuid));
  }
  find(name) {
    this.bridge.contract.checkAlive("scene.find");
    return findBelow(this, kInvalidEntity, name, "scene.find");
  }
  findOfPage(root, name, call) {
    return this.m_LibraryEntities.findOfPage(root, name, call);
  }
  query(read, options = {}) {
    checkOptions(options, kQueryOptions, "scene.query", "{ write: [Transform] }", kQueryInstead);
    const { write = [], includeDisabled = false } = options;
    if (typeof includeDisabled !== "boolean") throw invalidValue("scene.query: includeDisabled", "true or false", includeDisabled);
    const reads = readComponents(read, "scene.query"), writes = readComponents(write, "scene.query: write");
    return new QueryImpl(this, reads, writes, includeDisabled, () => this.m_LibraryEntities.explainEmptyQuery([...reads, ...writes]));
  }
  heightAt(x, z) {
    this.bridge.contract.checkAlive("scene.heightAt");
    if (!Number.isFinite(x) || !Number.isFinite(z))
      throw invalidValue("scene.heightAt", "x and z in meters, such as scene.heightAt(10, -20)", [x, z]);
    g_Point3[0] = x;
    g_Point3[1] = 0;
    g_Point3[2] = z;
    return this.bridge.readGroundHeight(g_Point3, g_Height, "scene.heightAt") ? g_Height[0] : null;
  }
  windAt(point) {
    this.bridge.contract.checkAlive("scene.windAt");
    readPoint(point, "scene.windAt", g_Point3);
    return this.bridge.windAt(g_Point3, "scene.windAt");
  }
  /** True while the engine works on something that a promise or a material waits for. */
  get loading() {
    return this.loads.open.size > 0 || this.m_AwaitingPicture.size > 0 || this.terrain.open.length > 0;
  }
  /** How many promises of the page wait for a file or a terrain. */
  get openLoads() {
    return this.loads.open.size + this.terrain.open.length;
  }
  /** The loads whose file is not there yet, the oldest first. */
  get waitingLoads() {
    return this.loads.open;
  }
  /** Each thing that the scene does not show yet: a model that loads, a picture, a terrain, content that the engine asked for. */
  openFiles() {
    const open = /* @__PURE__ */ new Map();
    for (const load of this.loads.open) if (!load.isSound) open.set(load, load.call);
    for (const { pictureOnItsWay: picture } of this.m_AwaitingPicture) if (picture) open.set(picture, picture.what);
    for (const creation of this.terrain.open) open.set(creation, kCreateTerrain);
    for (const [name, request] of this.neededContent.awaited) open.set(request, packTitle(name));
    return open;
  }
  /** The bytes of all files of the scene so far: whether one of them still moves. */
  get arrivedBytes() {
    return this.loads.arrivedBytes + this.terrain.arrivedBytes + this.neededContent.arrivedBytes;
  }
  modelUrl(load) {
    return this.loads.urlOf(load);
  }
  awaitPicture(material) {
    this.m_AwaitingPicture.add(material);
    this.host.requestLoadPoll();
  }
  /** Checks once each picture that a material waits for, each load of a model, and the terrain that a call waits for. */
  pollLoads() {
    for (const material of this.m_AwaitingPicture) if (!material.pollPicture()) this.m_AwaitingPicture.delete(material);
    if (this.m_AwaitingPicture.size > 0) this.host.requestLoadPoll();
    this.loads.poll();
    this.terrain.poll();
  }
  /** Rejects every open load, ends its download and forgets the pictures: the engine was disposed, or it failed. */
  abandonLoads() {
    this.m_AwaitingPicture.clear();
    this.loads.abandon();
    this.terrain.abandon();
    this.neededContent.abandon();
  }
  entityFor(id) {
    let entity = this.m_Entities.get(id);
    if (!entity) {
      if (this.m_Entities.size >= this.m_SweepAt) this.forgetDestroyed();
      entity = new EntityImpl(this, id);
      this.m_Entities.set(id, entity);
    }
    return entity;
  }
  fileOf(id) {
    return this.m_Entities.get(id)?.file ?? "";
  }
  /** The page made, loaded or copied the entity itself. It makes no handle. */
  isMadeForPage(id) {
    return this.m_Entities.get(id)?.madeForPage ?? false;
  }
  forget(id) {
    this.m_Entities.get(id)?.end();
    this.m_Entities.delete(id);
  }
  /** Lets go of the entities that went with their parent, and of what the page kept in their data. */
  forgetDestroyed() {
    for (const id of this.m_Entities.keys()) {
      if (!this.bridge.exists(id)) this.forget(id);
    }
    this.m_SweepAt = Math.max(kFirstSweep, 2 * this.m_Entities.size);
  }
  get input() {
    return this.host.input;
  }
  onEnd(callback) {
    return this.host.onEnd(callback);
  }
  onControlFrame(callback) {
    return this.host.onControlFrame(callback);
  }
  logWarning(message) {
    this.host.logWarning(message);
  }
};
function readMesh(mesh) {
  if (mesh === void 0) return null;
  if (entityOf(mesh))
    throw new OpenEngineError("InvalidArgument", "scene.create: mesh takes the name of a built-in mesh. To have an entity again, copy it: part.clone({ position: [2, 0, 0] }).");
  return readWord(mesh, kMeshNames, "scene.create: mesh");
}
function readComponents(list, call) {
  if (!Array.isArray(list)) throw invalidValue(call, "a list of components, such as [Light]", list);
  return list.map((component) => requireComponent(component, call));
}
function switchedOffAbove(entity) {
  for (let above = entity.parent; above; above = above.parent) if (!entity.bridge.entityEnabled(above.engineId)) return above;
  return null;
}

// src/screenshots.ts
var kScreenshot = "engine.screenshot";
var kOptions = { type: true, quality: true };
var kSize = "The picture has the size of the drawing buffer of the canvas.";
var kInstead3 = { format: "Use 'type'.", mimeType: "Use 'type'.", width: kSize, height: kSize, scale: kSize };
var kTypes = ["image/png", "image/jpeg", "image/webp"];
var Screenshots = class {
  m_Open = [];
  get isWaiting() {
    return this.m_Open.length > 0;
  }
  /** The picture of the first frame that `read` gets with all of the scene in it, `files` too. */
  next(options, files) {
    checkOptions(options, kOptions, kScreenshot, "{ type: 'image/jpeg' }", kInstead3);
    const { type = "image/png", quality } = options;
    if (!kTypes.includes(type)) throw invalidValue(`${kScreenshot}: type`, "'image/png', 'image/jpeg' or 'image/webp'", type);
    if (quality !== void 0) {
      if (type === "image/png") {
        throw new OpenEngineError("InvalidArgument", `${kScreenshot}: a PNG has no quality, because it keeps each pixel. Give the type 'image/jpeg' or 'image/webp' with it.`);
      }
      if (typeof quality !== "number" || !(quality >= 0 && quality <= 1)) throw invalidValue(`${kScreenshot}: quality`, "a number from 0 to 1", quality);
    }
    return new Promise((resolve, reject) => {
      this.m_Open.push({ files, frames: new WholeFrames(), type, quality, resolve, reject });
    });
  }
  /** Reads the frame that `canvas` got in this task, for each open call that waited long enough. `openFiles` are still on their way. */
  read(canvas, picture, openFiles) {
    const ready = this.m_Open.filter(({ frames, files }) => frames.count([...files.keys()].some((file) => openFiles.has(file)) ? "open" : picture));
    this.m_Open = this.m_Open.filter((shot) => !ready.includes(shot));
    for (const { type, quality, resolve, reject } of ready) {
      const refuse = () => reject(new OpenEngineError("Engine", `${kScreenshot}: the browser could not write a picture of ${canvas.width} x ${canvas.height} pixels as ${type}.`));
      try {
        canvas.toBlob((picture2) => {
          if (picture2) resolve(picture2);
          else refuse();
        }, type, quality);
      } catch {
        refuse();
      }
    }
  }
  /** No picture comes for the open calls. */
  end(error) {
    for (const { reject } of this.m_Open) reject(error);
    this.m_Open = [];
  }
};

// src/running-engine.ts
var kHiddenTickMs = 33;
var kPictureReminderMs = 3e3;
var kPageDrawingBufferPixels = { phone: 65e4, computer: 4e6 };
var kGameDrawingBufferPixels = { phone: 1e6, computer: Number.POSITIVE_INFINITY };
var kLongestStep = 0.25;
var kMostFrameErrors = 10;
var kKeepsNoSaves = "Saves: none are kept, because the page gave saves: false.";
var kResize = "the resize of the canvas";
var callbacksOf = (call) => ({ call, list: [], saidNoWait: false });
function subscribe(callbacks, callback) {
  const subscription = { callback };
  callbacks.list = [...callbacks.list, subscription];
  return () => {
    subscription.callback = null;
    callbacks.list = callbacks.list.filter((each) => each !== subscription);
  };
}
var EngineImpl = class {
  bridge;
  /** The object that the page has for the engine. */
  page = new PageEngine(this);
  scene;
  m_Host;
  m_Log;
  m_Canvas;
  m_Claim;
  m_Signal;
  m_OnError;
  m_HasGame;
  m_MaxDrawingBufferPixels;
  m_LeastPixelRatio;
  m_PageCallbacks = callbacksOf("engine.onFrame");
  /** The controls of the library: they run after every callback of the page, so the picture has what the page wrote in this frame. */
  m_ControlCallbacks = callbacksOf("onControlFrame");
  /** They run inside the engine's tick, after its systems: the page reads the scene there as the picture will show it. */
  m_PictureCallbacks = callbacksOf("engine.onBeforeRender");
  m_Screenshots = new Screenshots();
  m_ReadyWaits = new ReadyWaits((message) => this.logWarning(message));
  m_Errors = new ErrorLog();
  /** The errors of the callbacks of each frame that the console has. */
  m_FrameErrorTexts = /* @__PURE__ */ new Set();
  m_SaidThatErrorsRepeat = false;
  m_FramesDrawn = 0;
  /** The seconds since the last frame while the engine's tick runs; null outside it. */
  m_TickRealDt = null;
  /** The keys and the mouse; null until somebody asks for them, and until then a frame makes no call for them. */
  m_Input = null;
  /** The callbacks of a frame run: the engine's tick, which takes the input of the frame, is still to come. */
  m_BeforeTick = false;
  /** The page called run(), and stop() did not follow. */
  m_Running = false;
  /** The canvas measures more than 0 CSS pixels on both axes. */
  m_CanvasShown = false;
  m_LastFrameMs = null;
  m_PendingFrame = null;
  /** A frame in no time for what the page waits for, because no frame of the page ticks. */
  m_PendingPoll = null;
  m_PictureReminder = null;
  /** The console has said that the canvas has no size. */
  m_SizeReminded = false;
  m_AtEnd = /* @__PURE__ */ new Set();
  m_Disposal = null;
  constructor(bridge, host, log, options, claim) {
    this.bridge = bridge;
    this.m_Host = host;
    this.m_Log = log;
    this.m_Canvas = options.canvas;
    this.m_Claim = claim;
    this.m_Signal = options.signal;
    this.m_OnError = options.onError;
    this.m_HasGame = options.project !== void 0;
    const defaults = this.m_HasGame ? kGameDrawingBufferPixels : kPageDrawingBufferPixels;
    this.m_MaxDrawingBufferPixels = options.maxDrawingBufferPixels ?? (bridge.abi.ge_is_phone_or_tablet() ? defaults.phone : defaults.computer);
    this.m_LeastPixelRatio = options.maxDrawingBufferPixels === void 0 ? 1 : 0;
    this.scene = new SceneImpl(this, this.m_HasGame);
    bridge.abi.onBeforeRender(() => this.beforeRender());
  }
  get canvas() {
    return this.m_Canvas;
  }
  /** Whether the browser keeps the saves of the game, also after the end of the engine; null without a game. */
  get savesState() {
    return this.m_HasGame ? this.bridge.saves?.state ?? "Off" : null;
  }
  get input() {
    this.bridge.contract.checkAlive("engine.input");
    return this.m_Input ??= new InputFrame(this, this.m_BeforeTick);
  }
  logWarning(message) {
    this.m_Log.warning(message);
  }
  logError(message) {
    this.m_Log.error(message);
  }
  pageOrigin() {
    return this.m_Host.pageOrigin();
  }
  resolveUrl(url, what, expected) {
    const address = addressText(url);
    if (address !== null) {
      try {
        return this.m_Host.resolveUrl(address);
      } catch {
      }
    }
    throw invalidValue(what, expected, url);
  }
  reportError(error) {
    if (typeof error === "object" && error !== null) this.m_Errors.note(error);
    this.m_Host.reportError(error);
  }
  /** `promise` as the page gets it: when it rejects, engine.describe names the error. */
  noted(promise) {
    return promise.catch((error) => {
      this.m_Errors.note(error);
      throw error;
    });
  }
  describe() {
    return describe({
      errors: this.m_Errors,
      framesDrawn: this.m_FramesDrawn,
      running: this.m_Running,
      saves: this.m_HasGame ? this.bridge.saves?.describe() ?? kKeepsNoSaves : null,
      // The size of this moment: the browser reports a new one only at the end of the frame.
      elementOver: this.m_Canvas.isConnected && this.m_Canvas.clientWidth > 0 && this.m_Canvas.clientHeight > 0 ? this.m_Host.elementOver(this.m_Canvas) : null
    }, this.scene);
  }
  after(delayMs, callback) {
    const timer = this.m_Host.setTimeout(callback, delayMs);
    return () => this.m_Host.clearTimeout(timer);
  }
  /** Sizes the drawing buffer, then follows the canvas's size, the tab's visibility and the page's signal. */
  attach() {
    void this.bridge.abi.stopped.then((reason) => this.fail(this.bridge.contract.recordStop(reason), "its background work"));
    this.resize();
    if (!this.m_CanvasShown) this.m_Claim.restoreSize();
    this.m_AtEnd.add(this.m_Host.observeResize(this.m_Canvas, () => this.followCanvas()));
    this.m_AtEnd.add(this.m_Host.onVisibilityChange(() => this.updateFrames()));
    this.m_AtEnd.add(this.m_Host.onUncaughtError((error) => this.m_Errors.note(error)));
    if (this.m_Signal) {
      const end = () => {
        this.dispose().catch((error) => this.m_Host.reportError(error));
      };
      this.m_Signal.addEventListener("abort", end);
      this.m_AtEnd.add(() => this.m_Signal?.removeEventListener("abort", end));
    }
    this.armPictureReminder();
  }
  run() {
    this.bridge.contract.checkRuns("engine.run");
    if (this.m_Running) return;
    this.m_Running = true;
    this.cancelPictureReminder();
    if (!this.m_CanvasShown && !this.m_SizeReminded) this.armPictureReminder();
    this.updateFrames();
  }
  stop() {
    this.bridge.contract.checkAlive("engine.stop");
    if (!this.m_Running) return;
    this.m_Running = false;
    this.cancelPictureReminder();
    this.updateFrames();
  }
  onFrame(callback) {
    return this.subscribePage(this.m_PageCallbacks, callback, "(dt) => { ... }");
  }
  onBeforeRender(callback) {
    return this.subscribePage(this.m_PictureCallbacks, callback, "() => { ... }");
  }
  async screenshot(options = {}) {
    this.bridge.contract.checkRuns(kScreenshot);
    const picture = this.m_Screenshots.next(options, this.scene.openFiles());
    this.endScreenshotsWithoutFrame();
    return picture;
  }
  async whenReady() {
    this.bridge.contract.checkRuns(kWhenReady);
    const ready = this.m_ReadyWaits.next(!this.gameHasShownPicture());
    this.requestLoadPoll();
    return ready;
  }
  gameHasShownPicture() {
    const answer = this.bridge.abi.ge_game_has_shown_picture();
    if (answer < 0) throw this.bridge.failure(kWhenReady);
    return answer === 1;
  }
  /** Gives the frame that this task drew to each call that waits for the scene to be whole in one. */
  readPicture(timeMs) {
    if (!this.m_Screenshots.isWaiting && !this.m_ReadyWaits.isWaiting) return;
    const { bridge, scene } = this, whole = bridge.abi.ge_frame_is_whole(), openFiles = scene.openFiles();
    const heldBy = whole < 0 ? bridge.readString(bridge.abi.ge_last_error()) : null;
    const picture = whole === 1 ? "whole" : whole === kLightOnItsWay ? "unlit" : "open";
    if (this.m_ReadyWaits.isWaiting) this.m_ReadyWaits.read({ timeMs, picture, gameHasShown: this.gameHasShownPicture(), heldBy, openFiles, arrivedBytes: scene.arrivedBytes });
    if (!this.m_Screenshots.isWaiting) return;
    if (heldBy === null) return this.m_Screenshots.read(this.m_Canvas, scene.neededContent.awaited.size === 0 ? picture : "open", openFiles);
    this.m_Screenshots.end(new OpenEngineError("Engine", `${kScreenshot} failed: ${heldBy} None of it went on for 10 seconds. On a slow GPU it can still end, and then a new call of engine.screenshot() gives the picture.`));
  }
  /** No open screenshot waits for a frame that nothing asks for. */
  endScreenshotsWithoutFrame() {
    if (this.ticking) return;
    const reason = this.m_Running ? `the canvas measures ${this.m_Canvas.clientWidth} x ${this.m_Canvas.clientHeight} CSS pixels. Show it first.` : "the engine does not run. Call engine.run() first, and engine.stop() after the picture.";
    this.m_Screenshots.end(new OpenEngineError("CallOrder", `${kScreenshot} waits for a frame that shows all of the scene, and none comes: ${reason}`));
  }
  subscribePage(callbacks, callback, example) {
    this.bridge.contract.checkAlive(callbacks.call);
    if (typeof callback !== "function") throw invalidValue(callbacks.call, `a function, such as ${example}`, callback);
    return subscribe(callbacks, callback);
  }
  onControlFrame(callback) {
    return subscribe(this.m_ControlCallbacks, callback);
  }
  onEnd(callback) {
    this.m_AtEnd.add(callback);
    return () => this.m_AtEnd.delete(callback);
  }
  /**
   * Sizes the drawing buffer to the canvas's CSS size times the pixel ratio, which is lowered to the pixel cap.
   * A canvas without a size keeps its buffer, and the frames stop until it has one.
   */
  resize() {
    const width = this.m_Canvas.clientWidth;
    const height = this.m_Canvas.clientHeight;
    const shown2 = width > 0 && height > 0;
    if (shown2) {
      const fitting = Math.sqrt(this.m_MaxDrawingBufferPixels / (width * height));
      const ratio = Math.min(this.m_Host.devicePixelRatio(), Math.max(fitting, this.m_LeastPixelRatio));
      this.bridge.check(this.bridge.abi.ge_resize(width, height, ratio), kResize);
    }
    if (shown2 === this.m_CanvasShown) return;
    this.m_CanvasShown = shown2;
    this.updateFrames();
  }
  dispose() {
    this.m_Disposal ??= this.shutDown();
    return this.m_Disposal;
  }
  requestLoadPoll() {
    const { contract } = this.bridge;
    if (this.ticking || this.m_PendingPoll || contract.disposed || contract.failure || !(this.scene.loading || this.m_ReadyWaits.isWaiting)) return;
    this.m_PendingPoll = this.scheduleCallback((timeMs) => this.idlePoll(timeMs));
  }
  /**
   * One frame: its input, the page's callbacks, the controls, the engine's tick with beforeRender in it, then the poll of the loads.
   * A callback that throws is reported and the frame goes on; one that stops or disposes
   * the engine ends the frame before the tick. A tick that fails ends the frames for good.
   */
  frame(timeMs) {
    this.m_PendingFrame = null;
    if (!this.ticking) return;
    this.m_PendingFrame = this.scheduleCallback((t) => this.frame(t));
    const lastMs = this.m_LastFrameMs ?? timeMs, nowMs = Math.max(timeMs, lastMs);
    let realDt = (nowMs - lastMs) / 1e3;
    this.m_LastFrameMs = nowMs;
    if (!this.takeInput()) return;
    this.m_BeforeTick = true;
    const goesOn = this.runCallbacks(this.m_PageCallbacks, realDt) && this.runCallbacks(this.m_ControlCallbacks, realDt);
    this.m_BeforeTick = false;
    if (!goesOn) return;
    if (this.m_LastFrameMs === null) {
      this.m_LastFrameMs = nowMs;
      realDt = 0;
    }
    this.m_TickRealDt = realDt;
    const drew = this.runFrame("engine.run", () => this.bridge.abi.ge_tick());
    this.m_TickRealDt = null;
    if (!drew) return;
    ++this.m_FramesDrawn;
    this.readPicture(timeMs);
    this.scene.pollLoads();
  }
  /** Gives the page the input of this frame, when it asks for input; false when the engine failed. */
  takeInput() {
    const input = this.m_Input;
    return input === null || this.step("engine.input", () => {
      input.take();
      return kOk;
    });
  }
  /** The module calls this in each ge_tick, between the systems of the world and the picture. */
  beforeRender() {
    if (this.m_TickRealDt === null || this.m_PictureCallbacks.list.length === 0) return;
    const { contract } = this.bridge;
    contract.markWorldChanged();
    contract.pictureIsNext = true;
    this.runCallbacks(this.m_PictureCallbacks, this.m_TickRealDt);
    contract.pictureIsNext = false;
  }
  /** Runs the callbacks; false when one of them stopped or disposed the engine. */
  runCallbacks(callbacks, realDt) {
    const dt = Math.min(realDt, kLongestStep);
    for (const { callback } of callbacks.list) {
      try {
        const answer = callback?.(dt, realDt);
        if (isPromise(answer)) this.sayNoWait(callbacks);
      } catch (error) {
        this.reportFrameError(error);
      }
      if (!this.ticking) return false;
    }
    return true;
  }
  /** A page can want an async callback, so it is no error: the console says once what it does. */
  sayNoWait(callbacks) {
    if (callbacks.saidNoWait) return;
    callbacks.saidNoWait = true;
    this.logWarning(`${callbacks.call} does not wait for a promise: after an await the code runs outside the frame. Load before engine.run(), or start the work without await.`);
  }
  /** The console gets each text once, and engine.describe counts them: one mistake of the page comes 60 times in a second. */
  reportFrameError(error) {
    const text = textOf(error);
    if (!this.m_FrameErrorTexts.has(text) && this.m_FrameErrorTexts.size < kMostFrameErrors) {
      this.m_FrameErrorTexts.add(text);
      this.reportError(error);
      if (this.m_FrameErrorTexts.size === kMostFrameErrors)
        this.logError(`These were ${kMostFrameErrors} different errors of the callbacks of a frame. The console gets no other one; engine.describe() has the newest.`);
      return;
    }
    this.m_Errors.count(text);
    if (this.m_SaidThatErrorsRepeat || !this.m_FrameErrorTexts.has(text)) return;
    this.m_SaidThatErrorsRepeat = true;
    this.logError("A callback of engine.onFrame or engine.onBeforeRender throws again and again. The console has each error once; engine.describe() counts them.");
  }
  get ticking() {
    return this.m_Running && this.m_CanvasShown;
  }
  async shutDown() {
    const { contract } = this.bridge;
    this.m_Claim.ending = true;
    this.m_Running = false;
    this.cancelPictureReminder();
    contract.markDisposed(this.m_Signal?.aborted ? this.m_Signal : void 0);
    this.cancelCallbacks();
    for (const end of [...this.m_AtEnd]) end();
    this.m_AtEnd.clear();
    this.abandonWaits();
    if (this.m_TickRealDt !== null) await Promise.resolve();
    try {
      this.bridge.shutdown();
    } finally {
      this.m_Claim.end();
      await this.bridge.saves?.finish();
    }
  }
  /** What the page still waits for ends with the error of the engine's end. */
  abandonWaits() {
    this.scene.abandonLoads();
    this.m_Screenshots.end(this.bridge.contract.interruption(kScreenshot));
    this.m_ReadyWaits.end(this.bridge.contract.interruption(kWhenReady));
  }
  /** What the page waits for goes on while it runs no frames: a frame of the engine in no time, without the page's callbacks. */
  idlePoll(timeMs) {
    this.m_PendingPoll = null;
    if (this.ticking || !this.runFrame("a load", () => this.bridge.abi.ge_update_world(this.m_ReadyWaits.isWaiting ? 1 : 0))) return;
    this.readPicture(timeMs);
    this.scene.pollLoads();
    if (this.m_ReadyWaits.isWaiting) this.requestLoadPoll();
  }
  /** Runs a frame of the engine, which takes up all that the page changed. */
  runFrame(call, run) {
    if (!this.step(call, run)) return false;
    this.bridge.contract.changedSinceFrame = false;
    return true;
  }
  /** Runs an engine call that no call of the page made; its failure ends the engine's frames. */
  step(call, run) {
    try {
      this.bridge.checkFrame(run(), call);
      return true;
    } catch (error) {
      this.fail(error, call);
      return false;
    }
  }
  followCanvas() {
    try {
      this.resize();
    } catch (error) {
      this.fail(error, kResize);
    }
  }
  /** Ends the frames, the sound and the loads for good, and tells the page why, once. */
  fail(error, call) {
    const { contract } = this.bridge;
    if (contract.failure || contract.disposed) return;
    this.m_Running = false;
    this.cancelPictureReminder();
    this.cancelCallbacks();
    if (contract.awaitsReason) return;
    const failure = asEngineError(error, call);
    contract.failure = failure;
    this.bridge.abi.silence();
    this.m_Errors.note(failure);
    this.abandonWaits();
    if (failure.code === "GameEnded") this.m_Log.info(failure.message);
    else this.logError(failure.message);
    const onError = this.m_OnError;
    try {
      onError?.(failure);
    } catch (thrown) {
      this.reportError(thrown);
    }
  }
  /** Says why nothing draws, unless a picture comes or the page still waits for a part of it before it calls run(). */
  armPictureReminder() {
    this.m_PictureReminder = this.m_Host.setTimeout(() => {
      this.m_PictureReminder = null;
      if (this.ticking) return;
      if (this.m_Running) {
        this.m_SizeReminded = true;
        this.logWarning(`the canvas shows no picture, because it measures ${this.m_Canvas.clientWidth} x ${this.m_Canvas.clientHeight} CSS pixels. A height in percent needs a parent that has a height: give the canvas its own in CSS, such as height: 100vh. The frames start when the canvas has a size.`);
        return;
      }
      if (this.scene.openLoads > 0 || this.m_ReadyWaits.isWaiting) {
        this.armPictureReminder();
        return;
      }
      this.logWarning("the canvas shows no picture, because the page did not call engine.run(). Call it once after Engine.create.");
    }, kPictureReminderMs);
  }
  cancelPictureReminder() {
    if (this.m_PictureReminder !== null) this.m_Host.clearTimeout(this.m_PictureReminder);
    this.m_PictureReminder = null;
  }
  /** Animation frames while the tab is visible, the hidden-tab timer otherwise. */
  scheduleCallback(callback) {
    if (this.m_Host.isHidden()) {
      return { kind: "timer", handle: this.m_Host.setTimeout(() => callback(this.m_Host.nowMs()), kHiddenTickMs) };
    }
    return { kind: "raf", handle: this.m_Host.requestAnimationFrame(callback) };
  }
  /** Starts, moves or stops the scheduled callback after a change of what frames need. */
  updateFrames() {
    this.cancelCallbacks();
    if (this.ticking) {
      this.m_PendingFrame = this.scheduleCallback((timeMs) => this.frame(timeMs));
      return;
    }
    this.rest();
    this.endScreenshotsWithoutFrame();
    this.requestLoadPoll();
  }
  /** Tells the engine that its frames ended, when one ran since it heard so: ge_create ends at rest. */
  rest() {
    if (this.m_LastFrameMs === null) return;
    this.m_LastFrameMs = null;
    this.step("engine.stop", () => this.bridge.abi.ge_rest());
  }
  cancelCallbacks() {
    for (const pending of [this.m_PendingFrame, this.m_PendingPoll]) {
      if (pending?.kind === "raf") this.m_Host.cancelAnimationFrame(pending.handle);
      else if (pending) this.m_Host.clearTimeout(pending.handle);
    }
    this.m_PendingFrame = null;
    this.m_PendingPoll = null;
  }
};

// src/saved-files.ts
var kLongestWaitMs = 1e4;
var kLastTurnMs = 500;
var kNoAnswer2 = "it gave no answer for 10 seconds";
var kMostOpenWrites = 4;
var kManyBytes = 50 * 1024 * 1024;
var PageWrites = class {
  count = 0;
  /** The number of the newest write of each path. */
  newest = /* @__PURE__ */ new Map();
};
var g_Writes = /* @__PURE__ */ new Map();
function answered(host, work) {
  return new Promise((resolve, reject) => {
    let timer = host.setTimeout(() => {
      timer = host.setTimeout(() => reject(new Error(kNoAnswer2)), kLastTurnMs);
    }, kLongestWaitMs);
    work.then(resolve, reject).finally(() => host.clearTimeout(timer));
  });
}
function nameOf2(error) {
  return error instanceof Error ? error.name : "";
}
function wordsOf(error) {
  const text = error instanceof Error && error.message === kNoAnswer2 ? kNoAnswer2 : String(error ?? "it gave no reason");
  return text.replace(/\.$/, "");
}
var SavedFiles = class {
  m_Host;
  m_Log;
  m_Database;
  m_PageWrites;
  /** What the page called the saves, beside the game; undefined for the game's own. */
  m_Name;
  m_FirstRead;
  m_Connection = null;
  /** The page's writes to the database when the engine read it. */
  m_WritesAtRead = 0;
  m_Folder = null;
  /** Nothing more is asked of the browser: a database that opens now closes again. */
  m_IsOver = false;
  /** The browser keeps nothing for this page, so there are no earlier saves. */
  m_IsRefused = false;
  m_State = "Kept";
  /** Why the browser does not keep the saves, as the end of a sentence. */
  m_Reason = "";
  /** The size of each file that the browser has. */
  m_Sizes = /* @__PURE__ */ new Map();
  /** The paths whose last write the browser refused. */
  m_Failed = /* @__PURE__ */ new Set();
  m_LastWriteMs = null;
  m_OpenWrites = 0;
  m_ToldSize = false;
  m_EndHearing = null;
  m_AtRest = null;
  /** Begins to read the saves of the game `gameId`, apart for each `name` that a page gives. */
  constructor(host, log, gameId, name) {
    this.m_Host = host;
    this.m_Log = log;
    this.m_Database = `OpenEngine saves ${gameId}${name === void 0 ? "" : ` ${name}`}`;
    this.m_PageWrites = g_Writes.get(this.m_Database) ?? new PageWrites();
    g_Writes.set(this.m_Database, this.m_PageWrites);
    this.m_Name = name;
    this.m_FirstRead = answered(host, this.openAndRead());
    this.m_FirstRead.catch(() => void 0);
  }
  get state() {
    return this.m_State;
  }
  /** The saves for the start of the game: none when the browser refuses to keep any. */
  async atStart() {
    let files = [], isUnreadable = false;
    try {
      files = await this.m_FirstRead;
      if (this.m_PageWrites.count !== this.m_WritesAtRead) files = await answered(this.m_Host, this.read(this.m_Connection));
    } catch (error) {
      this.close();
      isUnreadable = !this.m_IsRefused;
      this.m_Reason = wordsOf(error);
      this.setState("Refused");
      const effect = this.m_IsRefused ? "The game runs, and its saves end with the page. Browsers do this when cookies are blocked, and in some frames of another site." : "The game runs without saves: its save calls fail, so that they do not replace the saves that can be there. Load the page again.";
      this.m_Log.warning(`the browser does not keep the saves of this game: ${this.m_Reason}. ${effect} engine.savesState is 'Refused', so that your page can tell the player.`);
    }
    for (const { path, bytes } of files) if (bytes) this.m_Sizes.set(path, bytes.byteLength);
    return {
      files,
      isUnreadable,
      attach: (folder) => {
        this.m_Folder = folder;
        folder.setKept(this.m_State === "Kept");
        this.m_EndHearing = this.m_Host.onPageHide(() => this.write(true));
      },
      onChange: () => this.write(false)
    };
  }
  /** Writes what the end of the game changed. The module still answers, and the browser has the write when the call returns. */
  takeLast() {
    this.write(true);
    this.releaseFolder();
  }
  /** Resolves with the browser's answer to the last write, or without it after a time. It never rejects: the engine is gone. */
  async finish() {
    try {
      if (this.m_OpenWrites > 0) await answered(this.m_Host, new Promise((resolve) => {
        this.m_AtRest = resolve;
      }));
    } catch {
      this.m_Log.warning("the browser did not say in 10 seconds whether it has the last save of the game. engine.dispose() waits no longer.");
    }
    this.close();
  }
  /** The saves in one sentence, for engine.describe. */
  describe() {
    if (this.m_State === "Refused") return this.m_Connection ? `Saves: the browser did not take the last write: ${this.m_Reason}. The files before it are whole.` : `Saves: none are kept by the browser: ${this.m_Reason}.`;
    if (this.m_State === "Full") return "Saves: the last write found no room. The files before it are whole.";
    const under = this.m_Name === void 0 ? "" : ` under '${this.m_Name}'`;
    if (this.m_Sizes.size === 0) return `Saves: no files yet${under}. The browser keeps them.`;
    const last = this.m_LastWriteMs === null ? "" : ` The last write was ${Math.round((this.m_Host.nowMs() - this.m_LastWriteMs) / 1e3)} s ago.`;
    return `Saves: ${count(this.m_Sizes.size, "file")}, ${byteSize(this.keptBytes())}, kept in this browser${under}.${last}`;
  }
  keptBytes() {
    let bytes = 0;
    for (const each of this.m_Sizes.values()) bytes += each;
    return bytes;
  }
  async openAndRead() {
    const connection = await this.m_Host.openSaveDatabase(this.m_Database).catch((error) => {
      this.m_IsRefused = this.m_Host.isStorageBlocked();
      throw error;
    });
    this.m_Connection = connection;
    if (this.m_IsOver) this.close();
    return this.m_IsOver ? [] : this.read(connection);
  }
  read(connection) {
    this.m_WritesAtRead = this.m_PageWrites.count;
    return connection.read();
  }
  /** Without the folder nothing here holds the module's memory. */
  releaseFolder() {
    this.m_Folder = null;
    this.m_EndHearing?.();
    this.m_EndHearing = null;
  }
  close() {
    this.m_IsOver = true;
    this.releaseFolder();
    this.m_Connection?.close();
    this.m_Connection = null;
  }
  /** Gives the browser what changed in the folder. With `isLast` it waits for no write before it, and it tries again what failed. */
  write(isLast) {
    const connection = this.m_Connection, folder = this.m_Folder;
    if (!connection || !folder || !isLast && this.m_OpenWrites >= kMostOpenWrites) return;
    const changed = folder.takeChanged();
    if (changed.length === 0 && !isLast) return;
    const again = [...this.m_Failed].filter((path) => !changed.includes(path));
    void this.send(connection, this.changesOf(folder, changed));
    for (const path of again) void this.send(connection, this.changesOf(folder, [path]));
  }
  /** What `paths` have in the folder now: nothing for a file that the game writes. */
  changesOf(folder, paths) {
    return paths.flatMap((path) => {
      try {
        const file = folder.read(path);
        return file === void 0 ? [] : [{ path, file }];
      } catch (error) {
        this.noteFailed(path, error);
        return [];
      }
    });
  }
  async send(connection, changes) {
    if (changes.length === 0) return;
    ++this.m_OpenWrites;
    const isKept = this.tryWrite(connection, changes), number2 = this.m_PageWrites.count;
    if (!await isKept && changes.length > 1) {
      for (const change of [...changes.filter(({ file }) => !file), ...changes.filter(({ file }) => file)])
        if (this.m_PageWrites.newest.get(change.path) === number2) await this.tryWrite(connection, [change]);
    }
    if (--this.m_OpenWrites === 0) this.m_AtRest?.();
    this.write(false);
  }
  /** False when the browser refused `changes`: it then has none of them. A single change that it refuses counts as failed. */
  async tryWrite(connection, changes) {
    const number2 = ++this.m_PageWrites.count;
    for (const { path } of changes) this.m_PageWrites.newest.set(path, number2);
    try {
      await connection.write(changes);
    } catch (error) {
      if (changes.length === 1) this.noteFailed(changes[0].path, error);
      return false;
    }
    for (const change of changes) this.noteKept(change);
    this.m_LastWriteMs = this.m_Host.nowMs();
    if (this.m_Failed.size === 0) this.noteWhole();
    this.tellSize();
    return true;
  }
  noteKept({ path, file }) {
    this.m_Failed.delete(path);
    if (file) {
      if (file.bytes) this.m_Sizes.set(path, file.bytes.byteLength);
      return;
    }
    for (const each of this.m_Sizes.keys()) if (each === path || each.startsWith(`${path}/`)) this.m_Sizes.delete(each);
  }
  setState(state) {
    this.m_State = state;
    this.m_Folder?.setKept(state === "Kept");
  }
  noteWhole() {
    if (this.m_State === "Kept") return;
    this.setState("Kept");
    this.m_Log.info("the browser keeps the saves of the game again.");
  }
  noteFailed(path, error) {
    this.m_Failed.add(path);
    this.m_Reason = wordsOf(error);
    const state = nameOf2(error) === "QuotaExceededError" ? "Full" : "Refused";
    if (this.m_State === state) return;
    this.setState(state);
    const [what, fix] = state === "Full" ? [`has no room for the saved file '${path}'`, "Room comes from other data of this site, or from the disk. "] : [`did not take the saved file '${path}': ${this.m_Reason}`, ""];
    this.m_Log.warning(`the browser ${what}. The files before it are whole, and the next save tries again. ${fix}engine.savesState is '${state}', so that your page can tell the player.`);
  }
  tellSize() {
    const bytes = this.keptBytes();
    if (this.m_ToldSize || bytes <= kManyBytes) return;
    this.m_ToldSize = true;
    const [path, largest] = [...this.m_Sizes].reduce((a, b) => b[1] > a[1] ? b : a);
    this.m_Log.warning(`the saves of the game have ${byteSize(bytes)}, and a page holds all of them in its memory. The largest file is '${path}' with ${byteSize(largest)}. Keep fewer slots, or write less into each one: a phone can end a page that takes too much.`);
  }
};

// src/support.ts
var kRequiredFeature = "indirect-first-instance";
var kRequiredTextures = 44;
function supportProblem(code, message) {
  return new OpenEngineError(code, message);
}
function findPageProblem(host, call) {
  if (host.hasDocument()) return null;
  return supportProblem(
    "CallOrder",
    `${call} runs in a browser page, and this code runs where there is no document: a server that renders the page, or a worker. Call it once the page shows its canvas: in useEffect (React), onMounted (Vue) or onMount (Svelte).`
  );
}
async function findSupportProblem(host) {
  if (!host.hasWebGPU()) {
    return supportProblem("NoWebGPU", host.isSecureContext() ? "This browser cannot show 3D with WebGPU. Open the page in a current Chrome or Edge on a computer." : `The engine cannot draw here because a browser gives WebGPU only to a page from https or localhost, and this page is from ${host.pageOrigin()}: serve it over https, or open it as http://localhost.`);
  }
  const adapter = await host.requestAdapter();
  if (!adapter) {
    return supportProblem(
      "UnsupportedGpu",
      "The engine cannot draw here because the browser found no GPU for WebGPU (a machine or a container without a GPU, a blocked driver, or hardware acceleration that is off): turn on hardware acceleration in the browser's settings, update the graphics driver, or open the page on a computer with a GPU."
    );
  }
  if (!adapter.features.has(kRequiredFeature)) {
    return supportProblem(
      "UnsupportedGpu",
      `The engine cannot draw here because the graphics driver does not have the WebGPU feature '${kRequiredFeature}': update the driver, or open the page on a newer GPU.`
    );
  }
  const textures = adapter.limits.maxSampledTexturesPerShaderStage;
  if (textures < kRequiredTextures) {
    return supportProblem(
      "UnsupportedGpu",
      `The engine cannot draw here because a shader can read ${textures} textures with this browser and GPU, and the engine needs ${kRequiredTextures}: update the browser and the graphics driver, or open the page on a newer phone or computer.`
    );
  }
  return null;
}
async function reportSupport(host) {
  const problem = findPageProblem(host, "Engine.checkSupport") ?? await findSupportProblem(host);
  return problem ? { supported: false, code: problem.code, reason: problem.message } : { supported: true };
}

// src/engine.ts
var kIsolationHelp = `serve the page with the headers Cross-Origin-Opener-Policy: same-origin and Cross-Origin-Embedder-Policy: require-corp, or put <script src=".../coi-serviceworker.js"><\/script> in its <head>, with the file in the folder of the page or in one above it; a page that has the line finds the cause in that script's own warning`;
var kWorkerHelp = "add worker-src 'self' blob: to the page's Content-Security-Policy, which refuses a worker from a blob: address";
function checkThreads(threads) {
  if (threads === void 0 || threads === "Auto" || threads === "Off") return;
  throw invalidValue("Engine.create: threads", "'Auto' (the default: threads on a page that can have them) or 'Off'", threads);
}
function checkLogLevel(logLevel) {
  if (logLevel === void 0 || typeof logLevel === "string" && Object.hasOwn(LogLevel, logLevel)) return;
  throw invalidValue("Engine.create: logLevel", "'Warning' (the default), 'Error' or 'Info'", logLevel);
}
function selectBuild(threads, crossOriginIsolated, blobWorkers) {
  if (threads === "Off") return { build: "st", reason: "threads: 'Off' was requested" };
  if (!crossOriginIsolated) return { build: "st", reason: `the page is not cross-origin isolated. For the threaded build, ${kIsolationHelp}` };
  if (!blobWorkers) return { build: "st", reason: `the page may not start the engine's workers. For the threaded build, ${kWorkerHelp}` };
  return { build: "mt", reason: "the page is cross-origin isolated" };
}
var kFewestPixels = 1e4;
function checkDrawingBufferCap(maxDrawingBufferPixels) {
  if (maxDrawingBufferPixels === void 0 || typeof maxDrawingBufferPixels === "number" && maxDrawingBufferPixels >= kFewestPixels) return;
  throw invalidValue("Engine.create: maxDrawingBufferPixels", "the count of all pixels of the picture, width times height, from 10,000 on: 650_000 is a good number for a phone, and Infinity is no limit. For half the width and height leave it out and use engine.scene.camera.set(Camera, { renderScale: 0.5 })", maxDrawingBufferPixels);
}
function checkCanvas(canvas) {
  if (typeof canvas?.getContext === "function") return;
  const expected = canvas === null ? "a <canvas> element, and document.querySelector gives null when the page has no such element" : typeof canvas === "string" ? "a <canvas> element, such as document.querySelector('canvas'), and no text" : "a <canvas> element";
  throw invalidValue("Engine.create: canvas", expected, canvas);
}
function checkProject({ project: project2, look, coreUrl, ownsPage }) {
  if (ownsPage !== void 0 && typeof ownsPage !== "boolean") throw invalidValue("Engine.create: ownsPage", "true or false", ownsPage);
  if (project2 === void 0) return;
  if (addressText(project2) === null)
    throw invalidValue("Engine.create: project", "the address of the folder of an exported game, such as './game/'", project2);
  if (look === void 0 && coreUrl === void 0) return;
  throw new OpenEngineError("InvalidArgument", "Engine.create: a game has its own light and its own engine files: leave out look and coreUrl beside project. engine.scene.setLook changes the light after the start.");
}
function checkSaves({ project: project2, saves }) {
  if (saves === void 0) return;
  if (saves !== false && (typeof saves !== "string" || saves === ""))
    throw invalidValue("Engine.create: saves", "a name, such as 'anna', or false to keep nothing (leave it out, and the game keeps its saves under its own id)", saves);
  if (project2 !== void 0) return;
  throw new OpenEngineError("InvalidArgument", "Engine.create: saves is for a game that the editor exported: give the address of its folder in 'project'. A page with a scene of its own keeps its values itself, for example with localStorage.");
}
async function createEngine(options, host, loadCore2, version) {
  const problem = findPageProblem(host, "Engine.create");
  if (problem) throw problem;
  checkCanvas(options.canvas);
  checkDrawingBufferCap(options.maxDrawingBufferPixels);
  checkSignal(options.signal, "Engine.create: signal");
  checkCallback(options.onError, "Engine.create: onError", "(error) => { ... }");
  checkCallback(options.onProgress, "Engine.create: onProgress", kProgressCallback);
  if (options.coreUrl !== void 0 && addressText(options.coreUrl) === null)
    throw invalidValue("Engine.create: coreUrl", "the address of a folder, such as '/openengine/'", options.coreUrl);
  checkThreads(options.threads);
  checkLogLevel(options.logLevel);
  checkProject(options);
  checkSaves(options);
  sceneLookValue(options.look ?? kDefaultLook, "Engine.create: look");
  const { signal } = options;
  if (signal?.aborted) throw startAborted(signal);
  const claim = claimCanvas(options.canvas);
  const work = new AbortController();
  const end = () => {
    claim.ending = true;
    work.abort(startAborted(signal));
  };
  signal?.addEventListener("abort", end);
  const starting = startEngine(options, host, loadCore2, version, claim, work).finally(() => signal?.removeEventListener("abort", end));
  return new Promise((resolve, reject) => {
    work.signal.addEventListener("abort", () => reject(work.signal.reason));
    starting.then(resolve, reject);
  });
}
function startAborted(signal) {
  return abortedError("Engine.create ended because the page aborted its signal", signal);
}
var kDefaultLook = "Afternoon";
async function startEngine(options, host, loadCore2, version, claim, work) {
  let bridge = null;
  const log = new PageLog(host, options.logLevel);
  const game = { saves: null };
  const onGame = (gameId) => {
    if (options.saves !== false) game.saves = new SavedFiles(host, log, gameId, options.saves);
  };
  try {
    await claim.take();
    const build = await chooseBuild(options.threads ?? "Auto", host, log);
    work.signal.throwIfAborted();
    const track = downloadTracker(reportingTo(options.onProgress, work));
    const loading = loadCore2({ build, canvas: options.canvas, signal: work.signal, log, track, onGame });
    loading.catch(() => void 0);
    const problem = await findSupportProblem(host);
    if (problem) {
      log.error(problem.message);
      work.abort(problem);
    }
    const abi = await loading;
    bridge = new Bridge(abi, game.saves);
    const { contract } = bridge;
    void abi.stopped.then((reason) => work.abort(contract.recordStop(reason)));
    checkCalls(abi, version);
    work.signal.throwIfAborted();
    return await bringUp(bridge, options, host, log, claim, work.signal);
  } catch (error) {
    claim.ending = true;
    if (bridge?.contract.awaitsReason) await bridge.abi.stopped;
    try {
      bridge?.shutdown();
    } catch {
    }
    claim.end();
    void game.saves?.finish();
    throw work.signal.aborted ? work.signal.reason : asEngineError(error, "Engine.create");
  }
}
async function chooseBuild(threads, host, log) {
  const isolated = host.crossOriginIsolated();
  const { build, reason } = selectBuild(threads, isolated, threads === "Auto" && isolated && await host.startsBlobWorkers());
  log.info(`using the ${build === "mt" ? "threaded" : "single-threaded"} build because ${reason}.`);
  return build;
}
function reportingTo(onProgress, work) {
  return onProgress && ((progress) => {
    try {
      onProgress(progress);
    } catch (error) {
      work.abort(error);
      throw error;
    }
  });
}
function answerFor(answer, signal) {
  signal.throwIfAborted();
  return Promise.race([answer, new Promise((_, reject) => signal.addEventListener("abort", () => reject(signal.reason)))]);
}
async function waitForGpu(gpu, log, signal) {
  const refusal = await answerFor(gpu, signal);
  if (!refusal) return;
  log.error(refusal);
  throw new OpenEngineError("UnsupportedGpu", refusal);
}
var kEntrySceneStepMs = 4;
async function loadEntryScene(bridge, host, signal) {
  for (; ; ) {
    bridge.checkFrame(bridge.abi.ge_update_world(0), "Engine.create");
    const state = bridge.abi.ge_entry_scene_state();
    if (state === EntrySceneState.InWorld) return;
    if (state !== EntrySceneState.Loading) throw bridge.refusal("LoadFailed", "Engine.create");
    await new Promise((resolve) => {
      host.setTimeout(resolve, kEntrySceneStepMs);
    });
    signal.throwIfAborted();
  }
}
async function bringUp(bridge, options, host, log, claim, signal) {
  await waitForGpu(bridge.abi.gpu, log, signal);
  if (bridge.saves) bridge.abi.giveSaves(await answerFor(bridge.saves.atStart(), signal));
  signal.throwIfAborted();
  bridge.check(bridge.abi.ge_create(options.ownsPage ? 1 : 0, log.level), "Engine.create");
  bridge.loadReflection();
  const engine = new EngineImpl(bridge, host, log, options, claim);
  if (options.project === void 0) {
    engine.scene.createDefaultWorld(options.look ?? kDefaultLook);
  } else {
    engine.resize();
    await loadEntryScene(bridge, host, signal);
  }
  engine.attach();
  return engine;
}
var kEngineOptions = {
  canvas: true,
  project: true,
  ownsPage: true,
  threads: true,
  signal: true,
  maxDrawingBufferPixels: true,
  look: true,
  coreUrl: true,
  logLevel: true,
  onProgress: true,
  onError: true,
  saves: true
};
var kIsTheCanvas = "Use 'canvas', with the <canvas> element.";
var kBackground2 = "Set it on the scene, before engine.run(): engine.scene.background = 'transparent', or a color.";
var kPixels2 = "The picture follows the pixels of the screen. For half the width and height use engine.scene.camera.set(Camera, { renderScale: 0.5 }). 'maxDrawingBufferPixels' limits the count of all pixels, and Infinity there gives each pixel of the screen.";
var kSaves2 = "Use 'saves'.";
var kKeepsSaves = "The browser keeps the saves of a game by itself; 'saves' gives them a name of their own.";
var kEngineInstead = {
  container: kIsTheCanvas,
  element: kIsTheCanvas,
  alpha: kBackground2,
  transparent: kBackground2,
  background: kBackground2,
  save: kSaves2,
  saveKey: kSaves2,
  storage: kKeepsSaves,
  persist: kKeepsSaves,
  pixelRatio: kPixels2,
  dpr: kPixels2,
  antialias: "The edges are smooth already: scene.camera.set(Camera, { antiAliasing: 'Off' }) switches that off."
};
var Engine = {
  async create(options) {
    checkOptions(options, kEngineOptions, "Engine.create", "{ canvas }", kEngineInstead);
    const host = browserHost();
    const { project: project2, coreUrl } = options;
    const loader = async (request) => {
      if (project2 === void 0) return loadCore(engineFiles(request.build, coreUrl, host.resolveUrl), request);
      const { gameId, files } = await projectFiles(
        request.build,
        project2,
        host.resolveUrl,
        { version: kPackageVersion, engine: kEngineVersion, calls: kCallsKey },
        request.signal
      );
      request.onGame(gameId);
      return loadCore(files, request);
    };
    return (await createEngine(options, host, loader, kPackageVersion)).page;
  },
  checkSupport: () => reportSupport(browserHost())
};

// src/controlled-camera.ts
var kMade = {
  OrbitControls: "new OrbitControls(scene.camera)",
  FlyControls: "new FlyControls(scene.camera)",
  FollowControls: "new FollowControls(scene.camera, car)"
};
var kFovY = 60;
var kNearestPart = 0.01;
var kOverGround = 0.5;
var kSameAngle = 0.1;
var g_Controlled = /* @__PURE__ */ new WeakMap();
var g_PageAngles = new Float64Array(3);
var kSwitch = { expected: "true or false", takes: (value) => typeof value === "boolean" };
var isNumber = (value) => typeof value === "number" && !Number.isNaN(value);
var kGestureSpeed = { expected: "a finite number, 1 by default, 0 for off and below 0 for the other way", takes: Number.isFinite };
function checkSetting({ expected, takes }, what, value) {
  if (!takes(value)) throw invalidValue(what, expected, value);
}
function defineSettings(type, kind, rules, cameraOf) {
  for (const [name, rule] of Object.entries({ enabled: kSwitch, ...rules })) {
    Object.defineProperty(type.prototype, name, {
      get() {
        return cameraOf(this).settings[name];
      },
      set(value) {
        const camera = cameraOf(this);
        camera.checkLive();
        checkSetting(rule, `${kind}.${name}`, value);
        camera.settings[name] = value;
      }
    });
  }
}
function requireCamera(kind, camera) {
  const entity = entityOf(camera);
  if (!entity) throw invalidValue(kind, `the camera to move, ${kMade[kind]}`, camera);
  return entity;
}
function requireElement(kind, element, camera) {
  if (element === void 0) return camera.owner.canvas;
  if (typeof element?.setPointerCapture !== "function")
    throw invalidValue(kind, "an element of the page as its second value, or none for the canvas", element);
  return element;
}
function copyThree(from, to) {
  for (let i = 0; i < 3; ++i) to[i] = from[i];
}
function isSameTurn(a, b) {
  for (let i = 0; i < 3; ++i) if (Math.abs(nearestTurn(a[i] - b[i], 0)) >= kSameAngle) return false;
  return true;
}
var ControlledCamera = class {
  entity;
  /** What the page can set (defineSettings). */
  settings;
  /** The Camera component, which the page can take off the entity: `hasLens` says whether it is there. */
  lens;
  /** The position and the angles that the camera has from the controls: other ones are a write of the page. */
  position = new Float64Array(3);
  m_Angles = new Float64Array(3);
  m_Kind;
  m_Step;
  m_Rest;
  m_End;
  /** Take the controls off the engine. */
  m_Detach;
  /** The console has said that the controls turn the camera. */
  m_HasWarned = false;
  /** The page gave the time of this frame with update(dt). */
  m_HasPageTime = false;
  m_IsReleased = false;
  /** Another camera has the picture, the pointer and the keys. */
  m_IsUnseen = false;
  /** The last call or frame made no step. */
  m_HasRested = false;
  /** The page held the controls since they read the place of the camera. */
  m_WasHeld = false;
  /**
   * Takes `entity` for controls that move it in `step` and end with `end`. Controls that the visitor moves give `rest`: they
   * wait while another camera draws too, and hear there that they wait.
   */
  constructor(kind, entity, settings, step, end, rest = null) {
    const owned = g_Controlled.get(entity);
    if (owned) {
      throw new OpenEngineError("CallOrder", `This camera has ${owned} already, and two of them would move it against each other. Use the first ones, or end them with dispose() before.`);
    }
    this.entity = entity;
    this.settings = { ...settings, enabled: true };
    this.lens = componentView(entity.component("Camera"), entity);
    this.m_Kind = kind;
    this.m_Step = step;
    this.m_Rest = rest;
    this.m_End = end;
    copyThree(entity.pose.position(), this.position);
    copyThree(entity.pose.angles(), this.m_Angles);
    g_Controlled.set(entity, kind);
    this.m_Detach = [entity.owner.onControlFrame((dt) => this.followFrame(dt)), entity.owner.onEnd(end)];
  }
  /** Gives the camera back to the page; false when it has it already. */
  release() {
    if (this.m_IsReleased) return false;
    this.m_IsReleased = true;
    g_Controlled.delete(this.entity);
    for (const detach of this.m_Detach) detach();
    return true;
  }
  /** The controls wait: the page holds them, or another camera draws. */
  get isIdle() {
    return this.m_IsUnseen || this.isHeld;
  }
  /** The page has the camera, the pointer and the keys: `enabled` is false. */
  get isHeld() {
    return this.settings.enabled === false;
  }
  /** The page held the controls since the last takePosition(), so the lens can be another one too. */
  get wasHeld() {
    return this.m_WasHeld;
  }
  /** Throws after release(): nothing brings a later write to the camera. */
  checkLive() {
    if (!this.m_IsReleased) return;
    this.entity.bridge.contract.checkAlive(`a call of the ${this.m_Kind}`);
    if (this.entity.destroyed)
      throw new OpenEngineError("Destroyed", `The camera of these controls is destroyed, and controls end with their camera. Make new ones with ${kMade[this.m_Kind]}.`);
    throw new OpenEngineError("Disposed", `These controls ended with dispose(). Make new ones with ${kMade[this.m_Kind]}.`);
  }
  /** The page's own step. Its time takes the place of the time that the engine gives the frame. */
  update(dt) {
    this.checkLive();
    if (dt !== void 0) {
      if (!isNumber(dt) || dt < 0) throw invalidValue("controls.update", "the seconds that passed, 0 or more", dt);
      this.m_HasPageTime = true;
    }
    this.stepOrRest(dt ?? 0, this.isHeld);
  }
  /** The step of the engine's frame. The time of a frame counts once. */
  followFrame(dt) {
    if (this.entity.destroyed) {
      this.m_End();
      return;
    }
    const seconds = this.m_HasPageTime ? 0 : dt, { entity } = this;
    this.m_HasPageTime = false;
    this.m_IsUnseen = this.m_Rest !== null && this.hasLens && !entity.owner.draws(entity.engineId);
    this.stepOrRest(seconds, this.isIdle);
  }
  stepOrRest(dt, rests) {
    const hasRested = this.m_HasRested;
    this.m_HasRested = rests;
    if (this.isHeld) this.m_WasHeld = true;
    if (!rests) this.m_Step(dt);
    else if (!hasRested) this.m_Rest?.();
  }
  /**
   * Whether the controls go on from where the camera stands: the page wrote a position since they did, or it held them.
   * `position` has the place from now on.
   */
  takePosition() {
    const { pose } = this.entity, position = pose.position(), written = this.position;
    if (!this.m_WasHeld && position[0] === written[0] && position[1] === written[1] && position[2] === written[2]) return false;
    copyThree(position, written);
    if (this.m_WasHeld) copyThree(pose.angles(), this.m_Angles);
    this.m_WasHeld = false;
    return true;
  }
  /**
   * Puts the camera at `position` with `angles`. A rotation that something else gave it since the last call is gone, and the
   * console says so once; `advice` is what a page does in place of it.
   */
  put(position, angles, advice) {
    const { pose, owner } = this.entity, written = this.m_Angles;
    copyThree(pose.angles(), g_PageAngles);
    const isTurnedAway = !isSameTurn(g_PageAngles, written);
    copyThree(position, this.position);
    this.entity.writePosition(this.position);
    copyThree(angles, written);
    pose.writeAngles(written);
    if (!isTurnedAway || this.m_HasWarned || isSameTurn(g_PageAngles, written)) return;
    this.m_HasWarned = true;
    owner.logWarning(`${this.m_Kind} turn the camera to their target in each frame, so a rotation that something else gives it is gone. ${advice}`);
  }
  /**
   * Reads the height of the land at the x and the z of `place` into `out`, because a number that a function returns can take
   * memory. False where there is no land, and for a camera below a parent: the land stands in the world.
   */
  readGroundHeight(place2, out) {
    const { bridge, parent } = this.entity;
    return !parent && bridge.readGroundHeight(place2, out, this.m_Kind);
  }
  /** Whether the camera sees without perspective: the size of its picture says how near it is, and not its place. */
  get isFlat() {
    return this.hasLens && !this.lens.perspective;
  }
  get hasLens() {
    return this.entity.hasInfo(this.entity.component("Camera"));
  }
  /** The height of the picture at 1 m, in meters. */
  pictureHeight() {
    return 2 * Math.tan(0.5 * (this.hasLens ? this.lens.fovY : kFovY) * kRadiansPerDegree);
  }
  /** The meters from the center of `subject` at which the picture has it whole, from `elevation` degrees above it. */
  fitDistance(subject, elevation) {
    const { canvas } = this.entity.owner;
    return fitDistance(subject, elevation, this.pictureHeight(), (canvas.clientWidth || 1) / (canvas.clientHeight || 1));
  }
  /** From now on the camera sees all of `subject` from up to `meters` away, and from near it too. */
  reach(subject, meters) {
    if (!this.hasLens) return;
    const { lens } = this;
    lens.nearZ = Math.min(lens.nearZ, kNearestPart * subject.size);
    lens.farZ = Math.max(lens.farZ, 2 * (meters + subject.size));
  }
};

// src/pointer-gestures.ts
var kLinePixels = 16;
var kWheelPixelsPerEFold = 1e3;
var kTrackpadPinchGain = 10;
var kLargestPinchPixels = 100;
var kDragPixels = 4;
var kTouchDragPixels = 10;
var g_Elements = /* @__PURE__ */ new WeakMap();
var kSwipeX = 1;
var kSwipeY = 2;
var kPinch = 4;
var kTouchActions = ["none", "pan-x", "pan-y", "pan-x pan-y", "pinch-zoom", "pan-x pinch-zoom", "pan-y pinch-zoom", ""];
function touchActionFor(receivers) {
  let left = kSwipeX | kSwipeY | kPinch;
  for (const receiver of receivers) {
    const zooms = receiver.zooms();
    if (receiver.turns()) left &= receiver.leavesSwipes && !zooms ? ~kSwipeX : ~(kSwipeX | kSwipeY);
    if (zooms || receiver.pans()) left &= ~kPinch;
  }
  return kTouchActions[left];
}
var PointerGestures = class {
  m_Element;
  m_Receiver;
  /** One pointer turns or pans; two fingers pan and pinch. */
  m_Pointers = /* @__PURE__ */ new Map();
  /** The one pointer has moved far enough to be no click. */
  m_Dragging = false;
  /** The last press was a gesture, so the click that the browser makes of it is none. */
  m_EndsGesture = false;
  /** The scale of the last SafariPinchEvent. */
  m_PinchScale = 1;
  m_Shared;
  m_Detach = [];
  constructor(element, receiver) {
    this.m_Element = element;
    this.m_Receiver = receiver;
    this.m_Shared = g_Elements.get(element) ?? { receivers: [], touchAction: "" };
    this.m_Shared.receivers.push(receiver);
    g_Elements.set(element, this.m_Shared);
    this.leaveToBrowser();
    this.listen("pointerdown", (event) => this.press(event));
    this.listen("pointermove", (event) => this.move(event));
    this.listen("wheel", (event) => this.wheel(event), { passive: false });
    this.listen("gesturestart", (event) => this.pinchTrackpad(event));
    this.listen("gesturechange", (event) => this.pinchTrackpad(event));
    this.listen("pointerdown", (event) => this.forget(event), { capture: true });
    this.listen("pointerup", (event) => this.release(event), { capture: true });
    this.listen("pointercancel", (event) => this.release(event), { capture: true });
    this.listen("click", (event) => this.swallow(event), { capture: true });
    this.listen("auxclick", (event) => this.swallow(event), { capture: true });
    this.listen("contextmenu", (event) => this.openMenu(event), { capture: true });
  }
  /**
   * Tells the browser which gestures of fingers are its own, unless the page gave the element a touch-action itself. The
   * receivers can change their answers, so call it in each frame.
   */
  leaveToBrowser() {
    const { style } = this.m_Element, shared = this.m_Shared, given = style.touchAction;
    if (given !== "" && given !== shared.touchAction) return;
    const touchAction = touchActionFor(shared.receivers);
    if (given === touchAction) return;
    style.touchAction = touchAction;
    shared.touchAction = style.touchAction;
  }
  dispose() {
    if (this.m_Detach.length === 0) return;
    for (const detach of this.m_Detach.splice(0)) detach();
    const { receivers } = this.m_Shared;
    receivers.splice(receivers.indexOf(this.m_Receiver), 1);
    if (receivers.length > 0) return;
    g_Elements.delete(this.m_Element);
    const { style } = this.m_Element;
    if (style.touchAction === this.m_Shared.touchAction) style.touchAction = "";
  }
  listen(type, handler, options) {
    const listener = handler;
    this.m_Element.addEventListener(type, listener, options);
    this.m_Detach.push(() => this.m_Element.removeEventListener(type, listener, options));
  }
  /** Each press, also one that is no gesture, ends what the one before it left. */
  forget(event) {
    this.m_EndsGesture = false;
    if (!event.isPrimary) return;
    for (const [id, { type }] of this.m_Pointers) if (type === event.pointerType) this.m_Pointers.delete(id);
  }
  press(event) {
    if (event.button !== 0 && event.button !== 2) return;
    const [first] = this.m_Pointers.values();
    if (first && (this.m_Pointers.size > 1 || first.type !== "touch" || event.pointerType !== "touch")) return;
    this.m_Dragging = false;
    this.m_EndsGesture = first !== void 0;
    this.m_Pointers.set(event.pointerId, {
      type: event.pointerType,
      pans: event.button === 2 || event.shiftKey && this.m_Receiver.shiftPans,
      x: event.clientX,
      y: event.clientY
    });
  }
  move(event) {
    const pointer = this.m_Pointers.get(event.pointerId);
    if (!pointer) return;
    if (event.buttons === 0) return this.release(event);
    const other = this.otherThan(pointer), dx = event.clientX - pointer.x, dy = event.clientY - pointer.y;
    if (dx === 0 && dy === 0) return;
    const isTaken = other !== void 0 || (pointer.pans ? this.m_Receiver.pans() : this.m_Receiver.turns());
    if (isTaken && !other && !this.drags(pointer, Math.hypot(dx, dy), event.pointerId)) return;
    const spread = other ? Math.hypot(pointer.x - other.x, pointer.y - other.y) : 0;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    if (!isTaken) return;
    if (other) this.pinch(dx / 2, dy / 2, spread, Math.hypot(pointer.x - other.x, pointer.y - other.y));
    else if (pointer.pans) this.m_Receiver.pan(dx, dy);
    else this.m_Receiver.turn(dx, dy);
  }
  pinch(dx, dy, spread, newSpread) {
    if (this.m_Receiver.pans()) this.m_Receiver.pan(dx, dy);
    if (this.m_Receiver.zooms() && spread > 0 && newSpread > 0) this.m_Receiver.zoom(Math.log(spread / newSpread));
  }
  release(event) {
    if (this.m_Pointers.delete(event.pointerId)) this.m_Dragging = false;
  }
  otherThan(pointer) {
    for (const other of this.m_Pointers.values()) if (other !== pointer) return other;
    return void 0;
  }
  /** Whether the press of the one pointer is a drag, `pixels` away from its start. */
  drags(pointer, pixels, pointerId) {
    if (this.m_Dragging) return true;
    if (pixels < (pointer.type === "touch" ? kTouchDragPixels : kDragPixels)) return false;
    this.m_Dragging = true;
    this.m_EndsGesture = true;
    this.m_Element.setPointerCapture(pointerId);
    return true;
  }
  wheel(event) {
    if (!this.m_Receiver.zooms()) return;
    event.preventDefault();
    const pixels = event.deltaMode === 1 ? event.deltaY * kLinePixels : event.deltaMode === 2 ? event.deltaY * this.m_Element.clientHeight : event.deltaY;
    const pinched = Math.max(-kLargestPinchPixels, Math.min(kLargestPinchPixels, pixels * kTrackpadPinchGain));
    this.m_Receiver.zoom((event.ctrlKey ? pinched : pixels) / kWheelPixelsPerEFold);
  }
  /** Safari sends these in place of a wheel with ctrlKey, and on a phone beside the events of the fingers, which count there. */
  pinchTrackpad(event) {
    const before = event.type === "gesturestart" ? event.scale : this.m_PinchScale;
    this.m_PinchScale = event.scale;
    if (!this.m_Receiver.zooms()) return;
    event.preventDefault();
    if (this.m_Pointers.size === 0 && before > 0 && event.scale > 0) this.m_Receiver.zoom(Math.log(before / event.scale));
  }
  /** Keeps the click that the browser makes of a gesture. One of a keyboard or a script has a detail of 0 and is none. */
  swallow(event) {
    if (!this.m_EndsGesture || event.detail === 0) return;
    event.stopImmediatePropagation();
    event.preventDefault();
  }
  /** The right button pans, so the browser's menu stays closed; the page can open its own, but not after a drag. */
  openMenu(event) {
    const endsPan = this.m_EndsGesture && event.button === 2;
    if (endsPan) event.stopImmediatePropagation();
    if (endsPan || this.m_Receiver.pans()) event.preventDefault();
  }
};

// src/fly-controls.ts
var kKeySteps = [
  { code: "KeyW", step: [0, 0, 1] },
  { code: "KeyS", step: [0, 0, -1] },
  { code: "KeyD", step: [1, 0, 0] },
  { code: "KeyA", step: [-1, 0, 0] },
  { code: "KeyE", step: [0, 1, 0] },
  { code: "KeyQ", step: [0, -1, 0] }
];
var kBoostKeys = ["ShiftLeft", "ShiftRight"];
var kSteepestLook = 89;
var kDegreesPerHeight = 180;
var kSecondsPerHeight = 1;
var kSecondsPerEFold = 2;
var kWayLeft = 0.85;
var kFramesPerSecond = 60;
var kRestMeters = 1e-4;
var kSettings = { speed: 20, boost: 5, lookSpeed: 1 };
var kSettingRules = {
  speed: { expected: "meters a second, 0 or more", takes: (value) => Number.isFinite(value) && value >= 0 },
  boost: { expected: "a number above 0, the factor of the speed while Shift is down", takes: (value) => Number.isFinite(value) && value > 0 },
  lookSpeed: kGestureSpeed
};
var g_Step = new Float64Array(3);
var g_Point4 = new Float64Array(3);
var FlyControlsImpl = class _FlyControlsImpl {
  #camera;
  #gestures;
  #input;
  /** Degrees that the drags since the last frame turn the camera: the nose down, and the heading. */
  #noseDown = 0;
  #turn = 0;
  /** Meters that a pan, the wheel and a pinch still have to go: the steps of KeyStep. */
  #way = new Float64Array(3);
  static {
    defineSettings(_FlyControlsImpl, "FlyControls", kSettingRules, (controls) => controls.#camera);
  }
  constructor(camera, element) {
    const entity = requireCamera("FlyControls", camera), surface = requireElement("FlyControls", element, entity);
    this.#camera = new ControlledCamera("FlyControls", entity, kSettings, (dt) => this.#step(dt), () => this.dispose(), () => this.#rest());
    this.#input = entity.owner.input;
    this.#gestures = new PointerGestures(surface, {
      shiftPans: false,
      leavesSwipes: false,
      turns: () => !this.#camera.isIdle && this.lookSpeed !== 0,
      pans: () => !this.#camera.isIdle && this.speed !== 0,
      zooms: () => !this.#camera.isIdle && this.speed !== 0,
      turn: (dx, dy) => {
        const degreesPerPixel = kDegreesPerHeight / this.#canvasHeight() * this.lookSpeed;
        this.#noseDown += dy * degreesPerPixel;
        this.#turn += dx * degreesPerPixel;
      },
      // The scene moves with the pointer, as it does under the other controls.
      pan: (dx, dy) => {
        const metersPerPixel = this.speed * kSecondsPerHeight / this.#canvasHeight();
        this.#way[0] -= dx * metersPerPixel;
        this.#way[1] += dy * metersPerPixel;
      },
      zoom: (eFolds) => {
        this.#way[2] -= eFolds * this.speed * kSecondsPerEFold;
      }
    });
  }
  update(dt) {
    this.#camera.update(dt);
  }
  dispose() {
    if (this.#camera.release()) this.#gestures.dispose();
  }
  #canvasHeight() {
    return this.#camera.entity.owner.canvas.clientHeight || 1;
  }
  #step(dt) {
    this.#gestures.leaveToBrowser();
    this.#look();
    this.#fly(dt);
  }
  /** The controls wait from now on, and nothing of an earlier drag, pan, wheel or pinch goes on after that. */
  #rest() {
    this.#gestures.leaveToBrowser();
    this.#noseDown = this.#turn = 0;
    this.#way.fill(0);
  }
  #look() {
    if (this.#noseDown === 0 && this.#turn === 0) return;
    const { pose } = this.#camera.entity, angles = pose.angles(), noseDown = nearestTurn(angles[0], 0) + this.#noseDown;
    pose.setAngles(Math.max(-kSteepestLook, Math.min(kSteepestLook, noseDown)), angles[1] + this.#turn, 0);
    this.#noseDown = this.#turn = 0;
  }
  #fly(dt) {
    const step = g_Step, way = this.#way, left = Math.pow(kWayLeft, dt * kFramesPerSecond);
    this.#readKeys(dt);
    if (this.speed === 0) way.fill(0);
    for (let i = 0; i < 3; ++i) {
      const rest = Math.abs(way[i]) > kRestMeters ? way[i] * left : 0;
      step[i] += way[i] - rest;
      way[i] = rest;
    }
    if (step[0] === 0 && step[1] === 0 && step[2] === 0) return;
    const { entity } = this.#camera, position = entity.pose.position(), angles = entity.pose.angles();
    const x = angles[0] * kRadiansPerDegree, y = angles[1] * kRadiansPerDegree, level = step[2] * Math.cos(x);
    g_Point4[0] = position[0] + step[0] * Math.cos(y) + level * Math.sin(y);
    g_Point4[1] = position[1] + step[1] - step[2] * Math.sin(x);
    g_Point4[2] = position[2] - step[0] * Math.sin(y) + level * Math.cos(y);
    entity.writePosition(g_Point4);
  }
  /** Sets g_Step to the meters that the keys fly in `dt` seconds: two keys together are no faster than one. */
  #readKeys(dt) {
    const step = g_Step, input = this.#input;
    step.fill(0);
    if (input.isShortcut) return;
    for (let k = 0; k < kKeySteps.length; ++k) {
      if (!input.key(kKeySteps[k].code, InputFlag.down)) continue;
      for (let i = 0; i < 3; ++i) step[i] += kKeySteps[k].step[i];
    }
    const length2 = Math.sqrt(step[0] * step[0] + step[1] * step[1] + step[2] * step[2]);
    if (length2 === 0) return;
    const isBoosted = input.key(kBoostKeys[0], InputFlag.down) || input.key(kBoostKeys[1], InputFlag.down);
    const meters = this.speed * (isBoosted ? this.boost : 1) * dt / length2;
    for (let i = 0; i < 3; ++i) step[i] *= meters;
  }
};
var kFlySpeed = "Use 'speed', in meters a second.";
var kMovedByPage = "Move the camera itself: the controls go on from there.";
var kLookSpeed = "Use 'lookSpeed'.";
var kLookAt = "Turn the camera itself: scene.camera.lookAt(car).";
var kFreePointer = "A drag turns the camera: the controls leave the pointer on the page.";
var kNoDelay = "The camera turns and flies with the visitor, without a delay.";
closeNames(FlyControlsImpl, {
  tag: "FlyControls",
  members: { enabled: true, speed: true, boost: true, lookSpeed: true, update: "controls.update()", dispose: "controls.dispose()" },
  nameOf: () => "FlyControls",
  ownValue: () => "Keep the page's own values in its own variables.",
  instead: {
    movementSpeed: kFlySpeed,
    moveSpeed: kFlySpeed,
    rollSpeed: "The camera stays level.",
    rotateSpeed: kLookSpeed,
    position: kMovedByPage,
    rotation: kMovedByPage,
    target: kLookAt,
    lock: kFreePointer,
    isLocked: kFreePointer,
    dragToLook: kFreePointer,
    pointerSpeed: kLookSpeed,
    boostSpeed: "Use 'boost', the factor of the speed while Shift is down.",
    lookAt: kLookAt,
    dampingFactor: kNoDelay,
    damping: kNoDelay
  }
});

// src/follow-controls.ts
var kElevation = 20;
var kRoom = 2.5;
var kDistanceOfNothing = 5;
var kHeightOfNothing = 2;
var kSmoothing = 0.25;
var kBehind = 180;
var kOptions2 = { distance: true, height: true };
var kPlaced = "Use 'distance' and 'height': the camera stands behind the target.";
var kSmoothingLater = "Set it on the controls: controls.smoothing = 0.25.";
var kOptionsInstead = { offset: kPlaced, smoothing: kSmoothingLater, damping: kSmoothingLater };
var kTurnAdvice = "End the controls with dispose() before something else turns the camera.";
var kSettingRules2 = {
  distance: { expected: "a number of meters above 0", takes: (value) => Number.isFinite(value) && value > 0 },
  height: { expected: "a finite number of meters", takes: Number.isFinite },
  smoothing: { expected: "a number of seconds, 0 or more, where 0 is no smoothing", takes: (value) => Number.isFinite(value) && value >= 0 }
};
var g_Target2 = new Float64Array(3);
var g_Front2 = new Float64Array(3);
var g_Point5 = new Float64Array(3);
var g_Turn = new Float64Array(3);
var g_Basis4 = new Float64Array(9);
var g_Heading2 = new Float64Array(1);
var g_Ground = new Float64Array(1);
var FollowControlsImpl = class _FollowControlsImpl {
  #camera;
  #target;
  /** The meters above the target's own place at which the camera looks. */
  #aim = 0;
  /** The meters from the target's own place to its middle along the ground, to the right of its heading and ahead. */
  #aside = 0;
  #ahead = 0;
  /** The heading of the target's back. A target that points straight up or down keeps the last one. */
  #back = kBehind;
  /** Where the camera stands around the target: the heading in degrees, the meters along the ground, and the meters above. */
  #heading = 0;
  #level = 0;
  #above = 0;
  /** The first step puts the camera behind the target, unless the page gave it a place since the controls were made. */
  #isNew = true;
  static {
    defineSettings(_FollowControlsImpl, "FollowControls", kSettingRules2, (controls) => controls.#camera);
  }
  constructor(camera, target, options = {}) {
    const entity = requireCamera("FollowControls", camera), followed = entityOf(target);
    if (!followed || followed === entity)
      throw invalidValue("FollowControls", "the entity to follow as its second value, new FollowControls(scene.camera, car)", target);
    requireOwner(followed, "FollowControls", entity.owner);
    followed.assertAlive();
    checkOptions(options, kOptions2, "FollowControls", "{ distance: 6, height: 2 }", kOptionsInstead);
    const { distance, height } = options;
    if (distance !== void 0) checkSetting(kSettingRules2.distance, "FollowControls: distance", distance);
    if (height !== void 0) checkSetting(kSettingRules2.height, "FollowControls: height", height);
    const settings = { distance: kDistanceOfNothing, height: kHeightOfNothing, smoothing: kSmoothing };
    this.#target = followed;
    this.#camera = new ControlledCamera("FollowControls", entity, settings, (dt) => this.#step(dt), () => this.dispose());
    this.#fitTarget();
    if (distance !== void 0) this.distance = distance;
    if (height !== void 0) this.height = height;
  }
  update(dt) {
    this.#camera.update(dt);
  }
  dispose() {
    this.#camera.release();
  }
  /** Takes the distance and the height at which the picture has the target with room around it. */
  #fitTarget() {
    const camera = this.#camera, subject = subjectOf(this.#target, camera.entity.parent);
    if (!subject) return;
    this.#readTarget();
    const h = (this.#back - kBehind) * kRadiansPerDegree, x = subject.center[0] - g_Target2[0], z = subject.center[2] - g_Target2[2];
    this.#aside = x * Math.cos(h) - z * Math.sin(h);
    this.#ahead = x * Math.sin(h) + z * Math.cos(h);
    this.#aim = subject.center[1] - g_Target2[1];
    const { halfWidth, halfHeight, halfLength } = subject, e = kElevation * kRadiansPerDegree;
    const meters = kRoom * camera.fitDistance({ radius: halfWidth, halfHeight }, kElevation) + halfLength;
    if (!Number.isFinite(meters) || meters <= 0) return;
    if (camera.isFlat) camera.lens.orthographicSize = meters * camera.pictureHeight();
    this.distance = meters * Math.cos(e);
    this.height = this.#aim + meters * Math.sin(e);
    camera.reach(subject, meters);
  }
  #step(dt) {
    if (this.#target.destroyed) return;
    this.#readTarget();
    const isPlaced = this.#camera.takePosition();
    if (isPlaced) this.#takePlace();
    const left = this.smoothing === 0 || this.#isNew && !isPlaced ? 0 : Math.exp(-dt / this.smoothing);
    this.#isNew = false;
    this.#heading = this.#back + nearestTurn(this.#heading - this.#back, 0) * left;
    this.#level = this.distance + (this.#level - this.distance) * left;
    this.#above = this.height + (this.#above - this.height) * left;
    this.#writeCamera();
  }
  /** Reads where the middle of the target is and where its back is, in the space that the camera stands in. */
  #readTarget() {
    const { parent } = this.#camera.entity;
    this.#target.readWorldPosition(g_Target2);
    this.#target.readWorldBasis(g_Basis4);
    for (let i = 0; i < 3; ++i) g_Front2[i] = g_Basis4[6 + i];
    if (parent) {
      parent.readWorldPosition(g_Point5);
      parent.readWorldBasis(g_Basis4);
      for (let i = 0; i < 3; ++i) g_Target2[i] -= g_Point5[i];
      carryBack(g_Basis4, g_Target2);
      carryDirectionBack(g_Basis4, g_Front2);
    }
    if (readHeading(g_Front2, g_Heading2)) this.#back = g_Heading2[0] + kBehind;
    const h = (this.#back - kBehind) * kRadiansPerDegree;
    g_Target2[0] += this.#aside * Math.cos(h) + this.#ahead * Math.sin(h);
    g_Target2[2] += this.#ahead * Math.cos(h) - this.#aside * Math.sin(h);
  }
  /** Goes on from where the camera stands. Straight above the target it keeps its heading. */
  #takePlace() {
    const { position } = this.#camera, x = position[0] - g_Target2[0], z = position[2] - g_Target2[2];
    if (x !== 0 || z !== 0) this.#heading = Math.atan2(x, z) / kRadiansPerDegree;
    this.#level = Math.sqrt(x * x + z * z);
    this.#above = position[1] - g_Target2[1];
  }
  /** Lifts the camera out of the land, which rises behind a target that goes down a slope. It comes down in the time of `smoothing`. */
  #stayOverGround() {
    if (!this.#camera.readGroundHeight(g_Point5, g_Ground)) return;
    const lowest = g_Ground[0] + kOverGround;
    if (g_Point5[1] >= lowest) return;
    if (this.#camera.readGroundHeight(g_Target2, g_Ground) && g_Target2[1] + this.#aim < g_Ground[0]) return;
    g_Point5[1] = lowest;
    this.#above = lowest - g_Target2[1];
  }
  #writeCamera() {
    const h = this.#heading * kRadiansPerDegree, level = this.#level;
    g_Point5[0] = g_Target2[0] + level * Math.sin(h);
    g_Point5[1] = g_Target2[1] + this.#above;
    g_Point5[2] = g_Target2[2] + level * Math.cos(h);
    this.#stayOverGround();
    g_Turn[0] = Math.atan2(this.#above - this.#aim, level) / kRadiansPerDegree;
    g_Turn[1] = this.#heading - 180;
    this.#camera.put(g_Point5, g_Turn, kTurnAdvice);
  }
};
var kOtherTarget = "End these controls with dispose(), and make new ones: new FollowControls(scene.camera, car).";
closeNames(FollowControlsImpl, {
  tag: "FollowControls",
  members: { enabled: true, distance: true, height: true, smoothing: true, update: "controls.update()", dispose: "controls.dispose()" },
  nameOf: () => "FollowControls",
  ownValue: () => "Keep the page's own values in its own variables.",
  instead: {
    target: kOtherTarget,
    follow: kOtherTarget,
    setTarget: kOtherTarget,
    offset: kPlaced,
    position: kPlaced,
    heading: kPlaced,
    elevation: kPlaced,
    damping: "Use 'smoothing', in seconds.",
    dampingFactor: "Use 'smoothing', in seconds.",
    lookAt: "The camera looks at the middle of the target. Follow an entity at another place: scene.create({ parent: car, position: [0, 2, 0] })."
  }
});

// src/orbit-controls.ts
var kSteepestElevation = 90;
var kFrameElevation = 15;
var kNearestDistance = 1e-6;
var kPoseNumbers = 6;
var kHeading = 3;
var kElevation2 = 4;
var kDistance = 5;
var kDampingFramesPerSecond = 60;
var kFrameOptions = { heading: true, elevation: true, seconds: true };
var kStepBack = "Change controls.distance after the call: controls.frame(model).distance *= 1.5 steps back.";
var kFrameInstead = {
  distance: "The distance comes from the size of the entity: change controls.distance after the call.",
  duration: "Use 'seconds'.",
  pitch: "Use 'elevation', which is positive above the entity.",
  yaw: "Use 'heading'.",
  azimuth: "Use 'heading'.",
  margin: kStepBack,
  padding: kStepBack,
  zoom: kStepBack
};
var kTurnAdvice2 = "Set controls.target to the point to look at, or end the controls with dispose().";
var g_Point6 = new Float64Array(3);
var g_Turn2 = new Float64Array(3);
var g_Pose = new Float64Array(kPoseNumbers);
var g_Ground2 = new Float64Array(1);
var kSettings2 = {
  minDistance: 0,
  maxDistance: Infinity,
  minElevation: -kSteepestElevation,
  maxElevation: kSteepestElevation,
  enableRotate: true,
  enableZoom: true,
  enablePan: true,
  enableDamping: true,
  dampingFactor: 0.1,
  rotateSpeed: 1,
  zoomSpeed: 1,
  panSpeed: 1,
  autoRotate: 0
};
var kElevationLimit = { expected: "a number of degrees", takes: isNumber };
var kSettingRules3 = {
  minDistance: { expected: "a number of meters, 0 or more", takes: (value) => isNumber(value) && value >= 0 && value < Infinity },
  maxDistance: { expected: "a number of meters above 0, or Infinity", takes: (value) => isNumber(value) && value > 0 },
  minElevation: kElevationLimit,
  maxElevation: kElevationLimit,
  enableRotate: kSwitch,
  enableZoom: kSwitch,
  enablePan: kSwitch,
  enableDamping: kSwitch,
  dampingFactor: { expected: "a number above 0, up to 1, where 1 is no smoothing", takes: (value) => isNumber(value) && value > 0 && value <= 1 },
  rotateSpeed: kGestureSpeed,
  zoomSpeed: kGestureSpeed,
  panSpeed: kGestureSpeed,
  autoRotate: { expected: "degrees per second, such as 20, or 0 for off", takes: Number.isFinite }
};
var kLimits = [["minDistance", "maxDistance"], ["minElevation", "maxElevation"]];
function wayAhead(time) {
  return (1 - time) * (1 - time) * (1 + 2 * time);
}
function requireDegrees2(value, what) {
  if (!Number.isFinite(value)) throw invalidValue(what, "a finite number of degrees", value);
}
var OrbitControlsImpl = class _OrbitControlsImpl {
  #camera;
  #gestures;
  /** Where the camera goes. */
  #goal = new Float64Array(kPoseNumbers);
  /** The first three numbers of the goal, as the page has them. */
  #target = new LiveVector3("OrbitControls.target", () => this.#goal, (x, y, z) => {
    this.#checkLive();
    this.#goal[0] = x;
    this.#goal[1] = y;
    this.#goal[2] = z;
  });
  /** The goal as the controls know it: another number in #goal is a write of the page. */
  #known = new Float64Array(kPoseNumbers);
  /** The way that is still to go: the camera stands at the goal less this. The way of the distance is in e-folds. */
  #ahead = new Float64Array(kPoseNumbers);
  /** How long the move of `frame` takes; 0 while none runs. */
  #moveSeconds = 0;
  #movePassed = 0;
  /** No step has made the move yet: it starts where the camera is, whatever the page writes before that. */
  #isNewMove = false;
  /** The height of the picture at 1 m, in meters. Gestures read it here, because an event makes no call of the engine. */
  #pictureHeight = 0;
  // a number from the start: a member that begins as undefined takes an object for each number later
  /** Without perspective the camera stands no nearer than this, in meters: a zoom would take it into what it shows. */
  #standoff = 0;
  /** The lower limits that the console has a line for. */
  #saidLimits = /* @__PURE__ */ new Set();
  static {
    defineSettings(_OrbitControlsImpl, "OrbitControls", kSettingRules3, (controls) => controls.#camera);
  }
  constructor(camera, element) {
    const entity = requireCamera("OrbitControls", camera), surface = requireElement("OrbitControls", element, entity);
    this.#camera = new ControlledCamera("OrbitControls", entity, kSettings2, (dt) => this.#step(dt), () => this.dispose(), () => this.#gestures.leaveToBrowser());
    this.#pictureHeight = this.#camera.pictureHeight();
    this.#standAt(this.#camera.position, this.#goal);
    this.#standoff = this.#goal[kDistance];
    this.#goal[kDistance] = this.#distanceOfLens(this.#standoff);
    this.#known.set(this.#goal);
    this.#gestures = new PointerGestures(surface, {
      shiftPans: true,
      leavesSwipes: true,
      turns: () => !this.#camera.isIdle && this.enableRotate && this.rotateSpeed !== 0,
      pans: () => !this.#camera.isIdle && this.enablePan && this.panSpeed !== 0,
      zooms: () => !this.#camera.isIdle && this.enableZoom && this.zoomSpeed !== 0,
      turn: (dx, dy) => this.#turn(dx, dy),
      pan: (dx, dy) => this.#pan(dx, dy),
      zoom: (eFolds) => this.#zoom(eFolds)
    });
    entity.lookTarget = () => this.enabled ? [this.#target.x, this.#target.y, this.#target.z] : null;
  }
  frame(target, view = {}) {
    this.#checkLive();
    const entity = entityOf(target);
    if (!entity) throw invalidValue("controls.frame", "the entity to show, controls.frame(model)", target);
    const { entity: camera } = this.#camera;
    requireOwner(entity, "controls.frame", camera.owner);
    checkOptions(view, kFrameOptions, "controls.frame", "{ heading: 35, elevation: 20 }", kFrameInstead);
    const { heading = 0, elevation = kFrameElevation, seconds = 0 } = view;
    requireDegrees2(heading, "controls.frame: heading");
    requireDegrees2(elevation, "controls.frame: elevation");
    if (!Number.isFinite(seconds) || seconds < 0) throw invalidValue("controls.frame: seconds", "0 or more seconds", seconds);
    const subject = subjectOf(entity, camera.parent);
    if (!subject) {
      throw new OpenEngineError("InvalidArgument", `controls.frame: entity ${entity.text} and the entities below it draw nothing, or their scale is 0. Give it a model or a mesh first, or set 'target' and 'distance'.`);
    }
    this.#takeCamera();
    const above = this.#withinElevations(elevation), distance = this.#fit(subject, above);
    this.#takeWrites();
    this.#goal.set(subject.center);
    this.#goal[kHeading] = subject.front + heading;
    this.#goal[kElevation2] = above;
    this.#goal[kDistance] = distance;
    this.#moveSeconds = seconds;
    this.#movePassed = 0;
    this.#isNewMove = true;
    if (seconds === 0) this.update();
    return this;
  }
  update(dt) {
    this.#camera.update(dt);
  }
  #step(dt) {
    this.#gestures.leaveToBrowser();
    this.#pictureHeight = this.#camera.pictureHeight();
    this.#compareLimits();
    this.#takeCamera();
    this.#goal[kHeading] += this.autoRotate * dt;
    this.#takeWrites();
    this.#goAhead(dt);
    this.#keepLimits();
    this.#writeCamera();
  }
  get target() {
    return this.#target;
  }
  set target(point) {
    this.#target.copy(point);
  }
  // A read is within the limits at once. The goal itself waits for update(), so the page can write a value and its limit
  // in any order.
  get distance() {
    return this.#withinDistances(this.#goal[kDistance]);
  }
  set distance(meters) {
    this.#checkLive();
    if (!Number.isFinite(meters) || meters <= 0) throw invalidValue("OrbitControls.distance", "a number of meters above 0", meters);
    this.#goal[kDistance] = meters;
  }
  get heading() {
    return this.#goal[kHeading];
  }
  set heading(degrees) {
    this.#checkLive();
    requireDegrees2(degrees, "OrbitControls.heading");
    this.#goal[kHeading] = degrees;
  }
  get elevation() {
    return this.#withinElevations(this.#goal[kElevation2]);
  }
  set elevation(degrees) {
    this.#checkLive();
    requireDegrees2(degrees, "OrbitControls.elevation");
    this.#goal[kElevation2] = degrees;
  }
  dispose() {
    if (!this.#camera.release()) return;
    this.#camera.entity.lookTarget = null;
    this.#gestures.dispose();
  }
  #checkLive() {
    this.#camera.checkLive();
  }
  /**
   * Writes into `pose` the heading, the elevation and the distance of a camera at `position` around the target of `pose`.
   * Straight above the target the heading of `pose` stays.
   */
  #standAt(position, pose) {
    const x = position[0] - pose[0], y = position[1] - pose[1], z = position[2] - pose[2];
    const meters = Math.sqrt(x * x + y * y + z * z) || 1;
    if (x !== 0 || z !== 0) pose[kHeading] = nearestTurn(Math.atan2(x, z) / kRadiansPerDegree, pose[kHeading]);
    pose[kElevation2] = Math.asin(Math.max(-1, Math.min(1, y / meters))) / kRadiansPerDegree;
    pose[kDistance] = meters;
  }
  /** Without perspective the size of the picture says how near the camera is, and not its place, which is `meters` away. */
  #distanceOfLens(meters) {
    const { lens, isFlat } = this.#camera;
    return isFlat && lens.orthographicSize > 0 ? lens.orthographicSize / this.#camera.pictureHeight() : meters;
  }
  /**
   * Takes over a camera that the page moved: it stands there now, and the controls go on from its place around their
   * target. A move of `frame` that no step has made yet starts there, and any other one ends.
   */
  #takeCamera() {
    const { wasHeld } = this.#camera;
    if (!this.#camera.takePosition()) return;
    const goal = this.#goal, known = this.#known, from = this.#isNewMove ? known : goal;
    g_Pose.set(from);
    this.#standAt(this.#camera.position, g_Pose);
    const meters = g_Pose[kDistance];
    if (this.#camera.isFlat) g_Pose[kDistance] = wasHeld ? this.#distanceOfLens(meters) : from[kDistance];
    if (this.#isNewMove) {
      known.set(g_Pose);
      if (this.#moveSeconds > 0) this.#standoff = Math.max(this.#standoff, meters);
    } else {
      for (let i = 0; i < kPoseNumbers; ++i) if (goal[i] === known[i]) goal[i] = g_Pose[i];
      known.set(goal);
      this.#standoff = meters;
    }
    this.#ahead.fill(0);
  }
  /** Says once for each pair of limits that the lower one is above the other: no gesture changes the value then. */
  #compareLimits() {
    for (let i = 0; i < kLimits.length; ++i) {
      const lower = kLimits[i][0], upper = kLimits[i][1];
      if (this[lower] <= this[upper] || this.#saidLimits.has(lower)) continue;
      this.#saidLimits.add(lower);
      this.#camera.entity.owner.logWarning(`OrbitControls.${lower} is ${this[lower]} and ${upper} is ${this[upper]}, so the camera stays at ${lower} and no gesture changes that. Give ${upper} the higher number.`);
    }
  }
  #withinDistances(meters) {
    return Math.max(kNearestDistance, this.minDistance, Math.min(this.maxDistance, meters));
  }
  #withinElevations(degrees) {
    return Math.min(kSteepestElevation, Math.max(-kSteepestElevation, this.minElevation, Math.min(this.maxElevation, degrees)));
  }
  /** The distance that shows `subject` whole. The camera sees near and far enough for it from then on. */
  #fit(subject, elevation) {
    this.#pictureHeight = this.#camera.pictureHeight();
    const fitting = this.#camera.fitDistance(subject, elevation), distance = this.#withinDistances(fitting);
    this.#standoff = Math.max(fitting, distance);
    this.#camera.reach(subject, this.#standoff);
    return distance;
  }
  /**
   * Takes in what the page wrote into the members. The camera goes there at once: of the way that is still ahead, the part
   * stays that leads from the camera to the new goal. So a page that adds to a member in each frame holds no drag and no
   * move up, and one that sets it to a value sees no swing around that value.
   */
  #takeWrites() {
    const goal = this.#goal, known = this.#known, ahead = this.#ahead, isNewMove = this.#isNewMove;
    this.#isNewMove = false;
    for (let i = 0; i < kPoseNumbers; ++i) {
      if (goal[i] === known[i]) continue;
      const change = i === kDistance ? Math.log(goal[i] / known[i]) : i === kHeading ? nearestTurn(goal[i] - known[i], 0) : goal[i] - known[i];
      const way = ahead[i] + change;
      ahead[i] = isNewMove ? way : way > 0 ? Math.max(0, Math.min(ahead[i], way)) : Math.min(0, Math.max(ahead[i], way));
      known[i] = goal[i];
    }
    if (!isNewMove) return;
    if (this.#moveSeconds === 0) ahead.fill(0);
    else ahead[kHeading] = nearestTurn(ahead[kHeading], 0);
  }
  /** Goes the part of the way ahead that `dt` seconds are for: a move takes its time for it, and a gesture has the damping. */
  #goAhead(dt) {
    let left = 0;
    if (this.#moveSeconds > 0) {
      const before = this.#movePassed / this.#moveSeconds;
      this.#movePassed += dt;
      const now = Math.min(1, this.#movePassed / this.#moveSeconds);
      if (now === 1) this.#moveSeconds = 0;
      left = wayAhead(now) / wayAhead(before);
    } else if (this.enableDamping) {
      left = Math.pow(1 - this.dampingFactor, dt * kDampingFramesPerSecond);
    }
    for (let i = 0; i < kPoseNumbers; ++i) this.#ahead[i] *= left;
  }
  /** The limits hold for the camera and for its goal, and the way is what is between the two then. */
  #keepLimits() {
    const goal = this.#goal, known = this.#known, ahead = this.#ahead;
    const elevation = this.#withinElevations(goal[kElevation2] - ahead[kElevation2]);
    const distance = this.#withinDistances(goal[kDistance] * Math.exp(-ahead[kDistance]));
    goal[kElevation2] = known[kElevation2] = this.#withinElevations(goal[kElevation2]);
    goal[kDistance] = known[kDistance] = this.#withinDistances(goal[kDistance]);
    ahead[kElevation2] = goal[kElevation2] - elevation;
    ahead[kDistance] = Math.log(goal[kDistance] / distance);
  }
  #writeCamera() {
    const goal = this.#goal, ahead = this.#ahead, isFlat = this.#camera.isFlat, distance = goal[kDistance] * Math.exp(-ahead[kDistance]);
    if (isFlat) this.#camera.lens.orthographicSize = distance * this.#pictureHeight;
    const away = isFlat ? Math.max(distance, this.#standoff) : distance;
    const heading = goal[kHeading] - ahead[kHeading], elevation = goal[kElevation2] - ahead[kElevation2];
    const h = heading * kRadiansPerDegree, e = elevation * kRadiansPerDegree, level = away * Math.cos(e);
    g_Point6[0] = goal[0] - ahead[0] + level * Math.sin(h);
    g_Point6[1] = goal[1] - ahead[1] + away * Math.sin(e);
    g_Point6[2] = goal[2] - ahead[2] + level * Math.cos(h);
    g_Turn2[0] = elevation;
    if (this.#camera.readGroundHeight(g_Point6, g_Ground2) && g_Point6[1] < g_Ground2[0] + kOverGround) {
      g_Point6[1] = g_Ground2[0] + kOverGround;
      g_Turn2[0] = Math.atan2(g_Point6[1] - goal[1] + ahead[1], level) / kRadiansPerDegree;
    }
    g_Turn2[1] = heading - 180;
    this.#camera.put(g_Point6, g_Turn2, kTurnAdvice2);
  }
  /** Before a drag: from now on the visitor turns the camera. */
  #endMotion() {
    this.autoRotate = 0;
    this.#endMove();
  }
  /** Before a gesture: a move ends where the camera is. */
  #endMove() {
    this.#takeWrites();
    if (this.#moveSeconds === 0) return;
    const goal = this.#goal, ahead = this.#ahead;
    this.#moveSeconds = 0;
    for (let i = 0; i < kPoseNumbers; ++i) goal[i] = i === kDistance ? goal[i] * Math.exp(-ahead[i]) : goal[i] - ahead[i];
    ahead.fill(0);
    this.#known.set(goal);
  }
  /** A gesture moves the goal, and the camera follows. */
  #moveGoal(i, value) {
    const goal = this.#goal;
    this.#ahead[i] += i === kDistance ? Math.log(value / goal[i]) : value - goal[i];
    goal[i] = this.#known[i] = value;
  }
  // A limit holds the goal of a gesture, so nothing is left that pushes against it, and the way back begins at once.
  /** The scene turns with the pointer: the full height of the canvas is a turn of 360 degrees. */
  #turn(dx, dy) {
    this.#endMotion();
    const degreesPerPixel = 360 / this.#canvasHeight() * this.rotateSpeed;
    this.#moveGoal(kHeading, this.#goal[kHeading] + dx * degreesPerPixel);
    this.#moveGoal(kElevation2, this.#withinElevations(this.#goal[kElevation2] + dy * degreesPerPixel));
  }
  #zoom(eFolds) {
    if (eFolds === 0) return;
    this.#endMove();
    this.#moveGoal(kDistance, this.#withinDistances(this.#goal[kDistance] * Math.exp(eFolds * this.zoomSpeed)));
  }
  /** The scene moves with the pointer: what is at the depth of the target stays under it. */
  #pan(dx, dy) {
    this.#endMotion();
    const goal = this.#goal, ahead = this.#ahead, distance = goal[kDistance] * Math.exp(-ahead[kDistance]);
    const metersPerPixel = distance * this.#pictureHeight / this.#canvasHeight() * this.panSpeed;
    const right = -dx * metersPerPixel, up = dy * metersPerPixel;
    const h = (goal[kHeading] - ahead[kHeading]) * kRadiansPerDegree, e = (goal[kElevation2] - ahead[kElevation2]) * kRadiansPerDegree;
    this.#moveGoal(0, goal[0] - Math.cos(h) * right - Math.sin(e) * Math.sin(h) * up);
    this.#moveGoal(1, goal[1] + Math.cos(e) * up);
    this.#moveGoal(2, goal[2] + Math.sin(h) * right - Math.sin(e) * Math.cos(h) * up);
  }
  #canvasHeight() {
    return this.#camera.entity.owner.canvas.clientHeight || 1;
  }
};
var kNoEvents = "The controls have no events: listen on the canvas for 'pointerdown' and 'wheel'.";
closeNames(OrbitControlsImpl, {
  tag: "OrbitControls",
  members: {
    enabled: true,
    target: true,
    distance: true,
    heading: true,
    elevation: true,
    minDistance: true,
    maxDistance: true,
    minElevation: true,
    maxElevation: true,
    enableRotate: true,
    enableZoom: true,
    enablePan: true,
    enableDamping: true,
    dampingFactor: true,
    rotateSpeed: true,
    zoomSpeed: true,
    panSpeed: true,
    autoRotate: true,
    frame: "controls.frame(model)",
    update: "controls.update()",
    dispose: "controls.dispose()"
  },
  nameOf: () => "OrbitControls",
  ownValue: () => "Keep the page's own values in its own variables.",
  instead: {
    damping: "Use 'dampingFactor', the part of the way in 1/60 s.",
    autoRotateSpeed: "Use 'autoRotate', in degrees per second.",
    lookAt: "Set 'target', or call 'frame'.",
    setTarget: "Set 'target', or call 'frame'.",
    focus: "Set 'target', or call 'frame'.",
    follow: "Set the target in each frame: controls.target.copy(car.position).",
    fit: "Use 'frame'.",
    reset: "Use 'frame'.",
    zoom: "Use 'distance'.",
    radius: "Use 'distance'.",
    minZoom: "Use 'minDistance'.",
    maxZoom: "Use 'maxDistance'.",
    on: kNoEvents,
    addEventListener: kNoEvents,
    onChange: kNoEvents,
    position: "Set 'target', 'distance', 'heading' and 'elevation'.",
    pitch: "Use 'elevation', which is positive above the target.",
    yaw: "Use 'heading'.",
    azimuth: "Use 'heading'.",
    getAzimuthalAngle: "Use 'heading', in degrees.",
    getPolarAngle: "Use 'elevation', in degrees above the target.",
    minPolarAngle: "Use 'maxElevation', in degrees above the target: 90 is straight above it.",
    maxPolarAngle: "Use 'minElevation', in degrees above the target: 0 keeps the camera level with it or higher."
  }
});
export {
  AmbientOcclusionEffect,
  BloomEffect,
  BoneSocket,
  Camera,
  ChromaticAberrationEffect,
  ColorFilterEffect,
  ColorGradeEffect,
  ContrastAdaptiveSharpenEffect,
  CrtEffect,
  CubeLutEffect,
  DDGIVolume,
  DebandEffect,
  DepthOfFieldEffect,
  Engine,
  ExposureAdjustmentEffect,
  FastBlurEffect,
  FilmSimulationEffect,
  FlyControlsImpl as FlyControls,
  FollowControlsImpl as FollowControls,
  HeatDistortionEffect,
  HeightFogEffect,
  Light,
  MeshRenderer,
  OceanSurface,
  OceanWaveSpectrum,
  OpenEngineError,
  OrbitControlsImpl as OrbitControls,
  PostProcessVolume,
  ScreenSpaceReflectionsEffect,
  ShadowSettingsEffect,
  SkyEnvironment,
  Transform,
  VhsEffect,
  VignetteEffect,
  VolumetricClouds,
  VolumetricFogEffect,
  WorldTransform
};
