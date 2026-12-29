/**
 * Universal3DCharacter.tsx — Componente 3D Universal do Elenco Pixal V3 com Cel Shading
 * MotionStudio AI — Padrão Mandatório de Personagens 3D e 2.5D
 *
 * Características Mandatórias:
 * - Rig canônico universal de 23 ossos
 * - 18 ações canônicas universais
 * - Shader Visual Cartoon Cel em 2 faixas com uShadowTint / uDeepTint
 * - Casco invertido de contorno em nanquim (#201923, 3px) via inkNormals
 * - Decals faciais para olhos (piscar natural) e boca (fonemas labiais ao falar)
 * - Grounding garantido no solo
 */

import React, { useRef, useLayoutEffect, useState, useEffect } from 'react';
import { useCurrentFrame, useVideoConfig, delayRender, continueRender, staticFile } from 'remotion';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { CartoonStyle } from '../../style/cartoon';
import { CanonicalAction18 } from '../../physics/universal23BoneRig';

export type CharacterElencoId = 'rafa' | 'lua' | 'beto' | 'cida' | 'kai';

export interface Universal3DCharacterProps {
  character?: CharacterElencoId;
  clip?: CanonicalAction18;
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

export const Universal3DCharacter: React.FC<Universal3DCharacterProps> = ({
  character = 'rafa',
  clip = 'idle',
  clipOffsetSec = 0,
  rotationY = 0,
  cameraFov = 32,
  cameraDistance = 4.2,
  cameraTargetY = 1.15,
  eyes = 'happy',
  mouth = 'smile',
  isTalking = false,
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

  const eyeMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const mouthMatRef = useRef<THREE.MeshBasicMaterial | null>(null);

  const [isLoaded, setIsLoaded] = useState(false);
  const [handle] = useState(() => delayRender(`Carregando Personagem 3D Pixal V3 Cel (${character})`));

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

    // Iluminação Cartoon Cel
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xaaaaaa, 2.0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffeedd, 2.5);
    keyLight.position.set(-3, 5, 4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xb5d0ff, 0.5);
    fillLight.position.set(3, 3, -4);
    scene.add(fillLight);

    const comic = new CartoonStyle({
      width: inkWidth,
      mode: cartoonMode,
      dotSpacing: 7,
    });
    comic.preset(lightingPreset);
    cartoonStyleRef.current = comic;

    const loader = new GLTFLoader();
    const modelUrl = staticFile(`models/${character}_v3.glb`);

    loader.load(
      modelUrl,
      (gltf) => {
        const model = gltf.scene;
        model.scale.set(scale, scale, scale);
        model.position.set(0, 0, 0);
        modelGroupRef.current = model;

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

        comic.apply(model);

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
        console.error(`Falha ao carregar modelo ${character}_v3.glb:`, err);
        continueRender(handle);
      }
    );

    return () => {
      renderer.dispose();
    };
  }, [handle, character, scale, width, height, cameraDistance, cameraFov, cameraTargetY, cartoonMode, inkWidth, lightingPreset]);

  useLayoutEffect(() => {
    if (!rendererRef.current || !sceneRef.current || !cameraRef.current || !mixerRef.current || !modelGroupRef.current) {
      return;
    }

    modelGroupRef.current.rotation.y = rotationY;

    if (eyeMatRef.current && eyeMatRef.current.map) {
      const blinkCycle = frame % 210;
      const isBlinking = blinkCycle >= 180 && blinkCycle <= 186;
      const activeEye = isBlinking ? 'blink' : eyes;
      const eyeIdx = Math.max(0, EYE_CELLS.indexOf(activeEye));
      const eyeCol = eyeIdx % 4;
      const eyeRow = Math.floor(eyeIdx / 4);
      eyeMatRef.current.map.offset.set(eyeCol * 0.25, -eyeRow * 0.25);
    }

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
      mouthMatRef.current.map.offset.set((mouthCol - 1) * 0.25, -mouthRow * 0.25);
    }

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

    if (cartoonStyleRef.current && rendererRef.current) {
      cartoonStyleRef.current.update(rendererRef.current);
    }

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

