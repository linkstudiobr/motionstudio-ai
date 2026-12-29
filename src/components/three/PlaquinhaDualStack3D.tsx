import React, { useRef, useLayoutEffect, useState } from 'react';
import { useCurrentFrame, useVideoConfig, delayRender, continueRender, staticFile } from 'remotion';
import * as THREE from 'three';

export interface PlaquinhaDualStack3DProps {
  rotY?: number;
  rotX?: number;
  cameraZ?: number;
  lightIntensity?: number;
  overlapPercent?: number; // padrão 50%
}

export const PlaquinhaDualStack3D: React.FC<PlaquinhaDualStack3DProps> = ({
  rotY = 0,
  rotX = 0.04,
  cameraZ = 10.8,
  lightIntensity = 1.35,
  overlapPercent = 0.50,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const masterGroupRef = useRef<THREE.Group | null>(null);

  const [handle] = useState(() => delayRender('loading-plaquinha-dual-textures'));
  const [, setLoaded] = useState(false);

  useLayoutEffect(() => {
    if (!canvasRef.current) return;

    // 1. Cena e Câmera de Perspectiva Segura para 9:16 Vertical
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
    renderer.toneMappingExposure = 1.15;
    rendererRef.current = renderer;

    // 3. Iluminação de Estúdio Profissional
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.95);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.6 * lightIntensity);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.8 * lightIntensity);
    rimLight.position.set(-5, 4, -3);
    scene.add(rimLight);

    const warmFill = new THREE.DirectionalLight(0xfef08a, 1.2 * lightIntensity);
    warmFill.position.set(2, -3, 4);
    scene.add(warmFill);

    // 4. Grupo Mestre
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);
    masterGroupRef.current = masterGroup;

    // 5. Geometria Canônica da Plaquinha (3.2 x 3.2, 4 cantos arredondados, 2mm de espessura)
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

    // Mapeamento UV Frontal Limpo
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

    // Material do Corpo (Acrílico 2mm branco puro e brilhante)
    const bodyMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xfcfcfc,
      roughness: 0.16,
      metalness: 0.06,
      clearcoat: 0.8,
      clearcoatRoughness: 0.12,
    });

    // 6. Carregamento Simultâneo das Duas Texturas Oficiais (Preta e Azul)
    const textureLoader = new THREE.TextureLoader();
    let blueTexture: THREE.Texture | null = null;
    let blackTexture: THREE.Texture | null = null;

    const setupScene = () => {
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

      // Placa 1: AZUL (Atrás em 2º plano, deslocada para a esquerda)
      // Mesma escala física (1.0), profundidade criada pelo Z = -0.45
      const blueMesh = new THREE.Mesh(plaqueGeo, [frontMatBlue, bodyMaterial]);
      const blueX = -plaqueWidth * (overlapPercent * 0.70); // aprox -1.12
      blueMesh.position.set(blueX, 0.12, -0.48);
      blueMesh.rotation.set(-0.01, -0.04, -0.03);
      masterGroup.add(blueMesh);

      // Placa 2: PRETA (Na frente em 1º plano, encobrindo ~50% da placa azul)
      // Mesma escala física (1.0), posicionada à frente em Z = +0.48
      const blackMesh = new THREE.Mesh(plaqueGeo, [frontMatBlack, bodyMaterial]);
      const blackX = plaqueWidth * (0.50 - overlapPercent * 0.70 * 0.50); // aprox +0.48
      blackMesh.position.set(blackX, -0.10, 0.48);
      blackMesh.rotation.set(0.02, 0.04, 0.02);
      masterGroup.add(blackMesh);

      // Sombra projetada sutil da placa preta sobre a azul (para reforço visual de profundidade)
      const shadowPlaneGeo = new THREE.PlaneGeometry(plaqueWidth * 0.95, plaqueHeight * 0.95);
      const shadowMat = new THREE.MeshBasicMaterial({
        color: 0x000000,
        transparent: true,
        opacity: 0.35,
      });
      const shadowMesh = new THREE.Mesh(shadowPlaneGeo, shadowMat);
      shadowMesh.position.set(blackX - 0.12, -0.14, -0.44);
      shadowMesh.rotation.set(-0.01, -0.04, -0.03);
      masterGroup.add(shadowMesh);

      // Render inicial perfeitamente equilibrado e centralizado no eixo horizontal
      masterGroup.position.set(0.20, -0.05, 0);
      masterGroup.rotation.set(rotX, rotY, 0);
      masterGroup.scale.set(0.68, 0.68, 0.68);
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
        setupScene();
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
        setupScene();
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
  }, [cameraZ, handle, width, height, lightIntensity, overlapPercent]);

  // Atualização por frame de rotação e perspectiva
  if (masterGroupRef.current) {
    masterGroupRef.current.position.set(0.20, -0.05, 0);
    masterGroupRef.current.rotation.set(rotX, rotY, 0);
    masterGroupRef.current.scale.set(0.68, 0.68, 0.68);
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
