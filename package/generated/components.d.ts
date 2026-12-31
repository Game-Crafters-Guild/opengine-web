// Generated from the engine's component headers by ComponentScanner --emit-ts. Do not edit it: change the header or
// page-components.txt, then build the UpdateEngineApi target.
//
// The components that a page has.
// Each has an interface with its fields, and a token with the same name. A page adds, writes and removes the component
// of an AddableComponentType, writes the one of a WritableComponentType, and reads the one of a ComponentType.
//
// A list or an object that a field gives is a frozen copy: assign the whole value. Where a field has a `set` line, the
// type there is every form that it takes.
// "Default" is the field's value in a new component.
// "Not on a page" names a field that a page cannot read or write, and why. The fields marked @ge-hidden,
// @ge-binding-only, @ge-not-on-page or [DoNotSerialize] are not in this file.

import type { AddableComponentType, AssetRef, ColorInput, ComponentType, Entity, NumberList, PointInput, QuaternionInput, ReadonlyColor, ReadonlyQuat, ReadonlyVec3, WritableComponentType } from '../openengine.js';

export type AreaLightShape = 'Rectangle' | 'Disc' | 'Sphere' | 'Cylinder';

export type CameraAntiAliasing = 'Default' | 'Off' | 'MSAA' | 'TAA' | 'FXAA' | 'SMAA' | 'TemporalFXAA';

export type CameraSensorPreset = 'Custom' | 'Standard8' | 'Super8' | 'Film16' | 'Super16' | 'Film35TwoPerf' | 'Film35ThreePerf' | 'Film35Academy' | 'Super35' | 'Film65FivePerf' | 'Imax15Perf' | 'MicroFourThirds' | 'ApsC' | 'FullFrame' | 'MediumFormat4433' | 'MediumFormat5440' | 'ArriAlexa35' | 'ArriAlexaLF' | 'ArriAlexa65';

export type ColorFilterBlendMode = 'Multiply' | 'Add' | 'Screen' | 'SoftLight';

export type CubeLutStage = 'Finish' | 'Grade';

/** 'Cascaded2': Cascaded (2) */
export type DDGICascadeMode = 'SingleGrid' | 'Cascaded2';

export type DDGIConvergedSolve = 'Continuous' | 'Throttle';

export type DDGIDepthResolution = 'Shared' | 'Fine';

/**
 * 'Quarter': 25%
 * 'Half': 50%
 * 'ThreeQuarter': 75%
 * 'Full': 100%
 */
export type DDGIGlossyResolveScale = 'Quarter' | 'Half' | 'ThreeQuarter' | 'Full';

export type DDGIJitterMode = 'Gated' | 'MonteCarlo';

export type DDGIProbePlacement = 'Grid' | 'Adaptive';

export type DDGIVolumeFit = 'Manual' | 'FollowCamera';

export type DirectionalShadowFilter = 'Grid5x5' | 'Grid3x3' | 'PoissonPCF' | 'PCSS' | 'MSM4' | 'DilatedPCF';

export type DirectionalShadowMode = 'Cascades' | 'RayTraced';

export type DofSamplingQuality = 'Performance' | 'Balanced' | 'Quality';

export type ExposureMeter = 'Picture' | 'Lights';

export type ExposureMode = 'Fixed' | 'Manual' | 'Physical' | 'Auto';

export type FilmGateMask = 'None' | 'RoundedGate' | 'Academy137' | 'Widescreen185' | 'Anamorphic239';

export type FilmGrainMode = 'FidelityFXFast' | 'Filmic';

export type FogGlowQuality = 'Fast' | 'Balanced' | 'High' | 'Cinematic';

export type HeightFogAxisMode = 'WorldY' | 'WorldX' | 'WorldZ' | 'Custom';

export type HeightFogColorMode = 'FixedColor' | 'SkyHorizon';

export type HeightFogGradientMode = 'None' | 'Distance' | 'Height' | 'ScreenY' | 'MainLight';

export type HeightFogLayerMode = 'Dominant' | 'Additive';

export type HeightFogPreset = 'Custom' | 'MorningHaze' | 'GroundMist' | 'MountainValley' | 'HorizonPollution' | 'Day' | 'Night';

export type HumanBone = 'None' | 'Hips' | 'Spine' | 'Chest' | 'UpperChest' | 'Neck' | 'Head' | 'LeftShoulder' | 'LeftUpperArm' | 'LeftLowerArm' | 'LeftHand' | 'RightShoulder' | 'RightUpperArm' | 'RightLowerArm' | 'RightHand' | 'LeftUpperLeg' | 'LeftLowerLeg' | 'LeftFoot' | 'LeftToes' | 'RightUpperLeg' | 'RightLowerLeg' | 'RightFoot' | 'RightToes' | 'LeftEye' | 'RightEye' | 'Jaw' | 'LeftThumbProximal' | 'LeftThumbIntermediate' | 'LeftThumbDistal' | 'LeftIndexProximal' | 'LeftIndexIntermediate' | 'LeftIndexDistal' | 'LeftMiddleProximal' | 'LeftMiddleIntermediate' | 'LeftMiddleDistal' | 'LeftRingProximal' | 'LeftRingIntermediate' | 'LeftRingDistal' | 'LeftLittleProximal' | 'LeftLittleIntermediate' | 'LeftLittleDistal' | 'RightThumbProximal' | 'RightThumbIntermediate' | 'RightThumbDistal' | 'RightIndexProximal' | 'RightIndexIntermediate' | 'RightIndexDistal' | 'RightMiddleProximal' | 'RightMiddleIntermediate' | 'RightMiddleDistal' | 'RightRingProximal' | 'RightRingIntermediate' | 'RightRingDistal' | 'RightLittleProximal' | 'RightLittleIntermediate' | 'RightLittleDistal';

export type LightFalloff = 'PhysicalInverseSquare' | 'Linear' | 'SmoothRange' | 'Custom';

export type LightShadowTier = 'Inherit' | 'Low' | 'Medium' | 'High';

export type LightType = 'Directional' | 'Point' | 'Spot' | 'Ambient' | 'Area' | 'Volume';

export type LightUnit = 'Lux' | 'Lumen' | 'Candela' | 'Nit';

export type Look = 'Neutral' | 'Filmic' | 'Photographic';

export type OceanDepthFogFalloff = 'Exponential' | 'Linear' | 'Smooth';

export type PostProcessVolumeShape = 'Box' | 'Sphere' | 'Capsule' | 'Cylinder';

export type RayTracedShadowQuality = 'Performance' | 'Quality';

export type ShadowCasting = 'Off' | 'On' | 'ShadowsOnly';

export type SkyAerosolPreset = 'Pristine' | 'CrispDay' | 'TypicalDay' | 'Hazy' | 'Custom';

export type SkyBelowHorizonMode = 'ContinueHorizon' | 'PlanetGround' | 'StylizedGround';

export type SkyMode = 'Physical' | 'Gradient';

export type SkySunIlluminanceSource = 'Light' | 'Curve';

export type SkySunPathKind = 'Earth' | 'Custom';

export type SssrSampleQuality = 'Low' | 'Medium' | 'High';

export type StarObserverKind = 'Eye' | 'Camera';

export type StarShapeKind = 'Point' | 'Sparkle';

export type VolumetricCloudsPreset = 'Custom' | 'FairWeatherCumulus' | 'Altocumulus' | 'StratusOvercast' | 'Thunderhead' | 'CirrusVeil' | 'BrokenCeiling' | 'CumulusField';

export type VolumetricFogDensityMode = 'Additive' | 'Subtractive' | 'Override';

export type VolumetricFogGradientMode = 'None' | 'LocalX' | 'LocalY' | 'LocalZ' | 'ScreenY' | 'MainLight';

export interface AmbientOcclusionEffect {
    /** Default: true. */
    enabled: boolean;
    /**
     * Minimum: 0.
     * Default: 1.
     */
    intensity: number;
    /**
     * Minimum: 0.
     * Default: 1.5.
     */
    radius: number;
    /**
     * Minimum: 0.
     * Default: 1.
     */
    thickness: number;
}
export declare const AmbientOcclusionEffect: AddableComponentType<AmbientOcclusionEffect>;

export interface BloomEffect {
    /** Default: true. */
    enabled: boolean;
    /** Default: 1. */
    threshold: number;
    /** Default: 0.1. */
    knee: number;
    /** Default: true. */
    antiFlicker: boolean;
    /** Default: 1. */
    intensity: number;
    /** Default: 0. */
    scatteringAmount: number;
    /** Default: [1, 1, 1]. */
    get tint(): ReadonlyColor;
    set tint(value: ColorInput);
    /** Default: 2.5. */
    radius: number;
    /**
     * Range: 3 to 8.
     * Default: 8.
     */
    octaves: number;
    /** Default: 0.5. */
    scatter: number;
    /** Default: false. */
    depthVeilEnabled: boolean;
    /** Default: 1. */
    depthVeilIntensity: number;
    /** Default: 25. */
    depthVeilStart: number;
    /** Default: 500. */
    depthVeilEnd: number;
    /** Default: [1, 1, 1]. */
    get depthVeilTint(): ReadonlyColor;
    set depthVeilTint(value: ColorInput);
    /** Default: false. */
    lensDirtEnabled: boolean;
    /** Default: false. */
    lensDirtVignette: boolean;
    /** Default: 1. */
    lensDirtVignetteIntensity: number;
    /** Default: 0.25. */
    lensDirtVignetteRadius: number;
    /** Default: 0.2. */
    lensDirtVignetteSmoothness: number;
    /** Default: false. */
    lensDirtVignetteRounded: boolean;
    /** Default: [1, 1, 1]. */
    get lensDirtVignetteColor(): ReadonlyColor;
    set lensDirtVignetteColor(value: ColorInput);
    /** Default: 4. */
    lensDirtIntensity: number;
    /** Default: 0.5. */
    lensDirtScatter: number;
    /** Default: no asset (a guid of 32 zeros). */
    lensDirtTexture: AssetRef;
}
export declare const BloomEffect: AddableComponentType<BloomEffect>;

export interface BoneSocket {
    /**
     * The humanoid slot of the bone, mapped through the humanoid rig of the character. None: boneName selects the bone. A slot that the rig does not map falls back to boneName.
     * Default: 'None'.
     */
    humanBone: HumanBone;
    /**
     * The key of the bone in the skeleton of the character: the bone's name when no other bone has it, else the key that the import gives ("Blade#2", "Node#7").
     * Default: ''.
     */
    boneName: string;
    /**
     * The offset from the bone, in the units of the character's space (meters at scale 1).
     * Default: { x: 0, y: 0, z: 0 }.
     */
    get positionOffset(): ReadonlyVec3;
    set positionOffset(value: PointInput);
    /**
     * The rotation from the bone frame to the socket frame.
     * Default: { x: 0, y: 0, z: 0, w: 1 }.
     */
    get rotationOffset(): ReadonlyQuat;
    set rotationOffset(value: QuaternionInput);
    /**
     * Off: the socket keeps the bone's rotation and drops its scale. On: the socket takes the full bone frame.
     * Default: false.
     */
    inheritBoneScale: boolean;
    /**
     * True on a node carrier that the model factory made for a node of the model's own skeleton. On a skinned model such a socket follows its bone only while it carries a child, a mesh, a camera or a light.
     * Default: false.
     */
    readonly madeByModelFactory: boolean;
}
export declare const BoneSocket: AddableComponentType<BoneSocket>;

