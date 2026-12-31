// Tools/Docs/generate_engine_systems.py writes this file from the tables of ts/src.
// The names that people try. The TypeScript compiler prints what to write instead.

declare const noSuchName: unique symbol;

/** The type of a name that an object or an options object does not have. Each fits each other one, so `{ ...red }` of a material goes into the options of one. */
export interface Instead<Advice extends string> {
    readonly [noSuchName]: true;
}

declare module '../openengine.js' {
    interface Entity {
        /** @deprecated */ playAudio?: Instead<"Use 'playSound'.">;
        /** @deprecated */ playMusic?: Instead<"Use 'playSound'.">;
        /** @deprecated */ loadSound?: Instead<"Use 'playSound'.">;
        /** @deprecated */ sound?: Instead<"Use 'playSound'.">;
        /** @deprecated */ audio?: Instead<"Use 'playSound'.">;
        /** @deprecated */ visible?: Instead<"Use 'enabled'.">;
        /** @deprecated */ visibility?: Instead<"Use 'enabled'.">;
        /** @deprecated */ active?: Instead<"Use 'enabled'.">;
        /** @deprecated */ show?: Instead<"Use 'enabled'.">;
        /** @deprecated */ hide?: Instead<"Use 'enabled'.">;
        /** @deprecated */ userData?: Instead<"Use 'data'.">;
        /** @deprecated */ transform?: Instead<"Use 'position', 'rotation' and 'scale' of the entity itself.">;
        /** @deprecated */ getObjectByName?: Instead<"Use 'find'.">;
        /** @deprecated */ attach?: Instead<"Set child.parent = entity. Its position, rotation and scale then count from there, so write them again when it must stay where it is.">;
        /** @deprecated */ addChild?: Instead<"Set child.parent = entity.">;
        /** @deprecated */ setParent?: Instead<"Set child.parent = entity.">;
        /** @deprecated */ removeFromParent?: Instead<"Set entity.parent = null.">;
        /** @deprecated */ translateX?: Instead<"Change 'position'.">;
        /** @deprecated */ translateY?: Instead<"Change 'position'.">;
        /** @deprecated */ translateZ?: Instead<"Change 'position'.">;
        /** @deprecated */ translate?: Instead<"Change 'position'.">;
        /** @deprecated */ move?: Instead<"Change 'position'.">;
        /** @deprecated */ rotateOnWorldAxis?: Instead<"Use 'rotateWorldY' for the world's up axis.">;
        /** @deprecated */ dispose?: Instead<"Use 'destroy'.">;
        /** @deprecated */ delete?: Instead<"Use 'destroy'.">;
        /** @deprecated */ duplicate?: Instead<"Use 'clone'.">;
        /** @deprecated */ copy?: Instead<"Use 'clone'.">;
        /** @deprecated */ getWorldPosition?: Instead<"Use 'worldPosition'.">;
        /** @deprecated */ globalPosition?: Instead<"Use 'worldPosition'.">;
        /** @deprecated */ matrixWorld?: Instead<"Use 'worldPosition' for the place in the world.">;
        /** @deprecated */ getWorldDirection?: Instead<"Use 'forward'.">;
        /** @deprecated */ direction?: Instead<"Use 'forward'.">;
        /** @deprecated */ back?: Instead<"Use 'forward' with the opposite signs.">;
        /** @deprecated */ left?: Instead<"Use 'right' with the opposite signs.">;
        /** @deprecated */ down?: Instead<"Use 'up' with the opposite signs.">;
        /** @deprecated */ boundingBox?: Instead<"Use 'bounds'.">;
        /** @deprecated */ getSize?: Instead<"Use 'bounds'.">;
        /** @deprecated */ heightAt?: Instead<"Use scene.heightAt(x, z).">;
        /** @deprecated */ getHeightAt?: Instead<"Use scene.heightAt(x, z).">;
        /** @deprecated */ fov?: Instead<"The lens is a component: entity.set(Camera, { fovY: 40, nearZ: 0.1, farZ: 500 }).">;
        /** @deprecated */ fovY?: Instead<"The lens is a component: entity.set(Camera, { fovY: 40, nearZ: 0.1, farZ: 500 }).">;
        /** @deprecated */ near?: Instead<"The lens is a component: entity.set(Camera, { fovY: 40, nearZ: 0.1, farZ: 500 }).">;
        /** @deprecated */ far?: Instead<"The lens is a component: entity.set(Camera, { fovY: 40, nearZ: 0.1, farZ: 500 }).">;
        /** @deprecated */ light?: Instead<"The values of a lamp are in its component: entity.set(Light, { type: 'Point', intensity: 2_000_000 }).">;
        /** @deprecated */ intensity?: Instead<"The values of a lamp are in its component: entity.set(Light, { type: 'Point', intensity: 2_000_000 }).">;
        /** @deprecated */ antiAliasing?: Instead<"It is in the component of the camera: scene.camera.set(Camera, { antiAliasing: 'TAA' }).">;
        /** @deprecated */ antialias?: Instead<"It is in the component of the camera: scene.camera.set(Camera, { antiAliasing: 'TAA' }).">;
        /** @deprecated */ msaa?: Instead<"It is in the component of the camera: scene.camera.set(Camera, { antiAliasing: 'TAA' }).">;
        /** @deprecated */ on?: Instead<"Listen on the canvas, and scene.pick(event) says which entity is there.">;
        /** @deprecated */ addEventListener?: Instead<"Listen on the canvas, and scene.pick(event) says which entity is there.">;
        /** @deprecated */ onClick?: Instead<"Listen on the canvas, and scene.pick(event) says which entity is there.">;
        /** @deprecated */ onclick?: Instead<"Listen on the canvas, and scene.pick(event) says which entity is there.">;
        /** @deprecated */ animations?: Instead<"Use 'animation'.">;
        /** @deprecated */ mixer?: Instead<"Use 'animation'.">;
        /** @deprecated */ pos?: Instead<"Use 'position'.">;
        /** @deprecated */ rot?: Instead<"Use 'rotation', in degrees.">;
        /** @deprecated */ mesh?: Instead<"The mesh is chosen when the entity is made: scene.create({ mesh: 'Sphere' }).">;
        /** @deprecated */ geometry?: Instead<"The mesh is chosen when the entity is made: scene.create({ mesh: 'Sphere' }).">;
        /** @deprecated */ color?: Instead<"The color of a mesh is in its material: entity.material = scene.createMaterial({ baseColor: 'red' }). A light has its color in entity.get(Light).color.">;
        /** @deprecated */ materials?: Instead<"Use 'findMaterial', or traverse and read 'material' of each part.">;
        /** @deprecated */ opacity?: Instead<"It is in the material: entity.material.set({ opacity: 0.5 }).">;
        /** @deprecated */ alpha?: Instead<"It is in the material: entity.material.set({ opacity: 0.5 }).">;
        /** @deprecated */ transparent?: Instead<"It is in the material: entity.material.set({ opacity: 0.5 }).">;
        /** @deprecated */ mass?: Instead<"The library has no physics for a page yet.">;
        /** @deprecated */ castShadow?: Instead<"Use entity.get(MeshRenderer).shadowCasting.">;
        /** @deprecated */ receiveShadow?: Instead<"Use entity.get(MeshRenderer).receiveShadows.">;
    }

