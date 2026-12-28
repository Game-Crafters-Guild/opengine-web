// Generated from the engine's component headers by ComponentScanner --emit-ts. Do not edit it: change the header, then
// build the UpdateEngineApi target.
//
// Every component of the engine: an interface with its fields, and a token with the same name. A page adds, writes and
// removes the component of an AddableComponentType, writes the one of a WritableComponentType, and reads the one of a
// ComponentType. An interface with no token is a struct that a component holds.
//
// A list or an object that a field gives is a frozen copy: assign the whole value. Where a field has a `set` line, the
// type there is every form that it takes.
// "Default" is the field's value in a new component.
// "Not on a page" names a field that a page cannot read or write, and why. The components of the editor and of the
// engine's internals, and the fields marked @ge-hidden, @ge-binding-only or [DoNotSerialize], are not in this file.

import type { AddableComponentType, AssetRef, ColorInput, ComponentType, Entity, NumberList, PointInput, QuaternionInput, ReadonlyColor, ReadonlyQuat, ReadonlyVec3, WritableComponentType } from '../openengine.js';

export type AmbientLightMode = 'Flat' | 'Gradient';

export type AnimatorCallbackMethod = 'Deferred' | 'Immediate';

export type AnimatorCallbackProcess = 'Idle' | 'Physics' | 'Manual';

export type AnimatorDiscreteCallbackMode = 'Recessive' | 'Dominant';

export type AnimatorGraphParamKind = 'Float' | 'Bool' | 'Trigger';

export type AnimatorPlaybackSource = 'Clip' | 'Timeline' | 'Library' | 'Controller' | 'Graph';

export type AreaLightShape = 'Rectangle' | 'Disc' | 'Sphere' | 'Cylinder';

export type AudioEmitterAttenuation = 'None' | 'Inverse' | 'Linear' | 'Exponential';

export type BodyShapeKind = 'Capsule' | 'Sphere' | 'Plane';

export type BoneSocketState = 'Pending' | 'Attached' | 'NoCharacter' | 'NoBone' | 'NoPose';

export type CameraAntiAliasing = 'Default' | 'Off' | 'MSAA' | 'TAA' | 'FXAA' | 'SMAA' | 'TemporalFXAA';

export type CameraSensorPreset = 'Custom' | 'Standard8' | 'Super8' | 'Film16' | 'Super16' | 'Film35TwoPerf' | 'Film35ThreePerf' | 'Film35Academy' | 'Super35' | 'Film65FivePerf' | 'Imax15Perf' | 'MicroFourThirds' | 'ApsC' | 'FullFrame' | 'MediumFormat4433' | 'MediumFormat5440' | 'ArriAlexa35' | 'ArriAlexaLF' | 'ArriAlexa65';

export type ColorFilterBlendMode = 'Multiply' | 'Add' | 'Screen' | 'SoftLight';

export type CubeLutStage = 'Finish' | 'Grade';

/** 'Cascaded2': Cascaded (2) */
export type DDGICascadeMode = 'SingleGrid' | 'Cascaded2';

export type DDGIConvergedSolve = 'Continuous' | 'Throttle';

/**
 * 'Coverage': Probe Coverage
 * 'ProbeStateFine': Probe State (Fine)
 * 'NearestProbeIrradianceFine': Nearest Probe Irradiance (Fine)
 * 'FineProbeCoord': Fine Probe Coordinate
 */
export type DDGIDebugView = 'None' | 'Coverage' | 'ProbeState' | 'CascadeWeight' | 'NearestProbeIrradiance' | 'ProbeStateFine' | 'NearestProbeIrradianceFine' | 'FineProbeCoord' | 'FineProbeSlot';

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

export type GridType = 'Square' | 'Hex';

export type HeightFogAxisMode = 'WorldY' | 'WorldX' | 'WorldZ' | 'Custom';

export type HeightFogColorMode = 'FixedColor' | 'SkyHorizon';

export type HeightFogGradientMode = 'None' | 'Distance' | 'Height' | 'ScreenY' | 'MainLight';

export type HeightFogLayerMode = 'Dominant' | 'Additive';

export type HeightFogPreset = 'Custom' | 'MorningHaze' | 'GroundMist' | 'MountainValley' | 'HorizonPollution' | 'Day' | 'Night';

export type HumanBone = 'None' | 'Hips' | 'Spine' | 'Chest' | 'UpperChest' | 'Neck' | 'Head' | 'LeftShoulder' | 'LeftUpperArm' | 'LeftLowerArm' | 'LeftHand' | 'RightShoulder' | 'RightUpperArm' | 'RightLowerArm' | 'RightHand' | 'LeftUpperLeg' | 'LeftLowerLeg' | 'LeftFoot' | 'LeftToes' | 'RightUpperLeg' | 'RightLowerLeg' | 'RightFoot' | 'RightToes' | 'LeftEye' | 'RightEye' | 'Jaw' | 'LeftThumbProximal' | 'LeftThumbIntermediate' | 'LeftThumbDistal' | 'LeftIndexProximal' | 'LeftIndexIntermediate' | 'LeftIndexDistal' | 'LeftMiddleProximal' | 'LeftMiddleIntermediate' | 'LeftMiddleDistal' | 'LeftRingProximal' | 'LeftRingIntermediate' | 'LeftRingDistal' | 'LeftLittleProximal' | 'LeftLittleIntermediate' | 'LeftLittleDistal' | 'RightThumbProximal' | 'RightThumbIntermediate' | 'RightThumbDistal' | 'RightIndexProximal' | 'RightIndexIntermediate' | 'RightIndexDistal' | 'RightMiddleProximal' | 'RightMiddleIntermediate' | 'RightMiddleDistal' | 'RightRingProximal' | 'RightRingIntermediate' | 'RightRingDistal' | 'RightLittleProximal' | 'RightLittleIntermediate' | 'RightLittleDistal';

export type HumanoidRetargetLOD = 'Full' | 'NoOps' | 'FKOnly' | 'PoseHold';

export type LightFalloff = 'PhysicalInverseSquare' | 'Linear' | 'SmoothRange' | 'Custom';

export type LightShadowTier = 'Inherit' | 'Low' | 'Medium' | 'High';

export type LightType = 'Directional' | 'Point' | 'Spot' | 'Ambient' | 'Area' | 'Volume';

export type LightUnit = 'Lux' | 'Lumen' | 'Candela' | 'Nit';

export type Look = 'Neutral' | 'Filmic' | 'Photographic';

export type MarkupMemberMode = 'Include' | 'Exclude';

export type NavigationGridBody = 'StepsAside' | 'HoldsPlace' | 'NoCells';

export type NavigationSourcePolicy = 'Auto' | 'Include' | 'Exclude';

export type NavigationSurfaceMode = 'Mesh' | 'Grid';

export type OceanDepthFogFalloff = 'Exponential' | 'Linear' | 'Smooth';

export type OceanInputBlend = 'Replace' | 'Additive' | 'Multiply' | 'Minimum' | 'Maximum';

export type OceanInputGeometryType = 'Rectangle' | 'EngineMesh' | 'Line' | 'Trail' | 'Particle' | 'SplineBand' | 'CustomNative';

export type OceanTimeProviderMode = 'Default' | 'Custom' | 'Paused' | 'NetworkOffset' | 'Timeline';

export type ParticleBillboard = 'WorldOriented' | 'FaceCamera' | 'YAlongVelocity' | 'FaceCameraYAlongVelocity' | 'LockedToEmitterUp' | 'FaceCameraPosition' | 'Horizontal' | 'ZAlongVelocity';

export type ParticleDrawOrder = 'Spawn' | 'Lifetime' | 'ReverseLifetime' | 'ViewDepth';

export type ParticleEmitterDimension = 'World2D' | 'World3D';

export type ParticleLightingMode = 'Unlit' | 'Lit';

export type PostProcessVolumeShape = 'Box' | 'Sphere' | 'Capsule' | 'Cylinder';

export type RayTracedShadowQuality = 'Performance' | 'Quality';

/** 'Realtime': Realtime (on change) */
export type ReflectionProbeUpdateMode = 'Once' | 'Realtime';

export type ShadowCasting = 'Off' | 'On' | 'ShadowsOnly';

export type SkeletonInstanceOwner = 'Self' | 'Entity';

export type SkyAerosolPreset = 'Pristine' | 'CrispDay' | 'TypicalDay' | 'Hazy' | 'Custom';

export type SkyBelowHorizonMode = 'ContinueHorizon' | 'PlanetGround' | 'StylizedGround';

export type SkyMode = 'Physical' | 'Gradient';

export type SkyScalarCurveShapeMode = 'KeyCurve' | 'CubicBezier';

export type SkySunIlluminanceSource = 'Light' | 'Curve';

export type SkySunPathKind = 'Earth' | 'Custom';

export type SplineConformTarget = 'Scene' | 'TerrainOnly';

export type SplineExtrudeProfile = 'Bevel' | 'Crown';

export type SplineExtrudeWidthMode = 'Channel' | 'FitToBanks';

export type SplineExtrudeWidthScale = 'LateralOnly' | 'Uniform' | 'None';

export type SplineFencePartKind = 'None' | 'Post' | 'Span' | 'Gate' | 'Crest' | 'Cap';

export type SplineGroundAuthority = 'Auto' | 'None' | 'Grades' | 'Owns';

export type SplineNetworkMemberKind = 'Road' | 'Area';

export type SplineNodeRule = 'None' | 'AtGrade' | 'SplitLevel' | 'Closed' | 'Attach';

export type SplinePavingMemberMode = 'Exclude' | 'Ignore';

export type SplinePavingMouth = 'Straight' | 'Flared';

export type SplinePavingSeam = 'HardCut' | 'Blend' | 'JointLine' | 'StoneCourse';

export type SplinePlacementConform = 'None' | 'Height' | 'HeightAndSlope';

export type SplinePlacementFit = 'FitToLength' | 'FixedPitch';

export type SplinePlantMode = 'BoundsMin' | 'PivotPlane';

export type SplineSpanGrade = 'Racked' | 'Stepped' | 'Sheared';

export type SplineSpanOverrideKind = 'None' | 'Gate' | 'ExplicitPart';

export type SplineWallCorner = 'Miter' | 'Round';

export type SplineWallGrade = 'Racked' | 'Stepped';

export type SssrSampleQuality = 'Low' | 'Medium' | 'High';

export type StarObserverKind = 'Eye' | 'Camera';

export type StarShapeKind = 'Point' | 'Sparkle';

export type SwingBindState = 'Pending' | 'Bound' | 'NoCharacter' | 'NoBone' | 'NotBelowRoot' | 'SharedPlace' | 'NoPose' | 'SharedJoint' | 'NoSkin';

export type SwingKind = 'Panel' | 'Hood' | 'Strip' | 'Braid' | 'Tail';

export type TerrainAtmosphereMode = 'Auto' | 'ShareOfRadius' | 'HeightMeters';

export type TerrainBaseSource = 'HeightmapAsset' | 'Flat' | 'Function';

export type TerrainBehindCameraDetail = 'AlwaysKeep' | 'ReleaseWhenNeeded' | 'AlwaysRelease';

export type TerrainDebugView = 'Off' | 'Facets' | 'AtlasSlots';

export type TerrainDomain = 'Planar' | 'Spherical';

export type TerrainGrassPreset = 'Custom' | 'Meadow' | 'Lawn' | 'Steppe' | 'Stylized';

export type TerrainGrassRenderMode = 'Dither' | 'Blend';

export type TerrainModifierBlend = 'Set' | 'Add' | 'Subtract' | 'Min' | 'Max' | 'SmoothMin' | 'SmoothMax' | 'Average';

export type TerrainRuleConditionKind = 'SlopeDegrees' | 'SlopeNormalized' | 'HeightMeters' | 'Noise' | 'LatitudeDegrees';

export type TerrainRuleFalloffCurve = 'ClampedLinear' | 'Smoothstep';

export type TerrainVolumeShape = 'Rectangle' | 'Circle' | 'SplinePath' | 'SplineArea' | 'Global';

export type TweenEasing = 'Linear' | 'Smooth' | 'Fade' | 'Constant' | 'QuadIn' | 'QuadOut' | 'QuadInOut' | 'QuadOutIn' | 'CubicIn' | 'CubicOut' | 'CubicInOut' | 'CubicOutIn' | 'QuartIn' | 'QuartOut' | 'QuartInOut' | 'QuartOutIn' | 'QuintIn' | 'QuintOut' | 'QuintInOut' | 'QuintOutIn' | 'SineIn' | 'SineOut' | 'SineInOut' | 'SineOutIn' | 'ExpoIn' | 'ExpoOut' | 'ExpoInOut' | 'ExpoOutIn' | 'CircIn' | 'CircOut' | 'CircInOut' | 'CircOutIn' | 'ElasticIn' | 'ElasticOut' | 'ElasticInOut' | 'ElasticOutIn' | 'BackIn' | 'BackOut' | 'BackInOut' | 'BackOutIn' | 'BounceIn' | 'BounceOut' | 'BounceInOut' | 'BounceOutIn' | 'Custom';

export type UIRenderMode = 'Overlay' | 'Fullscreen';

export type ValueCurveShapeMode = 'KeyCurve' | 'CubicBezier';

/**
 * 'None': None
 * 'TransformPositionX': Transform · Position · X
 * 'TransformPositionY': Transform · Position · Y
 * 'TransformPositionZ': Transform · Position · Z
 * 'TransformScaleX': Transform · Scale · X
 * 'TransformScaleY': Transform · Scale · Y
 * 'TransformScaleZ': Transform · Scale · Z
 * 'LightIntensity': Light · Intensity
 * 'PostProcessWeight': Post Process · Blend Weight
 */
export type ValueCurveTarget = 'None' | 'TransformPositionX' | 'TransformPositionY' | 'TransformPositionZ' | 'TransformScaleX' | 'TransformScaleY' | 'TransformScaleZ' | 'LightIntensity' | 'PostProcessWeight';

export type VolumetricCloudsPreset = 'Custom' | 'FairWeatherCumulus' | 'Altocumulus' | 'StratusOvercast' | 'Thunderhead' | 'CirrusVeil' | 'BrokenCeiling' | 'CumulusField';

export type VolumetricFogDensityMode = 'Additive' | 'Subtractive' | 'Override';

export type VolumetricFogGradientMode = 'None' | 'LocalX' | 'LocalY' | 'LocalZ' | 'ScreenY' | 'MainLight';

export type WindVolumeBlendMode = 'Additive' | 'Override';

export type WindVolumeShape = 'Box' | 'Sphere' | 'Capsule' | 'Cylinder';

export interface AmbientLight {
    /** Default: 'Flat'. */
    mode: AmbientLightMode;
    /**
     * Flat mode: the single ambient color (authored linear RGB, 0..1).
     * Default: [1, 1, 1].
     */
    get color(): ReadonlyColor;
    set color(value: ColorInput);
    /**
     * Gradient mode: up -> Sky, horizon -> Equator, down -> Ground (authored linear RGB, 0..1).
     * Default: [1, 1, 1].
     */
    get skyColor(): ReadonlyColor;
    set skyColor(value: ColorInput);
    /** Default: [1, 1, 1]. */
    get equatorColor(): ReadonlyColor;
    set equatorColor(value: ColorInput);
    /** Default: [1, 1, 1]. */
    get groundColor(): ReadonlyColor;
    set groundColor(value: ColorInput);
    /**
     * Floor luminance in nits on the 203-nit reference-white anchor. Color x intensity / 203 gives the scene-linear irradiance floor, on the SAME anchor as the physical sky, gradient sky, the physical-unit lights, and camera auto-exposure — so a floor authored in nits balances against the rest of the frame instead of floating on an arbitrary scale.
     * Default: 60.
     */
    intensity: number;
    /**
     * When false (default) the floor lifts the DIFFUSE term only; specular reflections continue to come from the sky/probes. When true the floor also fills the primary specular reflection lobe (a constant-radiance probe fallback) for pure scenes with no meaningful specular environment.
     * Default: false.
     */
    affectSpecular: boolean;
}
export declare const AmbientLight: AddableComponentType<AmbientLight>;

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

export interface AnimatedSprite2D {
    /** Default: no asset (a guid of 32 zeros). */
    spriteFramesGuid: AssetRef;
    /** Default: ''. */
    animationName: string;
    /** Default: 0. */
    timeSeconds: number;
    /** Default: 1. */
    speedScale: number;
    /** Default: true. */
    playing: boolean;
    /** Default: true. */
    loop: boolean;
}
export declare const AnimatedSprite2D: AddableComponentType<AnimatedSprite2D>;