export interface Camera {
    /**
     * True: a perspective projection with fovY. False: an orthographic one with orthographicSize.
     * Default: true.
     */
    perspective: boolean;
    /**
     * The vertical field of view.
     * Unit: degrees.
     * Range: 0.1 to 179.
     * Default: 60.
     */
    fovY: number;
    /**
     * The vertical extent of the view in meters when perspective is false.
     * Default: 10.
     */
    orthographicSize: number;
    /**
     * Meters: nothing nearer is drawn.
     * Default: 0.01.
     */
    nearZ: number;
    /**
     * Meters: nothing farther is drawn.
     * Default: 3000.
     */
    farZ: number;
    /**
     * The render layers that this camera draws; bit i is layer i.
     * Default: 4294967295.
     */
    visibleLayers: number;
    /**
     * The samples of each pixel under MSAA: 0 = the engine's default, 1 = no MSAA, or 2, 4 or 8.
     * Default: 0.
     */
    msaaSamples: number;
    /**
     * How the edges are smoothed. Default is the engine's mode, MSAA takes msaaSamples samples, and TemporalFXAA is FXAA over two frames. A mode works only in a render pipeline with its pass: the engine's own pipeline has the pass of each.
     * Default: 'Default'.
     */
    antiAliasing: CameraAntiAliasing;
    /**
     * The part of the width and the height that the scene is drawn at before it is scaled to the view, 0.25 to 2 (above 1 draws more pixels than the view has). 0 = the engine's scale, with dynamic resolution. A view with black bars (aspectPreset) draws at full size, and so does an MSAA view in a render pipeline with no DepthResolve node.
     * Range: 0 to 2.
     * Default: 0.
     */
    renderScale: number;
    /**
     * The volume layers that this camera takes; bit i is layer i. A PostProcessVolume affects the camera when the volume's volumeLayers intersect these.
     * Default: 4294967295.
     */
    volumeLayers: number;
    /**
     * How the exposure is set: Fixed takes exposure, Manual takes manualExposureEV, Physical takes aperture, shutterTime and iso, Auto meters the scene.
     * Default: 'Auto'.
     */
    exposureControl: ExposureMode;
    /**
     * Fixed: the linear multiplier of the scene; 1 changes nothing.
     * Default: 1.
     */
    exposure: number;
    /**
     * Manual: the exposure in EV100. A higher value gives a darker picture.
     * Default: 15.4.
     */
    manualExposureEV: number;
    /**
     * Stops added in every mode; above 0 is brighter.
     * Default: 0.
     */
    exposureCompensation: number;
    /**
     * The lens f-number, 0.95 or more. The Physical exposure and the depth of field read it.
     * Minimum: 0.95.
     * Default: 16.
     */
    aperture: number;
    /**
     * Physical: seconds.
     * Default: 0.01.
     */
    shutterTime: number;
    /**
     * Physical: the sensor's sensitivity (ISO).
     * Default: 100.
     */
    iso: number;
    /**
     * Meters from the camera to the plane in focus, 0.01 or more. A DepthOfFieldEffect on a PostProcessVolume turns the blur on.
     * Minimum: 0.01.
     * Default: 10.
     */
    focusDistance: number;
    /**
     * The blades of the iris, 3 to 16: they shape the blur of a bright point.
     * Range: 3 to 16.
     * Default: 7.
     */
    apertureBladeCount: number;
    /**
     * 0 gives the iris straight blades, 1 makes it a circle.
     * Range: 0 to 1.
     * Default: 1.
     */
    apertureRoundness: number;
    /**
     * The rotation of the iris about the axis of the lens.
     * Unit: degrees.
     * Default: 0.
     */
    apertureRotation: number;
    /**
     * The horizontal squeeze of an anamorphic lens: 1 is a normal lens; a higher value sees more to the sides and gives tall blur shapes.
     * Range: 1 to 4.
     * Default: 1.
     */
    anamorphicSqueeze: number;
    /**
     * The film or sensor format that sensorHeightMm was taken from. The engine reads only the height.
     * Default: 'FullFrame'.
     */
    sensorPreset: CameraSensorPreset;
    /**
     * The height of the sensor in millimeters. A smaller sensor gives a deeper focus at the same fovY.
     * Default: 24.
     */
    sensorHeightMm: number;
    /**
     * Auto: the darkest scene, in EV100, that gets a full exposure. A darker scene stays dark.
     * Default: -7.
     */
    autoExposureMinEv: number;
    /**
     * Auto: the brightest scene, in EV100, that the exposure follows.
     * Default: 18.
     */
    autoExposureMaxEv: number;
    /**
     * Auto: how fast the picture gets brighter after the scene got darker. A higher value is faster.
     * Default: 1.
     */
    autoExposureSpeedUp: number;
    /**
     * Auto: how fast the picture gets darker after the scene got brighter. A higher value is faster.
     * Default: 3.
     */
    autoExposureSpeedDown: number;
    /**
     * Auto: what the camera meters. Picture reads the frame's pixels, Lights reads the light that falls on the world.
     * Default: 'Picture'.
     */
    autoExposureMeter: ExposureMeter;
    /**
     * The shape of the picture, with black bars around it: 0 = the shape of the view, 1 = 16:9, 2 = 4:3, 3 = 16:10, 4 = 21:9, 5 = customAspectWidth to customAspectHeight.
     * Default: 0.
     */
    aspectPreset: number;
    /**
     * The width of the custom shape (aspectPreset 5).
     * Default: 16.
     */
    customAspectWidth: number;
    /**
     * The height of the custom shape (aspectPreset 5).
     * Default: 9.
     */
    customAspectHeight: number;
    /**
     * For pixel art, when perspective is false: draws each source pixel as a whole number of screen pixels. The camera then computes its extent and does not read orthographicSize.
     * Default: false.
     */
    pixelPerfect: boolean;
    /**
     * Pixel perfect: the source pixels in one meter.
     * Default: 32.
     */
    pixelPerfectPixelsPerUnit: number;
    /**
     * Pixel perfect: the width in source pixels that the view shows.
     * Default: 320.
     */
    pixelPerfectReferenceWidth: number;
    /**
     * Pixel perfect: the height in source pixels that the view shows.
     * Default: 180.
     */
    pixelPerfectReferenceHeight: number;
    /**
     * Pixel perfect: keeps the camera on whole source pixels, so nothing shimmers when it moves.
     * Default: true.
     */
    pixelPerfectPixelSnap: boolean;
    /**
     * Pixel perfect: false shows exactly the reference size with black bars around it, true shows more of the world to fill the view.
     * Default: false.
     */
    pixelPerfectExpand: boolean;
    /**
     * While true, the camera draws no world: the view shows its clear color with the UI over it.
     * Default: false.
     */
    worldDrawingPaused: boolean;
    /**
     * Of several enabled cameras, the one with the highest value draws. Of equal ones, the one that a script chose last, then the one that stands first in the scene.
     * Default: 0.
     */
    priority: number;
    // Not on a page: AutoExposureCompensationCurve (Math::Curve), a type that the component headers do not declare.
}
export declare const Camera: AddableComponentType<Camera>;

export interface ChromaticAberrationEffect {
    /** Default: true. */
    enabled: boolean;
    /**
     * Range: 0 to 12.
     * Default: 3.
     */
    intensity: number;
    /**
     * Range: 0 to 1.
     * Default: 0.
     */
    startOffset: number;
    /**
     * Range: 0 to 2.
     * Default: 1.
     */
    saturation: number;
    /**
     * Range: 0 to 8.
     * Default: 0.
     */
    longitudinalIntensity: number;
    /**
     * Range: 0 to 64.
     * Default: 0.
     */
    comaIntensity: number;
}
export declare const ChromaticAberrationEffect: AddableComponentType<ChromaticAberrationEffect>;

export interface ColorFilterEffect {
    /** Default: true. */
    enabled: boolean;
    /** Default: 'Multiply'. */
    blendMode: ColorFilterBlendMode;
    /** Default: [1, 1, 1]. */
    get color(): ReadonlyColor;
    set color(value: ColorInput);
    /** Default: 1. */
    intensity: number;
}
export declare const ColorFilterEffect: AddableComponentType<ColorFilterEffect>;

export interface ColorGradeEffect {
    /** Default: true. */
    enabled: boolean;
    /** Default: [0, 0, 0]. */
    get shadowsColor(): ReadonlyColor;
    set shadowsColor(value: ColorInput);
    /** Default: 0. */
    shadowsLightness: number;
    /** Default: [0, 0, 0]. */
    get midtonesColor(): ReadonlyColor;
    set midtonesColor(value: ColorInput);
    /** Default: 0. */
    midtonesLightness: number;
    /** Default: [0, 0, 0]. */
    get highlightsColor(): ReadonlyColor;
    set highlightsColor(value: ColorInput);
    /** Default: 0. */
    highlightsLightness: number;
    /** Default: 1. */
    contrast: number;
    /** Default: 1. */
    saturation: number;
    /**
     * Unit: degrees.
     * Default: 0.
     */
    hueShift: number;
    /**
     * Range: -100 to 100.
     * Default: 0.
     */
    temperature: number;
    /**
     * Range: -100 to 100.
     * Default: 0.
     */
    tint: number;
    /**
     * Range: 0 to 1.
     * Default: 0.
     */
    shadowsStart: number;
    /**
     * Range: 0 to 1.
     * Default: 0.45.
     */
    shadowsEnd: number;
    /**
     * Range: 0 to 1.
     * Default: 0.45.
     */
    highlightsStart: number;
    /**
     * Range: 0 to 1.
     * Default: 0.95.
     */
    highlightsEnd: number;
    /** Default: true. */
    gradeInLog: boolean;
}
export declare const ColorGradeEffect: AddableComponentType<ColorGradeEffect>;

export interface ContrastAdaptiveSharpenEffect {
    /** Default: true. */
    enabled: boolean;
    /** Default: 1. */
    stackOrder: number;
    /**
     * Range: 0 to 1.
     * Default: 0.35.
     */
    strength: number;
}
export declare const ContrastAdaptiveSharpenEffect: AddableComponentType<ContrastAdaptiveSharpenEffect>;

export interface CrtEffect {
    /** Default: true. */
    enabled: boolean;
    /** Default: 1. */
    intensity: number;
    /** Default: 0. */
    curvature: number;
    /** Default: 0.12. */
    scanlines: number;
    /** Default: 0.25. */
    vignette: number;
    /** Default: 0.0025. */
    aberration: number;
    /** Default: 0. */
    softness: number;
    /** Default: true. */
    exposureCompensation: boolean;
    /** Default: 0. */
    emulatedResolutionDiv: number;
}
export declare const CrtEffect: AddableComponentType<CrtEffect>;

export interface CubeLutEffect {
    /** Default: true. */
    enabled: boolean;
    /** Default: 1. */
    intensity: number;
    /** Default: 'Finish'. */
    stage: CubeLutStage;
    /** Default: no asset (a guid of 32 zeros). */
    lut: AssetRef;
}
export declare const CubeLutEffect: AddableComponentType<CubeLutEffect>;

