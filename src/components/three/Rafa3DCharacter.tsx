/**
 * Rafa3DCharacter.tsx — Componente 3D Real do Personagem Rafa Pixal · V3
 * MotionStudio AI — Integrado com Pack_Animacao_Cartoon e Visual Cartoon Cel
 *
 * Características Mandatórias:
 * - Modelo canônico: Rafa Pixal V3 (public/models/rafa_v3.glb) de 1.85m com rig de 23 ossos
 * - Shader Visual Cartoon Cel: Cel shading em faixas com uShadowTint / uDeepTint
 * - Casco de contorno em nanquim (Back-face outline com uInkWidth=3 e #201923)
 * - Decals faciais com troca instantânea de olhos e boca (A, E, o, M, sorriso, piscar)
 * - 18 ações canônicas acopladas ao frame (wave, talk, point, surprised, think, cheer, idle)
 * - Iluminação tridimensional cinematográfica quente calibrada para visual cartoon
 */

import React, { useRef, useLayoutEffect, useState, useEffect } from 'react';
import { useCurrentFrame, useVideoConfig, delayRender, continueRender, staticFile } from 'remotion';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { CartoonStyle } from '../../style/cartoon';

export type Rafa3DClip =
  | 'idle'
  | 'wave'
  | 'talk'
  | 'point'
  | 'surprised'
  | 'think'
  | 'cheer'
  | 'walk'
  | 'run'
  | 'dance'
  | 'nod_yes'
  | 'shake_no'
  | 'sit';

interface Rafa3DCharacterProps {
  clip?: Rafa3DClip;
  clipOffsetSec?: number;
  rotationY?: number;
  cameraFov?: number;
  cameraDistance?: number;
  cameraTargetY?: number;
  eyes?: string;
  mouth?: string;
  isTalking?: boolean;
  scale?: number;
  style?: React.CSSProperties;
  width?: number;
  height?: number;
  cartoonMode?: 'cel' | 'comic' | 'original';
  inkWidth?: number;
  lightingPreset?: 'Neutra' | 'Dourada' | 'Suave' | 'Noite';
}

const EYE_CELLS = [
  'neutral', 'blink', 'happy', 'sad', 'angry', 'surprised', 'sleepy', 'worried',
  'wink', 'look_left', 'look_right', 'smug', 'shocked', 'love', 'dizzy', 'cry'
];

const MOUTH_CELLS = [
  'neutral', 'smile', 'grin', 'laugh', 'frown', 'flat', 'smirk', 'o',
  'A', 'E', 'U', 'M', 'surprised', 'grit', 'wavy', 'tongue'
];

