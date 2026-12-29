import React, { useRef, useLayoutEffect } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import * as THREE from 'three';

interface CreditCard3DProps {
  cardholderName?: string;
  bankName?: string;
}

export const CreditCard3D: React.FC<CreditCard3DProps> = ({
  cardholderName = 'FERNANDO ARAUJO',
  bankName = 'picpay',
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const cardGroupRef = useRef<THREE.Group | null>(null);

  useLayoutEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.z = 7;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(1);
    rendererRef.current = renderer;

    const cardGroup = new THREE.Group();
    scene.add(cardGroup);
    cardGroupRef.current = cardGroup;

    // Dimensões do cartão de crédito padrão (proporção 85.6mm x 53.98mm)
    const cardWidth = 3.4;
    const cardHeight = 2.15;
    const cardDepth = 0.05;

    // Geometria do corpo do cartão (com cantos arredondados simulados por BoxGeometry chanfrada ou Shape)
    const cardShape = new THREE.Shape();
    const r = 0.18;
    const w = cardWidth / 2;
    const h = cardHeight / 2;
    cardShape.moveTo(-w + r, -h);
    cardShape.lineTo(w - r, -h);
    cardShape.quadraticCurveTo(w, -h, w, -h + r);
    cardShape.lineTo(w, h - r);
    cardShape.quadraticCurveTo(w, h, w - r, h);
    cardShape.lineTo(-w + r, h);
    cardShape.quadraticCurveTo(-w, h, -w, h - r);
    cardShape.lineTo(-w, -h + r);
    cardShape.quadraticCurveTo(-w, -h, -w + r, -h);

    const extrudeSettings = {
      depth: cardDepth,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.02,
      bevelThickness: 0.02,
    };

    const cardGeo = new THREE.ExtrudeGeometry(cardShape, extrudeSettings);
    cardGeo.center();

    // Material Black Matte luxuoso
    const cardMat = new THREE.MeshStandardMaterial({
      color: 0x111417,
      roughness: 0.35,
      metalness: 0.65,
    });
    const cardMesh = new THREE.Mesh(cardGeo, cardMat);
    cardGroup.add(cardMesh);

    // Chip EMV Dourado Metálico
    const chipGeo = new THREE.PlaneGeometry(0.5, 0.4);
    const chipMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.95,
      roughness: 0.2,
    });
    const chipMesh = new THREE.Mesh(chipGeo, chipMat);
    chipMesh.position.set(-0.9, 0.2, cardDepth / 2 + 0.03);
    cardGroup.add(chipMesh);

    // Círculos Mastercard (Vermelho e Laranja)
    const circleGeo = new THREE.CircleGeometry(0.2, 32);
    const redMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const orangeMat = new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.9 });
    const circle1 = new THREE.Mesh(circleGeo, redMat);
    const circle2 = new THREE.Mesh(circleGeo, orangeMat);
    circle1.position.set(1.0, -0.65, cardDepth / 2 + 0.03);
    circle2.position.set(1.22, -0.65, cardDepth / 2 + 0.031);
    cardGroup.add(circle1);
    cardGroup.add(circle2);

    // Iluminação de estúdio
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(5, 5, 6);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0x00f2fe, 3, 20);
    fillLight.position.set(-4, -2, 4);
    scene.add(fillLight);

    return () => {
      renderer.dispose();
      cardGeo.dispose();
      cardMat.dispose();
      chipGeo.dispose();
      chipMat.dispose();
      circleGeo.dispose();
      redMat.dispose();
      orangeMat.dispose();
    };
  }, [width, height]);

  // Atualização determinística do movimento orbital do cartão
  useLayoutEffect(() => {
    if (!rendererRef.current || !sceneRef.current || !cameraRef.current) return;

    const time = frame / fps;

    if (cardGroupRef.current) {
      // Flutuação suave em Y e rotação suave 3D
      cardGroupRef.current.position.y = Math.sin(time * 2) * 0.12;
      cardGroupRef.current.rotation.x = Math.sin(time * 1.5) * 0.15 + 0.05;
      cardGroupRef.current.rotation.y = Math.sin(time * 1.2) * 0.35 + 0.1;
      cardGroupRef.current.rotation.z = Math.sin(time * 0.9) * 0.05;
    }

    rendererRef.current.render(sceneRef.current, cameraRef.current);
  }, [frame, fps]);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '480px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
        }}
      />
    </div>
  );
};