export interface DDGIVolume {
    /**
     * Where the grid's center comes from. Manual keeps it where you placed it. Follow Camera re-centers it on the camera every frame so the scene has GI everywhere the camera goes, snapped to whole probe cells so small movements cost nothing. In Manual the entity's scale sizes the grid; in Follow Camera, Follow Range and Follow Height Fraction size it.
     * Default: 'Manual'.
     */
    fit: DDGIVolumeFit;
    /**
     * How far GI reaches from the camera, in world units, when fit is Follow Camera. Larger covers more of the level but spreads the same probe count thinner - probe spacing is range * 2 / (divisions - 1). Ignored when fit is Manual, where the entity's scale sizes the volume instead.
     * Default: 16.
     */
    followRange: number;
    /**
     * Vertical reach of a Follow Camera volume, as a fraction of Range. Below 1 spends fewer probes on empty headroom, which is usually what a level wants. Ignored when fit is Manual.
     * Default: 0.75.
     */
    followHeightFraction: number;
    /**
     * How probes are positioned. Adaptive (default) keeps the uniform lattice but nudges each probe out of any geometry it is embedded in, and deactivates one that stays buried so it stops leaking light it cannot see. Grid is the plain lattice — every probe sits at its cell center and contributes, no classify pass — cheaper and fully predictable, and the A/B control for judging what Adaptive changed.
     * Default: 'Adaptive'.
     */
    probePlacement: DDGIProbePlacement;
    /**
     * How much authority probe classification has, from 0 (off - probes are never relocated or deactivated, exactly like Grid placement, and the classify pass is skipped) to 1 (full). Lower it if thin or two-sided walls are being misread as solid and probes are wrongly deactivated. Does nothing while Probe Placement is Grid. Applied live, no grid rebuild.
     * Range: 0 to 1.
     * Default: 1.
     */
    classifyStrength: number;
    /**
     * Probe count along the grid's longest axis; the other two axes scale by aspect ratio. Higher = finer indirect detail at a roughly cubic cost in trace/blend/upload work. Clamped 2-32; a resolution change rebuilds the probe grid after a short idle delay, not every frame while dragging.
     * Range: 2 to 32.
     * Default: 12.
     */
    divisions: number;
    /**
     * Rays traced per probe per tick — more rays reduce noise per solve at a linear trace cost. Clamped 32-256. The per-tick budget is counted in rays, so a higher value visits fewer probes each tick and the whole grid takes longer to sweep.
     * Label: Rays / Probe
     * Range: 32 to 256.
     * Default: 64.
     */
    raysPerProbe: number;
    /**
     * Multiplier on the final blended irradiance before it reaches the forward pass's ambient term. Applied live, no grid rebuild.
     * Default: 1.
     */
    intensity: number;
    /**
     * How much multi-bounce light the field carries, scaling the recursive bounce term rather than the final output. Useful mainly between 0 (single bounce only) and about 1 (full multi-bounce); above that the convergence bound and the radiance clamp renormalize it away and it stops doing anything. To change how strongly color moves between surfaces, use Radiance Clamp - not this. Applied live, no grid rebuild.
     * Minimum: 0.
     * Default: 1.
     */
    bounceIntensity: number;
    /**
     * How much sky light the probes pick up on rays that hit nothing. 0 ignores the sky completely (indoor-only GI, miss rays are black), 1 is the environment's own brightness. Multiplies with the scene's global sky IBL intensity rather than replacing it. Applied live, no grid rebuild.
     * Minimum: 0.
     * Default: 1.
     */
    skyIntensity: number;
    /**
     * Ceiling on how bright a single bounce sample may be, which is what stops one over-bright surface from smearing a firefly through the probe field. Dims an outlier without changing its color. This is a ceiling, not a switch - 0 means no bounce light at all. Applied live, no grid rebuild.
     * Minimum: 0.
     * Default: 8.
     */
    radianceClamp: number;
    /**
     * Sampling regime for the probe solve. Gated (default) traces the same ray directions every solve, so once the field converges it is perfectly stable - no shimmer, even while the camera moves. Monte Carlo rotates the ray set every solve for better long-run coverage of the sphere at the cost of permanent low-level temporal noise. Pair Gated with hysteresis around 0.6 and Monte Carlo with around 0.9. Applied live, no grid rebuild.
     * Default: 'Gated'.
     */
    jitterMode: DDGIJitterMode;
    /**
     * Temporal blend retention in [0,1), which is how much of the old estimate each texel keeps every solve. In frames: a value h takes about ln(0.05)/ln(h) solves to forget an old reading, so 0.9 is roughly 28 frames and 0.6 is roughly 6. Higher is smoother but slower to react to a light or geometry change; lower reacts faster but stays noisier. Pairs with Jitter Mode: 0.6 with Gated (the default pairing) and 0.9 with Monte Carlo - a held-basis value under a rotating basis reads as large blobs drifting over surfaces. Applied live, no grid rebuild.
     * Range: 0 to 0.99.
     * Default: 0.6.
     */
    hysteresis: number;
    /**
     * How far a probe texel may jump in one update, measured in multiples of its own noise level. A bigger jump is treated as a firefly and pulled back rather than accepted. Lower is steadier but slower to react; raise it if real lighting changes arrive late.
     * Range: 1 to 20.
     * Default: 6.
     */
    fireflyClamp: number;
    /**
     * How large a change must be, in multiples of a probe texel's own noise level, before it is treated as a real lighting change instead of sampling noise. Lower reacts sooner to real changes at the cost of also reacting to noise.
     * Range: 0.5 to 8.
     * Default: 2.5.
     */
    changeThreshold: number;
    /**
     * How hard the field snaps to new values where a real lighting change was detected. Higher converges faster after a light moves or a door opens; too high reintroduces noise on those texels.
     * Range: 0 to 0.9.
     * Default: 0.3.
     */
    snapAmount: number;
    /**
     * Scale on the surface sample bias used when reading indirect irradiance. Increase if thin geometry shows self-shadowing in the indirect term; decrease if indirect light visibly detaches from a surface. Applied live, no grid rebuild.
     * Range: 0 to 8.
     * Default: 1.75.
     */
    normalBiasScale: number;
    /**
     * How aggressively light is stopped from leaking through walls. 1 is the full visibility test, 0 disables it (light bleeds through thin geometry). Backing off from 1 trades a little leak for less over-darkening on thin or two-sided geometry, which is why the default is not 1.
     * Range: 0 to 1.
     * Default: 0.8.
     */
    chebyshevStrength: number;
    /**
     * Resolution of the occluder-distance data each probe stores for the leak test. Shared keeps it in the 6x6 irradiance tile (the default, cheapest). Fine gives it its own 14x14 tile, which stops noticeably more light leaking through thin walls; costs one extra depth blend and upload dispatch per cascade per tick and four times the depth atlas memory. Rebuilds the grid after a short idle delay.
     * Default: 'Shared'.
     */
    depthResolution: DDGIDepthResolution;
    /**
     * How sharply each probe direction's stored occluder distance tracks that exact direction. 1 is a plain cosine-weighted average; lower blurs the distance over the whole hemisphere, which leaks more light through walls; higher tracks the nearest occluder in that direction crisply at the cost of more noise. Does nothing while Chebyshev Strength is 0. Applied live, no grid rebuild.
     * Range: 0.01 to 200.
     * Default: 1.
     */
    depthSharpness: number;
    /**
     * How strongly each probe's octahedral tile is denoised on its way into the atlas. 0 is off (the raw blended field, grainier at a given ray count), 1 is the full filter. It smooths only within one probe, never between probes, so it cannot bleed light through a wall. Applied live, no grid rebuild.
     * Range: 0 to 1.
     * Default: 1.
     */
    filterStrength: number;
    /**
     * How large a difference between neighboring probe directions the denoise filter still treats as noise rather than a real edge. Higher trusts more neighbors and smooths harder, at the cost of directional detail within a probe; lower keeps that detail and removes less grain. Does nothing while Filter Strength is 0.
     * Range: 0 to 1.
     * Default: 0.5.
     */
    filterSmoothness: number;
    /**
     * Adds specular reflections baked from the probes, giving metals and smooth surfaces local reflections without a screen-space pass. Costs two extra blend/upload dispatches and one high-resolution atlas per volume; reuses the rays the diffuse field already traces, so it adds no ray cost.
     * Default: false.
     */
    enableGlossy: boolean;
    /**
     * How strongly probe reflections displace the environment reflection. At 0 the environment cube is used unchanged; at 1 the probes take full authority wherever they actually saw geometry.
     * Range: 0 to 1.
     * Default: 1.
     */
    reflectionIntensity: number;
    /**
     * Resolution the probe reflections are computed at, as a fraction of the view. 50% (default) recovers most of the cost and its blur hides the probe lobes' coarse texels on large reflectors; 100% computes them per pixel and shows those texels on a close-up mirror. Applied live, no grid rebuild.
     * Default: 'Half'.
     */
    glossyResolveScale: DDGIGlossyResolveScale;
    /**
     * Keeps the probe solve running while the camera moves. On (default) the field keeps converging during a fly-through. Off pauses the whole solve during camera motion and resumes shortly after the view comes to rest - the field is world-space, so it stays correct while paused, it just stops reacting to lighting or geometry changes until you stop moving. Costs nothing visually when the view is still; gives the GPU time back while it is not.
     * Default: true.
     */
    continuousSolve: boolean;
    /**
     * What the solve does once the probe field has settled. Continuous (default) keeps spending the full per-tick ray budget. Throttle drops to a small patrol budget once nearly every probe texel has been steady for its full history, and restores the full budget within a few ticks of a lighting or geometry change. Costs one tiny reduction dispatch and readback per tick while on; gives most of the solve's GPU time back on a static scene.
     * Default: 'Continuous'.
     */
    convergedSolve: DDGIConvergedSolve;
    /**
     * How many probe grids to run. Single Grid is the coarse lattice alone. Cascaded (2) adds a second, finer grid covering a smaller region centered on this volume, for closer-range indirect detail — roughly double the trace/blend/upload cost. Cascaded (2) is the default.
     * Default: 'Cascaded2'.
     */
    cascades: DDGICascadeMode;
    /**
     * Fraction of this volume's extents the fine cascade covers (e.g. 0.35 = a sub-box 35% the size, centered the same). Clamped 0.05-0.9. Smaller = denser probes in a smaller region.
     * Range: 0.05 to 0.9.
     * Default: 0.35.
     */
    fineCascadeExtentFraction: number;
}
export declare const DDGIVolume: AddableComponentType<DDGIVolume>;

export interface DebandEffect {
    /** Default: true. */
    enabled: boolean;
    /**
     * Range: 0 to 16.
     * Default: 6.
     */
    thresholdLsb: number;
}
export declare const DebandEffect: AddableComponentType<DebandEffect>;

export interface DepthOfFieldEffect {
    /** Default: true. */
    enabled: boolean;
    /**
     * Range: 0 to 512.
     * Default: 16.
     */
    maxRadius: number;
    /** Default: 'Balanced'. */
    samplingQuality: DofSamplingQuality;
}
export declare const DepthOfFieldEffect: AddableComponentType<DepthOfFieldEffect>;

export interface ExposureAdjustmentEffect {
    /** Default: true. */
    enabled: boolean;
    /** Default: 0. */
    compensation: number;
    /** Default: false. */
    clampMin: boolean;
    /** Default: -7. */
    minEv: number;
    /** Default: false. */
    clampMax: boolean;
    /** Default: 18. */
    maxEv: number;
}
export declare const ExposureAdjustmentEffect: AddableComponentType<ExposureAdjustmentEffect>;

export interface FastBlurEffect {
    /** Default: true. */
    enabled: boolean;
    /**
     * Range: 0 to 1.
     * Default: 1.
     */
    intensity: number;
    /**
     * Minimum: 0.01.
     * Default: 10.
     */
    focusDistance: number;
    /**
     * Minimum: 0.01.
     * Default: 6.
     */
    focusRange: number;
    /**
     * Range: 0 to 24.
     * Default: 6.
     */
    maxRadius: number;
    /** Default: false. */
    nearBlur: boolean;
}
export declare const FastBlurEffect: AddableComponentType<FastBlurEffect>;

export interface FilmSimulationEffect {
    /** Default: true. */
    enabled: boolean;
    /** Default: 24. */
    filmFrameRate: number;
    /** Default: true. */
    halationEnabled: boolean;
    /** Default: 2. */
    halationIntensity: number;
    /** Default: 3. */
    halationRadius: number;
    /** Default: [1, 0.12, 0.025]. */
    get halationTint(): ReadonlyColor;
    set halationTint(value: ColorInput);
    /** Default: true. */
    grainEnabled: boolean;
    /** Default: 'Filmic'. */
    grainMode: FilmGrainMode;
    /** Default: 1. */
    grainIntensity: number;
    /** Default: 3. */
    grainSize: number;
    /** Default: true. */
    grainSmooth: boolean;
    /** Default: 1. */
    grainDensity: number;
    /** Default: 1. */
    grainShadowResponse: number;
    /** Default: 1. */
    grainMidtoneResponse: number;
    /** Default: 0.35. */
    grainHighlightResponse: number;
    /** Default: true. */
    grainColored: boolean;
    /** Default: true. */
    hairEnabled: boolean;
    /** Default: 0.082891. */
    hairAmount: number;
    /** Default: 1.2. */
    hairIntensity: number;
    /** Default: 1.25. */
    hairWidth: number;
    /** Default: 220. */
    hairLength: number;
    /** Default: 1. */
    hairRandomSize: number;
    /** Default: 0.25. */
    hairCurl: number;
    /** Default: 1. */
    hairCurlRandomness: number;
    /** Default: true. */
    scratchesEnabled: boolean;
    /** Default: 0.262656. */
    scratchAmount: number;
    /** Default: 0.327031. */
    scratchIntensity: number;
    /** Default: 0.8. */
    scratchWidth: number;
    /** Default: 0.65. */
    scratchLength: number;
    /** Default: true. */
    dustEnabled: boolean;
    /** Default: 2.5. */
    dustAmount: number;
    /** Default: 1. */
    dustIntensity: number;
    /** Default: 3.24375. */
    dustSize: number;
    /** Default: 1. */
    dustRandomSize: number;
    /** Default: true. */
    gateWeaveEnabled: boolean;
    /** Default: 0.75. */
    gateWeaveHorizontal: number;
    /** Default: 0.5. */
    gateWeaveVertical: number;
    /**
     * Unit: degrees.
     * Default: 0.08.
     */
    gateWeaveRotation: number;
    /** Default: 'RoundedGate'. */
    gateMask: FilmGateMask;
    /** Default: 3. */
    gateMaskFeather: number;
    /** Default: 0.025. */
    gateMaskRoundness: number;
}
export declare const FilmSimulationEffect: AddableComponentType<FilmSimulationEffect>;