export interface Animator {
    /** Default: true. */
    active: boolean;
    /** Default: true. */
    autoPlayOnEnterPlayMode: boolean;
    /** Default: no asset (a guid of 32 zeros). */
    clipGuid: AssetRef;
    /** Default: no asset (a guid of 32 zeros). */
    libraryGuid: AssetRef;
    /** Default: no asset (a guid of 32 zeros). */
    timelineGuid: AssetRef;
    /** Default: no asset (a guid of 32 zeros). */
    controllerGuid: AssetRef;
    /** Default: no asset (a guid of 32 zeros). */
    graphGuid: AssetRef;
    /** Default: ''. */
    assignedAnimation: string;
    /** Default: ''. */
    rootNode: string;
    /** Default: ''. */
    rootMotionTrack: string;
    /** Default: 1. */
    speedScale: number;
    /** Default: 0. */
    blendSeconds: number;
    /** Default: 0. */
    seekTimeSeconds: number;
    /** Default: 0. */
    sectionStartSeconds: number;
    /** Default: 0. */
    sectionEndSeconds: number;
    /** Default: 32. */
    audioMaxPolyphony: number;
    /** Default: true. */
    loop: boolean;
    /** Default: false. */
    deterministic: boolean;
    /** Default: true. */
    resetOnSave: boolean;
    /** Default: false. */
    rootMotionLocal: boolean;
    /** Default: 'Clip'. */
    source: AnimatorPlaybackSource;
    /** Default: 'Idle'. */
    callbackProcess: AnimatorCallbackProcess;
    /** Default: 'Deferred'. */
    callbackMethod: AnimatorCallbackMethod;
    /** Default: 'Recessive'. */
    discreteCallbackMode: AnimatorDiscreteCallbackMode;
    /** Default: 0. */
    pendingGraphParamCount: number;
    /** Default: no asset (a guid of 32 zeros). */
    clipSourceModelGuid: AssetRef;
    /** Default: 4294967295, which is none. */
    clipSourceAnimationIndex: number;
    // Not on a page: pendingGraphParams (AnimatorGraphParamWrite), a struct that the engine reflects as no kind.
}
export declare const Animator: AddableComponentType<Animator>;

export interface AnimatorGraphParamWrite {
    /** Default: 0n. */
    id: bigint;
    /** Default: 0. */
    floatValue: number;
    /** Default: 'Float'. */
    kind: AnimatorGraphParamKind;
    /** Default: 0. */
    boolValue: number;
}

export interface AnimatorRef {
    /** Default: 0. */
    readonly anchorTime: number;
    /** Default: 1. */
    speed: number;
    /** Default: 0. */
    readonly blendAnchor: number;
    /** Default: 0. */
    blendDuration: number;
    /** Default: 0. */
    sectionStart: number;
    /** Default: 0. */
    sectionEnd: number;
    /** Default: 0. */
    flags: number;
    /** Default: 0. */
    readonly prevAnchorTime: number;
}
export declare const AnimatorRef: AddableComponentType<AnimatorRef>;

export interface AtmosphericCloudLayer {
    /** Default: true. */
    enabled: boolean;
    /** Default: 0.48. */
    skyFill: number;
    /** Default: 0.62. */
    vaporMass: number;
    /** Default: [1, 1, 1]. */
    get cloudColor(): ReadonlyColor;
    set cloudColor(value: ColorInput);
    /** Default: 1. */
    opacity: number;
    /** Default: 900. */
    floorHeight: number;
    /** Default: 1800. */
    layerDepth: number;
    /** Default: 0.72. */
    bodyFrequency: number;
    /** Default: 3.2. */
    edgeFrequency: number;
    /** Default: 0.58. */
    edgeBreakup: number;
    /**
     * The heading the drift moves the clouds to, clockwise seen from above. 0 is +Z (north), 90 is +X (east).
     * Unit: degrees.
     * Default: 246.
     */
    driftHeading: number;
    /** Default: 0.08. */
    driftRate: number;
    /** Default: 0.55. */
    sunFade: number;
    /** Default: 0.32. */
    skyBounce: number;
    /** Default: 0.42. */
    rimBoost: number;
    /** Default: 0.55. */
    occlusion: number;
    /** Default: 0.9. */
    historyWeight: number;
    /** Default: 0.75. */
    pixelScale: number;
}
export declare const AtmosphericCloudLayer: AddableComponentType<AtmosphericCloudLayer>;

export interface AudioEmitter {
    /** Default: no asset (a guid of 32 zeros). */
    clipGuid: AssetRef;
    /** Default: true. */
    spatialized: boolean;
    /** Default: false. */
    loop: boolean;
    /** Default: true. */
    playOnStart: boolean;
    /** Default: 0. */
    worldId: number;
    /** Default: 2. */
    bus: number;
    /** Default: 1. */
    volume: number;
    /** Default: 1. */
    pitch: number;
    /** Default: 'Inverse'. */
    attenuation: AudioEmitterAttenuation;
    /** Default: 1. */
    minDistance: number;
    /** Default: 10000. */
    maxDistance: number;
    /** Default: 1. */
    rolloff: number;
}
export declare const AudioEmitter: AddableComponentType<AudioEmitter>;

export interface AudioListener {
    /** Default: 0. */
    listenerIndex: number;
    /** Default: 0. */
    worldId: number;
}
export declare const AudioListener: AddableComponentType<AudioListener>;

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

/** The engine writes this component; a page reads it. */
export interface BoneSocketStatus {
    /** Default: 'Pending'. */
    readonly state: BoneSocketState;
}
export declare const BoneSocketStatus: ComponentType<BoneSocketStatus>;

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
    /** Default: 0. */
    postProcessProfileId: number;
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
     * 1 tints the picture to show the focus: green is in focus, red is behind it, blue is in front of it. 0 is off.
     * Default: 0.
     */
    focusDebugMode: number;
    /**
     * The strength of that tint, 0 to 1.
     * Range: 0 to 1.
     * Default: 0.5.
     */
    focusDebugAlpha: number;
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
    lutAssetGuid: AssetRef;
}
export declare const CubeLutEffect: AddableComponentType<CubeLutEffect>;