export const Rafa3DCharacter: React.FC<Rafa3DCharacterProps> = ({
  clip = 'talk',
  clipOffsetSec = 0,
  rotationY = 0,
  cameraFov = 32,
  cameraDistance = 4.2,
  cameraTargetY = 1.15,
  eyes = 'happy',
  mouth = 'smile',
  isTalking = true,
  scale = 1.0,
  style,
  width = 720,
  height = 960,
  cartoonMode = 'cel',
  inkWidth = 3.0,
  lightingPreset = 'Dourada',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const actionsRef = useRef<Record<string, THREE.AnimationAction>>({});
  const modelGroupRef = useRef<THREE.Group | null>(null);
  const cartoonStyleRef = useRef<CartoonStyle | null>(null);

  // Referências para os materiais de decal de olhos e boca
  const eyeMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const mouthMatRef = useRef<THREE.MeshBasicMaterial | null>(null);

  // Controle de carregamento assíncrono para o Remotion
  const [isLoaded, setIsLoaded] = useState(false);
  const [handle] = useState(() => delayRender('Carregando Rafa Pixal V3 Cartoon Cel'));

  // 1. Inicialização da Cena Three.js, Carregamento do GLB e Aplicação do Cartoon Cel Shader
  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(cameraFov, width / height, 0.1, 100);
    camera.position.set(0, cameraTargetY + 0.1, cameraDistance);
    camera.lookAt(0, cameraTargetY, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = false;
    rendererRef.current = renderer;

    // Sistema de iluminação tridimensional calibrado para Cartoon Cel
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xaaaaaa, 2.0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffeedd, 2.5);
    keyLight.position.set(-3, 5, 4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xb5d0ff, 0.5);
    fillLight.position.set(3, 3, -4);
    scene.add(fillLight);

    // Instanciação e calibração do CartoonStyle (Visual Cartoon Cel)
    const comic = new CartoonStyle({
      width: inkWidth,
      mode: cartoonMode,
      dotSpacing: 7,
    });
    comic.preset(lightingPreset);
    cartoonStyleRef.current = comic;

    // Carregamento do Modelo Oficial Rafa Pixal V3
    const loader = new GLTFLoader();
    const modelUrl = staticFile('models/rafa_v3.glb');

    loader.load(
      modelUrl,
      (gltf) => {
        const model = gltf.scene;
        model.scale.set(scale, scale, scale);
        model.position.set(0, 0, 0);
        modelGroupRef.current = model;

        // Isola e prepara os materiais de decal de olhos e boca
        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            const mat = mesh.material as THREE.Material;
            const matName = (mat && mat.name) || '';

            if (matName.includes('olhos') || mesh.name.includes('olhos')) {
              mesh.renderOrder = 3;
              if ((mat as THREE.MeshBasicMaterial).map) {
                const clonedMat = (mat as THREE.MeshBasicMaterial).clone();
                clonedMat.transparent = true;
                clonedMat.depthWrite = false;
                clonedMat.depthTest = true;
                clonedMat.polygonOffset = true;
                clonedMat.polygonOffsetFactor = -4;
                clonedMat.polygonOffsetUnits = -4;
                clonedMat.map = clonedMat.map!.clone();
                clonedMat.map.repeat.set(1, 1);
                clonedMat.map.offset.set(0, 0);
                clonedMat.map.needsUpdate = true;
                mesh.material = clonedMat;
                eyeMatRef.current = clonedMat;
              }
            } else if (matName.includes('boca') || mesh.name.includes('boca')) {
              mesh.renderOrder = 3;
              if ((mat as THREE.MeshBasicMaterial).map) {
                const clonedMat = (mat as THREE.MeshBasicMaterial).clone();
                clonedMat.transparent = true;
                clonedMat.depthWrite = false;
                clonedMat.depthTest = true;
                clonedMat.polygonOffset = true;
                clonedMat.polygonOffsetFactor = -4;
                clonedMat.polygonOffsetUnits = -4;
                clonedMat.map = clonedMat.map!.clone();
                clonedMat.map.repeat.set(1, 1);
                clonedMat.map.offset.set(0, 0);
                clonedMat.map.needsUpdate = true;
                mesh.material = clonedMat;
                mouthMatRef.current = clonedMat;
              }
            }
          }
        });

        // Aplica o filtro Cartoon Cel e o Casco Invertido de Contorno (Ink Outline)
        comic.apply(model);

        // Configuração do AnimationMixer com todos os 18 clipes do Rafa Pixal V3
        const mixer = new THREE.AnimationMixer(model);
        mixerRef.current = mixer;

        gltf.animations.forEach((animClip) => {
          const action = mixer.clipAction(animClip);
          actionsRef.current[animClip.name] = action;
        });

        scene.add(model);
        setIsLoaded(true);
        continueRender(handle);
      },
      undefined,
      (err) => {
        console.error('Falha ao carregar modelo Rafa Pixal V3:', err);
        continueRender(handle);
      }
    );

    return () => {
      renderer.dispose();
    };
  }, [handle, scale, width, height, cameraDistance, cameraFov, cameraTargetY, cartoonMode, inkWidth, lightingPreset]);

  // 2. Atualização Determinística por Frame a 60 FPS
  useLayoutEffect(() => {
    if (!rendererRef.current || !sceneRef.current || !cameraRef.current || !mixerRef.current || !modelGroupRef.current) {
      return;
    }

    // Rotação Y suave do modelo (Yaw)
    modelGroupRef.current.rotation.y = rotationY;

    // Animação determinística do rosto: piscar natural a cada 3.5 segundos
    if (eyeMatRef.current && eyeMatRef.current.map) {
      const blinkCycle = frame % 210;
      const isBlinking = blinkCycle >= 180 && blinkCycle <= 186;
      const activeEye = isBlinking ? 'blink' : eyes;
      const eyeIdx = Math.max(0, EYE_CELLS.indexOf(activeEye));
      const eyeCol = eyeIdx % 4;
      const eyeRow = Math.floor(eyeIdx / 4);
      // Offset relativo à célula padrão dos olhos (col=0, row=0)
      eyeMatRef.current.map.offset.set(eyeCol * 0.25, -eyeRow * 0.25);
    }

    // Sincronia de boca / fonemas ao falar
    if (mouthMatRef.current && mouthMatRef.current.map) {
      let activeMouth = mouth;
      if (isTalking) {
        const speechPhonemes = ['A', 'E', 'o', 'M', 'smile', 'A', 'E', 'neutral'];
        const phonemeIdx = Math.floor(frame / 6) % speechPhonemes.length;
        activeMouth = speechPhonemes[phonemeIdx];
      }
      const mouthIdx = Math.max(0, MOUTH_CELLS.indexOf(activeMouth));
      const mouthCol = mouthIdx % 4;
      const mouthRow = Math.floor(mouthIdx / 4);
      // Offset relativo à célula padrão da boca (smile: col=1, row=0)
      mouthMatRef.current.map.offset.set((mouthCol - 1) * 0.25, -mouthRow * 0.25);
    }

    // Seleção e execução da ação/clip ativa
    const currentAction = actionsRef.current[clip] || actionsRef.current['idle'];
    if (currentAction) {
      Object.values(actionsRef.current).forEach((act) => {
        if (act !== currentAction) act.stop();
      });

      currentAction.play();

      const duration = currentAction.getClip().duration || 1.0;
      const animTime = ((frame / fps) + clipOffsetSec) % duration;
      mixerRef.current.setTime(animTime);
    }

    // Atualiza uniforms de contorno e filtros do CartoonStyle
    if (cartoonStyleRef.current && rendererRef.current) {
      cartoonStyleRef.current.update(rendererRef.current);
    }

    // Renderiza o frame exato no WebGL
    rendererRef.current.render(sceneRef.current, cameraRef.current);
  }, [frame, fps, clip, clipOffsetSec, rotationY, eyes, mouth, isTalking, isLoaded]);

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          filter: 'drop-shadow(0 18px 35px rgba(0,0,0,0.45))',
        }}
      />
    </div>
  );
};