export interface HeatDistortionEffect {
    /** Default: true. */
    enabled: boolean;
    /**
     * Minimum: 0.
     * Default: 8.
     */
    strength: number;
    /** Default: 1.15. */
    speed: number;
    /**
     * Minimum: 0.01.
     * Default: 11.
     */
    scale: number;
    /**
     * Minimum: 0.
     * Default: 1.
     */
    maskStrength: number;
    /**
     * Minimum: 0.
     * Default: 0.
     */
    distanceStart: number;
    /**
     * Minimum: 0.001.
     * Default: 0.003.
     */
    distanceEnd: number;
    /**
     * Minimum: 0.
     * Default: 1.
     */
    directionalFalloff: number;
    /** Default: true. */
    useAbsoluteY: boolean;
    /**
     * Range: 0 to 3.
     * Default: 1.
     */
    softness: number;
}
export declare const HeatDistortionEffect: AddableComponentType<HeatDistortionEffect>;

export interface HeightFogEffect {
    /** Default: true. */
    enabled: boolean;
    /** Default: 'Custom'. */
    preset: HeightFogPreset;
    /** Default: 1. */
    intensity: number;
    /**
     * Range: 0 to 1.
     * Default: 1.
     */
    density: number;
    /** Default: 1. */
    maxOpacity: number;
    /** Default: true. */
    distanceFogEnabled: boolean;
    /** Default: 150. */
    minDistance: number;
    /** Default: 150. */
    smoothLength: number;
    /** Default: 3000. */
    maxDistance: number;
    /** Default: 'Dominant'. */
    layerMode: HeightFogLayerMode;
    /** Default: false. */
    heightFogEnabled: boolean;
    /** Default: 0. */
    baseHeight: number;
    /** Default: 120. */
    transitionLength: number;
    /** Default: 0. */
    horizonHeightOffset: number;
    /** Default: 0. */
    horizonHeightBlendStart: number;
    /** Default: 0. */
    horizonHeightBlendEnd: number;
    /** Default: 'WorldY'. */
    axisMode: HeightFogAxisMode;
    /** Default: [0, 1, 0]. */
    get customAxis(): ReadonlyVec3;
    set customAxis(value: PointInput);
    /** Default: 'SkyHorizon'. */
    colorMode: HeightFogColorMode;
    /** Default: [0.48, 0.54, 0.6]. */
    get emissive(): ReadonlyColor;
    set emissive(value: ColorInput);
    /** Default: 'None'. */
    gradientMode: HeightFogGradientMode;
    /** Default: 0. */
    gradientStrength: number;
    /** Default: [0.48, 0.54, 0.6]. */
    get gradientLowColor(): ReadonlyColor;
    set gradientLowColor(value: ColorInput);
    /** Default: [0.72, 0.78, 0.85]. */
    get gradientHighColor(): ReadonlyColor;
    set gradientHighColor(value: ColorInput);
    /** Default: true. */
    trackDirectionalLight: boolean;
    /** Default: [0.35, -0.65, 0.68]. */
    get sunDirection(): ReadonlyVec3;
    set sunDirection(value: PointInput);
    /** Default: [1, 0.82, 0.58]. */
    get sunColor(): ReadonlyColor;
    set sunColor(value: ColorInput);
    /** Default: 1. */
    sunIntensity: number;
    /** Default: 1. */
    sunIntensityScale: number;
    /** Default: -0.5. */
    phase: number;
    /** Default: 1. */
    phaseWeight0: number;
    /** Default: 0. */
    phaseWeight1: number;
    /** Default: false. */
    noiseEnabled: boolean;
    /** Default: 80. */
    noiseScale: number;
    /** Default: 0.28. */
    noiseStrength: number;
    /** Default: [0, 0, 0]. */
    get noiseVelocity(): ReadonlyVec3;
    set noiseVelocity(value: PointInput);
    /** Default: 1.25. */
    noiseContrast: number;
    /** Default: 0. */
    noiseMin: number;
    /** Default: 1. */
    noiseMax: number;
    /** Default: 0. */
    noiseFadeStart: number;
    /** Default: 0. */
    noiseFadeEnd: number;
    /** Default: false. */
    useTimeOfDay: boolean;
    /** Default: true. */
    skyEnabled: boolean;
    /** Default: 1. */
    skyPower: number;
    /** Default: 0. */
    skyFillStart: number;
    /** Default: 0.05. */
    skyFillEnd: number;
    /** Default: 0. */
    skyHorizonOffset: number;
    /** Default: 0. */
    skyBottomStrength: number;
    /** Default: false. */
    fogGlowEnabled: boolean;
    /** Default: 'High'. */
    fogGlowQualityLevel: FogGlowQuality;
    /** Default: 0. */
    fogGlowIntensity: number;
    /** Default: 3. */
    fogGlowRadius: number;
    /** Default: 6. */
    fogGlowOctaves: number;
    /** Default: 0.7. */
    fogGlowScatter: number;
    /** Default: 0. */
    fogGlowThreshold: number;
    /** Default: 0.5. */
    fogGlowKnee: number;
    /** Default: 0.05. */
    fogGlowFadeStart: number;
    /** Default: 0.8. */
    fogGlowFadeEnd: number;
    /** Default: [1, 1, 1]. */
    get fogGlowTint(): ReadonlyColor;
    set fogGlowTint(value: ColorInput);
    /** Default: true. */
    fogGlowAntiFlicker: boolean;
}
export declare const HeightFogEffect: AddableComponentType<HeightFogEffect>;

export interface Light {
    /**
     * Directional and Spot lights shine along the entity's +Z axis. Each type reads intensity in a unit of its own, so write both together.
     * Default: 'Directional'.
     */
    type: LightType;
    /**
     * Linear RGB, each channel 0 to 1.
     * Default: [1, 1, 1].
     */
    get color(): ReadonlyColor;
    set color(value: ColorInput);
    /**
     * The brightness in the unit that intensityUnit names. The noon sun has 100000 lux, a bright bulb 1500 lumens, and a ceiling panel 3000 nits.
     * Default: 1e+05.
     */
    intensity: number;
    /**
     * Meters: the light ends here (point, spot and area).
     * Default: 10.
     */
    range: number;
    /**
     * The angle from the axis to the edge of the full brightness (spot).
     * Unit: degrees.
     * Range: 0 to 180.
     * Default: 20.
     */
    innerConeAngle: number;
    /**
     * The angle from the axis to the edge of the cone, where the light ends (spot).
     * Unit: degrees.
     * Range: 0 to 180.
     * Default: 34.
     */
    outerConeAngle: number;
    /**
     * The shape of the emitter (area).
     * Default: 'Rectangle'.
     */
    areaShape: AreaLightShape;
    /**
     * Meters (area, Rectangle).
     * Default: 2.
     */
    areaWidth: number;
    /**
     * Meters (area, Rectangle and Cylinder).
     * Default: 2.
     */
    areaHeight: number;
    /**
     * Meters (area, Disc, Sphere and Cylinder).
     * Default: 1.
     */
    areaRadius: number;
    /**
     * How a point, spot or area light fades with distance. Each fade ends at range.
     * Default: 'PhysicalInverseSquare'.
     */
    falloff: LightFalloff;
    /**
     * The exponent of the fade when falloff is Custom. No other falloff reads it.
     * Default: 2.
     */
    decay: number;
    /**
     * How strongly the light scatters in volumetric fog, 0 or more.
     * Minimum: 0.
     * Default: 1.
     */
    fogContribution: number;
    /**
     * Extra fog around the light, 0 or more, for visible shafts in thin fog.
     * Minimum: 0.
     * Default: 0.
     */
    fogDensityBoost: number;
    /**
     * The direction in which fog scatters the light, -0.95 to 0.95: above 0 forward, 0 evenly, below 0 back to the light.
     * Range: -0.95 to 0.95.
     * Default: 0.25.
     */
    fogAnisotropy: number;
    /**
     * The part of range, 0 to 1, over which the light in the fog fades in from the light's position.
     * Range: 0 to 1.
     * Default: 0.2.
     */
    fogOriginFade: number;
    /**
     * When false, the light lights nothing.
     * Default: true.
     */
    castsLight: boolean;
    /**
     * When true, what stands in the light casts a shadow. At a time, one spot light, one area light and four point lights have a shadow: the point lights that are largest in the picture. An ambient or a volume light casts none.
     * Default: false.
     */
    castsShadows: boolean;
    /**
     * The number of shadow cascades (directional).
     * Default: 4.
     */
    cascadeCount: number;
    /**
     * The size of the shadow map of a point, spot or area light: Low is 256 pixels, Medium 512, High 1024. Inherit takes the size of the render pipeline.
     * Default: 'Inherit'.
     */
    shadowResolutionTier: LightShadowTier;
    /**
     * The size of the light's disc seen from the receiver (directional). It sets the width of the soft shadow edge: 0.53 is the sun, 2 is a common soft look, 0 gives hard shadows.
     * Unit: degrees.
     * Minimum: 0.
     * Default: 0.53.
     */
    shadowAngularDiameter: number;
    /**
     * When true, colorTemperature tints color.
     * Default: false.
     */
    useColorTemperature: boolean;
    /**
     * Kelvin, 1000 to 40000; 6500 is neutral. Read when useColorTemperature is true.
     * Range: 1000 to 40000.
     * Default: 6500.
     */
    colorTemperature: number;
    /**
     * The unit of intensity: Lux for a directional light, Lumen or Candela for a point, a spot or a volume light, Nit for an area or an ambient light.
     * Default: 'Lux'.
     */
    intensityUnit: LightUnit;
}
export declare const Light: AddableComponentType<Light>;

export interface MeshRenderer {
    /**
     * The index of the submesh in the model's file.
     * Default: 0.
     */
    meshId: number;
    /**
     * The submesh by the hash of its node's name in the model's file. Read when the index of the submesh is 0; 0 is none.
     * Default: 0n.
     */
    meshNameId: bigint;
    /**
     * The mesh's own material. With no asset, the mesh draws the material of its model's file.
     * Default: no asset (a guid of 32 zeros).
     */
    material: AssetRef;
    /**
     * The model that the mesh comes from.
     * Default: no asset (a guid of 32 zeros).
     */
    model: AssetRef;
    /**
     * The render layers that this mesh is on; bit i is layer i. A camera draws the mesh when its VisibleLayers has one of them.
     * Default: 1.
     */
    renderLayers: number;
    /**
     * On draws the mesh and its shadow, Off the mesh without a shadow, ShadowsOnly the shadow without the mesh.
     * Default: 'On'.
     */
    shadowCasting: ShadowCasting;
    /**
     * When true, the shadows of other objects show on the mesh.
     * Default: true.
     */
    receiveShadows: boolean;
    /**
     * Writes the mesh's motion between two frames, which TAA and motion blur read.
     * Default: true.
     */
    motionVectors: boolean;
}
export declare const MeshRenderer: AddableComponentType<MeshRenderer>;