    interface Scene {
        /** @deprecated */ playAudio?: Instead<"Use 'playSound'.">;
        /** @deprecated */ playMusic?: Instead<"Use 'playSound'.">;
        /** @deprecated */ loadSound?: Instead<"Use 'playSound'.">;
        /** @deprecated */ sound?: Instead<"Use 'playSound'.">;
        /** @deprecated */ audio?: Instead<"Use 'playSound'.">;
        /** @deprecated */ add?: Instead<"scene.create and scene.load put an entity into the scene.">;
        /** @deprecated */ remove?: Instead<"Use entity.destroy().">;
        /** @deprecated */ getObjectByName?: Instead<"Use 'find'.">;
        /** @deprecated */ children?: Instead<"Use 'find' for one name, or 'query' for every entity with a component.">;
        /** @deprecated */ traverse?: Instead<"Use 'find' for one name, or 'query' for every entity with a component.">;
        /** @deprecated */ entities?: Instead<"Use 'find' for one name, or 'query' for every entity with a component.">;
        /** @deprecated */ objects?: Instead<"Use 'find' for one name, or 'query' for every entity with a component.">;
        /** @deprecated */ meshes?: Instead<"Use 'find' for one name, or 'query' for every entity with a component.">;
        /** @deprecated */ lights?: Instead<"Use 'find' for one name, or 'query' for every entity with a component.">;
        /** @deprecated */ describe?: Instead<"Use engine.describe().">;
        /** @deprecated */ raycast?: Instead<"Use 'pick'.">;
        /** @deprecated */ createLight?: Instead<"Give an entity of scene.create() a Light: lamp.set(Light, { type: 'Point', intensity: 2_000_000 }).">;
        /** @deprecated */ addLight?: Instead<"Give an entity of scene.create() a Light: lamp.set(Light, { type: 'Point', intensity: 2_000_000 }).">;
        /** @deprecated */ createMesh?: Instead<"Use 'create'.">;
        /** @deprecated */ createEntity?: Instead<"Use 'create'.">;
        /** @deprecated */ instantiate?: Instead<"Use 'create'.">;
        /** @deprecated */ ambient?: Instead<"The light from all sides comes from the sky: scene.sky.entity.set(SkyEnvironment, { iblIntensity: 2 }) makes it twice as strong.">;
        /** @deprecated */ ambientLight?: Instead<"The light from all sides comes from the sky: scene.sky.entity.set(SkyEnvironment, { iblIntensity: 2 }) makes it twice as strong.">;
        /** @deprecated */ physics?: Instead<"The library has no physics for a page yet.">;
        /** @deprecated */ gravity?: Instead<"The library has no physics for a page yet.">;
        /** @deprecated */ exposure?: Instead<"Use scene.camera.set(Camera, { exposureCompensation: 1 }).">;
        /** @deprecated */ timeOfDay?: Instead<"Use scene.sky.timeOfDay.">;
        /** @deprecated */ mainCamera?: Instead<"Use 'camera'.">;
        /** @deprecated */ activeCamera?: Instead<"Use 'camera'.">;
        /** @deprecated */ setCamera?: Instead<"Set the property: scene.camera = other.">;
        /** @deprecated */ setActiveCamera?: Instead<"Set the property: scene.camera = other.">;
        /** @deprecated */ switchCamera?: Instead<"Set the property: scene.camera = other.">;
        /** @deprecated */ bloom?: Instead<"The glow is an effect of the picture: scene.effects.set(BloomEffect, { enabled: false }) switches it off.">;
        /** @deprecated */ environment?: Instead<"The light from all sides comes from the sky: scene.sky.entity.set(SkyEnvironment, { iblIntensity: 2 }) makes it twice as strong.">;
        /** @deprecated */ clearColor?: Instead<"Use 'background'.">;
        /** @deprecated */ backgroundColor?: Instead<"Use 'background'.">;
        /** @deprecated */ fog?: Instead<"The haze is an effect of the picture: scene.effects.set(HeightFogEffect, { enabled: false }) switches it off, and scene.effects.set(HeightFogEffect, { minDistance: 20, smoothLength: 20, maxDistance: 100 }) makes a fog of it.">;
        /** @deprecated */ wind?: Instead<"Use 'windAt' for the wind at a point.">;
        /** @deprecated */ getWind?: Instead<"Use 'windAt' for the wind at a point.">;
        /** @deprecated */ getWindAt?: Instead<"Use 'windAt' for the wind at a point.">;
        /** @deprecated */ terrain?: Instead<"Use 'createTerrain'.">;
        /** @deprecated */ addTerrain?: Instead<"Use 'createTerrain'.">;
        /** @deprecated */ createGround?: Instead<"Use 'createTerrain'.">;
        /** @deprecated */ sea?: Instead<"Use 'createSea'. The y of the entity that it gives is the level of the water.">;
        /** @deprecated */ ocean?: Instead<"Use 'createSea'. The y of the entity that it gives is the level of the water.">;
        /** @deprecated */ water?: Instead<"Use 'createSea'. The y of the entity that it gives is the level of the water.">;
        /** @deprecated */ addWater?: Instead<"Use 'createSea'. The y of the entity that it gives is the level of the water.">;
        /** @deprecated */ addSea?: Instead<"Use 'createSea'. The y of the entity that it gives is the level of the water.">;
        /** @deprecated */ createWater?: Instead<"Use 'createSea'. The y of the entity that it gives is the level of the water.">;
        /** @deprecated */ createOcean?: Instead<"Use 'createSea'. The y of the entity that it gives is the level of the water.">;
        /** @deprecated */ getHeight?: Instead<"Use 'heightAt'.">;
        /** @deprecated */ getHeightAt?: Instead<"Use 'heightAt'.">;
        /** @deprecated */ getTerrainHeight?: Instead<"Use 'heightAt'.">;
        /** @deprecated */ sampleHeight?: Instead<"Use 'heightAt'.">;
        /** @deprecated */ groundHeight?: Instead<"Use 'heightAt'.">;
        /** @deprecated */ antiAliasing?: Instead<"Use scene.camera.set(Camera, { antiAliasing: 'TAA' }).">;
        /** @deprecated */ antialias?: Instead<"Use scene.camera.set(Camera, { antiAliasing: 'TAA' }).">;
        /** @deprecated */ msaa?: Instead<"Use scene.camera.set(Camera, { antiAliasing: 'TAA' }).">;
        /** @deprecated */ volume?: Instead<"Use 'effects' for the effects of the whole picture.">;
        /** @deprecated */ postProcessing?: Instead<"Use 'effects'.">;
    }

