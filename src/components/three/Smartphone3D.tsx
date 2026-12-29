import React, { useRef, useLayoutEffect } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import * as THREE from 'three';

export interface Smartphone3DProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  screenContent?: React.ReactNode;
}

export const Smartphone3D: React.FC<Smartphone3DProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1.0,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const phoneGroupRef = useRef<THREE.Group | null>(null);

  useLayoutEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(0, 0, 8.5);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(1);
    rendererRef.current = renderer;

    const phoneGroup = new THREE.Group();
    scene.add(phoneGroup);
    phoneGroupRef.current = phoneGroup;

    // Iluminação do Smartphone
    const dirLight = new THREE.DirectionalLight(0xffffff, 2.2);
    dirLight.position.set(4, 5, 5);
    scene.add(dirLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.8);
    rimLight.position.set(-4, -3, -3);
    scene.add(rimLight);

    const ambLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambLight);

    // Corpo do Smartphone (Dimensões: 2.2 x 4.5, espessura: 0.18)
    const phoneW = 2.2;
    const phoneH = 4.5;
    const phoneR = 0.35;
    const phoneDepth = 0.18;

    const shape = new THREE.Shape();
    const w2 = phoneW / 2;
    const h2 = phoneH / 2;
    const r = phoneR;

    shape.moveTo(-w2 + r, -h2);
    shape.lineTo(w2 - r, -h2);
    shape.quadraticCurveTo(w2, -h2, w2, -h2 + r);
    shape.lineTo(w2, h2 - r);
    shape.quadraticCurveTo(w2, h2, w2 - r, h2);
    shape.lineTo(-w2 + r, h2);
    shape.quadraticCurveTo(-w2, h2, -w2, h2 - r);
    shape.lineTo(-w2, -h2 + r);
    shape.quadraticCurveTo(-w2, -h2, -w2 + r, -h2);

    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: phoneDepth,
      bevelEnabled: true,
      bevelSegments: 4,
      bevelSize: 0.04,
      bevelThickness: 0.04,
    });
    extrudeGeo.center();

    // Material de Titânio Escuro Espelhado
    const chassisMat = new THREE.MeshPhysicalMaterial({
      color: 0x181a20,
      metalness: 0.85,
      roughness: 0.25,
      clearcoat: 0.5,
      clearcoatRoughness: 0.1,
    });
    const phoneMesh = new THREE.Mesh(extrudeGeo, chassisMat);
    phoneGroup.add(phoneMesh);

    // Módulo Traseiro de Câmeras (Camera Bump)
    const bumpGeo = new THREE.BoxGeometry(0.85, 0.85, 0.08);
    const bumpMesh = new THREE.Mesh(bumpGeo, chassisMat);
    bumpMesh.position.set(-0.55, 1.55, -phoneDepth / 2 - 0.05);
    phoneGroup.add(bumpMesh);

    // 3 Lentes Fotográficas
    const lensGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.04, 24);
    lensGeo.rotateX(Math.PI / 2);
    const lensMat = new THREE.MeshPhysicalMaterial({
      color: 0x050508,
      metalness: 0.9,
      roughness: 0.05,
      clearcoat: 1.0,
    });
    for (const [lx, ly] of [
      [-0.7, 1.7],
      [-0.4, 1.7],
      [-0.55, 1.4],
    ]) {
      const lens = new THREE.Mesh(lensGeo, lensMat);
      lens.position.set(lx, ly, -phoneDepth / 2 - 0.09);
      phoneGroup.add(lens);
    }

    return () => {
      renderer.dispose();
      extrudeGeo.dispose();
      bumpGeo.dispose();
      lensGeo.dispose();
    };
  }, [width, height]);

  if (phoneGroupRef.current) {
    phoneGroupRef.current.position.set(position[0], position[1], position[2]);
    phoneGroupRef.current.rotation.set(rotation[0], rotation[1], rotation[2]);
    phoneGroupRef.current.scale.set(scale, scale, scale);
  }

  if (rendererRef.current && sceneRef.current && cameraRef.current) {
    rendererRef.current.render(sceneRef.current, cameraRef.current);
  }

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    />
  );
};