export interface OceanSurface {
    /**
     * Base deep-water color used when depth fog fully hides the refracted scene.
     * Default: { r: 0.05, g: 0.07, b: 0.2, a: 1 }.
     */
    get deepColor(): ReadonlyColor;
    set deepColor(value: ColorInput);
    /**
     * Tint of whitecaps, shoreline foam, and intersection foam.
     * Default: { r: 1, g: 0.996, b: 0.972, a: 1 }.
     */
    get foamColor(): ReadonlyColor;
    set foamColor(value: ColorInput);
    /**
     * Scales horizontal wave displacement. Higher values sharpen crests and wind chop.
     * Default: 1.
     */
    choppyScale: number;
    /**
     * Controls how strongly reflection concentrates near grazing viewing angles.
     * Minimum: 0.01.
     * Default: 5.
     */
    fresnelPower: number;
    /**
     * Scales sky and planar reflection contribution on the water surface.
     * Minimum: 0.
     * Default: 1.
     */
    reflectionStrength: number;
    /**
     * Overall intensity of the teal subsurface glow through wave crests.
     * Minimum: 0.
     * Default: 1.
     */
    subsurfaceStrength: number;
    /**
     * Coverage multiplier for wave-generated whitecaps.
     * Minimum: 0.
     * Default: 1.
     */
    foamAmount: number;
    /**
     * How quickly simulated foam decays over time. Lower values leave longer trails.
     * Minimum: 0.
     * Default: 0.8.
     */
    foamFadeRate: number;
    /**
     * Amount of foam deposited by breaking or pinching wave crests.
     * Minimum: 0.
     * Default: 1.
     */
    waveFoamStrength: number;
    /**
     * Breaking threshold for wave foam. Higher values create foam more readily.
     * Minimum: -0.1.
     * Default: 0.55.
     */
    waveFoamCoverage: number;
    /**
     * World tiling scale for the bubble and foam texture pattern.
     * Minimum: 0.01.
     * Default: 0.25.
     */
    foamScale: number;
    /**
     * Softness of foam edges and threshold transitions.
     * Minimum: 0.001.
     * Default: 0.4.
     */
    foamFeather: number;
    /** Default: true. */
    spray: boolean;
    /**
     * Most spray droplet clusters alive at once in each view.
     * Range: 256 to 262144.
     * Default: 16384.
     */
    sprayMaxParticles: number;
    /**
     * Minimum wind speed in meters per second before open-water crest spray begins.
     * Default: 9.
     */
    sprayWindThreshold: number;
    /**
     * Crest points tested for spray each second, per square meter of the spawn disk.
     * Minimum: 0.
     * Default: 800.
     */
    spraySpawnRate: number;
    /**
     * Radius in meters around the camera within which spray can be born.
     * Minimum: 1.
     * Default: 15.
     */
    spraySpawnRadius: number;
    /**
     * Minimum sampled crest strength required to emit wind spray. Higher values restrict spray to stronger crests.
     * Range: 0 to 1.
     * Default: 0.08.
     */
    sprayEmissionThreshold: number;
    /**
     * Minimum: 0.05.
     * Default: 0.9.
     */
    sprayLifetime: number;
    /**
     * Minimum: 0.005.
     * Default: 0.05.
     */
    sprayStartSize: number;
    /**
     * Minimum: 0.005.
     * Default: 0.12.
     */
    sprayEndSize: number;
    /**
     * Minimum: 0.
     * Default: 1.6.
     */
    sprayUpVelocity: number;
    /** Default: 0.55. */
    sprayWindVelocityScale: number;
    /**
     * Range: 0 to 1.
     * Default: 0.85.
     */
    sprayOpacity: number;
    /** Default: 1. */
    sprayRenderLayers: number;
    /** Default: true. */
    sprayGeometryIntersections: boolean;
    /**
     * Minimum: 0.
     * Default: 20.
     */
    sprayIntersectionSpawnRate: number;
    /**
     * Minimum: 0.05.
     * Default: 1.25.
     */
    sprayIntersectionBand: number;
    /**
     * Optional texture sampled for foam bubbles. Empty uses procedural foam.
     * Default: no asset (a guid of 32 zeros).
     */
    foamTexture: AssetRef;
    /**
     * Strength of high-frequency normal detail on the water surface.
     * Default: 1.
     */
    normalsStrength: number;
    /**
     * World tiling scale of high-frequency water normal detail.
     * Minimum: 0.001.
     * Default: 1.
     */
    normalsScale: number;
    /**
     * Main diffuse and scatter color of lit water.
     * Default: { r: 0, g: 0.0027, b: 0.17, a: 1 }.
     */
    get diffuse(): ReadonlyColor;
    set diffuse(value: ColorInput);
    /**
     * Diffuse color used when viewing across the water at grazing angles.
     * Default: { r: 0, g: 0.0039, b: 0.169, a: 1 }.
     */
    get diffuseGrazing(): ReadonlyColor;
    set diffuseGrazing(value: ColorInput);
    /**
     * Diffuse tint for water faces with less direct sun.
     * Default: { r: 0, g: 0.00135, b: 0.085, a: 1 }.
     */
    get diffuseShadow(): ReadonlyColor;
    set diffuseShadow(value: ColorInput);
    /**
     * Ambient subsurface scatter color pushed through the water.
     * Default: { r: 0.0885, g: 0.497, b: 0.456, a: 1 }.
     */
    get subSurfaceColour(): ReadonlyColor;
    set subSurfaceColour(value: ColorInput);
    /**
     * Baseline subsurface scatter present across the surface.
     * Minimum: 0.
     * Default: 0.
     */
    subSurfaceBase: number;
    /**
     * Forward-scatter lobe intensity toward the sun.
     * Minimum: 0.
     * Default: 0.2.
     */
    subSurfaceSun: number;
    /**
     * Falloff of the sun-facing subsurface scatter lobe.
     * Minimum: 0.01.
     * Default: 5.
     */
    subSurfaceSunFallOff: number;
    /**
     * Scales the reflection of the sky and surroundings. 1 is the full reflection; lower values let the water body show through. The highlights of lights are not scaled.
     * Minimum: 0.
     * Default: 1.
     */
    specular: number;
    /**
     * Roughness of the water surface. Higher blurs its highlights and reflections.
     * Range: 0 to 1.
     * Default: 0.12.
     */
    roughness: number;
    /**
     * Index of refraction of air. With the water's index of refraction, it sets the Fresnel reflection and the refraction.
     * Minimum: 1.
     * Default: 1.
     */
    iorAir: number;
    /**
     * Index of refraction for water, used for Fresnel and underwater bending.
     * Minimum: 1.
     * Default: 1.333.
     */
    iorWater: number;
    /**
     * Draws the objects a planar capture sees over the environment reflection. Where the capture drew nothing, the water shows the environment reflection.
     * Default: true.
     */
    planarReflections: boolean;
    /**
     * How strongly the planar capture covers the reflected environment; above 1 it brightens the captured objects.
     * Range: 0 to 3.
     * Default: 1.
     */
    planarReflectionStrength: number;
    /**
     * Resolution scale of the planar reflection capture relative to the main view.
     * Default: 0.5.
     */
    planarReflectionScale: number;
    /**
     * Zenith of the sky that the water shows in a scene without a Sky Environment. A share of the light that the sun gives a white level surface.
     * Default: { r: 0.09, g: 0.19, b: 0.34, a: 1 }.
     */
    get skyBase(): ReadonlyColor;
    set skyBase(value: ColorInput);
    /**
     * The same sky in the direction of the sun.
     * Default: { r: 0.27, g: 0.39, b: 0.49, a: 1 }.
     */
    get skyTowardsSun(): ReadonlyColor;
    set skyTowardsSun(value: ColorInput);
    /**
     * The same sky away from the sun.
     * Default: { r: 0.06, g: 0.13, b: 0.26, a: 1 }.
     */
    get skyAwayFromSun(): ReadonlyColor;
    set skyAwayFromSun(value: ColorInput);
    /**
     * Sharpness of the reflected sky blend around the sun direction.
     * Minimum: 0.
     * Default: 1.
     */
    skyDirectionality: number;
    /**
     * Per-channel water extinction for refracted and underwater geometry. Higher values fog faster.
     * Default: { r: 0.9, g: 0.3, b: 0.35, a: 1 }.
     */
    get depthFogDensity(): ReadonlyColor;
    set depthFogDensity(value: ColorInput);
    /**
     * Distance curve used by surface refraction fog and the underwater pass.
     * Default: 'Exponential'.
     */
    depthFogFalloff: OceanDepthFogFalloff;
    /**
     * Meters of clear water before depth fog starts to build.
     * Minimum: 0.
     * Default: 0.
     */
    depthFogStartDistance: number;
    /**
     * Distance where Linear/Smooth depth fog reaches its authored range. 0 uses an automatic range from density.
     * Minimum: 0.
     * Default: 0.
     */
    depthFogEndDistance: number;
    /**
     * Curve shaping for depth fog distance. 1 is neutral; higher values delay fog near the camera.
     * Minimum: 0.01.
     * Default: 1.
     */
    depthFogFalloffPower: number;
    /**
     * Strength of screen-space refraction distortion from surface normals.
     * Minimum: 0.
     * Default: 0.5.
     */
    refractionStrength: number;
    /**
     * Reduces sky and planar reflection only where shallow refraction is clear, keeping seabed caustics visible. 0 leaves reflection unchanged.
     * Range: 0 to 1.
     * Default: 1.
     */
    shallowReflectionSuppression: number;
    /**
     * Meters of view path through the water over which the depth fog ramps up to full strength, keeping the seabed readable in the shallows. Shorter brings the deep color in sooner.
     * Minimum: 0.01.
     * Default: 8.
     */
    shallowClarityDistance: number;
    /**
     * The fraction of depth fog at the surface (1 = no window), ramping up to full over the clarity distance.
     * Range: 0 to 1.
     * Default: 0.22.
     */
    shallowClarityFloor: number;
    /**
     * World tiling size of the caustics pattern. Smaller values make tighter caustics.
     * Minimum: 0.001.
     * Default: 5.
     */
    causticsScale: number;
    /**
     * Neutral average subtracted from caustics so they can darken as well as brighten.
     * Default: 0.07.
     */
    causticsAverage: number;
    /**
     * Contrast and intensity of the caustics pattern.
     * Minimum: 0.
     * Default: 3.2.
     */
    causticsStrength: number;
    /**
     * Water depth where caustics appear sharpest.
     * Default: 2.
     */
    causticsFocalDepth: number;
    /**
     * Depth range over which caustics stay sharp around the focal depth.
     * Minimum: 0.001.
     * Default: 0.33.
     */
    causticsDepthOfField: number;
    /**
     * Amount of ripple distortion applied to procedural caustics UVs.
     * Default: 0.16.
     */
    causticsDistortionStrength: number;
    /**
     * World tiling scale of the caustics distortion sample.
     * Minimum: 0.001.
     * Default: 25.
     */
    causticsDistortionScale: number;
    /**
     * Optional user caustics texture. Empty uses the procedural caustics web.
     * Default: no asset (a guid of 32 zeros).
     */
    causticsTexture: AssetRef;
    /**
     * Enables the fullscreen underwater pass when the camera is below the water surface.
     * Default: true.
     */
    underwater: boolean;
    /**
     * Width of the bright waterline band when the camera crosses the surface.
     * Minimum: 0.
     * Default: 0.05.
     */
    meniscusWidth: number;
    /**
     * Minimum: 0.001.
     * Default: 0.05.
     */
    waterlineFadeDistance: number;
    /**
     * Lets the sun light the water, seen through the water. Off, only the sky lights it, and there are no light shafts.
     * Default: true.
     */
    underwaterInscattering: boolean;
    /**
     * Strength of the sun's part of the water's light, seen through the water. At 1 the water sends back the share that its color says.
     * Minimum: 0.
     * Default: 1.
     */
    inscatterStrength: number;
    /**
     * Anisotropy of underwater scattering. Higher values push light forward toward the sun direction.
     * Range: -0.99 to 0.99.
     * Default: 0.25.
     */
    inscatterPhaseG: number;
    /**
     * Enables underwater lens and waterline distortion.
     * Default: true.
     */
    underwaterDistortion: boolean;
    /**
     * Strength of the underwater screen distortion.
     * Default: 1.
     */
    distortionStrength: number;
    /**
     * Enables the light shafts under water. They need Underwater Inscattering.
     * Default: true.
     */
    underwaterGodRays: boolean;
    /**
     * How much the light shafts stand out in the sun's light under water. 0 spreads the light evenly.
     * Range: 0 to 1.
     * Default: 0.6.
     */
    godRayStrength: number;
    /**
     * Angular density of the underwater light shafts.
     * Default: 32.
     */
    godRayDensity: number;
    /**
     * Projects caustics onto submerged scene geometry in the underwater pass.
     * Default: true.
     */
    causticsOnGeometry: boolean;
    /**
     * Gives the water that is seen through, under the surface, the color and fog below. Off, it has the surface's.
     * Default: false.
     */
    underwaterColors: boolean;
    /**
     * Color of deep water, seen through the water: the share of the sun's and the sky's light that it sends back. For water 1.4 times as bright, take 1.4 times the color.
     * Default: { r: 0.05, g: 0.073, b: 0.37, a: 1 }.
     */
    get underwaterColor(): ReadonlyColor;
    set underwaterColor(value: ColorInput);
    /**
     * Per-channel water extinction per meter, seen through the water. Lower values let the eye see farther.
     * Default: { r: 0.9, g: 0.3, b: 0.35, a: 1 }.
     */
    get underwaterFogDensity(): ReadonlyColor;
    set underwaterFogDensity(value: ColorInput);
    /**
     * Meters of clear water around the camera, seen through the water, before the fog starts to build.
     * Minimum: 0.
     * Default: 0.
     */
    underwaterFogStartDistance: number;
    /**
     * Per-channel loss of sunlight and sky light per meter of water above a surface under the sea. 0 (the default) lets all of it through. Red highest gives blue-green depths. No effect while a water body confines the surface or the world has a bounded underwater volume.
     * Default: { r: 0, g: 0, b: 0, a: 1 }.
     */
    get underwaterLightAttenuation(): ReadonlyColor;
    set underwaterLightAttenuation(value: ColorInput);
    /**
     * Brightness of the caustics the water reflects onto geometry above it. 0 turns them off (the default).
     * Minimum: 0.
     * Default: 0.
     */
    reflectedCausticsStrength: number;
    /**
     * Minimum: 0.
     * Default: 2.5.
     */
    reflectedCausticsHeight: number;
    /**
     * Minimum: 0.01.
     * Default: 0.45.
     */
    reflectedCausticsFalloff: number;
    /**
     * Enables the ocean flow cascade to advect foam and surface detail.
     * Default: true.
     */
    flow: boolean;
    /**
     * Enables interactive dynamic waves from Ocean Wave Impulse components and water interactions.
     * Default: true.
     */
    dynamicWaves: boolean;
    /**
     * Enables clip sources that cut holes or restore regions in the ocean surface.
     * Default: false.
     */
    clipSurface: boolean;
    /**
     * Default clip value outside clip sources. 0 keeps water solid; 1 clips it away.
     * Range: 0 to 1.
     * Default: 0.
     */
    defaultClippingState: number;
    /**
     * Enables albedo sources that paint color onto the water surface.
     * Default: false.
     */
    albedo: boolean;
    /**
     * Depth range in meters over which foam forms where water meets opaque geometry; where the line is thinner than a pixel, each pixel shows the line's average.
     * Minimum: 0.01.
     * Default: 1.
     */
    intersectionFoamDepth: number;
    /**
     * Intensity multiplier for the foam where water meets geometry.
     * Minimum: 0.
     * Default: 0.5.
     */
    intersectionFoamStrength: number;
    /**
     * Relief of textured foam. Zero keeps foam flat. Only used with a foam texture.
     * Range: 0 to 2.
     * Default: 0.35.
     */
    foamNormalStrength: number;
    /**
     * Amount of submerged bubbles drawn under textured foam. Only used with a foam texture.
     * Range: 0 to 1.
     * Default: 0.35.
     */
    foamBubbleCoverage: number;
    /**
     * Apparent depth of the submerged bubble layer as the view angle changes.
     * Range: 0 to 0.5.
     * Default: 0.1.
     */
    foamBubbleParallax: number;
    /**
     * Surface roughness where textured foam covers the water.
     * Range: 0.04 to 1.
     * Default: 0.65.
     */
    foamRoughness: number;
    /**
     * Optional detail normal map for small ripples. Assigning it turns on the detailed surface shading. Empty keeps the analytic ripples.
     * Default: no asset (a guid of 32 zeros).
     */
    normalTexture: AssetRef;
}
export declare const OceanSurface: AddableComponentType<OceanSurface>;