    interface Engine {
        /** @deprecated */ start?: Instead<"Use 'run'.">;
        /** @deprecated */ play?: Instead<"Use 'run'.">;
        /** @deprecated */ pause?: Instead<"Use 'stop' to stop the frames.">;
        /** @deprecated */ destroy?: Instead<"Use 'dispose'.">;
        /** @deprecated */ render?: Instead<"'run' draws every frame; do the page's own work in 'onFrame'.">;
        /** @deprecated */ update?: Instead<"Use 'onFrame'.">;
        /** @deprecated */ tick?: Instead<"Use 'onFrame'.">;
        /** @deprecated */ setAnimationLoop?: Instead<"Use 'onFrame'.">;
        /** @deprecated */ on?: Instead<"Use 'onFrame'.">;
        /** @deprecated */ addEventListener?: Instead<"Use 'onFrame'.">;
        /** @deprecated */ onUpdate?: Instead<"Use 'onFrame'.">;
        /** @deprecated */ loop?: Instead<"Use 'onFrame'.">;
        /** @deprecated */ requestAnimationFrame?: Instead<"Use 'onFrame'.">;
        /** @deprecated */ time?: Instead<"Add up the first value of engine.onFrame((dt) => ...).">;
        /** @deprecated */ clock?: Instead<"Add up the first value of engine.onFrame((dt) => ...).">;
        /** @deprecated */ elapsedTime?: Instead<"Add up the first value of engine.onFrame((dt) => ...).">;
        /** @deprecated */ deltaTime?: Instead<"It is the first value of engine.onFrame((dt) => ...).">;
        /** @deprecated */ resize?: Instead<"The engine follows the size of the canvas.">;
        /** @deprecated */ setSize?: Instead<"The engine follows the size of the canvas.">;
        /** @deprecated */ setPixelRatio?: Instead<"For half the width and height use engine.scene.camera.set(Camera, { renderScale: 0.5 }). 'maxDrawingBufferPixels' of Engine.create limits the count of all pixels, and Infinity there gives each pixel of the screen.">;
        /** @deprecated */ capture?: Instead<"Use 'screenshot'.">;
        /** @deprecated */ toBlob?: Instead<"Use 'screenshot'.">;
        /** @deprecated */ toDataURL?: Instead<"Use 'screenshot'.">;
        /** @deprecated */ readPixels?: Instead<"Use 'screenshot'.">;
        /** @deprecated */ onReady?: Instead<"Use 'whenReady'.">;
        /** @deprecated */ onLoad?: Instead<"Use 'whenReady'.">;
        /** @deprecated */ debug?: Instead<"Use 'describe'.">;
        /** @deprecated */ inspect?: Instead<"Use 'describe'.">;
        /** @deprecated */ info?: Instead<"Use 'describe'.">;
        /** @deprecated */ errors?: Instead<"Use 'describe'.">;
        /** @deprecated */ saves?: Instead<"Give 'saves' to Engine.create. engine.savesState tells whether the browser keeps the saves of the game.">;
        /** @deprecated */ saveState?: Instead<"Give 'saves' to Engine.create. engine.savesState tells whether the browser keeps the saves of the game.">;
        /** @deprecated */ persistent?: Instead<"Give 'saves' to Engine.create. engine.savesState tells whether the browser keeps the saves of the game.">;
        /** @deprecated */ camera?: Instead<"Use 'scene.camera'.">;
        /** @deprecated */ load?: Instead<"Use engine.scene.load(url).">;
        /** @deprecated */ keyboard?: Instead<"Use engine.input.isKeyDown('KeyW').">;
        /** @deprecated */ keys?: Instead<"Use engine.input.isKeyDown('KeyW').">;
        /** @deprecated */ isKeyDown?: Instead<"Use engine.input.isKeyDown('KeyW').">;
        /** @deprecated */ mouse?: Instead<"Use engine.input.mousePosition.">;
        /** @deprecated */ pointer?: Instead<"Use engine.input.mousePosition.">;
        /** @deprecated */ touches?: Instead<"Use engine.input.mousePosition: the first finger is the mouse.">;
        /** @deprecated */ gamepad?: Instead<"Read navigator.getGamepads() in engine.onFrame.">;
        /** @deprecated */ gamepads?: Instead<"Read navigator.getGamepads() in engine.onFrame.">;
        /** @deprecated */ antiAliasing?: Instead<"Use engine.scene.camera.set(Camera, { antiAliasing: 'TAA' }).">;
        /** @deprecated */ antialias?: Instead<"Use engine.scene.camera.set(Camera, { antiAliasing: 'TAA' }).">;
        /** @deprecated */ msaa?: Instead<"Use engine.scene.camera.set(Camera, { antiAliasing: 'TAA' }).">;
        /** @deprecated */ background?: Instead<"Set it on the scene: engine.scene.background = 'white'.">;
        /** @deprecated */ backgroundColor?: Instead<"Set it on the scene: engine.scene.background = 'white'.">;
        /** @deprecated */ clearColor?: Instead<"Set it on the scene: engine.scene.background = 'white'.">;
        /** @deprecated */ create?: Instead<"Use engine.scene.create({ mesh: 'Cube' }).">;
        /** @deprecated */ add?: Instead<"Use engine.scene.create({ mesh: 'Cube' }).">;
    }

