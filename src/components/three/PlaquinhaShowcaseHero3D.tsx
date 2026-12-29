import React, { useRef, useLayoutEffect, useState } from 'react';
import { useCurrentFrame, useVideoConfig, delayRender, continueRender, staticFile, spring, interpolate } from 'remotion';
import * as THREE from 'three';

export interface PlaquinhaShowcaseHero3DProps {
  cameraZ?: number;
  lightIntensity?: number;
  frame?: number;
}

export const PlaquinhaShowcaseHero3D: React.FC<PlaquinhaShowcaseHero3DProps> = ({
  cameraZ = 11.8,
  lightIntensity = 1.45,
  frame: frameProp,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = frameProp !== undefined ? frameProp : currentFrame;
  const { width, height, fps } = useVideoConfig();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const masterGroupRef = useRef<THREE.Group | null>(null);
  const blueMeshRef = useRef<THREE.Mesh | null>(null);
  const blackMeshRef = useRef<THREE.Mesh | null>(null);

  const [handle] = useState(() => delayRender('loading-showcase-hero-textures'));
  const [, setLoaded] = useState(false);

  // Animação cinematográfica suave de entrada e flutuação contínua
  const entranceSpring = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 60 },
  });

  const masterY = interpolate(entranceSpring, [0, 1], [-0.25, 0.06]);
  const masterScale = interpolate(entranceSpring, [0, 1], [0.55, 0.64]);
  const masterRotY = interpolate(
    frame,
    [0, 180, 420, 660],
    [-0.04, 0.02, -0.02, 0.02],
    { extrapolateRight: 'clamp' }
  );

  // Flutuação orgânica sutil em estúdio
  const floatY = Math.sin(frame * 0.045) * 0.020;
  const floatRotX = Math.cos(frame * 0.035) * 0.010;

  // =========================================================================
  // ANIMAÇÃO DE TROCA CIRCULAR / ORBITAL 3D COM FOLGA AMPLA E ZERO COLISÃO
  // =========================================================================
  // As duas plaquinhas realizam uma órbita 3D ampla:
  // - Na fase em que ficam lado a lado, mantêm distância horizontal generosa com
  //   espaço livre visível (air gap) entre as bordas internas, sem encostar.
  // - A placa preta avança amplamente pela frente (+Z: +0.70)
  // - A placa azul recua amplamente pelo fundo (-Z: -0.70)
  // - Ambas mantêm rigorosamente o mesmo tamanho físico (scale 1.0)
  const swapRaw = interpolate(frame, [220, 420], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Easing sinusoidal suave e orgânico
  const swapEase = (1 - Math.cos(swapRaw * Math.PI)) / 2;

  // Trajetória Circular / Orbital em 3D Ampliada (Distância Segura e Zero Colisão):
  // Placa PRETA: inicia em (+0.85, +0.12, -0.38) e orbita para (-0.85, -0.08, +0.38)
  // Durante o movimento lateral (swapEase = 0.5), desloca-se com folga ampla (+2.05)
  // garantindo espaço livre (air gap) visível entre elas quando lado a lado,
  // e avança em Z para +0.70, contornando a azul amplamente pela frente.
  const blackX = 0.85 * Math.cos(swapEase * Math.PI) + 2.05 * Math.sin(swapEase * Math.PI);
  const blackY = interpolate(swapEase, [0, 1], [0.12, -0.08]);
  const blackZ = -0.38 * Math.cos(swapEase * Math.PI) + 0.70 * Math.sin(swapEase * Math.PI);
  const blackRotY = -0.06 * Math.cos(swapEase * Math.PI) + 0.16 * Math.sin(swapEase * Math.PI);

  // Placa AZUL: inicia em (-0.85, -0.08, +0.38) e orbita para (+0.85, +0.12, -0.38)
  // Durante o movimento lateral (swapEase = 0.5), desloca-se com folga ampla (-2.05)
  // garantindo espaço livre (air gap) visível entre elas quando lado a lado,
  // e recua em Z para -0.70, contornando a preta amplamente por trás.
  const blueX = -0.85 * Math.cos(swapEase * Math.PI) - 2.05 * Math.sin(swapEase * Math.PI);
  const blueY = interpolate(swapEase, [0, 1], [-0.08, 0.12]);
  const blueZ = 0.38 * Math.cos(swapEase * Math.PI) - 0.70 * Math.sin(swapEase * Math.PI);
  const blueRotY = 0.07 * Math.cos(swapEase * Math.PI) - 0.16 * Math.sin(swapEase * Math.PI);

  useLayoutEffect(() => {
    if (!canvasRef.current) return;

    // 1. Cena e Câmera de Estúdio (Otimizada para 9:16 Vertical)
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(0, 0, cameraZ);
    cameraRef.current = camera;

    // 2. Renderizador WebGL com Fundo Transparente
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    rendererRef.current = renderer;

    // 3. Iluminação Fotográfica de Produto Comercial
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.10);
    scene.add(ambientLight);

    // Luz Principal Superior / Frontal
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.9 * lightIntensity);
    keyLight.position.set(3, 6, 7);
    scene.add(keyLight);

    // Luz de Recorte Azul Suave (Rim Light para realçar as bordas chanfradas)
    const rimLight = new THREE.DirectionalLight(0x60a5fa, 2.4 * lightIntensity);
    rimLight.position.set(-6, 5, -2);
    scene.add(rimLight);

    // Luz Suave de Preenchimento Quente (Brilho do estúdio)
    const fillLight = new THREE.DirectionalLight(0xfffaf0, 1.5 * lightIntensity);
    fillLight.position.set(2, -4, 5);
    scene.add(fillLight);

    // 4. Grupo Mestre das Plaquinhas
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);
    masterGroupRef.current = masterGroup;

    // 5. Geometria Canônica (3.2 x 3.2, 4 cantos arredondados, 2mm de espessura física)
    const plaqueWidth = 3.2;
    const plaqueHeight = 3.2;
    const plaqueDepth = 0.043; // 2mm calibrado
    const cornerRadius = 0.34;
    const w2 = plaqueWidth / 2;
    const h2 = plaqueHeight / 2;

    const shape = new THREE.Shape();
    shape.moveTo(-w2 + cornerRadius, -h2);
    shape.lineTo(w2 - cornerRadius, -h2);
    shape.quadraticCurveTo(w2, -h2, w2, -h2 + cornerRadius);
    shape.lineTo(w2, h2 - cornerRadius);
    shape.quadraticCurveTo(w2, h2, w2 - cornerRadius, h2);
    shape.lineTo(-w2 + cornerRadius, h2);
    shape.quadraticCurveTo(-w2, h2, -w2, h2 - cornerRadius);
    shape.lineTo(-w2, -h2 + cornerRadius);
    shape.quadraticCurveTo(-w2, -h2, -w2 + cornerRadius, -h2);

    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: plaqueDepth,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.006,
      bevelThickness: 0.006,
    };

    const plaqueGeo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    plaqueGeo.center();

    // Normalização UV da Face Frontal
    const posAttr = plaqueGeo.attributes.position;
    const uvAttr = plaqueGeo.attributes.uv;
    if (posAttr && uvAttr) {
      for (let i = 0; i < uvAttr.count; i++) {
        const z = posAttr.getZ(i);
        if (z > 0.015) {
          const u = (posAttr.getX(i) + w2) / (2 * w2);
          const v = (posAttr.getY(i) + h2) / (2 * h2);
          uvAttr.setXY(i, u, v);
        }
      }
      uvAttr.needsUpdate = true;
    }

    // Material do Corpo (Acrílico 2mm branco puro com brilho reflexivo de produto)
    const bodyMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xfcfcfc,
      roughness: 0.16,
      metalness: 0.05,
      clearcoat: 0.85,
      clearcoatRoughness: 0.10,
    });

    // 6. Carregamento das Texturas Oficiais UV (Azul e Preta)
    const textureLoader = new THREE.TextureLoader();
    let blueTexture: THREE.Texture | null = null;
    let blackTexture: THREE.Texture | null = null;

    const buildShowcase = () => {
      if (!blueTexture || !blackTexture) return;

      // Material Frontal Azul
      const frontMatBlue = new THREE.MeshPhysicalMaterial({
        map: blueTexture,
        roughness: 0.14,
        metalness: 0.04,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        reflectivity: 0.85,
      });

      // Material Frontal Preto
      const frontMatBlack = new THREE.MeshPhysicalMaterial({
        map: blackTexture,
        roughness: 0.14,
        metalness: 0.04,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        reflectivity: 0.85,
      });

      // Plaquinha AZUL: Mesma escala 1.0
      const blueMesh = new THREE.Mesh(plaqueGeo, [frontMatBlue, bodyMaterial]);
      blueMesh.position.set(blueX, blueY, blueZ);
      blueMesh.rotation.set(0.04, blueRotY, 0.02);
      masterGroup.add(blueMesh);
      blueMeshRef.current = blueMesh;

      // Plaquinha PRETA: Mesma escala 1.0
      const blackMesh = new THREE.Mesh(plaqueGeo, [frontMatBlack, bodyMaterial]);
      blackMesh.position.set(blackX, blackY, blackZ);
      blackMesh.rotation.set(0.04, blackRotY, -0.01);
      masterGroup.add(blackMesh);
      blackMeshRef.current = blackMesh;

      // Render inicial
      masterGroup.position.set(0, masterY + floatY, 0);
      masterGroup.rotation.set(0.04 + floatRotX, masterRotY, 0);
      masterGroup.scale.set(masterScale, masterScale, masterScale);
      renderer.render(scene, camera);

      setLoaded(true);
      continueRender(handle);
    };

    textureLoader.load(
      staticFile('images/plaquinha_google_azul.jpg'),
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.generateMipmaps = true;
        blueTexture = tex;
        buildShowcase();
      },
      undefined,
      (err) => {
        console.error('Erro ao carregar textura azul:', err);
        continueRender(handle);
      }
    );

    textureLoader.load(
      staticFile('images/plaquinha_google_preta.jpg'),
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.generateMipmaps = true;
        blackTexture = tex;
        buildShowcase();
      },
      undefined,
      (err) => {
        console.error('Erro ao carregar textura preta:', err);
        continueRender(handle);
      }
    );

    return () => {
      renderer.dispose();
      plaqueGeo.dispose();
    };
  }, [cameraZ, handle, width, height, lightIntensity]);

  // Atualização determinística por frame (Posições orbitais e rotações)
  if (blueMeshRef.current) {
    blueMeshRef.current.position.set(blueX, blueY, blueZ);
    blueMeshRef.current.rotation.set(0.04, blueRotY, 0.02);
  }

  if (blackMeshRef.current) {
    blackMeshRef.current.position.set(blackX, blackY, blackZ);
    blackMeshRef.current.rotation.set(0.04, blackRotY, -0.01);
  }

  if (masterGroupRef.current) {
    masterGroupRef.current.position.set(0, masterY + floatY, 0);
    masterGroupRef.current.rotation.set(0.04 + floatRotX, masterRotY, 0);
    masterGroupRef.current.scale.set(masterScale, masterScale, masterScale);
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
