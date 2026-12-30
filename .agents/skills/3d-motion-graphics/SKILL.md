---
name: 3d-motion-graphics
description: Three.js integrado com Remotion de forma determinística — frame-driven sem loops contínuos, camera movements, lighting, particles, cleanup obrigatório de geometrias e materiais.
---

# 3D Motion Graphics — Three.js com Remotion

Three.js é o motor 3D do MotionStudio AI. A integração com Remotion exige uma abordagem específica: todas as atualizações 3D devem ser funções do frame atual, sem usar `requestAnimationFrame` diretamente.

---

## 1. O Problema: Three.js vs. Remotion

Three.js por padrão usa um render loop contínuo baseado em tempo real:

```ts
// NUNCA FAÇA ISSO em componentes Remotion:
function animate() {
  requestAnimationFrame(animate);
  mesh.rotation.y += 0.01; // baseado em chamadas, não em frames
  renderer.render(scene, camera);
}
animate();
```

Isso resulta em vídeo com rotações inconsistentes entre frames paralelos renderizados.

---

## 2. Padrão Obrigatório: Frame-Driven Three.js

```tsx
import * as THREE from 'three';
import { useRef, useLayoutEffect } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';

export const ThreeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Refs para manter estado entre renders
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const meshRef = useRef<THREE.Mesh | null>(null);

  // 1. Inicialização (executada uma vez)
  useLayoutEffect(() => {
    if (!canvasRef.current) return;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
    });
    renderer.setSize(1080, 1920);
    renderer.setPixelRatio(1); // IMPORTANTE: pixel ratio fixo para determinismo

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1080 / 1920, 0.1, 1000);
    camera.position.z = 5;

    // Geometria e material
    const geometry = new THREE.IcosahedronGeometry(1.5, 2);
    const material = new THREE.MeshStandardMaterial({
      color: '#00f0ff',
      metalness: 0.8,
      roughness: 0.2,
      wireframe: false,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Iluminação
    const ambientLight = new THREE.AmbientLight('#ffffff', 0.4);
    const pointLight = new THREE.PointLight('#00f0ff', 2, 20);
    pointLight.position.set(3, 3, 3);
    scene.add(ambientLight, pointLight);

    rendererRef.current = renderer;
    sceneRef.current = scene;
    cameraRef.current = camera;
    meshRef.current = mesh;

    // CLEANUP OBRIGATÓRIO
    return () => {
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, []);

  // 2. Atualização por frame (executada em cada frame)
  useLayoutEffect(() => {
    if (!rendererRef.current || !sceneRef.current || !cameraRef.current) return;

    const time = frame / fps; // tempo em segundos

    // Animação determinística baseada em tempo
    if (meshRef.current) {
      meshRef.current.rotation.y = time * Math.PI * 0.5; // rotação de 0.5 voltas/s
      meshRef.current.rotation.x = Math.sin(time * 0.8) * 0.3;
      meshRef.current.position.y = Math.sin(time * 1.2) * 0.3; // float
    }

    // Render do frame
    rendererRef.current.render(sceneRef.current, cameraRef.current);
  }, [frame, fps]);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
    />
  );
};
```

---

## 3. Movimentos de Câmera

```tsx
// Orbit ao redor do objeto
camera.position.x = Math.sin(time * 0.3) * 6;
camera.position.z = Math.cos(time * 0.3) * 6;
camera.lookAt(0, 0, 0);

// Zoom cinematográfico
camera.fov = interpolate(frame, [0, 60], [90, 60], { extrapolateRight: 'clamp' });
camera.updateProjectionMatrix();

// Dolly in (câmera se aproxima)
camera.position.z = interpolate(frame, [0, 120], [10, 4], { extrapolateRight: 'clamp' });
```

---

## 4. Partículas 3D

```tsx
// Sistema de partículas determinístico com PRNG
import { createPRNG } from '../utilities/deterministicRandom';

const PARTICLE_COUNT = 500;
const prng = createPRNG(42); // seed fixa = determinístico

useLayoutEffect(() => {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(PARTICLE_COUNT * 3);
  
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    positions[i * 3]     = (prng() - 0.5) * 10; // x
    positions[i * 3 + 1] = (prng() - 0.5) * 10; // y
    positions[i * 3 + 2] = (prng() - 0.5) * 10; // z
  }
  
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  
  const material = new THREE.PointsMaterial({ color: '#00f0ff', size: 0.04 });
  const particles = new THREE.Points(geometry, material);
  sceneRef.current?.add(particles);
  
  return () => {
    geometry.dispose();
    material.dispose();
  };
}, []);

// Rotação das partículas por frame
useLayoutEffect(() => {
  if (particlesRef.current) {
    particlesRef.current.rotation.y = frame / fps * 0.2;
  }
  renderer.render(scene, camera);
}, [frame, fps]);
```

---

## 5. Efeitos de Pós-Processamento

```tsx
// Bloom (pós-processamento com EffectComposer)
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
composer.addPass(new UnrealBloomPass(
  new THREE.Vector2(1080, 1920),
  0.8,  // strength
  0.4,  // radius
  0.9   // threshold
));

// No loop de frame, use composer.render() em vez de renderer.render()
composer.render();
```

---

## 6. Otimização de Performance

- Limite geometrias a < 50.000 vértices por cena para renderização fluida
- Use `THREE.LOD` (Level of Detail) para meshes complexos
- Compartilhe geometrias e materiais entre instâncias similares
- Prefira `InstancedMesh` para cenas com muitos objetos idênticos
- Desative sombras em cenas que não precisam (`renderer.shadowMap.enabled = false`)
- Use texturas comprimidas (DXT/ETC) para assets de textura

---

## 7. Checklist de Qualidade 3D

- [ ] Nenhum `requestAnimationFrame` direto — todas as atualizações em `useLayoutEffect([frame, fps])`
- [ ] Cleanup completo: `geometry.dispose()`, `material.dispose()`, `renderer.dispose()`, `renderer.forceContextLoss()`
- [ ] `renderer.setPixelRatio(1)` fixo para determinismo
- [ ] Valores pseudo-aleatórios via `createPRNG(seed)` com seed fixa
- [ ] Câmera com `updateProjectionMatrix()` após qualquer mudança de `fov` ou `aspect`
- [ ] Testado frame-a-frame sem artefatos ou piscadas