    interface Input {
        /** @deprecated */ keys?: Instead<"Use isKeyDown('KeyW').">;
        /** @deprecated */ keyboard?: Instead<"Use isKeyDown('KeyW').">;
        /** @deprecated */ isDown?: Instead<"Use isKeyDown('KeyW').">;
        /** @deprecated */ isPressed?: Instead<"Use isKeyDown('KeyW').">;
        /** @deprecated */ pressed?: Instead<"Use isKeyDown('KeyW').">;
        /** @deprecated */ getKey?: Instead<"Use isKeyDown('KeyW').">;
        /** @deprecated */ isKeyPressed?: Instead<"Use isKeyDown('KeyW').">;
        /** @deprecated */ isHeld?: Instead<"Use isKeyDown('KeyW').">;
        /** @deprecated */ isKeyUp?: Instead<"A key is up when isKeyDown('KeyW') is false.">;
        /** @deprecated */ getKeyDown?: Instead<"Use wasKeyPressed('Space').">;
        /** @deprecated */ wasPressed?: Instead<"Use wasKeyPressed('Space').">;
        /** @deprecated */ justPressed?: Instead<"Use wasKeyPressed('Space').">;
        /** @deprecated */ isKeyJustPressed?: Instead<"Use wasKeyPressed('Space').">;
        /** @deprecated */ pressedKey?: Instead<"Use wasKeyPressed('Space').">;
        /** @deprecated */ getKeyUp?: Instead<"Use wasKeyReleased('Space').">;
        /** @deprecated */ wasReleased?: Instead<"Use wasKeyReleased('Space').">;
        /** @deprecated */ justReleased?: Instead<"Use wasKeyReleased('Space').">;
        /** @deprecated */ axis?: Instead<"Use 'move'.">;
        /** @deprecated */ getAxis?: Instead<"Use 'move'.">;
        /** @deprecated */ axes?: Instead<"Use 'move'.">;
        /** @deprecated */ movement?: Instead<"Use 'move'.">;
        /** @deprecated */ direction?: Instead<"Use 'move'.">;
        /** @deprecated */ horizontal?: Instead<"Use 'move.x'.">;
        /** @deprecated */ vertical?: Instead<"Use 'move.y'.">;
        /** @deprecated */ mouse?: Instead<"Use 'mousePosition', 'mouseDelta' and 'mouseScroll'.">;
        /** @deprecated */ pointer?: Instead<"Use 'mousePosition', 'mouseDelta' and 'mouseScroll'.">;
        /** @deprecated */ pointerPosition?: Instead<"Use 'mousePosition'.">;
        /** @deprecated */ mouseX?: Instead<"Use 'mousePosition.x'.">;
        /** @deprecated */ mouseY?: Instead<"Use 'mousePosition.y'.">;
        /** @deprecated */ mouseMovement?: Instead<"Use 'mouseDelta', for an angle in degrees.">;
        /** @deprecated */ movementX?: Instead<"Use 'mouseDelta', for an angle in degrees.">;
        /** @deprecated */ movementY?: Instead<"Use 'mouseDelta', for an angle in degrees.">;
        /** @deprecated */ pointerDelta?: Instead<"Use 'mouseDelta', for an angle in degrees.">;
        /** @deprecated */ wheel?: Instead<"Use 'mouseScroll', where y above 0 is away from the visitor.">;
        /** @deprecated */ scroll?: Instead<"Use 'mouseScroll', where y above 0 is away from the visitor.">;
        /** @deprecated */ mouseWheel?: Instead<"Use 'mouseScroll', where y above 0 is away from the visitor.">;
        /** @deprecated */ scrollDelta?: Instead<"Use 'mouseScroll', where y above 0 is away from the visitor.">;
        /** @deprecated */ mouseScrollDelta?: Instead<"Use 'mouseScroll', where y above 0 is away from the visitor.">;
        /** @deprecated */ wheelDelta?: Instead<"Use 'mouseScroll', where y above 0 is away from the visitor.">;
        /** @deprecated */ deltaX?: Instead<"Use 'mouseScroll', where y above 0 is away from the visitor.">;
        /** @deprecated */ deltaY?: Instead<"Use 'mouseScroll', where y above 0 is away from the visitor.">;
        /** @deprecated */ isMouseDown?: Instead<"Use isMouseButtonDown('Left').">;
        /** @deprecated */ getMouseButton?: Instead<"Use isMouseButtonDown('Left').">;
        /** @deprecated */ mouseButtons?: Instead<"Use isMouseButtonDown('Left').">;
        /** @deprecated */ isMousePressed?: Instead<"Use isMouseButtonDown('Left').">;
        /** @deprecated */ isPointerDown?: Instead<"Use isMouseButtonDown('Left').">;
        /** @deprecated */ isButtonDown?: Instead<"Use isMouseButtonDown('Left').">;
        /** @deprecated */ getMouseButtonDown?: Instead<"Use wasMouseButtonPressed('Left').">;
        /** @deprecated */ getMouseButtonUp?: Instead<"Use wasMouseButtonReleased('Left').">;
        /** @deprecated */ touch?: Instead<"The first finger is the mouse. For two fingers use the controls, or the browser's own pointer events.">;
        /** @deprecated */ touches?: Instead<"The first finger is the mouse. For two fingers use the controls, or the browser's own pointer events.">;
        /** @deprecated */ fingers?: Instead<"The first finger is the mouse. For two fingers use the controls, or the browser's own pointer events.">;
        /** @deprecated */ pinch?: Instead<"The first finger is the mouse. For two fingers use the controls, or the browser's own pointer events.">;
        /** @deprecated */ gamepad?: Instead<"Read navigator.getGamepads() in engine.onFrame.">;
        /** @deprecated */ gamepads?: Instead<"Read navigator.getGamepads() in engine.onFrame.">;
        /** @deprecated */ getGamepads?: Instead<"Read navigator.getGamepads() in engine.onFrame.">;
        /** @deprecated */ on?: Instead<"Ask in engine.onFrame: input.wasKeyPressed('Space'). For an event of the browser use canvas.addEventListener.">;
        /** @deprecated */ addEventListener?: Instead<"Ask in engine.onFrame: input.wasKeyPressed('Space'). For an event of the browser use canvas.addEventListener.">;
        /** @deprecated */ onKeyDown?: Instead<"Ask in engine.onFrame: input.wasKeyPressed('Space'). For an event of the browser use canvas.addEventListener.">;
        /** @deprecated */ lockPointer?: Instead<"Call canvas.requestPointerLock() in a click: 'mouseDelta' goes on while the pointer is locked.">;
        /** @deprecated */ requestPointerLock?: Instead<"Call canvas.requestPointerLock() in a click: 'mouseDelta' goes on while the pointer is locked.">;
        /** @deprecated */ pointerLock?: Instead<"Call canvas.requestPointerLock() in a click: 'mouseDelta' goes on while the pointer is locked.">;
        /** @deprecated */ lock?: Instead<"Call canvas.requestPointerLock() in a click: 'mouseDelta' goes on while the pointer is locked.">;
        /** @deprecated */ exitPointerLock?: Instead<"Call document.exitPointerLock().">;
    }

