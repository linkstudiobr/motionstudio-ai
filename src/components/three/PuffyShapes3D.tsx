import React, { useRef, useLayoutEffect } from 'react';
import * as THREE from 'three';
import { useCurrentFrame, useVideoConfig } from 'remotion';

export interface PuffyShapes3DProps {
  style?: React.CSSProperties;
}

export const PuffyShapes3D: React.FC<PuffyShapes3DProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  const flowerRef = useRef<THREE.Group | null>(null);
  const starRef = useRef<THREE.Group | null>(null);
  const confettiGroupRef = useRef<THREE.Group | null>(null);

  useLayoutEffect(() => {
    if (!canvasRef.current) return;

    // Renderer determinístico
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
    });
    renderer.setSize(1080, 1920);
    renderer.setPixelRatio(1);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1080 / 1920, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    // Iluminação de estúdio suave (Puffy look)
    const ambientLight = new THREE.AmbientLight('#FFFFFF', 0.85);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight('#FFFFFF', 1.6);
    mainLight.position.set(4, 6, 5);
    scene.add(mainLight);

    const rimLight = new THREE.DirectionalLight('#FFD6E0', 1.0);
    rimLight.position.set(-5, -3, -3);
    scene.add(rimLight);

    // 1. FLOR PUFFY 3D (Azul)
    const flowerGroup = new THREE.Group();
    const flowerMat = new THREE.MeshStandardMaterial({
      color: '#3B82F6',
      roughness: 0.3,
      metalness: 0.08,
    });

    const centerGeo = new THREE.SphereGeometry(0.48, 32, 32);
    centerGeo.scale(1, 1, 0.55);
    const flowerCenter = new THREE.Mesh(centerGeo, flowerMat);
    flowerGroup.add(flowerCenter);

    const PETALS = 5;
    for (let i = 0; i < PETALS; i++) {
      const angle = (i / PETALS) * Math.PI * 2;
      const petalGeo = new THREE.SphereGeometry(0.42, 32, 32);
      petalGeo.scale(1.35, 0.78, 0.48);
      const petal = new THREE.Mesh(petalGeo, flowerMat);
      petal.position.set(Math.cos(angle) * 0.75, Math.sin(angle) * 0.75, 0);
      petal.rotation.z = angle;
      flowerGroup.add(petal);
    }
    flowerGroup.position.set(-2.2, 1.8, 0);
    flowerGroup.scale.set(0.9, 0.9, 0.9);
    scene.add(flowerGroup);

    // 2. ESTRELA INFLADA 3D (Rosa Puffy)
    const starGroup = new THREE.Group();
    const starMat = new THREE.MeshStandardMaterial({
      color: '#FF6492',
      roughness: 0.28,
      metalness: 0.06,
    });

    const starCenterGeo = new THREE.SphereGeometry(0.55, 32, 32);
    const starCenter = new THREE.Mesh(starCenterGeo, starMat);
    starGroup.add(starCenter);

    const tips = [
      { x: 0, y: 1.15, z: 0, sx: 0.4, sy: 1.3, sz: 0.4 },
      { x: 0, y: -1.15, z: 0, sx: 0.4, sy: 1.3, sz: 0.4 },
      { x: 1.15, y: 0, z: 0, sx: 1.3, sy: 0.4, sz: 0.4 },
      { x: -1.15, y: 0, z: 0, sx: 1.3, sy: 0.4, sz: 0.4 },
    ];
    tips.forEach((t) => {
      const geo = new THREE.SphereGeometry(0.48, 32, 32);
      geo.scale(t.sx, t.sy, t.sz);
      const mesh = new THREE.Mesh(geo, starMat);
      mesh.position.set(t.x, t.y, t.z);
      starGroup.add(mesh);
    });
    starGroup.position.set(2.3, -2.1, 0);
    starGroup.scale.set(0.85, 0.85, 0.85);
    scene.add(starGroup);

    // 3. CONFETES / TRIÂNGULOS FLUTUANTES
    const confettiGroup = new THREE.Group();
    const confettiColors = ['#F59E0B', '#10B981', '#6366F1', '#EC4899'];
    for (let i = 0; i < 24; i++) {
      const triGeo = new THREE.ConeGeometry(0.12, 0.22, 3);
      const triMat = new THREE.MeshStandardMaterial({
        color: confettiColors[i % confettiColors.length],
        roughness: 0.4,
      });
      const tri = new THREE.Mesh(triGeo, triMat);
      tri.position.set(
        (Math.sin(i * 1.7) * 3.8),
        (Math.cos(i * 1.3) * 4.2),
        (Math.sin(i * 2.1) * 1.5)
      );
      tri.rotation.set(i * 0.4, i * 0.6, i * 0.2);
      confettiGroup.add(tri);
    }
    scene.add(confettiGroup);

    rendererRef.current = renderer;
    sceneRef.current = scene;
    cameraRef.current = camera;
    flowerRef.current = flowerGroup;
    starRef.current = starGroup;
    confettiGroupRef.current = confettiGroup;

    return () => {
      flowerMat.dispose();
      starMat.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, []);

  // Atualização por frame determinística
  useLayoutEffect(() => {
    if (!rendererRef.current || !sceneRef.current || !cameraRef.current) return;

    const time = frame / fps;

    // Rotação sutil da flor
    if (flowerRef.current) {
      flowerRef.current.rotation.z = time * 0.45;
      flowerRef.current.rotation.x = Math.sin(time * 0.8) * 0.2;
      flowerRef.current.position.y = 1.8 + Math.sin(time * 1.2) * 0.15;
    }

    // Rotação da estrela rosa
    if (starRef.current) {
      starRef.current.rotation.z = -time * 0.55;
      starRef.current.rotation.y = Math.cos(time * 0.7) * 0.25;
      starRef.current.position.y = -2.1 + Math.cos(time * 1.1) * 0.15;
    }

    // Flutuação dos confetes
    if (confettiGroupRef.current) {
      confettiGroupRef.current.rotation.y = time * 0.18;
      confettiGroupRef.current.rotation.z = Math.sin(time * 0.25) * 0.1;
    }

    rendererRef.current.render(sceneRef.current, cameraRef.current);
  }, [frame, fps]);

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
        ...style,
      }}
    />
  );
};