export interface OceanWaveSpectrum {
    /**
     * At 0, FFT waves favor the direction set by Wind Volume. At 1, they spread evenly in all directions.
     * Label: FFT Spread
     * Default: 0.145.
     */
    turbulence: number;
    /**
     * Strength of FFT waves at the current wind speed. Lower it for a sheltered lake.
     * Default: 1.
     */
    multiplier: number;
    /** Default: 1.6. */
    chop: number;
    /**
     * Minimum: 0.
     * Default: 1.
     */
    gravityScale: number;
    /**
     * Minimum: 0.
     * Default: 0.
     */
    loopPeriod: number;
    /** Default: 14 elements of 1. */
    get spectrumPower(): readonly number[];
    set spectrumPower(value: NumberList);
    /** Default: 14 elements of 1. */
    get chopScales(): readonly number[];
    set chopScales(value: NumberList);
    /** Default: 14 elements of 1. */
    get gravityScales(): readonly number[];
    set gravityScales(value: NumberList);
    /** Default: 14 elements of false. */
    octaveDisabled: readonly boolean[];
    /**
     * At 0, Gerstner waves follow Wind Volume. Raise this value to spread them around the wind direction.
     * Label: Gerstner Spread
     * Minimum: 0.
     * Default: 0.35.
     */
    directionalSpread: number;
    /**
     * Height scale for Gerstner waves and local wave packets. Use Multiplier for FFT waves.
     * Minimum: 0.
     * Default: 1.
     */
    amplitudeScale: number;
    /**
     * Minimum: 1.
     * Default: 250.
     */
    maxWavelength: number;
    /** Default: 1. */
    weight: number;
    /**
     * Minimum: 0.
     * Default: 15.
     */
    maxHorizontalDisplacement: number;
    /**
     * Minimum: 0.
     * Default: 10.
     */
    maxVerticalDisplacement: number;
}
export declare const OceanWaveSpectrum: AddableComponentType<OceanWaveSpectrum>;

export interface PostProcessVolume {
    /** Default: 1. */
    weight: number;
    /** Default: 0. */
    priority: number;
    /** Default: 4294967295. */
    volumeLayers: number;
    /** Default: true. */
    isGlobal: boolean;
    /** Default: 'Box'. */
    shape: PostProcessVolumeShape;
    /** Default: 1. */
    blendDistance: number;
    /** Default: 'Neutral'. */
    look: Look;
}
export declare const PostProcessVolume: AddableComponentType<PostProcessVolume>;

export interface ScreenSpaceReflectionsEffect {
    /** Default: true. */
    enabled: boolean;
    /**
     * Range: 0 to 1.
     * Default: 0.75.
     */
    intensity: number;
    /**
     * Minimum: 0.
     * Default: 100.
     */
    maxDistance: number;
    /**
     * Minimum: 0.001.
     * Default: 0.2.
     */
    thickness: number;
    /**
     * Range: 0.001 to 0.5.
     * Default: 0.08.
     */
    edgeFade: number;
    /**
     * Range: 8 to 256.
     * Default: 48.
     */
    maxSteps: number;
    /** Default: 'Medium'. */
    sampleQuality: SssrSampleQuality;
    /** Default: false. */
    multiBounce: boolean;
}
export declare const ScreenSpaceReflectionsEffect: AddableComponentType<ScreenSpaceReflectionsEffect>;

export interface ShadowSettingsEffect {
    /** Default: true. */
    enabled: boolean;
    /** Default: 'Cascades'. */
    mode: DirectionalShadowMode;
    /** Default: 'Performance'. */
    rayTracedQuality: RayTracedShadowQuality;
    /** Default: 'PCSS'. */
    filter: DirectionalShadowFilter;
    /**
     * How far from the camera the sun's shadows reach, in meters. 0 is automatic: the meshes of the scene set the distance, up to 1,000 meters from a camera that stands among them. In a scene with terrain or water, 0 gives 200 meters. Any number above 0 is a fixed distance. To draw no sun shadows, turn off the shadows of the light instead.
     * Minimum: 0.
     * Default: 200.
     */
    maxShadowDistance: number;
    /**
     * Range: 0 to 0.5.
     * Default: 0.1.
     */
    distanceFadeFraction: number;
    /**
     * Range: 0 to 1.
     * Default: 0.75.
     */
    splitLambda: number;
    /**
     * Range: 0 to 0.01.
     * Default: 1e-04.
     */
    depthBias: number;
    /**
     * Range: 0 to 5.
     * Default: 0.5.
     */
    normalBias: number;
    /** Default: false. */
    screenSpaceShadows: boolean;
    /**
     * Range: 0.0001 to 0.05.
     * Default: 0.005.
     */
    screenSpaceShadowThickness: number;
}
export declare const ShadowSettingsEffect: AddableComponentType<ShadowSettingsEffect>;