    interface OrbitControls {
        /** @deprecated */ damping?: Instead<"Use 'dampingFactor', the part of the way in 1/60 s.">;
        /** @deprecated */ autoRotateSpeed?: Instead<"Use 'autoRotate', in degrees per second.">;
        /** @deprecated */ lookAt?: Instead<"Set 'target', or call 'frame'.">;
        /** @deprecated */ setTarget?: Instead<"Set 'target', or call 'frame'.">;
        /** @deprecated */ focus?: Instead<"Set 'target', or call 'frame'.">;
        /** @deprecated */ follow?: Instead<"Set the target in each frame: controls.target.copy(car.position).">;
        /** @deprecated */ fit?: Instead<"Use 'frame'.">;
        /** @deprecated */ reset?: Instead<"Use 'frame'.">;
        /** @deprecated */ zoom?: Instead<"Use 'distance'.">;
        /** @deprecated */ radius?: Instead<"Use 'distance'.">;
        /** @deprecated */ minZoom?: Instead<"Use 'minDistance'.">;
        /** @deprecated */ maxZoom?: Instead<"Use 'maxDistance'.">;
        /** @deprecated */ on?: Instead<"The controls have no events: listen on the canvas for 'pointerdown' and 'wheel'.">;
        /** @deprecated */ addEventListener?: Instead<"The controls have no events: listen on the canvas for 'pointerdown' and 'wheel'.">;
        /** @deprecated */ onChange?: Instead<"The controls have no events: listen on the canvas for 'pointerdown' and 'wheel'.">;
        /** @deprecated */ position?: Instead<"Set 'target', 'distance', 'heading' and 'elevation'.">;
        /** @deprecated */ pitch?: Instead<"Use 'elevation', which is positive above the target.">;
        /** @deprecated */ yaw?: Instead<"Use 'heading'.">;
        /** @deprecated */ azimuth?: Instead<"Use 'heading'.">;
        /** @deprecated */ getAzimuthalAngle?: Instead<"Use 'heading', in degrees.">;
        /** @deprecated */ getPolarAngle?: Instead<"Use 'elevation', in degrees above the target.">;
        /** @deprecated */ minPolarAngle?: Instead<"Use 'maxElevation', in degrees above the target: 90 is straight above it.">;
        /** @deprecated */ maxPolarAngle?: Instead<"Use 'minElevation', in degrees above the target: 0 keeps the camera level with it or higher.">;
    }

    interface FlyControls {
        /** @deprecated */ movementSpeed?: Instead<"Use 'speed', in meters a second.">;
        /** @deprecated */ moveSpeed?: Instead<"Use 'speed', in meters a second.">;
        /** @deprecated */ rollSpeed?: Instead<"The camera stays level.">;
        /** @deprecated */ rotateSpeed?: Instead<"Use 'lookSpeed'.">;
        /** @deprecated */ position?: Instead<"Move the camera itself: the controls go on from there.">;
        /** @deprecated */ rotation?: Instead<"Move the camera itself: the controls go on from there.">;
        /** @deprecated */ target?: Instead<"Turn the camera itself: scene.camera.lookAt(car).">;
        /** @deprecated */ lock?: Instead<"A drag turns the camera: the controls leave the pointer on the page.">;
        /** @deprecated */ dragToLook?: Instead<"A drag turns the camera: the controls leave the pointer on the page.">;
        /** @deprecated */ pointerSpeed?: Instead<"Use 'lookSpeed'.">;
        /** @deprecated */ boostSpeed?: Instead<"Use 'boost', the factor of the speed while Shift is down.">;
        /** @deprecated */ lookAt?: Instead<"Turn the camera itself: scene.camera.lookAt(car).">;
        /** @deprecated */ dampingFactor?: Instead<"The camera turns and flies with the visitor, without a delay.">;
        /** @deprecated */ damping?: Instead<"The camera turns and flies with the visitor, without a delay.">;
    }

    interface FollowControls {
        /** @deprecated */ target?: Instead<"End these controls with dispose(), and make new ones: new FollowControls(scene.camera, car).">;
        /** @deprecated */ follow?: Instead<"End these controls with dispose(), and make new ones: new FollowControls(scene.camera, car).">;
        /** @deprecated */ setTarget?: Instead<"End these controls with dispose(), and make new ones: new FollowControls(scene.camera, car).">;
        /** @deprecated */ offset?: Instead<"Use 'distance' and 'height': the camera stands behind the target.">;
        /** @deprecated */ position?: Instead<"Use 'distance' and 'height': the camera stands behind the target.">;
        /** @deprecated */ heading?: Instead<"Use 'distance' and 'height': the camera stands behind the target.">;
        /** @deprecated */ elevation?: Instead<"Use 'distance' and 'height': the camera stands behind the target.">;
        /** @deprecated */ damping?: Instead<"Use 'smoothing', in seconds.">;
        /** @deprecated */ dampingFactor?: Instead<"Use 'smoothing', in seconds.">;
        /** @deprecated */ lookAt?: Instead<"The camera looks at the middle of the target. Follow an entity at another place: scene.create({ parent: car, position: [0, 2, 0] }).">;
    }

