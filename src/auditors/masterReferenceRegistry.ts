/**
 * src/auditors/masterReferenceRegistry.ts
 *
 * MASTER REFERENCE AND DIMENSION REGISTRY
 * Registro Central de Referências, Dimensões e Proporções Canônicas
 * 
 * Atua como Single Source of Truth (SSOT) para todos os auditores do MotionStudio AI:
 * - Dimensões base e escalas nominais de personagens
 * - Proporções antropométricas corporais (cabeça, tronco, braços, pernas)
 * - Dimensões de mobiliário e equipamentos
 * - Tolerâncias de escala e perspectiva permitidas
 * - Conexões estruturais de anatomia e ferramentas
 */

export interface CanonicalDimension {
  width: number;
  height: number;
  depth?: number;
  standardScale: number;
  allowedScaleRange: [number, number];
  anchorPoint: { x: number; y: number }; // [0..1]
  groundOffset: number; // Distância da base ao solo
}

export interface CharacterProportionSpec {
  headRatio: number;      // ~1/7 da altura total
  torsoRatio: number;     // ~2/7 da altura total
  legsRatio: number;      // ~4/7 da altura total
  armSpanRatio: number;   // ~igual à altura total
  handToFaceRatio: number;// ~0.8 a 1.0 da face
  maxLimbStretchDelta: number; // Limite de deformação aceitável (ex: 5%)
}

export interface BodyJointConnection {
  joint: string;
  parent: string;
  child: string;
  maxRotationDeg: [number, number];
  mandatory: boolean;
}

// =============================================================================
// PADRÃO MANDATÓRIO PERMANENTE: RIG DE 23 OSSOS & CARTOON CEL SHADING
// =============================================================================
export const PIXAL_23_BONE_HIERARCHY = [
  'Root',
  'Hips',
  'Spine',
  'Chest',
  'Neck',
  'Head',
  'HeadTop',
  'Shoulder_L',
  'UpperArm_L',
  'LowerArm_L',
  'Hand_L',
  'Shoulder_R',
  'UpperArm_R',
  'LowerArm_R',
  'Hand_R',
  'UpperLeg_L',
  'LowerLeg_L',
  'Foot_L',
  'Toe_L',
  'UpperLeg_R',
  'LowerLeg_R',
  'Foot_R',
  'Toe_R',
] as const;

export const PIXAL_18_ACTIONS = [
  'idle',
  'walk',
  'run',
  'wave',
  'talk',
  'jump',
  'cheer',
  'sad',
  'think',
  'point',
  'dance',
  'nod_yes',
  'shake_no',
  'sit',
  'look_around',
  'surprised',
  'angry',
  'shrug',
] as const;

export const MANDATORY_CARTOON_CEL_CONFIG = {
  uCartoon: 1.0,
  uDots: 0.0, // 0.0 para Cel Shader puro em faixas (sem retícula)
  uShadowTint: [0.53, 0.46, 0.62], // Sombra fria estilizada
  uDeepTint: [0.32, 0.30, 0.43],   // Sombra oclusiva profunda
  uThreshold: 0.16,
  inkOutline: {
    enabled: true,
    widthCSSPixels: 3.0,
    colorHex: '#201923',
    solderedNormals: true, // inkNormals obrigatório
  },
};

export interface MasterEntityRegistry {
  characters: Record<string, {
    canonicalDimension: CanonicalDimension;
    proportions: CharacterProportionSpec;
    joints: BodyJointConnection[];
    toolsHeld?: string[];
  }>;
  furniture: Record<string, {
    canonicalDimension: CanonicalDimension;
    functionalHeight: number; // Altura do assento ou tampo
    humanScaleRatio: [number, number]; // Razão em relação ao personagem
  }>;
  tools: Record<string, {
    canonicalDimension: CanonicalDimension;
    handAnchor: 'left' | 'right' | 'both';
    scaleRelativeToHand: [number, number];
  }>;
  environments: Record<string, {
    viewBox: [number, number];
    groundLevelY: number;
    recurrentStations: Record<string, { x: number; y: number; scale: number }>;
  }>;
}