export interface SkyEnvironment {
    /**
     * Physical is the atmosphere model, Gradient the three gradient colors. The light and the reflections of the sky follow either one.
     * Default: 'Physical'.
     */
    mode: SkyMode;
    /**
     * The color straight up, linear, each channel 0 to 1. Read when mode is Gradient.
     * Default: { r: 0.2, g: 0.42, b: 0.78, a: 1 }.
     */
    get gradientSkyTopColor(): ReadonlyColor;
    set gradientSkyTopColor(value: ColorInput);
    /**
     * The color at the horizon, linear, each channel 0 to 1. Read when mode is Gradient.
     * Default: { r: 0.6, g: 0.72, b: 0.86, a: 1 }.
     */
    get gradientSkyHorizonColor(): ReadonlyColor;
    set gradientSkyHorizonColor(value: ColorInput);
    /**
     * The color straight down, linear, each channel 0 to 1. Read when mode is Gradient.
     * Default: { r: 0.32, g: 0.3, b: 0.28, a: 1 }.
     */
    get gradientSkyBottomColor(): ReadonlyColor;
    set gradientSkyBottomColor(value: ColorInput);
    /**
     * The brightness of a white part of the gradient, in nits. Read when mode is Gradient.
     * Default: 4000.
     */
    gradientSkyIntensity: number;
    /**
     * Local solar time in hours: 12 is solar noon wherever the sky is. The default, 10:00 at the default latitude, stands the sun about 42 degrees up in the south-east: it reads as day in every kind of game, lights vertical faces and casts shadows, where a noon sun overhead lights the scene flat.
     * Default: 10.
     */
    timeOfDayHours: number;
    /**
     * North (positive) or south of the equator, in [-90, 90]. With dayOfYear it sets the sun's height at noon and the length of the day. The default is a temperate latitude, 40 degrees north: its mid-morning sun reads as day in every kind of game and is never overhead (at noon it stands 50 degrees up, so objects keep a shadow beside them). On the default day, the March equinox, the day lasts 12 hours.
     * Unit: degrees.
     * Range: -90 to 90.
     * Default: 40.
     */
    latitude: number;
    /**
     * Day of a non-leap year: 1 = 1 January, 172 = 21 June, 355 = 21 December.
     * Default: 80.
     */
    dayOfYear: number;
    /**
     * Which way north points in the scene: a heading about +Y, clockwise seen from above, where 0 is +Z and 90 is +X. It goes round: 370 is 10. It turns the whole sun path; the sun rises to the east of north. The sky entity's own rotation plays no part.
     * Unit: degrees.
     * Default: 0.
     */
    northHeading: number;
    /**
     * Which fields place the sun: latitude, dayOfYear and northHeading, or the Custom* fields.
     * Default: 'Earth'.
     */
    sunPath: SkySunPathKind;
    /**
     * The Custom path's axis, the pole the sun circles once a day: its heading about +Y, with the same convention as northHeading.
     * Unit: degrees.
     * Default: 0.
     */
    customAxisHeading: number;
    /**
     * The Custom path's axis: its altitude above the horizon, in [-90, 90]. At 90 the sun circles the horizon at one height and never sets.
     * Unit: degrees.
     * Range: -90 to 90.
     * Default: 0.
     */
    customAxisAltitude: number;
    /**
     * The Custom path's noon sun: its height, measured from the horizon on the side away from the axis heading and continuing over the top of the sky, so 120 is 60 degrees up on the axis side; below 0 or above 180 the noon sun is under the horizon. With a level axis at heading 0 the default 90 is the default Earth path.
     * Unit: degrees.
     * Default: 90.
     */
    customNoonHeight: number;
    /**
     * When true, `timeOfDayHours` advances every frame (`timeOfDayCycleSeconds` wall time per full 24 h).
     * Default: false.
     */
    animateTimeOfDay: boolean;
    /**
     * The seconds that a day of 24 hours takes when animateTimeOfDay is true.
     * Default: 120.
     */
    timeOfDayCycleSeconds: number;
    /**
     * Makes the visible sky and the light that it gives brighter or darker, in stops, -2 to 2. 0 is the physical sky. The way from day to night comes from the air and from the exposure of the camera, so this is for the look of one scene.
     * Default: 0.
     */
    skyExposureTrim: number;
    /**
     * Selects the atmosphere's aerosol preset (Pristine, CrispDay, TypicalDay, Hazy, or Custom). CrispDay is the default clear sky. Custom reads aerosolOpticalDepth, between and beside the four presets.
     * Default: 'CrispDay'.
     */
    aerosolPreset: SkyAerosolPreset;
    /**
     * Vertical aerosol optical depth at 550 nm (dimensionless, clamped to [0.005, 1.0]). Read when aerosolPreset is Custom; kept in sync with the chosen preset's optical depth in the editor.
     * Range: 0.005 to 1.
     * Default: 0.06.
     */
    aerosolOpticalDepth: number;
    /**
     * Linear multiplier on the image-based-lighting (sky) ambient + reflections. 1 = physical; lower it to tame an over-bright/over-blue sky fill.
     * Default: 1.
     */
    iblIntensity: number;
    /**
     * Darkens the light of the sky that comes from below the horizon, and leaves the visible sky: 0 is off, 1 is fully dark. It counts for a surface that looks down, and for a reflection that shows what is below, also in a wall. The light from below is what the ground throws back, so 0 is right for most scenes.
     * Default: 0.
     */
    iblLowerHemisphereDarkness: number;
    /**
     * When true, each surface gets the light of the sky at its own height over the sea, and not the one at the ground under the camera. It shows on tall mountains and from high cameras, and costs a little on each lit pixel. A planet always has it.
     * Default: false.
     */
    iblHeightCorrection: boolean;
    /**
     * Tints the light of the sky on a surface that looks up, linear; white changes nothing. Reflections keep their color.
     * Default: { r: 1, g: 1, b: 1, a: 1 }.
     */
    get ambientTintSky(): ReadonlyColor;
    set ambientTintSky(value: ColorInput);
    /**
     * The same for a surface that looks to the side.
     * Default: { r: 1, g: 1, b: 1, a: 1 }.
     */
    get ambientTintEquator(): ReadonlyColor;
    set ambientTintEquator(value: ColorInput);
    /**
     * The same for a surface that looks down.
     * Default: { r: 1, g: 1, b: 1, a: 1 }.
     */
    get ambientTintGround(): ReadonlyColor;
    set ambientTintGround(value: ColorInput);
    /**
     * How the sky is handled below the horizon: continue the atmospheric horizon (default), a lit planet ground that tracks the sun, or the stylized ground.
     * Default: 'ContinueHorizon'.
     */
    belowHorizonMode: SkyBelowHorizonMode;
    /**
     * PlanetGround only: how strongly the lit floor hazes into the horizon with distance. 1 = physical Rayleigh extinction (ground stays crisp to the horizon); higher softens the ground/horizon transition. No effect in the other modes.
     * Default: 1.
     */
    groundHazeStrength: number;
    /**
     * Toward-sun direction (surface → sun), not shine. Identity light shines +Z, so a zenith sun orients the linked light to shine (0, -1, 0).
     * Default: [0, 1, 0].
     */
    get sunDirOverride(): ReadonlyVec3;
    set sunDirOverride(value: PointInput);
    /**
     * When true, the time of day places the sun. When false, sunDirOverride does.
     * Default: true.
     */
    autoSunMoon: boolean;
    /**
     * Optional unparented directional-light entity kept in two-way sync with the sky sun: rotating the light drives the sun as a manual override (off-arc rotations allowed; the Time of Day slider then shows the nearest on-arc time), and changing Time of Day / the override rotates the light to match.
     * Default: null.
     */
    sunLight: Entity | null;
    /**
     * When true, the time-of-day primary light source writes back to the linked directional light in real time: sun by day, moon by night. The sky always owns the light's direction; driveSunColor and sunIlluminanceSource say what else it writes. Every field the sky stops writing, for any reason, is handed back to the light.
     * Default: true.
     */
    timeOfDayDrivesSunLight: boolean;
    /**
     * While the drive is on: the sky writes the light's color, the ground-level one, so a lit surface warms with the sky it stands under. When sunIlluminanceSource is Light, the sky always writes the color, because it carries the strength of the sun too. When it is Curve, false leaves the light in a color of your own; it starts with white.
     * Default: true.
     */
    driveSunColor: boolean;
    /**
     * Where the strength of the driven light comes from: Light is the light's own Intensity, and Curve the sky's curve of the sun over the day.
     * Default: 'Light'.
     */
    sunIlluminanceSource: SkySunIlluminanceSource;
    /**
     * The moon's illuminance on a surface facing it, in lux, with a full moon high in the sky, 0 to 10000. A weaker sun leaves the night as it is. It also sets the brightness of the night sky and of the moon's disc.
     * Range: 0 to 10000.
     * Default: 0.24999991.
     */
    moonlightIlluminance: number;
    /**
     * When true, the sun's disc is drawn. Its light stays when it is false.
     * Default: true.
     */
    showSun: boolean;
    /**
     * When false, the sky has no moon: neither its disc nor its light.
     * Default: true.
     */
    showMoon: boolean;
    /**
     * How large the sun's disc is drawn, 0.5 to 8: 1 is the real sun, about 0.53 degrees wide. The light of the sun and of the sky stays as it is, and with bloom a larger disc glows more.
     * Default: 1.
     */
    sunSize: number;
    /**
     * The size of the sun behind an orthographic camera, a factor on top of sunSize. No other camera reads it.
     * Default: 1.
     */
    sunSize2D: number;
    /**
     * Moves the sky and the ground behind an orthographic camera up, -1 to 1: 1 is half the height of the view. No other camera reads it.
     * Default: 0.
     */
    skyPan2D: number;
    /**
     * Where the moon is on the ecliptic, as a fraction of a turn east of the sun: 0=new, 0.25=first quarter, 0.5=full, 0.75=last quarter. With the date it sets the moon's height. It is also the phase: the disc's lit shape and its light (Krisciunas and Schaefer's phase law) follow it.
     * Default: 0.5.
     */
    moonArcPosition: number;
    /**
     * When true and `animateTimeOfDay`, advances moonArcPosition over moonCycleDays.
     * Default: true.
     */
    autoMoonArc: boolean;
    /**
     * Length of one New Moon-to-New Moon lunar cycle, in simulated days (24 h each).
     * Default: 29.5.
     */
    moonCycleDays: number;
    /**
     * Multiplier on the default drawn moon disc radius (1.0 = 1.5 degrees). The disc is magnified, not brightened or dimmed: its surface keeps the real moon's brightness at any size.
     * Default: 2.39.
     */
    moonSize: number;
    /**
     * The size of the moon behind an orthographic camera, a factor on top of moonSize. No other camera reads it.
     * Default: 0.334.
     */
    moonSize2D: number;
    /**
     * Stylistic trim on the moon disc against the sky, in EV (stops): 0 = the real moon's surface brightness for the phase. On screen a ceiling holds the mean of its lit surface at about 2 stops over middle gray. This trim and skyExposureTrim act after the ceiling, in both directions.
     * Default: 0.
     */
    moonExposureEV: number;
    /**
     * Falling stars (meteors) at night: stars of the star model that streak across the sky, each with its own path, speed and brightness (magnitude +1 to -3, the brightest brighter than any star).
     * Default: true.
     */
    fallingStarsEnabled: boolean;
    /**
     * The mean time between two falling stars anywhere in the sky, in seconds, 0.5 to 600.
     * Default: 5.
     */
    fallingStarIntervalSeconds: number;
    /**
     * The faintest star drawn, as a visual (V) magnitude: 6.5 is the naked-eye limit under a dark sky, about 9,000 stars over the whole sky. A star near the horizon is fainter by the air it crosses, and a bright sky behind a star (twilight, day) hides it by contrast. Range 0 to 8. The default, 7.25, is a dark site's naked-eye sky.
     * Range: 0 to 8.
     * Default: 7.25.
     */
    starLimitingMagnitude: number;
    /**
     * Physical: how far a star's brightness swings near the horizon (scintillation), 0 to 1, at about 6 degrees up. It grows with the air the light crosses, so stars overhead hold steady.
     * Range: 0 to 1.
     * Default: 0.3.
     */
    starTwinkleAmount: number;
    /**
     * Artistic: compresses the bright stars' energy against the faint ones'. 1 is physical (a magnitude -1.5 star carries 1,585 times the light of a magnitude 6.5 star); 0.775 gives 300 times, which keeps the brightest stars from clipping at a night exposure.
     * Default: 0.775.
     */
    starHighlightCompression: number;
    /**
     * Artistic: a soft glow around the brightest stars, as a multiple of the star's own light (0 to 4; 0.5 adds half the star's light again). It applies in full to stars brighter than magnitude 1.5 and fades out by magnitude 3. It adds light around the core or the sparkle, which keeps the brightness it has with no glow. 0 is physical.
     * Range: 0 to 4.
     * Default: 0.9.
     */
    starGlow: number;
    /**
     * Artistic: how fast the twinkle swings, a multiple of a slow twinkle, 0 to 12. At 1 its fastest swing is about 2 Hz; the top keeps the fastest swing under 30 times a second (real scintillation is faster still).
     * Range: 0 to 12.
     * Default: 1.
     */
    starTwinkleRate: number;
    /**
     * Observer: Camera, the default, draws every star in its catalog color with no glare; Eye draws the stars as a dark-adapted eye sees them (glare, faint stars fading to white).
     * Default: 'Camera'.
     */
    starObserver: StarObserverKind;
    /**
     * Artistic: the star's core size, 0.5 to 3. 1 is physical (a 0.7 px sigma point); smaller is a tighter, brighter point.
     * Range: 0.5 to 3.
     * Default: 0.75.
     */
    starCoreScale: number;
    /**
     * Artistic: four diffraction spikes on the stars that carry the glow, as the share of the glow's light they take (0 to 1), so the star's total light does not change. 0 is none.
     * Range: 0 to 1.
     * Default: 0.2.
     */
    starSpikes: number;
    /**
     * Artistic: the spikes' falloff length, in glow radii (0.5 to 4): an arm fades to a third over it.
     * Range: 0.5 to 4.
     * Default: 0.6.
     */
    starSpikeLength: number;
    /**
     * Artistic: the star's shape. Point is physical; Sparkle is the four-pointed star.
     * Default: 'Point'.
     */
    starShape: StarShapeKind;
    /**
     * Of several enabled skies, the one with the highest value lights the world. A Skybox with an HDRI goes before a Sky Environment of the same value. Of two equal ones of a kind, the one that stands first in the scene.
     * Default: 0.
     */
    priority: number;
    // Not on a page: DayKeyTimesHours (SkyScalarDayKeys), a struct that the engine reflects as no kind.
    // Not on a page: SunTintKeys (SkyVec3DayKeys), a struct that the engine reflects as no kind.
    // Not on a page: GroundAlbedoKeys (SkyVec3DayKeys), a struct that the engine reflects as no kind.
    // Not on a page: GroundNightColorKeys (SkyVec3DayKeys), a struct that the engine reflects as no kind.
    // Not on a page: GroundBrightnessKeys (Math::Curve), a type that the component headers do not declare.
    // Not on a page: GroundBrightnessBezier (SkyScalarCubicBezier), a struct that the engine reflects as no kind.
    // Not on a page: BelowHorizonBlendSharpnessKeys (Math::Curve), a type that the component headers do not declare.
    // Not on a page: BelowHorizonBlendSharpnessBezier (SkyScalarCubicBezier), a struct that the engine reflects as no kind.
    // Not on a page: BelowHorizonDarknessKeys (Math::Curve), a type that the component headers do not declare.
    // Not on a page: BelowHorizonDarknessBezier (SkyScalarCubicBezier), a struct that the engine reflects as no kind.
    // Not on a page: BelowHorizonDarkColorKeys (SkyVec3DayKeys), a struct that the engine reflects as no kind.
    // Not on a page: GroundHorizonColorKeys (SkyVec3DayKeys), a struct that the engine reflects as no kind.
    // Not on a page: GroundHorizonNightColorKeys (SkyVec3DayKeys), a struct that the engine reflects as no kind.
    // Not on a page: NightSkyHorizonColorKeys (SkyVec3DayKeys), a struct that the engine reflects as no kind.
    // Not on a page: GroundHorizonCosWidthKeys (Math::Curve), a type that the component headers do not declare.
    // Not on a page: GroundHorizonCosWidthBezier (SkyScalarCubicBezier), a struct that the engine reflects as no kind.
    // Not on a page: GroundHorizonNightCosWidthKeys (Math::Curve), a type that the component headers do not declare.
    // Not on a page: GroundHorizonNightCosWidthBezier (SkyScalarCubicBezier), a struct that the engine reflects as no kind.
    // Not on a page: SunIlluminanceCurve (Math::Curve), a type that the component headers do not declare.
}
export declare const SkyEnvironment: AddableComponentType<SkyEnvironment>;