    interface Material {
        /** @deprecated */ color?: Instead<"Change it with material.set({ baseColor: 'blue' }).">;
        /** @deprecated */ map?: Instead<"Change it with material.set({ baseColor: 'blue' }).">;
        /** @deprecated */ texture?: Instead<"Change it with material.set({ baseColor: 'blue' }).">;
        /** @deprecated */ metalness?: Instead<"Change it with material.set({ baseColor: 'blue' }).">;
        /** @deprecated */ needsUpdate?: Instead<"A change shows on the next frame by itself.">;
        /** @deprecated */ alpha?: Instead<"Change it with material.set({ opacity: 0.5 }).">;
        /** @deprecated */ emissive?: Instead<"A page cannot make a glowing material yet: a .glb file can bring one.">;
        /** @deprecated */ normalMap?: Instead<"A page cannot give a material this picture yet: a .glb file can bring it.">;
        /** @deprecated */ roughnessMap?: Instead<"A page cannot give a material this picture yet: a .glb file can bring it.">;
        /** @deprecated */ clone?: Instead<"Call scene.createMaterial again.">;
    }

    interface Sound {
        /** @deprecated */ gain?: Instead<"Use 'volume': 0.5 is half as loud.">;
        /** @deprecated */ loudness?: Instead<"Use 'volume': 0.5 is half as loud.">;
        /** @deprecated */ rate?: Instead<"Use 'pitch': 2 plays twice as fast and an octave higher.">;
        /** @deprecated */ playbackRate?: Instead<"Use 'pitch': 2 plays twice as fast and an octave higher.">;
        /** @deprecated */ speed?: Instead<"Use 'pitch': 2 plays twice as fast and an octave higher.">;
        /** @deprecated */ setVolume?: Instead<"Use 'volume': 0.5 is half as loud.">;
        /** @deprecated */ setPlaybackRate?: Instead<"Use 'pitch': 2 plays twice as fast and an octave higher.">;
        /** @deprecated */ loop?: Instead<"Give it to the call: playSound('music.mp3', { loop: true }).">;
        /** @deprecated */ setLoop?: Instead<"Give it to the call: playSound('music.mp3', { loop: true }).">;
        /** @deprecated */ minDistance?: Instead<"Give 'minDistance' to the call: car.playSound('sounds/horn.mp3', { minDistance: 2 }).">;
        /** @deprecated */ refDistance?: Instead<"Give 'minDistance' to the call: car.playSound('sounds/horn.mp3', { minDistance: 2 }).">;
        /** @deprecated */ setRefDistance?: Instead<"Give 'minDistance' to the call: car.playSound('sounds/horn.mp3', { minDistance: 2 }).">;
        /** @deprecated */ play?: Instead<"Call 'playSound' again: each call plays the file from its start.">;
        /** @deprecated */ start?: Instead<"Call 'playSound' again: each call plays the file from its start.">;
        /** @deprecated */ pause?: Instead<"A sound cannot pause. A 'volume' of 0 makes it silent, and 'stop' ends it.">;
        /** @deprecated */ resume?: Instead<"A sound cannot pause. A 'volume' of 0 makes it silent, and 'stop' ends it.">;
        /** @deprecated */ currentTime?: Instead<"A sound plays from its start.">;
        /** @deprecated */ seek?: Instead<"A sound plays from its start.">;
        /** @deprecated */ muted?: Instead<"Use 'volume': 0 is silent.">;
        /** @deprecated */ onended?: Instead<"Read 'isPlaying' in engine.onFrame: it is false after the end.">;
        /** @deprecated */ onEnded?: Instead<"Read 'isPlaying' in engine.onFrame: it is false after the end.">;
        /** @deprecated */ position?: Instead<"The sound of entity.playSound follows its entity.">;
    }

    interface SunView {
        /** @deprecated */ position?: Instead<"The sky places the sun: set scene.sky.timeOfDay and scene.sky.northHeading.">;
        /** @deprecated */ rotation?: Instead<"The sky places the sun: set scene.sky.timeOfDay and scene.sky.northHeading.">;
        /** @deprecated */ direction?: Instead<"The sky places the sun: set scene.sky.timeOfDay and scene.sky.northHeading.">;
        /** @deprecated */ target?: Instead<"The sky places the sun: set scene.sky.timeOfDay and scene.sky.northHeading.">;
        /** @deprecated */ elevation?: Instead<"The sky places the sun: set scene.sky.timeOfDay and scene.sky.northHeading.">;
        /** @deprecated */ azimuth?: Instead<"The sky places the sun: set scene.sky.timeOfDay and scene.sky.northHeading.">;
        /** @deprecated */ castShadow?: Instead<"Use 'castsShadows'.">;
        /** @deprecated */ shadows?: Instead<"Use 'castsShadows'.">;
        /** @deprecated */ shadow?: Instead<"Use 'castsShadows' and 'shadowMapSize'.">;
        /** @deprecated */ mapSize?: Instead<"Use 'shadowMapSize'.">;
        /** @deprecated */ shadowResolution?: Instead<"Use 'shadowMapSize'.">;
        /** @deprecated */ shadowDistance?: Instead<"Call scene.effects.set(ShadowSettingsEffect, { maxShadowDistance: 40 }), in meters.">;
        /** @deprecated */ brightness?: Instead<"Use 'intensity', in lux.">;
        /** @deprecated */ visible?: Instead<"Use 'enabled'.">;
    }

    interface SkyView {
        /** @deprecated */ time?: Instead<"Use 'timeOfDay', in hours.">;
        /** @deprecated */ hour?: Instead<"Use 'timeOfDay', in hours.">;
        /** @deprecated */ visible?: Instead<"Use 'enabled'.">;
        /** @deprecated */ clouds?: Instead<"The clouds are an effect of the picture: scene.effects.set(VolumetricClouds, { enabled: false }) switches them off.">;
        /** @deprecated */ sunHeading?: Instead<"Use 'northHeading': it turns the path of the sun.">;
        /** @deprecated */ intensity?: Instead<"scene.sky.entity.set(SkyEnvironment, { iblIntensity: 2 }) makes the light of the sky twice as strong.">;
    }