export const MASTER_REFERENCE_REGISTRY: MasterEntityRegistry = {
  characters: {
    // ELENCO CANÔNICO MASTER — PACK_ANIMACAO_CARTOON (PIXAL V3)
    Rafa: {
      canonicalDimension: {
        width: 220,
        height: 440,
        depth: 120,
        standardScale: 1.35,
        allowedScaleRange: [1.30, 1.40],
        anchorPoint: { x: 0.5, y: 1.0 },
        groundOffset: 0,
      },
      proportions: {
        headRatio: 0.20,
        torsoRatio: 0.30,
        legsRatio: 0.50,
        armSpanRatio: 0.98,
        handToFaceRatio: 0.85,
        maxLimbStretchDelta: 0.05,
      },
      joints: [
        { joint: 'neck', parent: 'torso', child: 'head', maxRotationDeg: [-25, 25], mandatory: true },
        { joint: 'leftShoulder', parent: 'torso', child: 'leftArm', maxRotationDeg: [-120, 45], mandatory: true },
        { joint: 'leftElbow', parent: 'leftArm', child: 'leftForearm', maxRotationDeg: [-145, 0], mandatory: true },
        { joint: 'leftWrist', parent: 'leftForearm', child: 'leftHand', maxRotationDeg: [-45, 45], mandatory: true },
        { joint: 'rightShoulder', parent: 'torso', child: 'rightArm', maxRotationDeg: [-120, 45], mandatory: true },
        { joint: 'rightElbow', parent: 'rightArm', child: 'rightForearm', maxRotationDeg: [-145, 0], mandatory: true },
        { joint: 'rightWrist', parent: 'rightForearm', child: 'rightHand', maxRotationDeg: [-45, 45], mandatory: true },
        { joint: 'leftHip', parent: 'torso', child: 'leftThigh', maxRotationDeg: [-45, 90], mandatory: true },
        { joint: 'leftKnee', parent: 'leftThigh', child: 'leftShin', maxRotationDeg: [0, 135], mandatory: true },
        { joint: 'leftAnkle', parent: 'leftShin', child: 'leftFoot', maxRotationDeg: [-30, 45], mandatory: true },
        { joint: 'rightHip', parent: 'torso', child: 'rightThigh', maxRotationDeg: [-45, 90], mandatory: true },
        { joint: 'rightKnee', parent: 'rightThigh', child: 'rightShin', maxRotationDeg: [0, 135], mandatory: true },
        { joint: 'rightAnkle', parent: 'rightShin', child: 'rightFoot', maxRotationDeg: [-30, 45], mandatory: true },
      ],
      toolsHeld: ['Smartphone', 'Laptop'],
    },
    Lua: {
      canonicalDimension: {
        width: 190,
        height: 420,
        depth: 110,
        standardScale: 1.30,
        allowedScaleRange: [1.25, 1.35],
        anchorPoint: { x: 0.5, y: 1.0 },
        groundOffset: 0,
      },
      proportions: {
        headRatio: 0.21,
        torsoRatio: 0.29,
        legsRatio: 0.50,
        armSpanRatio: 0.96,
        handToFaceRatio: 0.85,
        maxLimbStretchDelta: 0.05,
      },
      joints: [
        { joint: 'neck', parent: 'torso', child: 'head', maxRotationDeg: [-25, 25], mandatory: true },
        { joint: 'leftShoulder', parent: 'torso', child: 'leftArm', maxRotationDeg: [-120, 45], mandatory: true },
        { joint: 'rightShoulder', parent: 'torso', child: 'rightArm', maxRotationDeg: [-120, 45], mandatory: true },
      ],
    },
    Beto: {
      canonicalDimension: {
        width: 220,
        height: 350,
        depth: 140,
        standardScale: 1.15,
        allowedScaleRange: [1.10, 1.25],
        anchorPoint: { x: 0.5, y: 1.0 },
        groundOffset: 0,
      },
      proportions: {
        headRatio: 0.26,
        torsoRatio: 0.34,
        legsRatio: 0.40,
        armSpanRatio: 0.90,
        handToFaceRatio: 0.90,
        maxLimbStretchDelta: 0.05,
      },
      joints: [
        { joint: 'neck', parent: 'torso', child: 'head', maxRotationDeg: [-20, 20], mandatory: true },
        { joint: 'leftShoulder', parent: 'torso', child: 'leftArm', maxRotationDeg: [-100, 45], mandatory: true },
        { joint: 'rightShoulder', parent: 'torso', child: 'rightArm', maxRotationDeg: [-100, 45], mandatory: true },
      ],
    },
    Cida: {
      canonicalDimension: {
        width: 180,
        height: 380,
        depth: 110,
        standardScale: 1.20,
        allowedScaleRange: [1.15, 1.25],
        anchorPoint: { x: 0.5, y: 1.0 },
        groundOffset: 0,
      },
      proportions: {
        headRatio: 0.24,
        torsoRatio: 0.31,
        legsRatio: 0.45,
        armSpanRatio: 0.92,
        handToFaceRatio: 0.85,
        maxLimbStretchDelta: 0.05,
      },
      joints: [
        { joint: 'neck', parent: 'torso', child: 'head', maxRotationDeg: [-20, 20], mandatory: true },
      ],
    },
    Kai: {
      canonicalDimension: {
        width: 210,
        height: 470,
        depth: 120,
        standardScale: 1.45,
        allowedScaleRange: [1.40, 1.50],
        anchorPoint: { x: 0.5, y: 1.0 },
        groundOffset: 0,
      },
      proportions: {
        headRatio: 0.19,
        torsoRatio: 0.29,
        legsRatio: 0.52,
        armSpanRatio: 1.0,
        handToFaceRatio: 0.85,
        maxLimbStretchDelta: 0.05,
      },
      joints: [
        { joint: 'neck', parent: 'torso', child: 'head', maxRotationDeg: [-25, 25], mandatory: true },
      ],
    },
    CartoonBarber: {
      canonicalDimension: {
        width: 200,
        height: 420,
        standardScale: 1.35,
        allowedScaleRange: [1.30, 1.40],
        anchorPoint: { x: 0.5, y: 1.0 },
        groundOffset: 0,
      },
      proportions: {
        headRatio: 0.22,
        torsoRatio: 0.28,
        legsRatio: 0.50,
        armSpanRatio: 0.95,
        handToFaceRatio: 0.85,
        maxLimbStretchDelta: 0.05,
      },
      joints: [
        { joint: 'neck', parent: 'torso', child: 'head', maxRotationDeg: [-25, 25], mandatory: true },
        { joint: 'leftShoulder', parent: 'torso', child: 'leftArm', maxRotationDeg: [-120, 45], mandatory: true },
        { joint: 'leftElbow', parent: 'leftArm', child: 'leftForearm', maxRotationDeg: [-145, 0], mandatory: true },
        { joint: 'leftWrist', parent: 'leftForearm', child: 'leftHand', maxRotationDeg: [-45, 45], mandatory: true },
        { joint: 'rightShoulder', parent: 'torso', child: 'rightArm', maxRotationDeg: [-120, 45], mandatory: true },
        { joint: 'rightElbow', parent: 'rightArm', child: 'rightForearm', maxRotationDeg: [-145, 0], mandatory: true },
        { joint: 'rightWrist', parent: 'rightForearm', child: 'rightHand', maxRotationDeg: [-45, 45], mandatory: true },
        { joint: 'leftHip', parent: 'torso', child: 'leftThigh', maxRotationDeg: [-45, 90], mandatory: true },
        { joint: 'leftKnee', parent: 'leftThigh', child: 'leftShin', maxRotationDeg: [0, 135], mandatory: true },
        { joint: 'leftAnkle', parent: 'leftShin', child: 'leftFoot', maxRotationDeg: [-30, 45], mandatory: true },
        { joint: 'rightHip', parent: 'torso', child: 'rightThigh', maxRotationDeg: [-45, 90], mandatory: true },
        { joint: 'rightKnee', parent: 'rightThigh', child: 'rightShin', maxRotationDeg: [0, 135], mandatory: true },
        { joint: 'rightAnkle', parent: 'rightShin', child: 'rightFoot', maxRotationDeg: [-30, 45], mandatory: true },
      ],
      toolsHeld: ['Scissors', 'Comb', 'Wristwatch'],
    },
    CartoonClient: {
      canonicalDimension: {
        width: 160,
        height: 400,
        standardScale: 1.25,
        allowedScaleRange: [1.20, 1.35],
        anchorPoint: { x: 0.5, y: 1.0 },
        groundOffset: 0,
      },
      proportions: {
        headRatio: 0.23,
        torsoRatio: 0.27,
        legsRatio: 0.50,
        armSpanRatio: 0.95,
        handToFaceRatio: 0.85,
        maxLimbStretchDelta: 0.05,
      },
      joints: [
        { joint: 'neck', parent: 'torso', child: 'head', maxRotationDeg: [-25, 25], mandatory: true },
        { joint: 'leftShoulder', parent: 'torso', child: 'leftArm', maxRotationDeg: [-90, 45], mandatory: true },
        { joint: 'rightShoulder', parent: 'torso', child: 'rightArm', maxRotationDeg: [-90, 45], mandatory: true },
        { joint: 'hips', parent: 'torso', child: 'legs', maxRotationDeg: [-45, 90], mandatory: true },
      ],
      toolsHeld: ['Smartphone'],
    },
    PedestrianWoman: {
      canonicalDimension: {
        width: 140,
        height: 360,
        standardScale: 1.20,
        allowedScaleRange: [1.15, 1.25],
        anchorPoint: { x: 0.5, y: 1.0 },
        groundOffset: 0,
      },
      proportions: {
        headRatio: 0.22,
        torsoRatio: 0.28,
        legsRatio: 0.50,
        armSpanRatio: 0.95,
        handToFaceRatio: 0.85,
        maxLimbStretchDelta: 0.05,
      },
      joints: [
        { joint: 'neck', parent: 'torso', child: 'head', maxRotationDeg: [-20, 20], mandatory: true },
        { joint: 'legs', parent: 'torso', child: 'feet', maxRotationDeg: [-45, 45], mandatory: true },
      ],
    },
    PedestrianMan: {
      canonicalDimension: {
        width: 150,
        height: 380,
        standardScale: 1.25,
        allowedScaleRange: [1.20, 1.30],
        anchorPoint: { x: 0.5, y: 1.0 },
        groundOffset: 0,
      },
      proportions: {
        headRatio: 0.22,
        torsoRatio: 0.28,
        legsRatio: 0.50,
        armSpanRatio: 0.95,
        handToFaceRatio: 0.85,
        maxLimbStretchDelta: 0.05,
      },
      joints: [
        { joint: 'neck', parent: 'torso', child: 'head', maxRotationDeg: [-20, 20], mandatory: true },
        { joint: 'legs', parent: 'torso', child: 'feet', maxRotationDeg: [-45, 45], mandatory: true },
      ],
    },
    RestaurantWaiter: {
      canonicalDimension: {
        width: 160,
        height: 380,
        standardScale: 1.20,
        allowedScaleRange: [1.15, 1.25],
        anchorPoint: { x: 0.5, y: 1.0 },
        groundOffset: 0,
      },
      proportions: {
        headRatio: 0.22,
        torsoRatio: 0.28,
        legsRatio: 0.50,
        armSpanRatio: 0.95,
        handToFaceRatio: 0.85,
        maxLimbStretchDelta: 0.05,
      },
      joints: [
        { joint: 'neck', parent: 'torso', child: 'head', maxRotationDeg: [-20, 20], mandatory: true },
        { joint: 'rightShoulder', parent: 'torso', child: 'rightArm', maxRotationDeg: [-60, 45], mandatory: true },
      ],
      toolsHeld: ['Menu', 'Cloche'],
    },
    DoctorFemale: {
      canonicalDimension: {
        width: 160,
        height: 380,
        standardScale: 1.20,
        allowedScaleRange: [1.15, 1.25],
        anchorPoint: { x: 0.5, y: 1.0 },
        groundOffset: 0,
      },
      proportions: {
        headRatio: 0.22,
        torsoRatio: 0.28,
        legsRatio: 0.50,
        armSpanRatio: 0.95,
        handToFaceRatio: 0.85,
        maxLimbStretchDelta: 0.05,
      },
      joints: [
        { joint: 'neck', parent: 'torso', child: 'head', maxRotationDeg: [-20, 20], mandatory: true },
      ],
      toolsHeld: ['Stethoscope', 'Clipboard'],
    },
    BoutiqueSaleswoman: {
      canonicalDimension: {
        width: 160,
        height: 380,
        standardScale: 1.20,
        allowedScaleRange: [1.15, 1.25],
        anchorPoint: { x: 0.5, y: 1.0 },
        groundOffset: 0,
      },
      proportions: {
        headRatio: 0.22,
        torsoRatio: 0.28,
        legsRatio: 0.50,
        armSpanRatio: 0.95,
        handToFaceRatio: 0.85,
        maxLimbStretchDelta: 0.05,
      },
      joints: [
        { joint: 'neck', parent: 'torso', child: 'head', maxRotationDeg: [-20, 20], mandatory: true },
      ],
      toolsHeld: ['ShoppingBag'],
    },
  },
  furniture: {
    BarberChair: {
      canonicalDimension: {
        width: 320,
        height: 440,
        standardScale: 1.35,
        allowedScaleRange: [1.30, 1.40],
        anchorPoint: { x: 0.5, y: 1.0 },
        groundOffset: 0,
      },
      functionalHeight: 230, // Nível do assento
      humanScaleRatio: [0.85, 1.15], // Altura total é ~105% do barbeiro
    },
    WaitingSofa: {
      canonicalDimension: {
        width: 400,
        height: 320,
        standardScale: 1.0,
        allowedScaleRange: [0.95, 1.05],
        anchorPoint: { x: 0.5, y: 1.0 },
        groundOffset: 0,
      },
      functionalHeight: 180,
      humanScaleRatio: [0.65, 0.85],
    },
    WoodenCounter: {
      canonicalDimension: {
        width: 1080,
        height: 325, // y=780 a 1105
        standardScale: 1.0,
        allowedScaleRange: [1.0, 1.0],
        anchorPoint: { x: 0.0, y: 0.0 },
        groundOffset: 0,
      },
      functionalHeight: 325,
      humanScaleRatio: [0.60, 0.75], // Altura da bancada coincide com a cintura humana
    },
  },
  tools: {
    Scissors: {
      canonicalDimension: {
        width: 32,
        height: 40,
        standardScale: 1.0,
        allowedScaleRange: [0.8, 1.2],
        anchorPoint: { x: 0.2, y: 0.5 },
        groundOffset: 0,
      },
      handAnchor: 'right',
      scaleRelativeToHand: [1.8, 2.5],
    },
    Comb: {
      canonicalDimension: {
        width: 36,
        height: 14,
        standardScale: 1.0,
        allowedScaleRange: [0.8, 1.2],
        anchorPoint: { x: 0.5, y: 0.5 },
        groundOffset: 0,
      },
      handAnchor: 'left',
      scaleRelativeToHand: [1.5, 2.2],
    },
    Smartphone: {
      canonicalDimension: {
        width: 18,
        height: 30,
        standardScale: 1.0,
        allowedScaleRange: [0.8, 1.2],
        anchorPoint: { x: 0.5, y: 0.5 },
        groundOffset: 0,
      },
      handAnchor: 'both',
      scaleRelativeToHand: [1.2, 1.8],
    },
  },
  environments: {
    BarbershopInterior: {
      viewBox: [1080, 1920],
      groundLevelY: 1105,
      recurrentStations: {
        station1: { x: 50, y: 880, scale: 1.35 },
        station2: { x: 600, y: 880, scale: 1.35 },
      },
    },
  },
};

