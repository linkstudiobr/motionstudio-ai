import React, { useRef, useLayoutEffect } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import * as THREE from 'three';

interface TechCore3DProps {
  color?: string;
  wireframeColor?: string;
  speed?: number;
  scale?: number;
}

export const TechCore3D: React.FC<TechCore3DProps> = ({
  color = '#00f2fe',
  wireframeColor = '#ff007f',
  speed = 1.0,
  scale = 1.0,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  // Referências para objetos animados
  const innerMeshRef = useRef<THREE.Mesh | null>(null);
  const outerWireframeRef = useRef<THREE.LineSegments | null>(null);
  const ringRef = useRef<THREE.LineLoop | null>(null);
  const light1Ref = useRef<THREE.PointLight | null>(null);
  const light2Ref = useRef<THREE.PointLight | null>(null);

  // Inicialização única do Three.js
  useLayoutEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 6;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(1); // Consistente para renderização de vídeo
    rendererRef.current = renderer;

    // Núcleo interno: Icosaedro Metálico
    const innerGeo = new THREE.IcosahedronGeometry(1.4, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(color),
      roughness: 0.15,
      metalness: 0.85,
      flatShading: true,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    scene.add(innerMesh);
    innerMeshRef.current = innerMesh;

    // Estrutura externa: Octaedro Wireframe com brilho
    const outerGeo = new THREE.OctahedronGeometry(2.1, 1);
    const wireframeGeo = new THREE.WireframeGeometry(outerGeo);
    const wireframeMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(wireframeColor),
      transparent: true,
      opacity: 0.65,
      linewidth: 2,
    });
    const outerWireframe = new THREE.LineSegments(wireframeGeo, wireframeMat);
    scene.add(outerWireframe);
    outerWireframeRef.current = outerWireframe;

    // Anel orbital de dados
    const ringGeo = new THREE.RingGeometry(2.6, 2.65, 64);
    const ringEdges = new THREE.EdgesGeometry(ringGeo);
    const ringMat = new THREE.LineBasicMaterial({
      color: new THREE.Color('#38bdf8'),
      transparent: true,
      opacity: 0.4,
    });
    const ring = new THREE.LineLoop(ringEdges, ringMat);
    ring.rotation.x = Math.PI / 3;
    scene.add(ring);
    ringRef.current = ring;

    // Iluminação
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const light1 = new THREE.PointLight(0x00f2fe, 8, 50);
    scene.add(light1);
    light1Ref.current = light1;

    const light2 = new THREE.PointLight(0xff007f, 6, 50);
    scene.add(light2);
    light2Ref.current = light2;

    // Cleanup determinístico e seguro
    return () => {
      renderer.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      outerGeo.dispose();
      wireframeGeo.dispose();
      wireframeMat.dispose();
      ringGeo.dispose();
      ringEdges.dispose();
      ringMat.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width, height]);

  // Atualização determinística frame a frame
  useLayoutEffect(() => {
    if (!rendererRef.current || !sceneRef.current || !cameraRef.current) return;

    const time = (frame / fps) * speed;

    if (innerMeshRef.current) {
      innerMeshRef.current.rotation.x = time * 0.7;
      innerMeshRef.current.rotation.y = time * 1.1;
      const pulse = 1 + Math.sin(time * 3) * 0.05;
      innerMeshRef.current.scale.set(scale * pulse, scale * pulse, scale * pulse);
    }

    if (outerWireframeRef.current) {
      outerWireframeRef.current.rotation.x = -time * 0.5;
      outerWireframeRef.current.rotation.y = -time * 0.8;
      outerWireframeRef.current.rotation.z = time * 0.3;
      outerWireframeRef.current.scale.set(scale, scale, scale);
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = time * 0.4;
      ringRef.current.rotation.y = Math.sin(time * 0.5) * 0.3;
    }

    if (light1Ref.current) {
      light1Ref.current.position.set(
        Math.cos(time * 1.5) * 4,
        Math.sin(time * 1.5) * 4,
        3
      );
    }

    if (light2Ref.current) {
      light2Ref.current.position.set(
        Math.sin(-time * 1.2) * 4,
        Math.cos(-time * 1.2) * 4,
        -2
      );
    }

    // Leve movimento orbital da câmera
    if (cameraRef.current) {
      cameraRef.current.position.x = Math.sin(time * 0.4) * 0.5;
      cameraRef.current.position.y = Math.cos(time * 0.3) * 0.3;
      cameraRef.current.lookAt(0, 0, 0);
    }

    rendererRef.current.render(sceneRef.current, cameraRef.current);
  }, [frame, fps, speed, scale]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 10,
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