    interface AnimationView {
        /** @deprecated */ stop?: Instead<"Use 'pause'.">;
        /** @deprecated */ currentTime?: Instead<"Use 'time'.">;
        /** @deprecated */ seek?: Instead<"Assign 'time'.">;
        /** @deprecated */ speed?: Instead<"Give it to play: play('Run', { speed: 2 }).">;
        /** @deprecated */ timeScale?: Instead<"Give it to play: play('Run', { speed: 2 }).">;
        /** @deprecated */ loop?: Instead<"Give it to play: play('Jump', { loop: false }).">;
        /** @deprecated */ crossFade?: Instead<"Give play a fade in seconds: play('Run', { fade: 0.3 }).">;
        /** @deprecated */ crossFadeTo?: Instead<"Give play a fade in seconds: play('Run', { fade: 0.3 }).">;
        /** @deprecated */ fadeIn?: Instead<"Give play a fade in seconds: play('Run', { fade: 0.3 }).">;
    }

    interface CreateOptions {
        /** @deprecated */ color?: Instead<"Give the mesh a material: material: scene.createMaterial({ baseColor: 'red' }).">;
        /** @deprecated */ baseColor?: Instead<"Give the mesh a material: material: scene.createMaterial({ baseColor: 'red' }).">;
        /** @deprecated */ type?: Instead<"Use 'mesh'.">;
        /** @deprecated */ geometry?: Instead<"Use 'mesh'.">;
        /** @deprecated */ shape?: Instead<"Use 'mesh'.">;
        /** @deprecated */ size?: Instead<"Use 'scale': 2 makes a cube of 2 m.">;
        /** @deprecated */ visible?: Instead<"Set entity.enabled = false after the call.">;
        /** @deprecated */ enabled?: Instead<"Set entity.enabled = false after the call.">;
        /** @deprecated */ light?: Instead<"Give the new entity a Light: lamp.set(Light, { type: 'Point', intensity: 2_000_000 }).">;
    }

    interface EngineOptions {
        /** @deprecated */ container?: Instead<"Use 'canvas', with the <canvas> element.">;
        /** @deprecated */ element?: Instead<"Use 'canvas', with the <canvas> element.">;
        /** @deprecated */ alpha?: Instead<"Set it on the scene, before engine.run(): engine.scene.background = 'transparent', or a color.">;
        /** @deprecated */ transparent?: Instead<"Set it on the scene, before engine.run(): engine.scene.background = 'transparent', or a color.">;
        /** @deprecated */ background?: Instead<"Set it on the scene, before engine.run(): engine.scene.background = 'transparent', or a color.">;
        /** @deprecated */ save?: Instead<"Use 'saves'.">;
        /** @deprecated */ saveKey?: Instead<"Use 'saves'.">;
        /** @deprecated */ storage?: Instead<"The browser keeps the saves of a game by itself; 'saves' gives them a name of their own.">;
        /** @deprecated */ persist?: Instead<"The browser keeps the saves of a game by itself; 'saves' gives them a name of their own.">;
        /** @deprecated */ pixelRatio?: Instead<"The picture follows the pixels of the screen. For half the width and height use engine.scene.camera.set(Camera, { renderScale: 0.5 }). 'maxDrawingBufferPixels' limits the count of all pixels, and Infinity there gives each pixel of the screen.">;
        /** @deprecated */ dpr?: Instead<"The picture follows the pixels of the screen. For half the width and height use engine.scene.camera.set(Camera, { renderScale: 0.5 }). 'maxDrawingBufferPixels' limits the count of all pixels, and Infinity there gives each pixel of the screen.">;
        /** @deprecated */ antialias?: Instead<"The edges are smooth already: scene.camera.set(Camera, { antiAliasing: 'Off' }) switches that off.">;
    }

    interface EntitySoundOptions {
        /** @deprecated */ gain?: Instead<"Use 'volume': 0.5 is half as loud.">;
        /** @deprecated */ loudness?: Instead<"Use 'volume': 0.5 is half as loud.">;
        /** @deprecated */ rate?: Instead<"Use 'pitch': 2 plays twice as fast and an octave higher.">;
        /** @deprecated */ playbackRate?: Instead<"Use 'pitch': 2 plays twice as fast and an octave higher.">;
        /** @deprecated */ speed?: Instead<"Use 'pitch': 2 plays twice as fast and an octave higher.">;
        /** @deprecated */ distance?: Instead<"Use 'minDistance': the meters around the entity at full volume.">;
        /** @deprecated */ radius?: Instead<"Use 'minDistance': the meters around the entity at full volume.">;
        /** @deprecated */ refDistance?: Instead<"Use 'minDistance': the meters around the entity at full volume.">;
        /** @deprecated */ position?: Instead<"The sound comes from the entity and follows it.">;
    }

    interface FollowOptions {
        /** @deprecated */ offset?: Instead<"Use 'distance' and 'height': the camera stands behind the target.">;
        /** @deprecated */ smoothing?: Instead<"Set it on the controls: controls.smoothing = 0.25.">;
        /** @deprecated */ damping?: Instead<"Set it on the controls: controls.smoothing = 0.25.">;
    }

    interface FrameOptions {
        /** @deprecated */ distance?: Instead<"The distance comes from the size of the entity: change controls.distance after the call.">;
        /** @deprecated */ duration?: Instead<"Use 'seconds'.">;
        /** @deprecated */ pitch?: Instead<"Use 'elevation', which is positive above the entity.">;
        /** @deprecated */ yaw?: Instead<"Use 'heading'.">;
        /** @deprecated */ azimuth?: Instead<"Use 'heading'.">;
        /** @deprecated */ margin?: Instead<"Change controls.distance after the call: controls.frame(model).distance *= 1.5 steps back.">;
        /** @deprecated */ padding?: Instead<"Change controls.distance after the call: controls.frame(model).distance *= 1.5 steps back.">;
        /** @deprecated */ zoom?: Instead<"Change controls.distance after the call: controls.frame(model).distance *= 1.5 steps back.">;
    }