export interface Transform {
    /**
     * Meters, relative to the parent. +X is right, +Y is up and +Z is forward.
     * Default: [0, 0, 0].
     */
    get position(): ReadonlyVec3;
    set position(value: PointInput);
    /**
     * Rotation times scale, nine floats, column-major: the x, y and z of each axis in turn.
     * Default: [1, 0, 0, 0, 1, 0, 0, 0, 1].
     */
    get basis(): readonly [number, number, number, number, number, number, number, number, number];
    set basis(value: NumberList);
}
export declare const Transform: WritableComponentType<Transform>;

export interface VhsEffect {
    /** Default: true. */
    enabled: boolean;
    /** Default: 1. */
    intensity: number;
    /** Default: 0.45. */
    wobble: number;
    /** Default: 0.45. */
    tracking: number;
    /** Default: 0.15. */
    signalGlitches: number;
    /** Default: 0.12. */
    glitchOffsets: number;
    /** Default: 0. */
    timeBasePreset: number;
    /** Default: 0.1. */
    interference: number;
    /** Default: 0.16. */
    frameFeedback: number;
    /** Default: 0.7. */
    feedbackDecay: number;
    /** Default: 0.06. */
    feedbackMotionThreshold: number;
    /** Default: 3. */
    feedbackTrailLength: number;
    /** Default: 0. */
    compositeSignalMode: number;
    /** Default: 0.2. */
    dotCrawl: number;
    /** Default: 1. */
    colorBleed: number;
    /** Default: 4. */
    colorBleedOffset: number;
    /** Default: 0.18. */
    tapeNoise: number;
    /** Default: 0.08. */
    chromaStreaks: number;
    /** Default: 0.05. */
    dropouts: number;
    /** Default: 0.08. */
    scanlines: number;
    /** Default: 1. */
    speed: number;
    /** Default: true. */
    overlayEnabled: boolean;
    /** Default: [0.35, 1, 0.35]. */
    get overlayColor(): ReadonlyColor;
    set overlayColor(value: ColorInput);
    /** Default: 0.85. */
    overlayOpacity: number;
    /** Default: 2. */
    overlaySize: number;
    /** Default: 0. */
    overlayFont: number;
    /** Default: 0.01957. */
    overlayPositionX: number;
    /** Default: 0. */
    overlayPositionY: number;
    /** Default: 'REC'. */
    overlayText: string;
    /** Default: true. */
    dateBurnEnabled: boolean;
    /** Default: [1, 0.95, 0.78]. */
    get dateBurnColor(): ReadonlyColor;
    set dateBurnColor(value: ColorInput);
    /** Default: 1.5. */
    dateBurnSize: number;
    /** Default: 0.031875. */
    dateBurnPositionX: number;
    /** Default: 0.072773. */
    dateBurnPositionY: number;
    /** Default: 2018. */
    dateBurnYear: number;
    /** Default: 5. */
    dateBurnMonth: number;
    /** Default: 16. */
    dateBurnDay: number;
    /** Default: 10. */
    dateBurnHour: number;
    /** Default: 44. */
    dateBurnMinute: number;
    /** Default: 0. */
    transportMode: number;
    /** Default: 0.65. */
    transportStrength: number;
}
export declare const VhsEffect: AddableComponentType<VhsEffect>;

export interface VignetteEffect {
    /** Default: true. */
    enabled: boolean;
    /** Default: 0. */
    stackOrder: number;
    /**
     * Range: 0 to 1.
     * Default: 0.4.
     */
    intensity: number;
    /**
     * Range: 0 to 1.
     * Default: 0.2.
     */
    smoothness: number;
    /** Default: false. */
    rounded: boolean;
    /** Default: { r: 0, g: 0, b: 0, a: 1 }. */
    get color(): ReadonlyColor;
    set color(value: ColorInput);
}
export declare const VignetteEffect: AddableComponentType<VignetteEffect>;

export interface VolumetricClouds {
    /** Default: true. */
    enabled: boolean;
    /** Default: 'FairWeatherCumulus'. */
    preset: VolumetricCloudsPreset;
    /** Default: 9000. */
    radius: number;
    /** Default: 900. */
    altitude: number;
    /** Default: 1400. */
    thickness: number;
    /** Default: 8. */
    numStepsLight: number;
    /** Default: 11. */
    stepSize: number;
    /** Default: 10. */
    rayOffsetStrength: number;
    /** Default: 0.18. */
    cloudScale: number;
    /** Default: 1. */
    densityMultiplier: number;
    /** Default: -5.2. */
    densityOffset: number;
    /** Default: [0, 0, 0]. */
    get shapeOffset(): ReadonlyVec3;
    set shapeOffset(value: PointInput);
    /** Default: [1, 0.48, 0.15, 0]. */
    get shapeNoiseWeights(): readonly [number, number, number, number];
    set shapeNoiseWeights(value: NumberList);
    /** Default: 10. */
    detailNoiseScale: number;
    /** Default: 0.1. */
    detailNoiseWeight: number;
    /** Default: [1, 0.5, 0.25]. */
    get detailNoiseWeights(): ReadonlyVec3;
    set detailNoiseWeights(value: PointInput);
    /** Default: [0, 0, 0]. */
    get detailOffset(): ReadonlyVec3;
    set detailOffset(value: PointInput);
    /** Default: 1. */
    lightAbsorptionThroughCloud: number;
    /** Default: 1. */
    lightAbsorptionTowardSun: number;
    /** Default: 0.2. */
    darknessThreshold: number;
    /** Default: 0.83. */
    forwardScattering: number;
    /** Default: 0.3. */
    backScattering: number;
    /** Default: 0.4. */
    baseBrightness: number;
    /** Default: 0.15. */
    phaseFactor: number;
    /** Default: 1. */
    multipleScattering: number;
    /** Default: 1. */
    skyLighting: number;
    /** Default: false. */
    castShadows: boolean;
    /** Default: 1. */
    shadowStrength: number;
    /** Default: 4000. */
    shadowDistance: number;
    /** Default: 1. */
    timeScale: number;
    /** Default: 0.25. */
    baseSpeed: number;
    /** Default: 0.5. */
    detailSpeed: number;
    /** Default: 0.85. */
    historyWeight: number;
}
export declare const VolumetricClouds: AddableComponentType<VolumetricClouds>;

export interface VolumetricFogEffect {
    /** Default: true. */
    enabled: boolean;
    /** Default: 1. */
    intensity: number;
    /** Default: 260. */
    maxDistance: number;
    /** Default: 8. */
    xyCellSizePixels: number;
    /** Default: 128. */
    zSliceCount: number;
    /** Default: 1.6. */
    depthDistribution: number;
    /**
     * Part of the light that the fog takes out for each meter. 0.003 is haze over some hundred meters. Mist that fills a room or a hollow starts at about 0.05.
     * Minimum: 0.
     * Default: 0.003.
     */
    density: number;
    /** Default: 0. */
    baseHeight: number;
    /** Default: 24. */
    heightFalloff: number;
    /** Default: 0.5. */
    skyFade: number;
    /** Default: [1, 1, 1]. */
    get albedo(): ReadonlyColor;
    set albedo(value: ColorInput);
    /** Default: [0, 0, 0]. */
    get emission(): ReadonlyColor;
    set emission(value: ColorInput);
    /** Default: 0.55. */
    anisotropy: number;
    /** Default: true. */
    trackDirectionalLight: boolean;
    /** Default: 1. */
    sunIntensityScale: number;
    /** Default: [1, 1, 1]. */
    get sunScatteringTint(): ReadonlyColor;
    set sunScatteringTint(value: ColorInput);
    /** Default: [1, 1, 1]. */
    get ambientScatteringTint(): ReadonlyColor;
    set ambientScatteringTint(value: ColorInput);
    /** Default: true. */
    noiseEnabled: boolean;
    /** Default: 80. */
    noiseScale: number;
    /** Default: 0.28. */
    noiseStrength: number;
    /** Default: [0, 0, 0]. */
    get noiseVelocity(): ReadonlyVec3;
    set noiseVelocity(value: PointInput);
    /** Default: 1.25. */
    noiseContrast: number;
    /** Default: [1, 0, 0, 0]. */
    get noiseChannelWeights(): readonly [number, number, number, number];
    set noiseChannelWeights(value: NumberList);
    /** Default: 0. */
    densityThreshold: number;
    /** Default: 0.15. */
    densityThresholdSoftness: number;
    /**
     * How the fog of a volume that is not global joins the fog that fills the scene: Additive adds to it, Subtractive takes fog out of it, and Override replaces it inside the volume. The noise, the Sun Tint, the Ambient Tint, the anisotropy and the Max Distance stay those of the fog that fills the scene.
     * Default: 'Additive'.
     */
    densityMode: VolumetricFogDensityMode;
    /** Default: 'None'. */
    gradientMode: VolumetricFogGradientMode;
    /** Default: 0. */
    gradientStrength: number;
    /** Default: [1, 1, 1]. */
    get gradientLowTint(): ReadonlyColor;
    set gradientLowTint(value: ColorInput);
    /** Default: [1, 1, 1]. */
    get gradientHighTint(): ReadonlyColor;
    set gradientHighTint(value: ColorInput);
    /** Default: true. */
    temporalEnabled: boolean;
    /** Default: 0.92. */
    temporalBlend: number;
    /** Default: 0.45. */
    jitterStrength: number;
    /** Default: false. */
    jitterMotion: boolean;
    /** Default: 0. */
    compositeDepthBias: number;
    /** Default: 0. */
    shadowBias: number;
    /** Default: false. */
    fogGlowEnabled: boolean;
    /** Default: 'High'. */
    fogGlowQualityLevel: FogGlowQuality;
    /** Default: 0. */
    fogGlowIntensity: number;
    /** Default: 3. */
    fogGlowRadius: number;
    /** Default: 6. */
    fogGlowOctaves: number;
    /** Default: 0.7. */
    fogGlowScatter: number;
    /** Default: 0. */
    fogGlowThreshold: number;
    /** Default: 0.5. */
    fogGlowKnee: number;
    /** Default: 0.05. */
    fogGlowFadeStart: number;
    /** Default: 0.8. */
    fogGlowFadeEnd: number;
    /** Default: [1, 1, 1]. */
    get fogGlowTint(): ReadonlyColor;
    set fogGlowTint(value: ColorInput);
    /** Default: true. */
    fogGlowAntiFlicker: boolean;
}
export declare const VolumetricFogEffect: AddableComponentType<VolumetricFogEffect>;

/** The engine writes this component; a page reads it. */
export interface WorldTransform {
    /** Default: [0, 0, 0]. */
    readonly position: ReadonlyVec3;
    /** Default: [1, 0, 0, 0, 1, 0, 0, 0, 1]. */
    readonly basis: readonly [number, number, number, number, number, number, number, number, number];
    /** Default: 0. */
    readonly version: number;
}
export declare const WorldTransform: ComponentType<WorldTransform>;