export interface DDGIVolume {
    /**
     * Draws what the probe field resolved instead of lit shading. Probe Coverage shows where the probes only partly answer for a surface, Probe State shows which probes were classified buried and how far they relocated, Cascade Weight shows which grid owns each pixel. Diagnostic only — costs nothing when off.
     * Default: 'None'.
     */
    debugView: DDGIDebugView;
    /**
     * Draws the probe lattice in the Scene View, matching the reference demo's show-probes checkbox. Selecting the volume draws its bounds, not its probes, so this stays authoritative while you edit it.
     * Default: false.
     */
    showProbes: boolean;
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
     * Rays traced per probe per tick — more rays reduce noise per solve at a linear trace cost. Clamped 32-256. The per-tick budget is counted in rays, so a higher value visits fewer probes each tick and the whole grid takes longer to sweep; 256 is what RTXGI ships, 64 is this port's measured default.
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
     * Sampling regime for the probe solve. Gated (default, matching the reference library) traces the same ray directions every solve, so once the field converges it is perfectly stable - no shimmer, even while the camera moves. Monte Carlo rotates the ray set every solve for better long-run coverage of the sphere at the cost of permanent low-level temporal noise. Pair Gated with hysteresis around 0.6 and Monte Carlo with around 0.9. Applied live, no grid rebuild.
     * Default: 'Gated'.
     */
    jitterMode: DDGIJitterMode;
    /**
     * Temporal blend retention in [0,1), which is how much of the old estimate each texel keeps every solve. In frames: a value h takes about ln(0.05)/ln(h) solves to forget an old reading, so 0.9 is roughly 28 frames and 0.6 is roughly 6. Higher is smoother but slower to react to a light or geometry change; lower reacts faster but stays noisier. Pairs with Jitter Mode: 0.6 with Gated (the default pairing, matching the reference library) and 0.9 with Monte Carlo - a held-basis value under a rotating basis reads as large blobs drifting over surfaces. Applied live, no grid rebuild.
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
     * Resolution of the occluder-distance data each probe stores for the leak test. Shared keeps it in the 6x6 irradiance tile (the default, cheapest). Fine gives it its own 14x14 tile, the ratio RTXGI uses, which stops noticeably more light leaking through thin walls; costs one extra depth blend and upload dispatch per cascade per tick and four times the depth atlas memory. Rebuilds the grid after a short idle delay.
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
     * How strongly each probe's octahedral tile is denoised on its way into the atlas. 0 is off (the raw blended field, grainier at a given ray count), 1 is the full filter and matches the upstream library. It smooths only within one probe, never between probes, so it cannot bleed light through a wall. Applied live, no grid rebuild.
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
     * Keeps the probe solve running while the camera moves. On (default, matching the reference library) the field keeps converging during a fly-through. Off pauses the whole solve during camera motion and resumes shortly after the view comes to rest - the field is world-space, so it stays correct while paused, it just stops reacting to lighting or geometry changes until you stop moving. Costs nothing visually when the view is still; gives the GPU time back while it is not.
     * Default: true.
     */
    continuousSolve: boolean;
    /**
     * What the solve does once the probe field has settled. Continuous (default, matching the reference library) keeps spending the full per-tick ray budget. Throttle drops to a small patrol budget once nearly every probe texel has been steady for its full history, and restores the full budget within a few ticks of a lighting or geometry change. Costs one tiny reduction dispatch and readback per tick while on; gives most of the solve's GPU time back on a static scene.
     * Default: 'Continuous'.
     */
    convergedSolve: DDGIConvergedSolve;
    /**
     * How many probe grids to run. Single Grid is the coarse lattice alone. Cascaded (2) adds a second, finer grid covering a smaller region centered on this volume, for closer-range indirect detail — roughly double the trace/blend/upload cost. Cascaded is the default, matching the reference library.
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
    /**
     * Range: 0 to 1.
     * Default: 0.
     */
    debugMode: number;
    /**
     * Range: 0 to 1.
     * Default: 0.5.
     */
    debugAlpha: number;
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

export interface GIEmitter {
    /** Default: true. */
    active: boolean;
}
export declare const GIEmitter: AddableComponentType<GIEmitter>;

export interface GameLogicGraphRef {
    /** Default: no asset (a guid of 32 zeros). */
    graphGuid: AssetRef;
    /** Default: true. */
    runOnStart: boolean;
    /** Default: true. */
    runOnUpdate: boolean;
    /** Default: 'ExecuteGameLogicGraph'. */
    entryFunction: string;
}
export declare const GameLogicGraphRef: AddableComponentType<GameLogicGraphRef>;

export interface GroundStreamingSource {
    /**
     * Meters around the entity that keep their ground collision. 0 keeps about half a terrain page on every side (64 m at 1 sample per meter), so a radius up to that adds nothing. A large radius can need more pages than the terrain keeps for sources; the source then keeps only the ground around its place, and the log says so. The terrain uses at most 256 m.
     * Range: 0 to 256.
     * Default: 0.
     */
    radius: number;
}
export declare const GroundStreamingSource: AddableComponentType<GroundStreamingSource>;

export interface HLODVolume {
    /** Default: 64. */
    cellSize: number;
    /** Default: 4. */
    maxInstancingRatio: number;
    /** Default: 8. */
    minMembers: number;
    /** Default: 64. */
    vbBudgetMB: number;
    /** Default: 0.08. */
    switchCoverage: number;
    /** Default: 0.25. */
    switchHysteresis: number;
}
export declare const HLODVolume: AddableComponentType<HLODVolume>;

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

export interface HierarchyOrder {
    /** Default: 0. */
    order: number;
}
export declare const HierarchyOrder: AddableComponentType<HierarchyOrder>;

export interface HumanoidRetargeterComponent {
    /** Default: no asset (a guid of 32 zeros). */
    map: AssetRef;
    /** Default: 0. */
    readonly sourceClipIndex: number;
    /** Default: 0. */
    readonly sourceSkeletonId: number;
    /** Default: 0. */
    readonly clipAnchorSeconds: number;
    /** Default: 1. */
    speed: number;
    /** Default: true. */
    ikEnabled: boolean;
    /** Default: 1. */
    ikBlendAlpha: number;
    /** Default: true. */
    loop: boolean;
    /** Default: false. */
    paused: boolean;
    /** Default: 'Full'. */
    lodOverride: HumanoidRetargetLOD;
    /** Default: false. */
    lodOverrideEnabled: boolean;
}
export declare const HumanoidRetargeterComponent: WritableComponentType<HumanoidRetargeterComponent>;

export interface LODGroup {
    /** Default: 0. */
    bias: number;
}
export declare const LODGroup: AddableComponentType<LODGroup>;

export interface LensFlareSource {
    /** Default: no asset (a guid of 32 zeros). */
    flare: AssetRef;
    /**
     * For a directional light, project the flare from the light direction as an infinite sun source. Positional distance and source-angle falloff are ignored.
     * Default: false.
     */
    sunMode: boolean;
    /**
     * Brightness multiplier on top of the flare definition's global brightness.
     * Minimum: 0.
     * Default: 1.
     */
    intensity: number;
    /**
     * Size multiplier on top of the flare definition's global scale.
     * Default: 1.
     */
    scale: number;
    /**
     * Per-source tint multiplied into every flare element's color.
     * Default: { r: 1, g: 1, b: 1, a: 1 }.
     */
    get tint(): ReadonlyColor;
    set tint(value: ColorInput);
    /**
     * Fade the flare when scene geometry covers the source (depth probe).
     * Default: true.
     */
    occlude: boolean;
    /**
     * When above zero, replaces the definition's max distance for this source (distance fade, size falloff, and cull range).
     * Minimum: 0.
     * Default: 0.
     */
    maxDistanceOverride: number;
}
export declare const LensFlareSource: AddableComponentType<LensFlareSource>;

export interface Light {
    /**
     * Directional and Spot lights shine along the entity's +Z axis.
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
    /** Default: false. */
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

export interface LocalBounds {
    /** Default: true. */
    dynamicObject: boolean;
    /** Default: true. */
    castShadows: boolean;
    // Not on a page: Box (Mathematics::BoundingBox), a type that the component headers do not declare.
}
export declare const LocalBounds: AddableComponentType<LocalBounds>;

export interface MarkupRegionMember {
    /** Default: null. */
    entity: Entity | null;
    /** Default: 'Include'. */
    mode: MarkupMemberMode;
}

export interface MeshRenderer {
    /**
     * The index of the submesh in the model that modelAssetGuid names.
     * Default: 0.
     */
    meshId: number;
    /**
     * The submesh by the hash of its node's name in the model's file. Read when meshId is 0; 0 selects none.
     * Default: 0n.
     */
    meshNameId: bigint;
    /**
     * The mesh's own material. With no asset, the mesh draws the material of its model's file.
     * Default: no asset (a guid of 32 zeros).
     */
    materialAssetGuid: AssetRef;
    /**
     * The model that the mesh comes from.
     * Default: no asset (a guid of 32 zeros).
     */
    modelAssetGuid: AssetRef;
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
    /** Default: true. */
    receiveShadows: boolean;
    /**
     * Writes the mesh's motion between two frames, which TAA and motion blur read.
     * Default: true.
     */
    motionVectors: boolean;
}
export declare const MeshRenderer: AddableComponentType<MeshRenderer>;

export interface MorphTargetWeights {
    /** Default: 0. */
    weightCount: number;
    /** Default: 64 elements of 0. */
    get weights(): readonly number[];
    set weights(value: NumberList);
}
export declare const MorphTargetWeights: WritableComponentType<MorphTargetWeights>;

export interface Name {
    /** Default: ''. */
    value: string;
}
export declare const Name: AddableComponentType<Name>;

export interface NavigationAgent {
    /**
     * The entity whose Navigation Surface the agent walks. Empty: the only surface in the scene.
     * Default: null.
     */
    surface: Entity | null;
    /**
     * Meters per second at full speed.
     * Minimum: 0.
     * Default: 3.5.
     */
    speed: number;
    /**
     * Meters per second squared: how fast the agent reaches its speed and changes its direction.
     * Minimum: 0.
     * Default: 8.
     */
    acceleration: number;
    /**
     * How fast the agent turns about up to face the way it moves. 0: navigation does not turn it.
     * Unit: degrees per second.
     * Minimum: 0.
     * Default: 360.
     */
    turnSpeed: number;
    /**
     * Meters. The agent counts a corner of its path as reached this close to it.
     * Minimum: 0.
     * Default: 0.1.
     */
    stoppingDistance: number;
    /**
     * Meters. The agent's size for avoidance and for the cells it holds on a grid.
     * Minimum: 0.01.
     * Default: 0.5.
     */
    radius: number;
    /**
     * Meters. How far above and below the agent a path looks for the surface.
     * Minimum: 0.01.
     * Default: 2.
     */
    height: number;
    /**
     * Cut the corners of a grid path where the way between them is clear.
     * Default: true.
     */
    smoothPaths: boolean;
    /**
     * 0 to 3. Higher looks at more ways around other agents and costs more.
     * Range: 0 to 3.
     * Default: 3.
     */
    avoidanceQuality: number;
    /**
     * Steps Aside: with no order, it steps aside and walks back. Holds Place: with no order, it keeps its place. No Cells: on a grid surface, other agents walk through it.
     * Label: Body
     * Default: 'StepsAside'.
     */
    gridBody: NavigationGridBody;
    /**
     * How strongly the agent keeps apart from agents near it.
     * Default: 2.
     */
    separationWeight: number;
    /**
     * Seconds between solves of a path the agent walks, so it follows changes on the way. 0: solve once.
     * Minimum: 0.
     * Default: 2.
     */
    replanInterval: number;
}
export declare const NavigationAgent: AddableComponentType<NavigationAgent>;

export interface NavigationSource {
    /**
     * Whether the navigation bake reads this entity's mesh and the meshes of its children that set no policy of their own. Auto: when neither it nor a parent moves. Include: always, where it stands when the bake runs; a child that moves on its own needs its own Include. Exclude: never; colliders still bake.
     * Default: 'Auto'.
     */
    policy: NavigationSourcePolicy;
}
export declare const NavigationSource: AddableComponentType<NavigationSource>;

export interface NavigationSurface {
    /**
     * Mesh: a navigation mesh agents walk anywhere their size fits. Grid: one height and one walkable flag per cell, for per-cell costs, reservations and hex cells.
     * Default: 'Mesh'.
     */
    mode: NavigationSurfaceMode;
    /**
     * Square or hex cells.
     * Default: 'Square'.
     */
    gridType: GridType;
    /**
     * Meters. The surface keeps this far from walls and drops gaps narrower than twice it.
     * Minimum: 0.
     * Default: 0.5.
     */
    agentRadius: number;
    /**
     * Meters. Space under an overhang lower than this is not walkable.
     * Minimum: 0.01.
     * Default: 1.8.
     */
    agentHeight: number;
    /**
     * Ground steeper than this is not walkable.
     * Unit: degrees.
     * Range: 0 to 89.
     * Default: 45.
     */
    maxSlope: number;
    /**
     * Meters. The tallest step an agent climbs without a slope.
     * Minimum: 0.
     * Default: 0.4.
     */
    stepHeight: number;
    /**
     * Meters. The surface's resolution: a mesh is voxelized at this size and cut into tiles of 64 cells; a grid has one cell of this size. Smaller follows the ground more closely and bakes longer.
     * Minimum: 0.01.
     * Default: 0.5.
     */
    cellSize: number;
    /**
     * Bake over the terrain's footprint, or over everything the bake reads when there is no terrain. Off: bake inside center and extent.
     * Default: true.
     */
    fitBounds: boolean;
    /**
     * Meters from the entity's position to the middle of the baked box.
     * Default: { x: 0, y: 0, z: 0 }.
     */
    get center(): ReadonlyVec3;
    set center(value: PointInput);
    /**
     * Meters: half the baked box's size.
     * Default: { x: 50, y: 50, z: 50 }.
     */
    get extent(): ReadonlyVec3;
    set extent(value: PointInput);
    /**
     * Grid only: the cell costs and blocked cells painted with the navigation grid brush (.navgrid).
     * Default: no asset (a guid of 32 zeros).
     */
    authoredCells: AssetRef;
    /**
     * Mesh only: the baked tiles saved with the scene (.navsurface). The surface loads them instead of baking when they match its settings and bounds. Written when the scene is saved.
     * Default: no asset (a guid of 32 zeros).
     */
    bakedData: AssetRef;
}
export declare const NavigationSurface: AddableComponentType<NavigationSurface>;

export interface OceanAlbedoInput {
    /** Default: 0. */
    priority: number;
    /** Default: 'Replace'. */
    blend: OceanInputBlend;
    /** Default: 'Rectangle'. */
    geometry: OceanInputGeometryType;
    /** Default: 25. */
    extentX: number;
    /** Default: 25. */
    extentZ: number;
    /** Default: 2. */
    feather: number;
    /** Default: { r: 0.8, g: 0.1, b: 0.1, a: 1 }. */
    get color(): ReadonlyColor;
    set color(value: ColorInput);
    /** Default: 1. */
    coverage: number;
}
export declare const OceanAlbedoInput: AddableComponentType<OceanAlbedoInput>;

export interface OceanAlbedoSource {
    /**
     * Minimum: 0.
     * Default: 25.
     */
    extentX: number;
    /**
     * Minimum: 0.
     * Default: 25.
     */
    extentZ: number;
    /** Default: { r: 0.8, g: 0.1, b: 0.1, a: 1 }. */
    get color(): ReadonlyColor;
    set color(value: ColorInput);
    /**
     * Range: 0 to 1.
     * Default: 1.
     */
    coverage: number;
}
export declare const OceanAlbedoSource: AddableComponentType<OceanAlbedoSource>;

export interface OceanAnimatedWaveInput {
    /** Default: 0. */
    priority: number;
    /** Default: 'Additive'. */
    blend: OceanInputBlend;
    /** Default: 'Rectangle'. */
    geometry: OceanInputGeometryType;
    /** Default: 25. */
    extentX: number;
    /** Default: 25. */
    extentZ: number;
    /** Default: 2. */
    feather: number;
    /** Default: 0.5. */
    amplitude: number;
    /** Default: 12. */
    wavelength: number;
    /**
     * The heading the wave moves to, clockwise seen from above. 0 is +Z (north), 90 is +X (east).
     * Unit: degrees.
     * Default: 270.
     */
    waveHeading: number;
    /** Default: 1. */
    chop: number;
}
export declare const OceanAnimatedWaveInput: AddableComponentType<OceanAnimatedWaveInput>;

export interface OceanBuoyancy {
    /** Default: 20. */
    buoyancyStrength: number;
    /** Default: 0.5. */
    probeRadius: number;
    /**
     * Minimum: 0.
     * Default: 0.5.
     */
    draft: number;
    /** Default: 0. */
    waterLineOffset: number;
    /**
     * Minimum: 0.
     * Default: 1.
     */
    linearDrag: number;
    /**
     * Minimum: 0.
     * Default: 1.
     */
    angularDrag: number;
}
export declare const OceanBuoyancy: AddableComponentType<OceanBuoyancy>;

export interface OceanClipInput {
    /** Default: 0. */
    priority: number;
    /** Default: 'Replace'. */
    blend: OceanInputBlend;
    /** Default: 'Rectangle'. */
    geometry: OceanInputGeometryType;
    /** Default: 25. */
    extentX: number;
    /** Default: 25. */
    extentZ: number;
    /** Default: 2. */
    feather: number;
    /** Default: 1. */
    clipState: number;
}
export declare const OceanClipInput: AddableComponentType<OceanClipInput>;

export interface OceanClipSource {
    /**
     * Minimum: 0.
     * Default: 25.
     */
    extentX: number;
    /**
     * Minimum: 0.
     * Default: 25.
     */
    extentZ: number;
    /**
     * Range: 0 to 1.
     * Default: 1.
     */
    clipState: number;
    /**
     * Minimum: 0.
     * Default: 0.
     */
    feather: number;
}
export declare const OceanClipSource: AddableComponentType<OceanClipSource>;

export interface OceanDepthCacheSource {
    /** Default: true. */
    useWhenStale: boolean;
    /** Default: no asset (a guid of 32 zeros). */
    cacheAsset: AssetRef;
    /** Default: 0. */
    sourceRevision: number;
    /** Default: 0. */
    bakedRevision: number;
    /** Default: 512. */
    bakeWidth: number;
    /** Default: 512. */
    bakeHeight: number;
    /** Default: 4294967295. */
    sourceLayers: number;
    /** Default: false. */
    bakeOnlyMeshDepthContributors: boolean;
    /** Default: true. */
    bakeLoadMissingAssets: boolean;
    /** Default: false. */
    bakeIncludeDisabledRenderers: boolean;
    /** Default: false. */
    bakeIncludeSkinnedMeshes: boolean;
    /** Default: true. */
    bakeIncludeTerrainHeightfields: boolean;
    /** Default: -512. */
    bakeOriginX: number;
    /** Default: -512. */
    bakeOriginZ: number;
    /**
     * Minimum: 0.01.
     * Default: 1024.
     */
    bakeSizeX: number;
    /**
     * Minimum: 0.01.
     * Default: 1024.
     */
    bakeSizeZ: number;
    /** Default: 0. */
    bakeSeaLevel: number;
    /**
     * Minimum: 0.01.
     * Default: 60000.
     */
    bakeDeepWaterDepth: number;
    /**
     * Minimum: 0.
     * Default: 0.
     */
    streamRadius: number;
    /** Default: 0. */
    streamPriority: number;
}
export declare const OceanDepthCacheSource: AddableComponentType<OceanDepthCacheSource>;

export interface OceanDepthContributor {
    /**
     * Minimum: 0.
     * Default: 5.
     */
    extentX: number;
    /**
     * Minimum: 0.
     * Default: 5.
     */
    extentZ: number;
    /**
     * Minimum: 0.
     * Default: 1.
     */
    depth: number;
    /**
     * Minimum: 0.
     * Default: 0.5.
     */
    feather: number;
    /**
     * Range: 0 to 1.
     * Default: 1.
     */
    roundness: number;
}
export declare const OceanDepthContributor: AddableComponentType<OceanDepthContributor>;

export interface OceanDepthInput {
    /** Default: 0. */
    priority: number;
    /** Default: 'Minimum'. */
    blend: OceanInputBlend;
    /** Default: 'Rectangle'. */
    geometry: OceanInputGeometryType;
    /** Default: 25. */
    extentX: number;
    /** Default: 25. */
    extentZ: number;
    /** Default: 2. */
    feather: number;
    /** Default: 2. */
    depth: number;
    /** Default: 0. */
    roundness: number;
}
export declare const OceanDepthInput: AddableComponentType<OceanDepthInput>;

export interface OceanDynamicWaveInput {
    /** Default: 0. */
    priority: number;
    /** Default: 'Additive'. */
    blend: OceanInputBlend;
    /** Default: 'Rectangle'. */
    geometry: OceanInputGeometryType;
    /** Default: 2. */
    extentX: number;
    /** Default: 2. */
    extentZ: number;
    /** Default: 0.5. */
    feather: number;
    /** Default: 0.5. */
    amplitude: number;
}
export declare const OceanDynamicWaveInput: AddableComponentType<OceanDynamicWaveInput>;

export interface OceanFlowInput {
    /** Default: 0. */
    priority: number;
    /** Default: 'Additive'. */
    blend: OceanInputBlend;
    /** Default: 'Rectangle'. */
    geometry: OceanInputGeometryType;
    /** Default: 25. */
    extentX: number;
    /** Default: 25. */
    extentZ: number;
    /** Default: 2. */
    feather: number;
    /** Default: 0. */
    flowX: number;
    /** Default: 0. */
    flowZ: number;
}
export declare const OceanFlowInput: AddableComponentType<OceanFlowInput>;

export interface OceanFlowMapSource {
    /**
     * Minimum: 0.
     * Default: 50.
     */
    extentX: number;
    /**
     * Minimum: 0.
     * Default: 50.
     */
    extentZ: number;
    /** Default: no asset (a guid of 32 zeros). */
    flowMap: AssetRef;
    /** Default: 3. */
    strength: number;
    /**
     * Minimum: 0.
     * Default: 0.
     */
    feather: number;
    /** Default: 0. */
    biasX: number;
    /** Default: 0. */
    biasZ: number;
}
export declare const OceanFlowMapSource: AddableComponentType<OceanFlowMapSource>;

export interface OceanFlowSource {
    /**
     * Minimum: 0.
     * Default: 50.
     */
    extentX: number;
    /**
     * Minimum: 0.
     * Default: 50.
     */
    extentZ: number;
    /** Default: 2. */
    flowX: number;
    /** Default: 0. */
    flowZ: number;
}
export declare const OceanFlowSource: AddableComponentType<OceanFlowSource>;

export interface OceanFoamInput {
    /** Default: 0. */
    priority: number;
    /** Default: 'Additive'. */
    blend: OceanInputBlend;
    /** Default: 'Rectangle'. */
    geometry: OceanInputGeometryType;
    /** Default: 25. */
    extentX: number;
    /** Default: 25. */
    extentZ: number;
    /** Default: 2. */
    feather: number;
    /** Default: 1. */
    amount: number;
    /** Default: no asset (a guid of 32 zeros). */
    texture: AssetRef;
    /** Default: false. */
    useVertexColor: boolean;
}
export declare const OceanFoamInput: AddableComponentType<OceanFoamInput>;

export interface OceanGerstnerShape {
    /** Default: 0. */
    priority: number;
    /** Default: 100. */
    extentX: number;
    /** Default: 100. */
    extentZ: number;
    /** Default: 10. */
    feather: number;
    /** Default: 1. */
    waveCount: number;
    /** Default: [0.5], then 7 elements of 0. */
    get amplitude(): readonly number[];
    set amplitude(value: NumberList);
    /** Default: 8 elements of 12. */
    get wavelength(): readonly number[];
    set wavelength(value: NumberList);
    /**
     * The heading each wave moves to, clockwise seen from above. 0 is +Z (north), 90 is +X (east).
     * Unit: degrees.
     * Default: 8 elements of 270.
     */
    get waveHeading(): readonly number[];
    set waveHeading(value: NumberList);
    /** Default: 8 elements of 1. */
    get chop(): readonly number[];
    set chop(value: NumberList);
}
export declare const OceanGerstnerShape: AddableComponentType<OceanGerstnerShape>;

export interface OceanHeightInput {
    /** Default: 0. */
    priority: number;
    /** Default: 'Additive'. */
    blend: OceanInputBlend;
    /** Default: 'Rectangle'. */
    geometry: OceanInputGeometryType;
    /** Default: 25. */
    extentX: number;
    /** Default: 25. */
    extentZ: number;
    /** Default: 2. */
    feather: number;
    /** Default: 0. */
    height: number;
    /** Default: false. */
    absoluteHeight: boolean;
}
export declare const OceanHeightInput: AddableComponentType<OceanHeightInput>;

export interface OceanMeshDepthContributor {
    /** Default: 4294967295. */
    contributorLayers: number;
    /**
     * Minimum: 0.
     * Default: 0.
     */
    extentPadding: number;
    /** Default: 0.25. */
    depthBias: number;
    /**
     * Minimum: 0.
     * Default: 0.05.
     */
    minDepth: number;
    /**
     * Minimum: 0.
     * Default: 100.
     */
    maxDepth: number;
    /**
     * Minimum: 0.
     * Default: 0.5.
     */
    feather: number;
    /**
     * Range: 0 to 1.
     * Default: 0.75.
     */
    roundness: number;
}
export declare const OceanMeshDepthContributor: AddableComponentType<OceanMeshDepthContributor>;

export interface OceanPolygonWaterBody {
    /** Default: 4. */
    pointCount: number;
    /** Default: [-50, 50, 50, -50, 0, 0, 0, 0]. */
    get pointX(): readonly number[];
    set pointX(value: NumberList);
    /** Default: [-50, -50, 50, 50, 0, 0, 0, 0]. */
    get pointZ(): readonly number[];
    set pointZ(value: NumberList);
    /** Default: true. */
    confineSurface: boolean;
    /**
     * Off hides this water from every view. Height queries, buoyancy and the ocean's bounds stay.
     * Default: true.
     */
    drawn: boolean;
    /**
     * Minimum: 0.
     * Default: 2.
     */
    clipFeather: number;
    /** Default: true. */
    underwaterVolume: boolean;
    /**
     * Minimum: 0.
     * Default: 20.
     */
    underwaterDepth: number;
    /** Default: false. */
    flow: boolean;
    /** Default: 0. */
    flowX: number;
    /** Default: 0. */
    flowZ: number;
    /** Default: false. */
    waveOverride: boolean;
    /**
     * Minimum: 0.
     * Default: 0.35.
     */
    waveWeight: number;
    /**
     * Minimum: 0.
     * Default: 0.35.
     */
    waveChop: number;
    /**
     * Minimum: 0.
     * Default: 10.
     */
    waveFeather: number;
    /**
     * Use this entity's Ocean Wave Spectrum for this body only, with the wind at the center of its bounds.
     * Default: false.
     */
    useLocalSpectrum: boolean;
    /** Default: no asset (a guid of 32 zeros). */
    localSpectrumAsset: AssetRef;
    /** Default: 1. */
    localWaveCount: number;
    /**
     * Minimum: 0.
     * Default: 0.
     */
    localWaveAmplitude: number;
    /**
     * Minimum: 0.1.
     * Default: 12.
     */
    localWaveWavelength: number;
    /**
     * The heading the wave moves to, clockwise seen from above. 0 is +Z (north), 90 is +X (east).
     * Unit: degrees.
     * Default: 270.
     */
    localWaveHeading: number;
    /**
     * Minimum: 0.
     * Default: [0, 0, 0].
     */
    get localWaveExtraAmplitude(): readonly number[];
    set localWaveExtraAmplitude(value: NumberList);
    /**
     * Minimum: 0.1.
     * Default: [12, 12, 12].
     */
    get localWaveExtraWavelength(): readonly number[];
    set localWaveExtraWavelength(value: NumberList);
    /**
     * The heading each extra wave moves to, clockwise seen from above. 0 is +Z (north), 90 is +X (east).
     * Unit: degrees.
     * Default: [270, 270, 270].
     */
    get localWaveExtraHeading(): readonly number[];
    set localWaveExtraHeading(value: NumberList);
    /**
     * Ocean preset whose surface values (color, optics, foam, detail textures) apply inside this water body. Empty keeps the ocean's own surface.
     * Default: no asset (a guid of 32 zeros).
     */
    materialOverride: AssetRef;
    /**
     * Where water-body materials overlap, higher priorities apply over lower ones.
     * Default: 0.
     */
    materialPriority: number;
}
export declare const OceanPolygonWaterBody: AddableComponentType<OceanPolygonWaterBody>;

export interface OceanPresetBinding {
    /** Default: no asset (a guid of 32 zeros). */
    preset: AssetRef;
    /** Default: true. */
    liveLinked: boolean;
    // Not on a page: Overrides (OceanPresetOverride), a struct that the engine reflects as no kind.
}
export declare const OceanPresetBinding: AddableComponentType<OceanPresetBinding>;

export interface OceanPresetOverride {
    /** Default: 0n. */
    fieldIdentifier: bigint;
}

export interface OceanRenderer {
    /**
     * Ocean quality tier. 0 = Low, 1 = Medium, 2 = High.
     * Default: 2.
     */
    qualityOverride: number;
    /**
     * Number of camera-snapped ocean LOD cascade layers.
     * Default: 7.
     */
    lodCount: number;
    /**
     * Texel resolution per axis for ocean simulation cascades.
     * Label: LOD Data Resolution
     * Default: 256.
     */
    lodDataResolution: number;
    /**
     * World size of the finest ocean cascade. Smaller values concentrate detail near the camera.
     * Minimum: 0.01.
     * Default: 64.
     */
    minScale: number;
    /**
     * Maximum world size of the coarsest ocean cascade.
     * Minimum: 0.
     * Default: 512.
     */
    maxScale: number;
    /**
     * Water mesh detail near the camera: 3 is the default; 4 for close shots. Cells per tile side = 8 x Up / Down, 8 to 64.
     * Default: 3.
     */
    geometryUpSampleFactor: number;
    /**
     * Lowers the water mesh detail: 1 is the default; 2 for slow GPUs, with a quarter of the triangles. Cells per tile side = 8 x Up / Down.
     * Default: 1.
     */
    geometryDownSampleFactor: number;
    /**
     * Scales wave dispersion gravity for FFT and dynamic waves.
     * Minimum: 0.01.
     * Default: 1.
     */
    gravityMultiplier: number;
    /**
     * Multiplies ocean animation time. 0 freezes wave and simulation motion.
     * Minimum: 0.
     * Default: 1.
     */
    timeScale: number;
    /**
     * Offsets ocean animation phase without changing speed.
     * Default: 0.
     */
    timeOffset: number;
    /** Default: 'Custom'. */
    timeProvider: OceanTimeProviderMode;
    /** Default: 0. */
    networkTimeOffset: number;
    /** Default: 1. */
    networkTimeRate: number;
    /** Default: 0. */
    timelineTime: number;
    /** Default: 1. */
    timelinePlaybackRate: number;
    /** Default: false. */
    timelinePlaying: boolean;
    /** Default: 0. */
    pausedTime: number;
    /**
     * Uses Fixed Time as the absolute ocean time for deterministic preview or capture.
     * Default: false.
     */
    useFixedTime: boolean;
    /**
     * Absolute ocean time used when Use Fixed Time is enabled.
     * Default: 0.
     */
    fixedTime: number;
    /**
     * Runtime budget for active Ocean Depth Cache Source components. 0 keeps all eligible caches.
     * Default: 0.
     */
    maxActiveDepthCaches: number;
    /**
     * Captures dynamic mesh geometry into the seabed-depth texture from a top-down pass.
     * Default: false.
     */
    rasterDepthCapture: boolean;
    /**
     * Resolution of the dynamic raster seabed-depth capture.
     * Default: 512.
     */
    rasterDepthResolution: number;
    /**
     * The render layers the raster seabed-depth capture draws.
     * Default: 4294967295.
     */
    rasterDepthCaptureLayers: number;
    /**
     * World X size of the top-down raster seabed-depth capture.
     * Minimum: 1.
     * Default: 512.
     */
    rasterDepthCaptureSizeX: number;
    /**
     * World Z size of the top-down raster seabed-depth capture.
     * Minimum: 1.
     * Default: 512.
     */
    rasterDepthCaptureSizeZ: number;
    /**
     * Extra height above captured geometry for the raster depth camera.
     * Minimum: 0.01.
     * Default: 64.
     */
    rasterDepthCaptureTopPadding: number;
    /**
     * Fallback water depth used where raster capture finds no seabed.
     * Minimum: 1.
     * Default: 60000.
     */
    rasterDepthCaptureDeepWaterDepth: number;
    /**
     * Optional asset-backed global wave spectrum.
     * Default: no asset (a guid of 32 zeros).
     */
    spectrumAsset: AssetRef;
    /** Default: 0. */
    collisionProvider: number;
    /** Default: no asset (a guid of 32 zeros). */
    fftCollisionAsset: AssetRef;
    /** Default: 8192. */
    maxCollisionQueryCount: number;
    /** Default: no asset (a guid of 32 zeros). */
    animatedWavesCollisionSettings: AssetRef;
    /** Default: no asset (a guid of 32 zeros). */
    dynamicWaveSettings: AssetRef;
    /** Default: no asset (a guid of 32 zeros). */
    foamSettings: AssetRef;
    /** Default: no asset (a guid of 32 zeros). */
    shadowSettings: AssetRef;
    /**
     * Experimental path that combines FFT displacement cascades once per frame.
     * Default: false.
     */
    combineCascade: boolean;
}
export declare const OceanRenderer: AddableComponentType<OceanRenderer>;

export interface OceanSeabed {
    /**
     * Minimum: 0.
     * Default: 500.
     */
    extentX: number;
    /**
     * Minimum: 0.
     * Default: 500.
     */
    extentZ: number;
    /** Default: -8. */
    baseHeight: number;
    /** Default: 0. */
    slopeX: number;
    /** Default: 0. */
    slopeZ: number;
}
export declare const OceanSeabed: AddableComponentType<OceanSeabed>;

export interface OceanShadowInput {
    /** Default: 0. */
    priority: number;
    /** Default: 'Replace'. */
    blend: OceanInputBlend;
    /** Default: 'Rectangle'. */
    geometry: OceanInputGeometryType;
    /** Default: 25. */
    extentX: number;
    /** Default: 25. */
    extentZ: number;
    /** Default: 2. */
    feather: number;
    /** Default: 1. */
    hardShadow: number;
    /** Default: 1. */
    softShadow: number;
}
export declare const OceanShadowInput: AddableComponentType<OceanShadowInput>;

export interface OceanSplineInput {
    /**
     * Minimum: 0.
     * Default: 20.
     */
    width: number;
    /**
     * Draw ocean water only inside this spline band. The coarsest clip level covers all authored water; nearer levels refine the shoreline.
     * Default: false.
     */
    confineSurface: boolean;
    /**
     * Minimum: 0.
     * Default: 0.
     */
    clipFeather: number;
    /** Default: false. */
    underwaterVolume: boolean;
    /**
     * Minimum: 0.
     * Default: 20.
     */
    underwaterDepth: number;
    /** Default: true. */
    flow: boolean;
    /** Default: 3. */
    flowSpeed: number;
    /** Default: false. */
    reverseFlow: boolean;
    /** Default: false. */
    clip: boolean;
    /** Default: false. */
    albedo: boolean;
    /** Default: { r: 0.85, g: 0.88, b: 0.95, a: 1 }. */
    get color(): ReadonlyColor;
    set color(value: ColorInput);
    /**
     * Range: 0 to 1.
     * Default: 0.8.
     */
    albedoCoverage: number;
    /** Default: false. */
    depth: boolean;
    /**
     * Minimum: 0.
     * Default: 1.5.
     */
    depthMeters: number;
    /**
     * Minimum: 0.
     * Default: 1.
     */
    depthFeather: number;
    /**
     * Longest ribbon segment in meters. Smaller follows tight curves more closely at the cost of more triangles.
     * Minimum: 0.1.
     * Default: 2.
     */
    maxSegmentLength: number;
}
export declare const OceanSplineInput: AddableComponentType<OceanSplineInput>;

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
     * Debug overlay mode for inspecting foam, shoreline, and depth data.
     * Default: 0.
     */
    foamDebugMode: number;
    /**
     * Seabed depth range where shoreline foam appears and fades out.
     * Minimum: 0.01.
     * Default: 0.65.
     */
    shorelineFoamMaxDepth: number;
    /**
     * Intensity multiplier for foam along shallow shorelines.
     * Minimum: 0.
     * Default: 2.
     */
    shorelineFoamStrength: number;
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
     * Shallow-water tint blended in where the seabed is near the surface.
     * Default: { r: 0.42, g: 0.75, b: 0.69, a: 1 }.
     */
    get subSurfaceShallowCol(): ReadonlyColor;
    set subSurfaceShallowCol(value: ColorInput);
    /**
     * Depth at which shallow-water tint fully fades to deep water.
     * Minimum: 0.001.
     * Default: 10.
     */
    subSurfaceDepthMax: number;
    /**
     * Exponent shaping the shallow-to-deep color fade.
     * Minimum: 0.01.
     * Default: 2.5.
     */
    subSurfaceDepthPower: number;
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

export interface OceanUnderwaterExclusionVolume {
    /**
     * Minimum: 0.
     * Default: 10.
     */
    extentX: number;
    /**
     * Minimum: 0.
     * Default: 10.
     */
    extentY: number;
    /**
     * Minimum: 0.
     * Default: 10.
     */
    extentZ: number;
}
export declare const OceanUnderwaterExclusionVolume: AddableComponentType<OceanUnderwaterExclusionVolume>;

export interface OceanUnderwaterPortalOccluder {
    /**
     * Minimum: 0.
     * Default: 10.
     */
    extentX: number;
    /**
     * Minimum: 0.
     * Default: 10.
     */
    extentY: number;
    /**
     * Minimum: 0.
     * Default: 0.25.
     */
    extentZ: number;
}
export declare const OceanUnderwaterPortalOccluder: AddableComponentType<OceanUnderwaterPortalOccluder>;

export interface OceanUnderwaterVolume {
    /**
     * Minimum: 0.
     * Default: 30.
     */
    extentX: number;
    /**
     * Minimum: 0.
     * Default: 10.
     */
    extentY: number;
    /**
     * Minimum: 0.
     * Default: 30.
     */
    extentZ: number;
}
export declare const OceanUnderwaterVolume: AddableComponentType<OceanUnderwaterVolume>;

export interface OceanWaterBody {
    /**
     * Half the body's width in meters along world X, measured from the entity origin; the water spans twice this.
     * Minimum: 0.
     * Default: 100.
     */
    extentX: number;
    /**
     * Half the body's length in meters along world Z, measured from the entity origin; the water spans twice this.
     * Minimum: 0.
     * Default: 100.
     */
    extentZ: number;
    /**
     * Draw ocean water only inside this body. The coarsest clip level covers all authored water; nearer levels refine the shoreline.
     * Default: true.
     */
    confineSurface: boolean;
    /**
     * Off hides this water from every view. Height queries, buoyancy and the ocean's bounds stay.
     * Default: true.
     */
    drawn: boolean;
    /**
     * Minimum: 0.
     * Default: 0.
     */
    clipFeather: number;
    /** Default: true. */
    underwaterVolume: boolean;
    /**
     * Minimum: 0.
     * Default: 20.
     */
    underwaterDepth: number;
    /** Default: false. */
    flow: boolean;
    /** Default: 0. */
    flowX: number;
    /** Default: 0. */
    flowZ: number;
    /** Default: false. */
    waveOverride: boolean;
    /**
     * Minimum: 0.
     * Default: 0.35.
     */
    waveWeight: number;
    /**
     * Minimum: 0.
     * Default: 0.35.
     */
    waveChop: number;
    /**
     * Minimum: 0.
     * Default: 10.
     */
    waveFeather: number;
    /**
     * Use this entity's Ocean Wave Spectrum for this body only, with the wind at the center of its bounds.
     * Default: false.
     */
    useLocalSpectrum: boolean;
    /** Default: no asset (a guid of 32 zeros). */
    localSpectrumAsset: AssetRef;
    /** Default: 1. */
    localWaveCount: number;
    /**
     * Minimum: 0.
     * Default: 0.
     */
    localWaveAmplitude: number;
    /**
     * Minimum: 0.1.
     * Default: 12.
     */
    localWaveWavelength: number;
    /**
     * The heading the wave moves to, clockwise seen from above. 0 is +Z (north), 90 is +X (east).
     * Unit: degrees.
     * Default: 270.
     */
    localWaveHeading: number;
    /**
     * Minimum: 0.
     * Default: [0, 0, 0].
     */
    get localWaveExtraAmplitude(): readonly number[];
    set localWaveExtraAmplitude(value: NumberList);
    /**
     * Minimum: 0.1.
     * Default: [12, 12, 12].
     */
    get localWaveExtraWavelength(): readonly number[];
    set localWaveExtraWavelength(value: NumberList);
    /**
     * The heading each extra wave moves to, clockwise seen from above. 0 is +Z (north), 90 is +X (east).
     * Unit: degrees.
     * Default: [270, 270, 270].
     */
    get localWaveExtraHeading(): readonly number[];
    set localWaveExtraHeading(value: NumberList);
    /**
     * Ocean preset whose surface values (color, optics, foam, detail textures) apply inside this water body. Empty keeps the ocean's own surface.
     * Default: no asset (a guid of 32 zeros).
     */
    materialOverride: AssetRef;
    /**
     * Where water-body materials overlap, higher priorities apply over lower ones.
     * Default: 0.
     */
    materialPriority: number;
}
export declare const OceanWaterBody: AddableComponentType<OceanWaterBody>;

export interface OceanWaterInteraction {
    /**
     * Minimum: 0.
     * Default: 2.
     */
    radius: number;
    /** Default: 0.15. */
    strength: number;
    /**
     * Minimum: 0.
     * Default: 0.5.
     */
    minSpeed: number;
    /** Default: 0.1. */
    verticalStrength: number;
    /**
     * Minimum: 0.
     * Default: 0.5.
     */
    minVerticalSpeed: number;
    /**
     * Minimum: 0.
     * Default: 2.
     */
    maxAmplitude: number;
    /** Default: 2. */
    nestedSphereCount: number;
    /** Default: 0.5. */
    nestedRadiusScale: number;
    /** Default: 0.45. */
    nestedWeight: number;
    /** Default: true. */
    flowRelativeVelocity: boolean;
    /** Default: 0.12. */
    velocityLead: number;
    /** Default: 1. */
    waveMotionCompensation: number;
    /** Default: 35. */
    speedClamp: number;
    /** Default: 25. */
    teleportDistance: number;
    /** Default: 0.25. */
    largeWaveBoost: number;
    /** Default: 1. */
    debugSubsteps: number;
}
export declare const OceanWaterInteraction: AddableComponentType<OceanWaterInteraction>;

export interface OceanWaveImpulse {
    /**
     * Minimum: 0.
     * Default: 1.5.
     */
    radius: number;
    /** Default: -0.5. */
    amplitude: number;
}
export declare const OceanWaveImpulse: AddableComponentType<OceanWaveImpulse>;

export interface OceanWaveMaskTextureSource {
    /**
     * Minimum: 0.
     * Default: 50.
     */
    extentX: number;
    /**
     * Minimum: 0.
     * Default: 50.
     */
    extentZ: number;
    /** Default: no asset (a guid of 32 zeros). */
    waveMaskMap: AssetRef;
    /** Default: 1. */
    weightScale: number;
    /** Default: 1. */
    chopScale: number;
    /** Default: 0. */
    weightBias: number;
    /** Default: 0. */
    chopBias: number;
    /**
     * Range: 0 to 1.
     * Default: 1.
     */
    coverage: number;
    /**
     * Minimum: 0.
     * Default: 0.
     */
    feather: number;
}
export declare const OceanWaveMaskTextureSource: AddableComponentType<OceanWaveMaskTextureSource>;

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
    /**
     * Range: 0 to 1.
     * Default: 1.
     */
    respectShallowWaterAttenuation: number;
}
export declare const OceanWaveSpectrum: AddableComponentType<OceanWaveSpectrum>;

/** The engine writes this component; a page reads it. */
export interface Parent {
    /** Default: null. */
    readonly entity: Entity | null;
}
export declare const Parent: ComponentType<Parent>;

export interface ParticleCollisionEvent {
    /** Default: null. */
    emitter: Entity | null;
    /** Default: 0. */
    particleId: number;
    /** Default: false. */
    killedParticle: boolean;
    /**
     * The exact world position of the contact.
     * Default: [0, 0, 0].
     */
    get position(): ReadonlyVec3;
    set position(value: PointInput);
    /** Default: { x: 0, y: 1, z: 0 }. */
    get normal(): ReadonlyVec3;
    set normal(value: PointInput);
    /** Default: { x: 0, y: 0, z: 0 }. */
    get velocity(): ReadonlyVec3;
    set velocity(value: PointInput);
    /** Default: 0. */
    speed: number;
}

export interface ParticleCollisionEventsBuffer {
    /** Default: 0. */
    readonly count: number;
    // Not on a page: Events (ParticleCollisionEvent), a struct that the engine reflects as no kind.
}
export declare const ParticleCollisionEventsBuffer: WritableComponentType<ParticleCollisionEventsBuffer>;

export interface ParticleEmitter3D {
    /**
     * The processor stack the particles run; none runs the default stack
     * Default: no asset (a guid of 32 zeros).
     */
    stack: AssetRef;
    /**
     * Spawn new particles. Particles already alive keep simulating when off
     * Default: true.
     */
    emitting: boolean;
    /**
     * Most live particles
     * Range: 0 to 4096.
     * Default: 8.
     */
    amount: number;
    /**
     * Seconds simulated before the effect is first shown
     * Range: 0 to 60.
     * Default: 0.
     */
    prewarmSeconds: number;
    /**
     * Multiplies the simulation clock
     * Minimum: 0.
     * Default: 1.
     */
    simulationSpeed: number;
    /**
     * 2D keeps particles on the emitter's XY plane
     * Default: 'World3D'.
     */
    dimension: ParticleEmitterDimension;
    /**
     * Particles move with the emitter instead of staying where they were born
     * Default: false.
     */
    localSpace: boolean;
    /**
     * Simulation steps per second; 0 steps once per frame, in bounded steps
     * Range: 0 to 240.
     * Default: 30.
     */
    ticksPerSecond: number;
    /**
     * Draw particles between simulation steps. Off shows each step as it lands
     * Default: true.
     */
    interpolate: boolean;
    /**
     * Random sequence of the effect; 0 derives one from the entity
     * Default: 0.
     */
    seed: number;
    // Not on a page: SubEmitters (ParticleSubEmitter), a struct that the engine reflects as no kind.
    // Not on a page: Targets (ParticleTarget), a struct that the engine reflects as no kind.
}
export declare const ParticleEmitter3D: AddableComponentType<ParticleEmitter3D>;

export interface ParticlePlayback {
    /** Default: false. */
    paused: boolean;
    /** Default: 0. */
    restart: number;
    /** Default: 0. */
    singleStep: number;
    /** Default: 0. */
    seek: number;
    /** Default: 0. */
    seekTime: number;
    /**
     * Events SendEvent queued, delivered to every live particle on the emitter's next update.
     * Default: 8 elements of 0n.
     */
    pendingEvents: readonly bigint[];
    /** Default: 0. */
    pendingEventCount: number;
    /** Default: 0. */
    readonly liveCount: number;
    /** Default: 0. */
    readonly simulatedSteps: number;
    /** Default: 0. */
    readonly simulatedTime: number;
    /** Default: 0. */
    readonly droppedTime: number;
    /** Default: 0. */
    readonly simulationMs: number;
}
export declare const ParticlePlayback: WritableComponentType<ParticlePlayback>;

export interface ParticleRenderer {
    /**
     * Material asset the particles draw with; its properties and textures apply, the particle shaders stay
     * Default: no asset (a guid of 32 zeros).
     */
    material: AssetRef;
    /**
     * RGBA atlas, cells counted left to right, then top to bottom
     * Default: no asset (a guid of 32 zeros).
     */
    texture: AssetRef;
    /**
     * Horizontal cells of the texture sheet
     * Range: 1 to 256.
     * Default: 1.
     */
    columns: number;
    /**
     * Vertical cells of the texture sheet
     * Range: 1 to 256.
     * Default: 1.
     */
    rows: number;
    /**
     * Cells the sheet plays; 0 plays every cell
     * Default: 0.
     */
    frameCount: number;
    /**
     * Cells per second; 0 plays the sheet once over each particle's life
     * Minimum: 0.
     * Default: 0.
     */
    frameRate: number;
    /**
     * First cell, fractional when blending. A negative number holds the first cell longer; a loop counts it back from the end
     * Default: 0.
     */
    startFrame: number;
    /**
     * Loop the sheet when it plays at a frame rate
     * Default: true.
     */
    loop: boolean;
    /**
     * Crossfade between cells; off shows each cell whole, for hand-drawn frames
     * Default: true.
     */
    blendFrames: boolean;
    /**
     * Unlit, or lit by the scene's lights
     * Default: 'Unlit'.
     */
    lighting: ParticleLightingMode;
    /**
     * The Particle Sheet that gives a Lit particle its texture, grid and light from each side
     * Default: no asset (a guid of 32 zeros).
     */
    sheet: AssetRef;
    /**
     * Optional RGB emission atlas, played with the texture sheet
     * Default: no asset (a guid of 32 zeros).
     */
    emissionTexture: AssetRef;
    /**
     * Color of the particles' own light
     * Default: { r: 1, g: 1, b: 1, a: 1 }.
     */
    get emissionColor(): ReadonlyColor;
    set emissionColor(value: ColorInput);
    /**
     * Emission multiplier, 0 emits nothing. Unlit: 1 adds the display's white at any exposure, unless an Unlit material raises its Emissive Exposure Weight. Lit: scene light, 1 is 203 nits
     * Minimum: 0.
     * Default: 0.
     */
    emissionIntensity: number;
    /**
     * How each particle's quad or mesh faces; facing the camera's position keeps a particle close to a wide-angle camera from spreading across the view
     * Default: 'FaceCameraPosition'.
     */
    billboard: ParticleBillboard;
    /**
     * Particles take the emitter's scale on top of their own size
     * Default: false.
     */
    inheritScale: boolean;
    /**
     * Extra length along the motion per unit of speed
     * Minimum: 0.
     * Default: 0.
     */
    velocityStretch: number;
    /**
     * The order particles draw in; View Depth sorts each particle by its distance from the camera
     * Default: 'ViewDepth'.
     */
    drawOrder: ParticleDrawOrder;
    /**
     * Meshes each particle draws, first submesh of each; none draws a sprite
     * Label: Mesh
     * Default: [no asset (a guid of 32 zeros), no asset (a guid of 32 zeros), no asset (a guid of 32 zeros), no asset (a guid of 32 zeros)].
     */
    meshes: readonly AssetRef[];
    /**
     * The render layers the particles are on
     * Default: 1.
     */
    renderLayers: number;
    /**
     * Distance from the camera in meters at which particles begin to thin out
     * Default: 0.
     */
    thinningStart: number;
    /**
     * Distance from the camera in meters at which every particle is hidden; 0 turns thinning off
     * Minimum: 0.
     * Default: 0.
     */
    thinningEnd: number;
    /**
     * Draw only the trails, not the particles that lay them
     * Default: false.
     */
    trailOnly: boolean;
    /**
     * Trails take the particle's color instead of white
     * Default: false.
     */
    trailInheritColor: boolean;
    /**
     * Trail width follows the particle's size
     * Default: false.
     */
    trailSizeAffectsWidth: boolean;
    /**
     * Fade toward both ends of the trail instead of over its age
     * Default: false.
     */
    trailFadeOverLength: boolean;
    /**
     * Smallest width multiplier, picked once per trail
     * Minimum: 0.
     * Default: 1.
     */
    trailWidthMin: number;
    /**
     * Largest width multiplier, picked once per trail
     * Minimum: 0.
     * Default: 1.
     */
    trailWidthMax: number;
    /**
     * Opacity at the most opaque point of the trail
     * Minimum: 0.
     * Default: 1.
     */
    trailAlphaPeak: number;
    /**
     * Repeat the texture by distance travelled instead of stretching it over the trail
     * Default: false.
     */
    trailTextureTile: boolean;
    /**
     * Texture repeats along the trail
     * Default: 1.
     */
    trailTextureScaleU: number;
    /**
     * Texture repeats across the trail
     * Default: 1.
     */
    trailTextureScaleV: number;
}
export declare const ParticleRenderer: AddableComponentType<ParticleRenderer>;

export interface ParticleSubEmitter {
    /**
     * The emitter a spawn rule naming this slot spawns its particles in
     * Default: null.
     */
    emitter: Entity | null;
}

export interface ParticleTarget {
    /**
     * The entity a processor anchored to this slot follows
     * Default: null.
     */
    entity: Entity | null;
}

export interface ParticleWorldSettings {
    /**
     * Most live particles every emitter in the world together simulates
     * Range: 0 to 65536.
     * Default: 65536.
     */
    maxParticles: number;
}
export declare const ParticleWorldSettings: AddableComponentType<ParticleWorldSettings>;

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

export interface ReflectionProbe {
    /**
     * Fade width near the influence edge. Visible when the camera is near the probe boundary.
     * Default: 2.
     */
    blendDistance: number;
    /**
     * Tie-breaker when more than one probe influences the camera.
     * Default: 0.
     */
    priority: number;
    /**
     * Use the transform-scaled local box for probe selection and parallax-corrected specular reflections. When disabled, the transform range is treated as an ellipsoid.
     * Default: true.
     */
    boxProjection: boolean;
    /**
     * Offset of the capture and projection origin along the probe's local X axis.
     * Default: 0.
     */
    originOffsetX: number;
    /**
     * Offset of the capture and projection origin along the probe's local Y axis.
     * Default: 0.
     */
    originOffsetY: number;
    /**
     * Offset of the capture and projection origin along the probe's local Z axis.
     * Default: 0.
     */
    originOffsetZ: number;
    /**
     * Runtime IBL multiplier. Updates immediately without rebaking the cubemap.
     * Default: 1.
     */
    intensity: number;
    /**
     * Exposure applied when baking the probe capture.
     * Default: 0.
     */
    exposureEV: number;
    /**
     * Yaw rotation applied to sky/HDRI probe lighting during bake.
     * Unit: degrees.
     * Default: 0.
     */
    rotationDegrees: number;
    /**
     * Darkens lighting sampled from below the horizon. 0 keeps it bright; 1 makes it black.
     * Default: 0.3.
     */
    iblLowerHemisphereDarkness: number;
    /** Default: false. */
    captureEnvironment: boolean;
    /**
     * Cubemap face resolution for the scene capture. Higher values sharpen mirror-like reflections but make probe bakes more expensive.
     * Default: 256.
     */
    captureResolution: number;
    /**
     * When the probe re-bakes. Once: when the probe's own settings, the sky or the geometry in its world are added or removed, and once after a terrain edit or terrain streaming comes to rest. Realtime (on change): also whenever its world changes: lights, the sky, moved or edited renderables, material edits, and animated or depth-writing content such as skinned characters, terrain, an animated ocean or grass. Shader-time material animation, playing video textures and particles do not re-bake it; set the interval to 0 to capture them every frame.
     * Default: 'Realtime'.
     */
    updateMode: ReflectionProbeUpdateMode;
    /**
     * Realtime (on change): the fastest the probe may re-bake while the world changes, in seconds; 0 = every frame.
     * Minimum: 0.
     * Default: 0.5.
     */
    realtimeUpdateInterval: number;
    /**
     * How far the probe captures objects: objects past it are left out. The terrain is captured to the horizon, except under the compatibility profile. 0: the probe volume sets the distance.
     * Default: 0.
     */
    maxDistance: number;
    /**
     * The render layers the probe's capture draws.
     * Default: 4294967295.
     */
    capturedLayers: number;
}
export declare const ReflectionProbe: AddableComponentType<ReflectionProbe>;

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

export interface SkeletonRef {
    /** Default: no asset (a guid of 32 zeros). */
    sourceModelGuid: AssetRef;
    /** Default: 'Self'. */
    ownerMode: SkeletonInstanceOwner;
    /** Default: null. */
    instanceOwner: Entity | null;
}
export declare const SkeletonRef: AddableComponentType<SkeletonRef>;

export interface SkinnedMeshRenderer {
    /** Default: 0. */
    meshId: number;
    /** Default: true. */
    castShadows: boolean;
    /** Default: true. */
    receiveShadows: boolean;
}
export declare const SkinnedMeshRenderer: AddableComponentType<SkinnedMeshRenderer>;

export interface SkyEnvironment {
    /**
     * Selects the sky type. Physical keeps the full atmosphere model; Gradient renders the stylized 3-color gradient below and derives ambient/reflections from it.
     * Default: 'Physical'.
     */
    mode: SkyMode;
    /**
     * Gradient-sky colors (authored linear RGB, 0..1). Blended by view-direction.y: up -> Top, horizon -> Horizon, down -> Bottom. Only used when mode == Gradient.
     * Default: { r: 0.2, g: 0.42, b: 0.78, a: 1 }.
     */
    get gradientSkyTopColor(): ReadonlyColor;
    set gradientSkyTopColor(value: ColorInput);
    /** Default: { r: 0.6, g: 0.72, b: 0.86, a: 1 }. */
    get gradientSkyHorizonColor(): ReadonlyColor;
    set gradientSkyHorizonColor(value: ColorInput);
    /** Default: { r: 0.32, g: 0.3, b: 0.28, a: 1 }. */
    get gradientSkyBottomColor(): ReadonlyColor;
    set gradientSkyBottomColor(value: ColorInput);
    /**
     * Gradient-sky luminance in nits (cd/m^2). Colors x this / the 203-nit reference white gives scene-linear radiance on the SAME anchor as the physical sky + auto-exposure. Only used when mode == Gradient.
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
     * The Custom path's noon sun: its height, measured from the horizon on the side away from the axis heading and continuing over the top of the sky, so 120 is 60 degrees up on the axis side; below 0 or above 180 the noon sun is under the horizon (Rendering::CustomPathAngles, Rendering::ReachableNoonHeights for what an axis can reach). With a level axis at heading 0 the default 90 is the default Earth path.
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
     * Flat sky-vs-object/ambient exposure trim, in EV (stops), applied to the visible sky dome and the baked IBL. This is NOT a day/night brightness driver: once the sky is physically anchored to the directional sun, the atmosphere model + camera auto-exposure own the day/night arc (sunset dims/reddens from the optical-depth integral, not from a baked multiplier). Leave at 0 for the physical look; nudge +/- a couple of stops as a deliberate per-scene art override.
     * Default: 0.
     */
    skyExposureTrim: number;
    /**
     * Selects the atmosphere's aerosol preset (Pristine, CrispDay, TypicalDay, Hazy, or Custom). CrispDay is the default clear sky. Custom reads aerosolOpticalDepth with continuous Angstrom interpolation across the four presets.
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
     * Dims DOWN-FACING sampling of the baked IBL, without affecting the visible sky. 0 = off, 1 = fully dark. It attenuates by the sampling DIRECTION -- the receiving surface's own normal for diffuse (`smoothstep(0, 0.25, -N.y)`), and the reflection vector for specular prefilter, refraction and clearcoat -- so it never touches a vertical surface's diffuse, but it does reach a vertical MIRROR that reflects downward. It is an attenuation at sampling time, not an occlusion inside the irradiance integral, and it is applied per sample rather than baked into the cube.
     * This 0.0 default is specific to the SKY environment source, where the capture now bakes a real ground bounce below the horizon: the lower hemisphere carries light reflected off the earth rather than open sky, so darkening it would subtract exactly the energy that keeps a shadowed surface from reading blue. Raise it for scenes that want the old sky-fill-suppression behavior. The same knob name ships three different defaults across the three environment sources -- SkyEnvironment 0.0 (here), ReflectionProbe 0.3, Skybox 1.0 -- because each bakes a different lower hemisphere; they are not copies of one setting.
     * Default: 0.
     */
    iblLowerHemisphereDarkness: number;
    /**
     * A flat world only: lights each surface by the sky of its own height over sea level, not the sky the cubes baked at the ground under the camera. It shows on relief far above or below that ground (high cameras, tall mountains) and costs a little on every lit pixel. Off reads the cubes as they baked. A spherical planet always reads the sky of each point's own height and sun angle.
     * Default: false.
     */
    iblHeightCorrection: boolean;
    /**
     * Three-color ambient gradient TINT (scene-linear RGB) multiplied into the diffuse IBL irradiance ONLY (specular reflections stay physical). Blended by world-normal.y as a three-way ramp: up -> Sky, horizontal -> Equator, down -> Ground. This is the faithful bridge for Synty ER-style authored washes (purple/magenta/cyan) — a non-destructive art tint over the physically baked irradiance, applied at IBL sampling time (not baked, so editing it needs no re-bake). Default white = identity (no change).
     * Default: { r: 1, g: 1, b: 1, a: 1 }.
     */
    get ambientTintSky(): ReadonlyColor;
    set ambientTintSky(value: ColorInput);
    /** Default: { r: 1, g: 1, b: 1, a: 1 }. */
    get ambientTintEquator(): ReadonlyColor;
    set ambientTintEquator(value: ColorInput);
    /** Default: { r: 1, g: 1, b: 1, a: 1 }. */
    get ambientTintGround(): ReadonlyColor;
    set ambientTintGround(value: ColorInput);
    /** Default: 'KeyCurve'. */
    groundBrightnessShapeMode: SkyScalarCurveShapeMode;
    /**
     * How the sky is handled below the horizon: continue the atmospheric horizon (default), a lit planet ground that tracks the sun, or the stylized ground.
     * Default: 'ContinueHorizon'.
     */
    belowHorizonMode: SkyBelowHorizonMode;
    /** Default: 'KeyCurve'. */
    belowHorizonBlendSharpnessShapeMode: SkyScalarCurveShapeMode;
    /** Default: 'KeyCurve'. */
    belowHorizonDarknessShapeMode: SkyScalarCurveShapeMode;
    /**
     * PlanetGround only: how strongly the lit floor hazes into the horizon with distance. 1 = physical Rayleigh extinction (ground stays crisp to the horizon); higher softens the ground/horizon transition. No effect in the other modes.
     * Default: 1.
     */
    groundHazeStrength: number;
    /** Default: 'KeyCurve'. */
    groundHorizonCosWidthShapeMode: SkyScalarCurveShapeMode;
    /** Default: 'KeyCurve'. */
    groundHorizonNightCosWidthShapeMode: SkyScalarCurveShapeMode;
    /**
     * Toward-sun direction (surface → sun), not shine. Identity light shines +Z, so a zenith sun orients the linked light to shine (0, -1, 0).
     * Default: [0, 1, 0].
     */
    get sunDirOverride(): ReadonlyVec3;
    set sunDirOverride(value: PointInput);
    /** Default: true. */
    autoSunMoon: boolean;
    /**
     * Optional unparented directional-light entity kept in two-way sync with the sky sun: rotating the light drives the sun as a manual override (off-arc rotations allowed; the Time of Day slider then shows the nearest on-arc time), and changing Time of Day / the override rotates the light to match. Persisted across scene reload by the EntityHandle scene serializer.
     * Default: null.
     */
    sunLight: Entity | null;
    /**
     * When true, the time-of-day primary light source writes back to the linked directional light in real time: sun by day, moon by night. The sky always owns the light's direction; driveSunColor and sunIlluminanceSource say what else it writes. Every field the sky stops writing, for any reason, is handed back to the light (SkyEnvironmentSystem).
     * Default: true.
     */
    timeOfDayDrivesSunLight: boolean;
    /**
     * While the drive is on: the sky writes the light's color, the ground-level one, so a lit surface warms with the sky it stands under. Under SkySunIlluminanceSource::Light the color carries the sky's extinction and the handover to the moon, so it is written whatever this holds; under a curve it is the hue alone and turning it off leaves the author's color. Turning it off hands the color back white.
     * Default: true.
     */
    driveSunColor: boolean;
    /**
     * Where the driven light's illuminance comes from (SkySunIlluminanceSource).
     * Default: 'Light'.
     */
    sunIlluminanceSource: SkySunIlluminanceSource;
    /**
     * The moon's illuminance on a surface facing it, in lux, with a full moon high in the sky, 0 to 10000 (kMoonlightIlluminanceMaxLux). Absolute: dimming the sun leaves the night where it is. It also sets the night sky's and the moon disc's brightness.
     * Range: 0 to 10000.
     * Default: 0.24999991.
     */
    moonlightIlluminance: number;
    /** Default: true. */
    showSun: boolean;
    /** Default: true. */
    showMoon: boolean;
    /**
     * Stylistic multiplier on the angular radius the sun disc is DRAWN at; 1 = the sun's physical ~0.53 degree apparent diameter. Look only in the sense that matters for lighting: the key light comes from the linked directional light and the IBL capture excludes the disc, so neither moves with this. Bloom does — at the shipped sun illuminance the disc's peak radiance sits at the RGBA16F storage bound at every size in range, so the energy the disc puts into SceneColor grows with the drawn area. That bound releases only at sunSize ≈ 36, or ≈ 18 at the -2 EV exposure-trim limit, so inside the range only a sun authored under about 5% of the shipped illuminance ever comes off it. Also scales the 2D backdrop's sun, which sunSize2D then trims, exactly as moonSize and moonSize2D compose.
     * Default: 1.
     */
    sunSize: number;
    /** Default: 1. */
    sunSize2D: number;
    /** Default: 0. */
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
    /** Default: 0.334. */
    moonSize2D: number;
    /**
     * Stylistic trim on the moon disc against the sky, in EV (stops): 0 = the real moon's surface brightness for the phase. On screen a ceiling holds the mean of its lit surface at about 2 stops over middle gray (moon_disc.glsl). This trim and skyExposureTrim act after the ceiling, in both directions.
     * Default: 0.
     */
    moonExposureEV: number;
    /**
     * Falling stars (meteors) at night: stars of the star model that streak across the sky, each with its own path, speed and brightness (magnitude +1 to -3, the brightest brighter than any star).
     * Default: true.
     */
    fallingStarsEnabled: boolean;
    /**
     * The mean time between two falling stars anywhere in the sky, in seconds (kFallingStarIntervalMinSeconds to kFallingStarIntervalMaxSeconds).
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
     * Artistic: how fast the twinkle swings, a multiple of a slow twinkle (0 to kStarTwinkleRateMax). At 1 its fastest swing is about 2 Hz; the top keeps the fastest swing under 30 times a second (real scintillation is faster still).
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

export interface SkyScalarCubicBezier {
    /** Default: 0.25. */
    control1X: number;
    /** Default: 0.1. */
    control1Y: number;
    /** Default: 0.25. */
    control2X: number;
    /** Default: 1. */
    control2Y: number;
    /** Default: 0. */
    anchorStartY: number;
    /** Default: 1. */
    anchorEndY: number;
}

export interface SkyScalarDayKeys {
    /** Default: 0. */
    midnight: number;
    /** Default: 0. */
    dawn: number;
    /** Default: 0. */
    midday: number;
    /** Default: 0. */
    sunset: number;
}

export interface SkyVec3DayKeys {
    /** Default: [0, 0, 0]. */
    get midnight(): ReadonlyVec3;
    set midnight(value: PointInput);
    /** Default: [0, 0, 0]. */
    get dawn(): ReadonlyVec3;
    set dawn(value: PointInput);
    /** Default: [0, 0, 0]. */
    get midday(): ReadonlyVec3;
    set midday(value: PointInput);
    /** Default: [0, 0, 0]. */
    get sunset(): ReadonlyVec3;
    set sunset(value: PointInput);
}

export interface Skybox {
    /** Default: 1. */
    hdriIntensity: number;
    /**
     * Unit: degrees.
     * Default: 0.
     */
    rotationDegrees: number;
    /** Default: 1. */
    iblIntensity: number;
    /** Default: 1. */
    iblLowerHemisphereDarkness: number;
    /** Default: '1k'. */
    resolution: string;
    /** Default: ''. */
    sourceSlug: string;
    /** Default: ''. */
    hdriAssetGuid: string;
    /** Default: ''. */
    hdriPath: string;
    /**
     * Of several enabled skies, the one with the highest value lights the world. A Skybox with an HDRI goes before a Sky Environment of the same value. Of two equal ones of a kind, the one that stands first in the scene.
     * Default: 0.
     */
    priority: number;
}
export declare const Skybox: AddableComponentType<Skybox>;

export interface SpatialGridMover {
    /**
     * Meters. The mover is a sphere of this radius; 0 is a point.
     * Minimum: 0.
     * Default: 0.5.
     */
    radius: number;
    /**
     * A query finds the mover when this mask and the query's mask share a bit. The game defines the bits.
     * Default: 1.
     */
    mask: number;
}
export declare const SpatialGridMover: AddableComponentType<SpatialGridMover>;

export interface SpatialGridSettings {
    /** Default: 16. */
    cellSize: number;
}
export declare const SpatialGridSettings: WritableComponentType<SpatialGridSettings>;

export interface SplineComponent {
    /** Default: 5. */
    defaultRadius: number;
}
export declare const SplineComponent: AddableComponentType<SplineComponent>;

export interface SplineExtrude {
    /**
     * The shape of the cross-section. Bevel is a flat strip whose edges drop, for a path or a stream. Crown is a road that is higher at the center, with a shoulder at each side.
     * Default: 'Bevel'.
     */
    profile: SplineExtrudeProfile;
    /**
     * The width of the cross-section in meters, before the spline's width channel scales it.
     * Default: 2.
     */
    width: number;
    /**
     * How far the outer edge drops below the surface, in meters. A tapered end sinks by the same distance. With Fit To Banks, how far the edge of the water sinks into the bank.
     * Default: 0.1.
     */
    edgeDrop: number;
    /**
     * How far in from the edge the surface stays flat, in meters.
     * Default: 0.15.
     */
    edgeInset: number;
    /**
     * How much higher the center line is than the edges, in meters.
     * Default: 0.12.
     */
    crownRise: number;
    /**
     * The width of the shoulder at each side of the road, in meters.
     * Default: 0.5.
     */
    shoulderWidth: number;
    /**
     * How far each shoulder drops below the edge of the road, in meters.
     * Default: 0.2.
     */
    shoulderDrop: number;
    /**
     * What the spline's width channel changes. Lateral Only makes the cross-section wider and keeps its height. Uniform scales its width and height. None ignores the width channel.
     * Default: 'LateralOnly'.
     */
    widthScale: SplineExtrudeWidthScale;
    /**
     * Channel sweeps the cross-section along the spline. Fit To Banks fills the area that the ground holds at the height of the spline, for water such as a river or a lake.
     * Default: 'Channel'.
     */
    widthMode: SplineExtrudeWidthMode;
    /**
     * How far from the spline the fill looks for banks, in meters. Increase it when the build reports banks it cannot see.
     * Label: Search Reach
     * Default: 12.
     */
    maxHalfWidth: number;
    /**
     * The lowest world height of the filled surface, in meters. Set it where a river meets a sea or a lake of known height, so that the two surfaces join. None means that the surface has no floor.
     * Default: -3.4028235e+38, which is no floor.
     */
    floorHeight: number;
    /**
     * The length in meters over which each open end narrows to a point and sinks by Edge Drop. 0 keeps the ends square.
     * Label: End Taper
     * Default: 0.
     */
    endTaperMetres: number;
    /**
     * How the extrude meets the surface under the spline. None keeps the heights of the spline. Height puts the extrude on the surface. Height And Slope also tilts it with the surface.
     * Default: 'Height'.
     */
    conformMode: SplinePlacementConform;
    /**
     * What the conform ray may land on. Scene takes the nearest surface of any kind, so a ribbon passing under a tree or a bridge is swept over its roof; TerrainOnly makes scenery transparent so the ribbon follows the ground beneath it. Under TerrainOnly the drawn drape line can still ride scene props while the generated geometry follows the terrain under them; the line does not read this setting yet.
     * Default: 'Scene'.
     */
    conformTarget: SplineConformTarget;
    /**
     * Moves the extrude to the right of the direction of travel, in meters. A negative value moves it to the left.
     * Default: 0.
     */
    lateralOffset: number;
    /**
     * Raises the extrude above the surface it follows, in meters. A water surface needs a small lift to sit in its bed without flicker.
     * Default: 0.
     */
    verticalOffset: number;
    /**
     * How many times the texture repeats per meter along the extrude.
     * Label: Tiles Per Meter U
     * Default: 1.
     */
    tilesPerMetreU: number;
    /**
     * How many times the texture repeats per meter across the extrude.
     * Label: Tiles Per Meter V
     * Default: 1.
     */
    tilesPerMetreV: number;
    /**
     * The material of the generated surface. Empty uses the built-in material.
     * Default: no asset (a guid of 32 zeros).
     */
    material: AssetRef;
    /**
     * How wide the verge is, out from each edge of the road.
     * Label: Width (m)
     * Range: 0.01 to 10.
     * Default: 0.3.
     */
    vergeWidth: number;
    /**
     * How high the verge stands above the road's surface.
     * Label: Height (m)
     * Range: 0.01 to 10.
     * Default: 0.12.
     */
    vergeHeight: number;
    /**
     * The surface drawn on the verge; empty uses the road's material.
     * Label: Material
     * Default: no asset (a guid of 32 zeros).
     */
    vergeMaterial: AssetRef;
    /**
     * Builds a curb along both edges of the road. Where the road leaves a Spline Paving, the paving's curb runs on into it as one piece. Turning this on fills an empty material with that paving's curb material.
     * Label: Build Verge
     * Default: false.
     */
    verge: boolean;
    /**
     * What the extrude does to the terrain under it. Auto reads it from the cross-section. A path grades the terrain to its heights. A road grades and owns its ground, so other routes stop at its edge; it also clears its grass and paints the ground Dirt. A filled water region leaves the terrain alone. Owns or Grades adds its terrain effects to this entity, and you can tune their fields. None removes only the effects that this field added, and you can undo it. You cannot remove a Flatten or Ground Claim that this field added while the extrude grades; switch it off with the dot in the header instead.
     * Default: 'Auto'.
     */
    groundAuthority: SplineGroundAuthority;
    /**
     * The generated surface casts shadows.
     * Default: true.
     */
    castShadows: boolean;
    /**
     * Shadows fall on the generated surface.
     * Default: true.
     */
    receiveShadows: boolean;
}
export declare const SplineExtrude: AddableComponentType<SplineExtrude>;

export interface SplineFence {
    /** Default: 2.4. */
    postPitch: number;
    /** Default: 0. */
    crestPitch: number;
    /**
     * How the posts meet the surface under the spline. None keeps the frame of the spline. Height puts each post on the surface. Height And Slope also tilts it with the surface. Spans take their frame from the posts.
     * Default: 'HeightAndSlope'.
     */
    conformMode: SplinePlacementConform;
    /**
     * What the posts stand on. Scene takes the nearest surface of any kind, so a fence under a tree or an awning stands on top of it, and the longer path over it can take more spans. Terrain Only ignores scenery, so the posts follow the ground under it. With Terrain Only the drawn line of the spline can still ride over scenery that the parts pass under.
     * Default: 'Scene'.
     */
    conformTarget: SplineConformTarget;
    /** Default: 0. */
    slopeBlend: number;
    /** Default: 1.25. */
    spanMaxStretch: number;
    /**
     * Which height of a part meets the ground. Pivot Plane puts the height of the mesh's pivot on the ground, so a part modeled to reach below its pivot sinks into the ground as it was made to. Bounds Min lifts the part until its lowest point touches the ground, so a part like that floats.
     * Default: 'PivotPlane'.
     */
    plantMode: SplinePlantMode;
    /**
     * How a span follows a slope. Racked turns the whole part onto the slope, so its posts lean (rails, hedges). Stepped keeps the part level at the lower post, so the height steps at each post (brick walls, castle walls). Sheared slants the part and keeps its posts upright, so both ends meet their own post: the joint a real fence uses on a slope.
     * Default: 'Racked'.
     */
    spanGrade: SplineSpanGrade;
    /** Default: 0. */
    seed: number;
    /** Default: no asset (a guid of 32 zeros). */
    overrideMaterial: AssetRef;
    // Not on a page: Parts (SplineFencePart), a struct that the engine reflects as no kind.
    // Not on a page: Overrides (SplineSpanOverride), a struct that the engine reflects as no kind.
}
export declare const SplineFence: AddableComponentType<SplineFence>;

export interface SplineFencePart {
    /** Default: no asset (a guid of 32 zeros). */
    mesh: AssetRef;
    /**
     * What the part is. Post: stands between two spans. A fence whose spans carry their own posts needs no Post part. Span: fills the gap between two posts. Gate: stands in a span that a span override makes a gate. Crest: laid along the tops of the spans at Crest Pitch, such as battlements. Cap: closes the end of a row of crest parts. The fence picks among the parts of one kind by Seed.
     * Default: 'None'.
     */
    kind: SplineFencePartKind;
}

export interface SplineGroundProvisioned {
    /** Default: false. */
    flatten: boolean;
    /** Default: false. */
    claim: boolean;
    /** Default: false. */
    volume: boolean;
    /** Default: false. */
    grass: boolean;
    /** Default: false. */
    paint: boolean;
}
export declare const SplineGroundProvisioned: AddableComponentType<SplineGroundProvisioned>;

export interface SplineNetworkMember {
    /**
     * Road: a strip that carries traffic, open or a ring. Area: a closed outline that roads enter, such as a square.
     * Default: 'Road'.
     */
    kind: SplineNetworkMemberKind;
}
export declare const SplineNetworkMember: AddableComponentType<SplineNetworkMember>;

export interface SplineNetworkOverride {
    /** Default: null. */
    other: Entity | null;
    /** Default: 0. */
    arcLengthMetres: number;
    /** Default: 0. */
    otherArcLengthMetres: number;
    /** Default: 'None'. */
    rule: SplineNodeRule;
}

export interface SplineNetworkOverrides {
    // Not on a page: Records (SplineNetworkOverride), a struct that the engine reflects as no kind.
}
export declare const SplineNetworkOverrides: WritableComponentType<SplineNetworkOverrides>;

export interface SplinePaving {
    /** Default: 0. */
    memberCount: number;
    /**
     * The surface drawn on the paving, at the material's own tiling in meters; empty draws it flat gray.
     * Default: no asset (a guid of 32 zeros).
     */
    material: AssetRef;
    /**
     * Any whole number: each value slides the paving material's pattern to another place on the ground. The outline and the curb stay as they are.
     * Default: 0.
     */
    seed: number;
    /**
     * How wide the curb is along every edge where no road enters; 0 builds no curb.
     * Label: Width (m)
     * Range: 0 to 10.
     * Default: 0.3.
     */
    borderWidth: number;
    /**
     * How high the curb stands above the paving.
     * Label: Height (m)
     * Range: 0.01 to 10.
     * Default: 0.12.
     */
    borderHeight: number;
    /**
     * The radius of the arc at each side of a road in a Flared mouth. Where two roads enter close together, or a road enters at a shallow angle, the arc gets smaller or is left out.
     * Label: Radius (m)
     * Range: 0.1 to 10.
     * Default: 1.5.
     */
    mouthRadius: number;
    /**
     * The surface drawn on the curb; empty uses the paving's material.
     * Label: Material
     * Default: no asset (a guid of 32 zeros).
     */
    borderMaterial: AssetRef;
    /**
     * How the curb turns where the edge turns: on one sharp edge (Miter) or on a rounded outside (Round).
     * Label: Corner
     * Default: 'Miter'.
     */
    borderCorner: SplineWallCorner;
    /**
     * What the paving does to the terrain under it. Auto is Owns: the terrain is graded to the rim, its grass is cleared and the ground is painted Dirt, and the ground is claimed, so other grading stops at its edge. On a sloped rim the ground steps along the plaza's diagonals. Grades grades the terrain and does not claim it. None leaves the terrain as it is and lays the paving on it. A change removes only the effects that this field added, and you can undo it. You cannot remove a Flatten or Ground Claim that this field added while the paving grades; switch it off with the dot in the header instead.
     * Default: 'Auto'.
     */
    groundAuthority: SplineGroundAuthority;
    /**
     * What the paving lies on: the terrain only, so props on the square never lift it (Terrain Only), or any surface, such as a bridge deck (Scene).
     * Default: 'TerrainOnly'.
     */
    conformTarget: SplineConformTarget;
    /**
     * How the paving meets a road that enters it: its edge curves into the road (Flared) or meets the road's sides at a square corner (Straight).
     * Label: Shape
     * Default: 'Flared'.
     */
    mouth: SplinePavingMouth;
    /**
     * The seam is the line where two pavings meet at a junction: this road's paving and the paving it gives way to, a road that runs through, a wider road or a square. This sets how they meet there. Hard Cut stops the pattern on a bare line. Blend turns this road's pattern into the other pattern over a band. Joint Line draws a thin joint along the seam. Stone Course draws a row of stones along the seam. A road with no Spline Paving of its own takes the setting of the paving that paves the junction.
     * Default: 'Blend'.
     */
    seam: SplinePavingSeam;
    /**
     * How far into this road the Blend reaches, in tiles of its pattern. Where the patterns line up, the tile lines bend over the whole band, and a wider band bends them more gently. Elsewhere the pattern fades over half of the band.
     * Label: Blend Width (tiles)
     * Range: 0.5 to 8.
     * Default: 2.
     */
    seamBandTiles: number;
    /**
     * How wide the course is: the joint of a Joint Line or the row of stones of a Stone Course. 0 uses 3 cm for a Joint Line and half a tile of the other pattern for a Stone Course.
     * Label: Course Width (m)
     * Range: 0 to 2.
     * Default: 0.
     */
    seamCourseWidth: number;
    /**
     * The surface drawn on the course: the joint of a Joint Line or the row of stones of a Stone Course. One texture tile is as wide as the course and repeats along the seam. Empty draws the paving's material at the paving's tile size: darker for a Joint Line; for a Stone Course, the paving's stones turned across the seam and a little brighter.
     * Label: Course Material
     * Default: no asset (a guid of 32 zeros).
     */
    seamCourseMaterial: AssetRef;
    /**
     * Whether the paving and the curb cast shadows onto the scene.
     * Default: true.
     */
    castShadows: boolean;
    /**
     * Whether shadows fall on the paving and the curb.
     * Default: true.
     */
    receiveShadows: boolean;
    // Not on a page: Members (SplinePavingMember), a struct that the engine reflects as no kind.
}
export declare const SplinePaving: AddableComponentType<SplinePaving>;

export interface SplinePavingMember {
    /** Default: null. */
    entity: Entity | null;
    /** Default: 'Exclude'. */
    mode: SplinePavingMemberMode;
}

export interface SplinePlacement {
    /** Default: 6 elements of no asset (a guid of 32 zeros). */
    straightPool: readonly AssetRef[];
    /** Default: 6 elements of no asset (a guid of 32 zeros). */
    curvePool: readonly AssetRef[];
    /** Default: 6 elements of no asset (a guid of 32 zeros). */
    scatterPool: readonly AssetRef[];
    /** Default: 2. */
    spacing: number;
    /**
     * Fit To Length rounds the number of tiles so that they fill the spline exactly. Fixed Pitch steps exactly spacing meters and cuts the last partial step.
     * Default: 'FitToLength'.
     */
    fit: SplinePlacementFit;
    /**
     * How the tiles meet the surface under the spline. None keeps the frame of the spline. Height puts each tile on the surface and keeps it upright. Height And Slope also tilts it with the surface.
     * Default: 'HeightAndSlope'.
     */
    conformMode: SplinePlacementConform;
    /**
     * What the tiles stand on. Scene takes the nearest surface of any kind, so a tile under a cart or a canopy sits on top of it. Terrain Only ignores scenery, so the tiles follow the ground under it. With Terrain Only the drawn line of the spline can still ride over scenery that the tiles pass under.
     * Default: 'Scene'.
     */
    conformTarget: SplineConformTarget;
    /**
     * Which plane of the tile meets the ground. Bounds Min lifts until the mesh's lowest vertex touches, so a slab authored around its own mid-plane stands its full thickness above the ground; Pivot Plane lands the mesh's local y=0 on the surface and lets anything below it bury. Kits disagree about where their ground is and the wrong choice is a visible error either way: the measured Synty footpath slabs are 0.27 m thick with their pivot 0.19 m above their lowest vertex, so Bounds Min stands the whole slab proud where Pivot Plane leaves under 0.10 m.
     * Default: 'BoundsMin'.
     */
    plantMode: SplinePlantMode;
    /** Default: 0. */
    lateralOffset: number;
    /** Default: 1. */
    slopeBlend: number;
    /**
     * Unit: degrees.
     * Default: 35.
     */
    maxTiltDegrees: number;
    /** Default: 0. */
    seed: number;
    /**
     * Label: Spacing Jitter Meters
     * Default: 0.
     */
    spacingJitterMetres: number;
    /**
     * Unit: degrees.
     * Default: 0.
     */
    yawJitterDegrees: number;
    /**
     * Label: Lateral Jitter Meters
     * Default: 0.
     */
    lateralJitterMetres: number;
    /** Default: 0. */
    dropoutChance: number;
    /**
     * Label: End Taper Meters
     * Default: 0.
     */
    endTaperMetres: number;
    /**
     * Unit: degrees.
     * Default: 8.
     */
    seamShearMaxDegrees: number;
    /** Default: no asset (a guid of 32 zeros). */
    overrideMaterial: AssetRef;
}
export declare const SplinePlacement: AddableComponentType<SplinePlacement>;

export interface SplineSpanOverride {
    /** Default: 0. */
    pointIndex: number;
    /** Default: 0. */
    spanOrdinal: number;
    /** Default: 'None'. */
    kind: SplineSpanOverrideKind;
    /** Default: 0. */
    poolSlot: number;
}

export interface SplineWall {
    /**
     * Meters across the wall. The spline's width does not change it.
     * Range: 0.05 to 100.
     * Default: 0.6.
     */
    thickness: number;
    /**
     * Meters from the ground to the top of the wall. On a slope with grade set to Stepped, each stretch between two points stands at least this tall everywhere.
     * Range: 0.05 to 100.
     * Default: 3.
     */
    height: number;
    /**
     * How the wall meets a slope. Racked keeps the top parallel to the ground, as a hedge or a palisade does. Stepped keeps the top of each stretch between two points level, at height above its highest ground, and steps up or down where two stretches meet, as coursed masonry does.
     * Default: 'Racked'.
     */
    grade: SplineWallGrade;
    /**
     * What the wall builds where its spline turns at a point: Miter meets the two faces on one sharp edge, Round sweeps the outside in an arc. A turn sharper than 120 degrees is always built round. Adding the wall picks Miter for a spline of straight segments and Round for a curved one.
     * Default: 'Miter' on a spline of straight segments, 'Round' on a curved one.
     */
    corner: SplineWallCorner;
    /**
     * The wall's surface. Empty keeps a flat gray. Texture coordinates are in meters, along each face and up from the wall's lowest point, so the stone size is the material's own tiling.
     * Default: no asset (a guid of 32 zeros).
     */
    material: AssetRef;
    /**
     * How the wall follows the ground under its spline. None keeps the spline's own heights; Height and Height And Slope both set the wall on the surface below the spline, since the wall takes its lean from the spline, not from the surface. The base always sinks into a cross slope so it never floats.
     * Default: 'Height'.
     */
    conformMode: SplinePlacementConform;
    /**
     * What the ground under the wall is. Scene takes the nearest surface of any kind, so a wall passing under a tree is built over its roof; TerrainOnly makes scenery transparent so the wall stands on the terrain beneath it.
     * Default: 'Scene'.
     */
    conformTarget: SplineConformTarget;
    /**
     * Whether the wall casts shadows onto the scene.
     * Default: true.
     */
    castShadows: boolean;
    /**
     * Whether shadows fall on the wall.
     * Default: true.
     */
    receiveShadows: boolean;
}
export declare const SplineWall: AddableComponentType<SplineWall>;

export interface StandsOn {
    /**
     * Changes only when the character comes to another ground. Changed<StandsOn> skips the chunks in which no character did, and finds each character of the other chunks. The last value stays when the CharacterController is removed.
     * Default: null.
     */
    ground: Entity | null;
}
export declare const StandsOn: WritableComponentType<StandsOn>;

export interface SwingChain {
    /**
     * The humanoid slot of the first joint, mapped through the humanoid rig of the character. None: rootBoneName selects the joint. A slot that the rig does not map falls back to rootBoneName.
     * Default: 'None'.
     */
    rootHumanBone: HumanBone;
    /**
     * The key of the first joint in the skeleton of the character, as BoneSocket::BoneName.
     * Default: ''.
     */
    rootBoneName: string;
    /**
     * The key of the last joint, a joint below the first. Empty: the run goes down from the first joint while a joint has exactly one child.
     * Default: ''.
     */
    lastBoneName: string;
    /**
     * What the chain hangs as; it gives each value below that is not set.
     * Default: 'Braid'.
     */
    kind: SwingKind;
    /**
     * Share of the swing that is drawn, 0 to 1: each joint takes that share of its swung turn. 0 keeps the animated pose and costs no step; 1 draws the full swing.
     * Default: 1.
     */
    weight: number;
    /**
     * Seconds that a swing takes to come back to the animated pose. Below 0: the value of the kind. A period shorter than one fixed step of the solver swings as one fixed step.
     * Default: -1.
     */
    swingPeriodSeconds: number;
    /**
     * Seconds in which half of the free speed of a swing is lost. Below 0: the value of the kind.
     * Default: -1.
     */
    settlingHalfLifeSeconds: number;
    /**
     * Largest angle between a swung joint and its animated direction, 0 to 180 degrees. Below 0: the value of the kind. A long chain with a wide cone does not come to rest: 40 joints at 80 degrees or more, and 20 joints at 120 degrees, still move after 25 seconds.
     * Unit: degrees.
     * Default: -1.
     */
    largestSwingDegrees: number;
    /**
     * Share of the gravity that the animated pose does not hold, 0 to 1. Below 0: the value of the kind.
     * Default: -1.
     */
    gravityShare: number;
    /**
     * Distance that each particle keeps from the body shapes, millimeters. Below 0: the value of the kind.
     * Default: -1.
     */
    thicknessMillimeters: number;
    /**
     * Chains of one side group link, particle to particle, to the chain at the next position. 0: no side links. Only the kinds with a side stiffness pull, Panel and Hood; a side group of a Braid, Strip or Tail links nothing.
     * Default: 0.
     */
    sideGroup: number;
    /**
     * The place of the chain in its side group.
     * Default: 0.
     */
    sidePosition: number;
}
export declare const SwingChain: AddableComponentType<SwingChain>;

/** The engine writes this component; a page reads it. */
export interface SwingChainStatus {
    /** Default: 'Pending'. */
    readonly state: SwingBindState;
}
export declare const SwingChainStatus: ComponentType<SwingChainStatus>;

export interface SwingShape {
    /**
     * The humanoid slot of the joint that carries the shape. None: boneName selects the joint.
     * Default: 'None'.
     */
    humanBone: HumanBone;
    /**
     * The key of the joint that carries the shape. Empty with no slot: the shape is in the space of the character.
     * Default: ''.
     */
    boneName: string;
    /** Default: 'Capsule'. */
    kind: BodyShapeKind;
    /**
     * Capsule: the first end. Sphere: the center. Plane: a point on the plane. In the space of the joint, or of the character with no joint, meters.
     * Default: { x: 0, y: 0, z: 0 }.
     */
    get start(): ReadonlyVec3;
    set start(value: PointInput);
    /**
     * Capsule: the second end.
     * Default: { x: 0, y: 0, z: 0 }.
     */
    get end(): ReadonlyVec3;
    set end(value: PointInput);
    /**
     * Plane: the direction of the side that particles stay on; its length does not count.
     * Default: { x: 0, y: 1, z: 0 }.
     */
    get normal(): ReadonlyVec3;
    set normal(value: PointInput);
    /**
     * Capsule and sphere, meters.
     * Default: 0.05.
     */
    radiusMeters: number;
}
export declare const SwingShape: AddableComponentType<SwingShape>;

/** The engine writes this component; a page reads it. */
export interface SwingShapeStatus {
    /** Default: 'Pending'. */
    readonly state: SwingBindState;
}
export declare const SwingShapeStatus: ComponentType<SwingShapeStatus>;

export interface Terrain {
    /** Default: no asset (a guid of 32 zeros). */
    terrainAssetGuid: AssetRef;
    /** Default: 0. */
    terrainAssetType: number;
    /** Default: 'Flat'. */
    baseSource: TerrainBaseSource;
    /** Default: ''. */
    heightFunction: string;
    /** Default: 0n. */
    baseSeed: bigint;
    /** Default: 1024. */
    sizeX: number;
    /** Default: 1024. */
    sizeZ: number;
    /** Default: 256. */
    heightScale: number;
    /**
     * Minimum: 0.0001.
     * Default: 2.
     */
    samplesPerMeter: number;
    /** Default: 0. */
    streamingRadius: number;
    /** Default: 'Planar'. */
    domain: TerrainDomain;
    /** Default: 2000. */
    planetRadius: number;
    /** Default: 'Auto'. */
    atmosphereMode: TerrainAtmosphereMode;
    /** Default: 0.015723271. */
    atmosphereShare: number;
    /** Default: 1e+05. */
    atmosphereHeight: number;
    /** Default: no asset (a guid of 32 zeros). */
    heightLayerGuid: AssetRef;
    /** Default: -3.4028235e+38, which is no water. */
    seaLevel: number;
    /** Default: 11. */
    targetPixelError: number;
    /** Default: 'ReleaseWhenNeeded'. */
    behindCameraDetail: TerrainBehindCameraDetail;
    /** Default: 0. */
    maxDepthOverride: number;
    /** Default: 'Off'. */
    debugView: TerrainDebugView;
    /** Default: 0. */
    terrainDataHandle: number;
    /** Default: 0. */
    terrainDataGeneration: number;
    /** Default: 0. */
    tiledTerrainHandle: number;
    /** Default: 0. */
    tiledTerrainGeneration: number;
    /** Default: 10. */
    materialTiling: number;
    /** Default: no asset (a guid of 32 zeros). */
    materialLibraryGuid: AssetRef;
    /** Default: [0, 1, 2, 3]. */
    get layerRoleSlot(): readonly number[];
    set layerRoleSlot(value: NumberList);
    /** Default: [no asset (a guid of 32 zeros), no asset (a guid of 32 zeros), no asset (a guid of 32 zeros), no asset (a guid of 32 zeros)]. */
    layerAlbedoTexture: readonly AssetRef[];
    /** Default: [1, 1, 1, 1]. */
    get layerTiling(): readonly [number, number, number, number];
    set layerTiling(value: NumberList);
    /** Default: 0. */
    layerHexTiling: number;
    /** Default: 1. */
    renderLayers: number;
    /** Default: true. */
    castShadows: boolean;
    /** Default: true. */
    receiveShadows: boolean;
}
export declare const Terrain: WritableComponentType<Terrain>;

export interface TerrainColorZone {
    /** Default: no asset (a guid of 32 zeros). */
    payloadRef: AssetRef;
    /** Default: 32. */
    extentX: number;
    /** Default: 32. */
    extentZ: number;
    /** Default: 4. */
    falloff: number;
    /** Default: 1000. */
    priority: number;
}
export declare const TerrainColorZone: WritableComponentType<TerrainColorZone>;

export interface TerrainGrass {
    /** Default: 'Dither'. */
    renderMode: TerrainGrassRenderMode;
    /** Default: 'Meadow'. */
    preset: TerrainGrassPreset;
    /** Default: 21. */
    bladesPerSquareMeter: number;
    /** Default: 500. */
    range: number;
    /** Default: 2. */
    densityFalloff: number;
    /**
     * Range: 0 to 1.
     * Default: 1.
     */
    farThinning: number;
    /** Default: 3. */
    placementSeed: number;
    /** Default: 1.1. */
    clumpSize: number;
    /** Default: 0.3. */
    clumpHeightVariance: number;
    /** Default: 0.45. */
    clumpAlignment: number;
    /** Default: 0.35. */
    clumpTaper: number;
    /** Default: 0.72. */
    bladeHeight: number;
    /** Default: 0.036. */
    bladeWidth: number;
    /**
     * Unit: degrees.
     * Default: 14.323945.
     */
    bladeTiltAngle: number;
    /**
     * Unit: degrees.
     * Default: 20.053522.
     */
    bladeBendAngle: number;
    /**
     * Unit: degrees.
     * Default: 90.
     */
    bladeTwistAngle: number;
    /** Default: 0.6. */
    bladeTaperStart: number;
    /**
     * Unit: degrees.
     * Default: 14.323945.
     */
    tuftFanAngle: number;
    /** Default: 5. */
    bladeSegments: number;
    /** Default: 0.35. */
    randomScale: number;
    /** Default: 0. */
    layerIndex: number;
    /** Default: 0.45. */
    maskThreshold: number;
    /** Default: 1. */
    windStrength: number;
    /** Default: 0.12. */
    windRestingLean: number;
    /** Default: 0.16. */
    windFlutterAmount: number;
    /** Default: 2.2. */
    windFlutterSpeed: number;
    /** Default: 1. */
    brightness: number;
    /** Default: 0.42. */
    randomBrightness: number;
    /**
     * Range: 0 to 1.
     * Default: 0.45.
     */
    hueVariation: number;
    /** Default: 0. */
    rootFadeStart: number;
    /** Default: 0.275. */
    rootFadeEnd: number;
    /** Default: 1. */
    groundingStrength: number;
    /**
     * The height along the blade, from 0 at the root to 1 at the tip, up to which the ground's color tints the blade. At 0.5 the root starts at the ground's color, the ground's color reaches mid-blade, and the upper half keeps the leaf color. At 1 the tint fades out toward the tip. Applies while Root Color is Auto and Splat Root Color is on.
     * Default: 0.5.
     */
    groundTintHeight: number;
    /** Default: 1. */
    canopyShade: number;
    /**
     * Range: 0 to 1.
     * Default: 0.
     */
    groundDarkening: number;
    /** Default: 0.7. */
    translucency: number;
    /** Default: false. */
    textureGrass: boolean;
    /** Default: 1.5. */
    textureCardsPerSquareMeter: number;
    /** Default: 1. */
    textureSize: number;
    /** Default: true. */
    useSplatRootColor: boolean;
    /** Default: 0. */
    rootColor: number;
    /** Default: 4286158157. */
    tipColor: number;
    /** Default: 4290563681. */
    backlightColor: number;
    /** Default: 4284042556. */
    soilColor: number;
    /** Default: no asset (a guid of 32 zeros). */
    albedoTextureAssetGuid: AssetRef;
    /** Default: no asset (a guid of 32 zeros). */
    alphaTextureAssetGuid: AssetRef;
    /** Default: no asset (a guid of 32 zeros). */
    normalTextureAssetGuid: AssetRef;
    /** Default: 1. */
    atlasColumns: number;
    /** Default: 1. */
    atlasRows: number;
    /** Default: 1. */
    atlasTileCount: number;
    /** Default: 0.35. */
    alphaCutoff: number;
    /** Default: 0.75. */
    normalStrength: number;
    /**
     * Fraction of the blade's height (0.01 to 1) where ground lighting gives way to blade lighting. Lower values bring out more contrast near the roots. At 1 the blend reaches the tip for a softer field.
     * Range: 0.01 to 1.
     * Default: 0.75.
     */
    lightBlendHeight: number;
}
export declare const TerrainGrass: WritableComponentType<TerrainGrass>;

export interface TerrainModifierVolume {
    /** Default: 'Circle'. */
    shape: TerrainVolumeShape;
    /** Default: 50. */
    radius: number;
    /** Default: 50. */
    rectHalfX: number;
    /** Default: 50. */
    rectHalfZ: number;
    /** Default: 10. */
    falloff: number;
    /** Default: 0. */
    falloffInward: number;
    /** Default: 0.5. */
    stationSpacing: number;
    /** Default: 1. */
    weight: number;
    /** Default: 0. */
    priority: number;
}
export declare const TerrainModifierVolume: AddableComponentType<TerrainModifierVolume>;

export interface TerrainPaintZone {
    /** Default: no asset (a guid of 32 zeros). */
    payloadRef: AssetRef;
    /** Default: 32. */
    extentX: number;
    /** Default: 32. */
    extentZ: number;
    /** Default: 4. */
    falloff: number;
    /** Default: 1000. */
    priority: number;
    /**
     * Range: 0 to 3.
     * Default: 0.
     */
    layerIndex: number;
    /** Default: 1. */
    strength: number;
}
export declare const TerrainPaintZone: WritableComponentType<TerrainPaintZone>;

export interface TerrainPlanetRelief {
    /**
     * Base surface displacement along the normal (meters). ~= R/40 reads well.
     * Default: 60.
     */
    amplitude: number;
    /**
     * Angular frequency of the base noise (wavelength ~= 2*pi*R / frequency).
     * Default: 6.
     */
    frequency: number;
    /**
     * fBM octaves stacked onto the base relief shape for finer detail (1-8).
     * Range: 1 to 8.
     * Default: 4.
     */
    octaves: number;
}
export declare const TerrainPlanetRelief: WritableComponentType<TerrainPlanetRelief>;

export interface TerrainRuleCondition {
    /** Default: 'SlopeDegrees'. */
    kind: TerrainRuleConditionKind;
    /** Default: 'ClampedLinear'. */
    falloffCurve: TerrainRuleFalloffCurve;
    /** Default: 0. */
    refusedKind: number;
    /** Default: 0. */
    min: number;
    /** Default: 1. */
    max: number;
    /** Default: 0. */
    feather: number;
    /** Default: 0.02. */
    noiseFrequency: number;
    /** Default: 0. */
    noiseSeed: number;
}

export interface TerrainSculptZone {
    /** Default: no asset (a guid of 32 zeros). */
    payloadRef: AssetRef;
    /** Default: 32. */
    extentX: number;
    /** Default: 32. */
    extentZ: number;
    /** Default: 4. */
    falloff: number;
    /** Default: 1000. */
    priority: number;
    /** Default: 'Add'. */
    blend: TerrainModifierBlend;
}
export declare const TerrainSculptZone: WritableComponentType<TerrainSculptZone>;

export interface TerrainSurfaceRule {
    /** Default: 0. */
    materialSlot: number;
    /** Default: 1. */
    strength: number;
    /** Default: false. */
    replace: boolean;
    /** Default: 0. */
    conditionCount: number;
    // Not on a page: Conditions (TerrainRuleCondition), a struct that the engine reflects as no kind.
}

/** The engine writes this component; a page reads it. */
export interface TimelinePlaybackState {
    /** Default: 0. */
    readonly timeSeconds: number;
    /** Default: 0. */
    readonly previousTimeSeconds: number;
    /** Default: false. */
    readonly playing: boolean;
    /** Default: false. */
    readonly paused: boolean;
}
export declare const TimelinePlaybackState: ComponentType<TimelinePlaybackState>;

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

export interface UIDocument {
    /** Default: no asset (a guid of 32 zeros). */
    layout: AssetRef;
    /** Default: no asset (a guid of 32 zeros). */
    style: AssetRef;
    /** Default: 0. */
    sortOrder: number;
    /** Default: 'Overlay'. */
    renderMode: UIRenderMode;
}
export declare const UIDocument: AddableComponentType<UIDocument>;

export interface ValueCurve {
    /** Default: true. */
    enabled: boolean;
    /** Default: true. */
    playing: boolean;
    /** Default: false. */
    loop: boolean;
    /** Default: false. */
    pingPong: boolean;
    /** Default: false. */
    applyToTarget: boolean;
    /** Default: 'None'. */
    target: ValueCurveTarget;
    /** Default: 'KeyCurve'. */
    shapeMode: ValueCurveShapeMode;
    /** Default: false. */
    useBuiltinEasing: boolean;
    /** Default: 'Smooth'. */
    builtinEasing: TweenEasing;
    /** Default: 1. */
    durationSeconds: number;
    /** Default: 0. */
    startValue: number;
    /** Default: 1. */
    endValue: number;
    /** Default: 0.25. */
    cubicBezierControl1X: number;
    /** Default: 0.1. */
    cubicBezierControl1Y: number;
    /** Default: 0.25. */
    cubicBezierControl2X: number;
    /** Default: 1. */
    cubicBezierControl2Y: number;
    /** Default: 0. */
    cubicBezierAnchorStartY: number;
    /** Default: 1. */
    cubicBezierAnchorEndY: number;
    /** Default: 0. */
    elapsedSeconds: number;
    /** Default: 0. */
    currentValue: number;
    // Not on a page: Shape (Math::Curve), a type that the component headers do not declare.
}
export declare const ValueCurve: AddableComponentType<ValueCurve>;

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

export interface VideoTextureComponent {
    /** Default: ''. */
    videoPath: string;
    /** Default: 'albedoMap'. */
    uniformName: string;
    /** Default: true. */
    loop: boolean;
    /** Default: true. */
    playOnStart: boolean;
    /** Default: false. */
    playing: boolean;
    /** Default: 1. */
    playbackSpeed: number;
}
export declare const VideoTextureComponent: AddableComponentType<VideoTextureComponent>;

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

export interface WindVolume {
    /** Default: false. */
    isGlobal: boolean;
    /** Default: 'Box'. */
    shape: WindVolumeShape;
    /** Default: 'Override'. */
    blendMode: WindVolumeBlendMode;
    /** Default: 2. */
    blendDistance: number;
    /** Default: 1. */
    weight: number;
    /** Default: 0. */
    priority: number;
    /** Default: 0.5. */
    directionX: number;
    /** Default: 0. */
    directionY: number;
    /** Default: 0.5. */
    directionZ: number;
    /**
     * Wind speed in meters per second.
     * Range: 0 to 200.
     * Default: 1.
     */
    speed: number;
    /**
     * The fraction of the speed that rises and falls with gusts.
     * Range: 0 to 1.
     * Default: 0.35.
     */
    turbulence: number;
    /** Default: 0.5. */
    gustFrequency: number;
    /**
     * Width of a gust in meters.
     * Range: 1 to 10000.
     * Default: 70.
     */
    gustScale: number;
    /** Default: 3. */
    gustSeed: number;
    /**
     * Range: 0 to 4.
     * Default: 0.
     */
    layerCount: number;
    // Not on a page: Layers (WindVolumeLayer), a struct that the engine reflects as no kind.
}
export declare const WindVolume: AddableComponentType<WindVolume>;

export interface WindVolumeLayer {
    /**
     * Height in meters: world Y on a flat world, meters above the radius on a planet.
     * Default: 500.
     */
    height: number;
    /**
     * The heading the air moves to, clockwise seen from above. 0 is +Z (north), 90 is +X (east).
     * Unit: degrees.
     * Default: 60.
     */
    blowsTowardHeading: number;
    /**
     * Meters per second.
     * Range: 0 to 200.
     * Default: 8.
     */
    speed: number;
}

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