    interface LoadOptions {
        /** @deprecated */ onGround?: Instead<"Use anchor: 'Bottom'.">;
        /** @deprecated */ center?: Instead<"Use anchor: 'Center'.">;
        /** @deprecated */ material?: Instead<"Give its meshes a material after the load: model.traverse((part) => { if (part.has(MeshRenderer)) part.material = red; }).">;
    }

    interface MaterialOptions {
        /** @deprecated */ color?: Instead<"Use 'baseColor'.">;
        /** @deprecated */ map?: Instead<"Use 'baseColorTexture'.">;
        /** @deprecated */ texture?: Instead<"Use 'baseColorTexture'.">;
        /** @deprecated */ metalness?: Instead<"Use 'metallic'.">;
        /** @deprecated */ emissive?: Instead<"A page cannot make a glowing material yet: a .glb file can bring one.">;
        /** @deprecated */ normalMap?: Instead<"A page cannot give a material this picture yet: a .glb file can bring it.">;
        /** @deprecated */ roughnessMap?: Instead<"A page cannot give a material this picture yet: a .glb file can bring it.">;
        /** @deprecated */ alphaMap?: Instead<"A page cannot cut holes in a material yet: a .glb file can bring them.">;
        /** @deprecated */ alphaTest?: Instead<"A page cannot cut holes in a material yet: a .glb file can bring them.">;
        /** @deprecated */ alpha?: Instead<"Use 'opacity', from 0 to 1.">;
    }

    interface PlayOptions {
        /** @deprecated */ timeScale?: Instead<"Use 'speed'.">;
        /** @deprecated */ fadeDuration?: Instead<"Use 'fade'.">;
        /** @deprecated */ crossFade?: Instead<"Use 'fade'.">;
    }

    interface QueryOptions {
        /** @deprecated */ disabled?: Instead<"Use 'includeDisabled': true gives the entities that are switched off too.">;
        /** @deprecated */ enabled?: Instead<"Use 'includeDisabled': true gives the entities that are switched off too.">;
        /** @deprecated */ includeInactive?: Instead<"Use 'includeDisabled': true gives the entities that are switched off too.">;
        /** @deprecated */ all?: Instead<"Use 'includeDisabled': true gives the entities that are switched off too.">;
    }

    interface ScreenshotOptions {
        /** @deprecated */ format?: Instead<"Use 'type'.">;
        /** @deprecated */ mimeType?: Instead<"Use 'type'.">;
        /** @deprecated */ width?: Instead<"The picture has the size of the drawing buffer of the canvas.">;
        /** @deprecated */ height?: Instead<"The picture has the size of the drawing buffer of the canvas.">;
        /** @deprecated */ scale?: Instead<"The picture has the size of the drawing buffer of the canvas.">;
    }

    interface SeaOptions {
        /** @deprecated */ position?: Instead<"The sea lies everywhere at one height: use 'level'.">;
        /** @deprecated */ height?: Instead<"Use 'level' for the height of the calm water.">;
        /** @deprecated */ y?: Instead<"Use 'level'.">;
        /** @deprecated */ size?: Instead<"The sea goes to the horizon. Land above its level is dry.">;
        /** @deprecated */ color?: Instead<"Set the color of deep water on the sea that the call gives: sea.set(OceanSurface, { deepColor }).">;
        /** @deprecated */ wind?: Instead<"The wind of the scene moves the waves, and a page cannot change it yet. sea.set(OceanWaveSpectrum, { multiplier: 0.5 }) makes the waves half as high.">;
        /** @deprecated */ waves?: Instead<"Set the height of the waves on the sea that the call gives: sea.set(OceanWaveSpectrum, { multiplier: 0.5 }) makes them half as high.">;
        /** @deprecated */ waveHeight?: Instead<"Set the height of the waves on the sea that the call gives: sea.set(OceanWaveSpectrum, { multiplier: 0.5 }) makes them half as high.">;
    }

    interface SectionOptions {
        /** @deprecated */ timeScale?: Instead<"Use 'speed'.">;
        /** @deprecated */ fade?: Instead<"A section starts with a cut. For a fade, play the whole clip: play('Run', { fade: 0.3 }).">;
        /** @deprecated */ fadeDuration?: Instead<"A section starts with a cut. For a fade, play the whole clip: play('Run', { fade: 0.3 }).">;
        /** @deprecated */ crossFade?: Instead<"A section starts with a cut. For a fade, play the whole clip: play('Run', { fade: 0.3 }).">;
    }

    interface SoundOptions {
        /** @deprecated */ gain?: Instead<"Use 'volume': 0.5 is half as loud.">;
        /** @deprecated */ loudness?: Instead<"Use 'volume': 0.5 is half as loud.">;
        /** @deprecated */ rate?: Instead<"Use 'pitch': 2 plays twice as fast and an octave higher.">;
        /** @deprecated */ playbackRate?: Instead<"Use 'pitch': 2 plays twice as fast and an octave higher.">;
        /** @deprecated */ speed?: Instead<"Use 'pitch': 2 plays twice as fast and an octave higher.">;
        /** @deprecated */ position?: Instead<"A sound at a place comes from an entity there: car.playSound('sounds/horn.mp3', { minDistance: 2 }).">;
        /** @deprecated */ entity?: Instead<"A sound at a place comes from an entity there: car.playSound('sounds/horn.mp3', { minDistance: 2 }).">;
    }

    interface TerrainOptions {
        /** @deprecated */ position?: Instead<"The land lies around the origin. Put the scene there, and ask scene.heightAt(x, z) for its ground.">;
        /** @deprecated */ name?: Instead<"Set the name of the terrain that the call gives.">;
        /** @deprecated */ type?: Instead<"'relief' picks the shape of the land.">;
        /** @deprecated */ preset?: Instead<"'relief' picks the shape of the land.">;
        /** @deprecated */ material?: Instead<"'surface' says what covers the land.">;
        /** @deprecated */ biome?: Instead<"'surface' says what covers the land.">;
        /** @deprecated */ heightmap?: Instead<"The land comes from 'relief' and 'seed': a page cannot give its own heights yet.">;
    }
}
