import React, { useRef, useLayoutEffect, useState } from 'react';
import { useCurrentFrame, useVideoConfig, delayRender, continueRender, staticFile } from 'remotion';
import * as THREE from 'three';

export interface PlaquinhaSmart3DProps {
  model?: 'azul' | 'preto';
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  cameraZ?: number;
  nfcPulse?: number; // 0 to 1
  qrHighlight?: number; // 0 to 1
  starsGlow?: number; // 0 to 1
  lightIntensity?: number;
}

export const PlaquinhaSmart3D: React.FC<PlaquinhaSmart3DProps> = ({
  model = 'azul',
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1.0,
  cameraZ = 10.5, // Câmera afastada para enquadramento seguro sem cortes em 9:16
  nfcPulse = 0,
  qrHighlight = 0,
  starsGlow = 0,
  lightIntensity = 1.0,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const plaqueGroupRef = useRef<THREE.Group | null>(null);
  const nfcRingGroupRef = useRef<THREE.Group | null>(null);
  const qrBoxRef = useRef<THREE.LineSegments | null>(null);
  const qrBeamRef = useRef<THREE.Mesh | null>(null);

  const [handle] = useState(() => delayRender('loading-plaquinha-texture-' + model));
  const [, setLoaded] = useState(false);

  useLayoutEffect(() => {
    if (!canvasRef.current) return;

    // 1. Cena e Câmera com FOV e profundidade seguros para 9:16 vertical
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(0, 0, cameraZ);
    cameraRef.current = camera;

    // 2. Renderizador WebGL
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

    // 3. Grupo Mestre da Plaquinha
    const plaqueGroup = new THREE.Group();
    scene.add(plaqueGroup);
    plaqueGroupRef.current = plaqueGroup;

    // 4. Iluminação de Estúdio Fotográfico Comercial (3-Point Studio Lighting)
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4 * lightIntensity);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xdbeafe, 1.2 * lightIntensity);
    fillLight.position.set(-5, 2, 4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 2.0 * lightIntensity);
    rimLight.position.set(0, -6, -4);
    scene.add(rimLight);

    const topLight = new THREE.DirectionalLight(0xfffaed, 1.5 * lightIntensity);
    topLight.position.set(0, 6, 2);
    scene.add(topLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8 * lightIntensity);
    scene.add(ambientLight);

    // 5. Modelagem Física da Plaquinha:
    // Dimensões 3.2 x 3.2, 4 cantos arredondados (r = 0.32)
    // ESPESSURA EXATA DE 2 MM (0,2 cm): plaqueDepth = 0.043 com bisel suave de 0.006
    // ZERO suportes ou geometrias em "L" adicionais (apenas a placa pura com acabamento limpo)
    const plaqueW = 3.2;
    const plaqueH = 3.2;
    const plaqueRadius = 0.32;
    const plaqueDepth = 0.043; // Exatamente 2mm na escala do modelo (150mm = 3.2 unidades)

    const shape = new THREE.Shape();
    const w2 = plaqueW / 2;
    const h2 = plaqueH / 2;
    const r = plaqueRadius;

    shape.moveTo(-w2 + r, -h2);
    shape.lineTo(w2 - r, -h2);
    shape.quadraticCurveTo(w2, -h2, w2, -h2 + r);
    shape.lineTo(w2, h2 - r);
    shape.quadraticCurveTo(w2, h2, w2 - r, h2);
    shape.lineTo(-w2 + r, h2);
    shape.quadraticCurveTo(-w2, h2, -w2, h2 - r);
    shape.lineTo(-w2, -h2 + r);
    shape.quadraticCurveTo(-w2, -h2, -w2 + r, -h2);

    const extrudeSettings = {
      depth: plaqueDepth,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.006,
      bevelThickness: 0.006,
    };

    const plaqueGeo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    plaqueGeo.center();

    // Normalizar as coordenadas UV da face frontal para que a textura preencha perfeitamente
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

    // 6. Carregamento da Textura Oficial UV Impressa
    const textureFile =
      model === 'preto'
        ? staticFile('images/plaquinha_google_preta.jpg')
        : staticFile('images/plaquinha_google_azul.jpg');

    const textureLoader = new THREE.TextureLoader();
    textureLoader.load(
      textureFile,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.generateMipmaps = true;

        // Material Frontal (Impressão UV de alto padrão)
        const frontMaterial = new THREE.MeshPhysicalMaterial({
          map: tex,
          roughness: 0.14,
          metalness: 0.04,
          clearcoat: 1.0,
          clearcoatRoughness: 0.08,
          reflectivity: 0.85,
        });

        // Material Traseiro e Laterais (Acrílico 2mm branco puro e limpo)
        const bodyMaterial = new THREE.MeshPhysicalMaterial({
          color: 0xfcfcfc,
          roughness: 0.18,
          metalness: 0.08,
          clearcoat: 0.6,
          clearcoatRoughness: 0.15,
        });

        // Criar malha pura da placa (sem suporte, sem objeto em L)
        const plaqueMesh = new THREE.Mesh(plaqueGeo, [frontMaterial, bodyMaterial]);
        plaqueGroup.add(plaqueMesh);

        // 7. Grupo de Ondas de Rádio NFC (Canto Inferior Esquerdo da Plaquinha)
        const nfcGroup = new THREE.Group();
        const nfcX = -w2 * 0.52;
        const nfcY = -h2 * 0.52;
        const nfcZ = plaqueDepth / 2 + 0.02;
        nfcGroup.position.set(nfcX, nfcY, nfcZ);

        for (let ringIdx = 0; ringIdx < 3; ringIdx++) {
          const ringRadius = 0.22 + ringIdx * 0.18;
          const ringGeo = new THREE.RingGeometry(ringRadius, ringRadius + 0.02, 48);
          const ringMat = new THREE.MeshBasicMaterial({
            color: 0x00e5ff,
            transparent: true,
            opacity: 0,
            side: THREE.DoubleSide,
          });
          const ringMesh = new THREE.Mesh(ringGeo, ringMat);
          nfcGroup.add(ringMesh);
        }
        plaqueGroup.add(nfcGroup);
        nfcRingGroupRef.current = nfcGroup;

        // 8. Retículo e Linha de Varredura Laser para o QR Code (Canto Inferior Direito)
        const qrX = w2 * 0.53;
        const qrY = -h2 * 0.53;
        const qrZ = plaqueDepth / 2 + 0.02;

        const qrBoxSize = 0.95;
        const qrBoxGeo = new THREE.EdgesGeometry(new THREE.PlaneGeometry(qrBoxSize, qrBoxSize));
        const qrBoxMat = new THREE.LineBasicMaterial({
          color: 0x10b981,
          transparent: true,
          opacity: 0,
          linewidth: 2,
        });
        const qrBoxMesh = new THREE.LineSegments(qrBoxGeo, qrBoxMat);
        qrBoxMesh.position.set(qrX, qrY, qrZ);
        plaqueGroup.add(qrBoxMesh);
        qrBoxRef.current = qrBoxMesh;

        const beamGeo = new THREE.PlaneGeometry(qrBoxSize, 0.04);
        const beamMat = new THREE.MeshBasicMaterial({
          color: 0x34d399,
          transparent: true,
          opacity: 0,
          side: THREE.DoubleSide,
        });
        const beamMesh = new THREE.Mesh(beamGeo, beamMat);
        beamMesh.position.set(qrX, qrY, qrZ);
        plaqueGroup.add(beamMesh);
        qrBeamRef.current = beamMesh;

        plaqueGroup.position.set(position[0], position[1], position[2]);
        plaqueGroup.rotation.set(rotation[0], rotation[1], rotation[2]);
        plaqueGroup.scale.set(scale, scale, scale);
        renderer.render(scene, camera);

        setLoaded(true);
        continueRender(handle);
      },
      undefined,
      (err) => {
        console.error('Erro ao carregar textura da plaquinha:', err);
        plaqueGroup.position.set(position[0], position[1], position[2]);
        plaqueGroup.rotation.set(rotation[0], rotation[1], rotation[2]);
        plaqueGroup.scale.set(scale, scale, scale);
        renderer.render(scene, camera);

        setLoaded(true);
        continueRender(handle);
      }
    );

    return () => {
      renderer.dispose();
      plaqueGeo.dispose();
    };
  }, [model, cameraZ, handle, width, height, lightIntensity]);

  // Atualização por frame das animações e transformações
  if (plaqueGroupRef.current) {
    plaqueGroupRef.current.position.set(position[0], position[1], position[2]);
    plaqueGroupRef.current.rotation.set(rotation[0], rotation[1], rotation[2]);
    plaqueGroupRef.current.scale.set(scale, scale, scale);

    // Animação das ondas NFC
    if (nfcRingGroupRef.current) {
      const rings = nfcRingGroupRef.current.children as THREE.Mesh[];
      rings.forEach((ring, idx) => {
        const mat = ring.material as THREE.MeshBasicMaterial;
        if (nfcPulse > 0.01) {
          const wavePhase = (frame * 0.08 + idx * 0.33) % 1.0;
          mat.opacity = nfcPulse * Math.sin(wavePhase * Math.PI) * 0.85;
          const s = 1.0 + wavePhase * 0.5;
          ring.scale.set(s, s, 1.0);
        } else {
          mat.opacity = 0;
        }
      });
    }

    // Animação do QR Scanner
    if (qrBoxRef.current && qrBeamRef.current) {
      const boxMat = qrBoxRef.current.material as THREE.LineBasicMaterial;
      const beamMat = qrBeamRef.current.material as THREE.MeshBasicMaterial;

      boxMat.opacity = qrHighlight * 0.9;
      beamMat.opacity = qrHighlight * 0.8;

      if (qrHighlight > 0.01) {
        const beamY = Math.sin(frame * 0.12) * 0.42;
        qrBeamRef.current.position.y = -3.2 * 0.53 * 0.5 + beamY;
      }
    }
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
