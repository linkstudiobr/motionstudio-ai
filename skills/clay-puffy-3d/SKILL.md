---
name: clay-puffy-3d
description: Modelagem e renderização de formas 3D infladas (Puffy 3D / Marshmallow Clay) — flores infladas, estrelas 3D fofas, adesivos táteis com relevo, tipografia extrudada 3D com chanfro e iluminação de estúdio suave em Three.js e CSS 3D.
---

# Clay Puffy 3D — Formas e Tipografias Infladas

O estilo visual "Puffy 3D" (formas infladas com estética de argila/marshmallow/plástico vinil tátil) é o padrão ouro de publicidade de produtos modernos (Pinterest, Spotify, Apple, Target).

---

## 1. Características do Estilo Puffy 3D
- **Bordas arredondadas e volumosas**: Nunca cantos vivos de 90°.
- **Superfície acetinada**: Roughness em torno de 0.25–0.45 com metalness baixo (0.05–0.15) e sub-surface scattering suave.
- **Iluminação de três pontos de estúdio**: Key light suave, Fill light colorida e Rim light especular branca.

---

## 2. Puffy Flower 3D em Three.js

```tsx
import * as THREE from 'three';

export const createPuffyFlower = (color = '#4A8BFE') => {
  const group = new THREE.Group();

  // Material suave estilo vinil inflado
  const material = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.35,
    metalness: 0.1,
  });

  // Centro
  const centerGeo = new THREE.SphereGeometry(0.5, 32, 32);
  centerGeo.scale(1, 1, 0.6); // levemente achatado
  const center = new THREE.Mesh(centerGeo, material);
  group.add(center);

  // 5 Pétalas infladas
  const PETAL_COUNT = 5;
  for (let i = 0; i < PETAL_COUNT; i++) {
    const angle = (i / PETAL_COUNT) * Math.PI * 2;
    const petalGeo = new THREE.SphereGeometry(0.42, 32, 32);
    petalGeo.scale(1.3, 0.75, 0.5);

    const petal = new THREE.Mesh(petalGeo, material);
    petal.position.x = Math.cos(angle) * 0.75;
    petal.position.y = Math.sin(angle) * 0.75;
    petal.rotation.z = angle;
    group.add(petal);
  }

  return group;
};
```

---

## 3. Puffy Star 3D (Estrela Inflada de 4 Pontas)

```tsx
export const createPuffyStar = (color = '#FF7597') => {
  // Geometria de estrela 3D inflada criada por composição de esferas com soft blend
  const group = new THREE.Group();
  const material = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.28,
    metalness: 0.08,
  });

  // Núcleo
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.6, 32, 32), material);
  group.add(core);

  // 4 Pontas infladas
  const tips = [
    { x: 0, y: 1.1, z: 0, sx: 0.35, sy: 1.2, sz: 0.35 },
    { x: 0, y: -1.1, z: 0, sx: 0.35, sy: 1.2, sz: 0.35 },
    { x: 1.1, y: 0, z: 0, sx: 1.2, sy: 0.35, sz: 0.35 },
    { x: -1.1, y: 0, z: 0, sx: 1.2, sy: 0.35, sz: 0.35 },
  ];

  tips.forEach((t) => {
    const geo = new THREE.SphereGeometry(0.5, 32, 32);
    geo.scale(t.sx, t.sy, t.sz);
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(t.x, t.y, t.z);
    group.add(mesh);
  });

  return group;
};
```

---

## 4. Tipografia 3D Extrudada com Chanfro ("Salve a Vibe!")

Para títulos em alto impacto 3D no Remotion:

```tsx
// Efeito de texto 3D em camadas CSS com chanfro luminoso
export const Extruded3DText: React.FC<{
  text: string;
  fontSize?: string;
  color?: string;
  depth?: number;
}> = ({ text, fontSize = '7.5rem', color = '#111111', depth = 14 }) => {
  // Gerar sombras em camadas que criam a extrusão 3D realística
  const shadows = Array.from({ length: depth })
    .map((_, i) => `${i + 1}px ${i + 1}px 0px #2A2A2A`)
    .join(', ');

  const fullShadow = `${shadows}, ${depth + 6}px ${depth + 14}px 28px rgba(0,0,0,0.35)`;

  return (
    <div
      style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize,
        fontWeight: 900,
        color,
        letterSpacing: '-0.04em',
        textShadow: fullShadow,
        transform: 'rotate(-3deg) skew(-2deg)',
      }}
    >
      {text}
    </div>
  );
};
```

---

## 5. Iluminação de Estúdio Obrigatória
Para dar vida às formas 3D no Three.js:
1. **DirectionalLight frontal superior**: `#FFFFFF`, intensidade 1.8, posição `(3, 5, 4)`.
2. **DirectionalLight de recorte (Rim Light)**: `#FFE6ED`, intensidade 1.2, posição `(-4, -2, -3)`.
3. **AmbientLight**: `#F0F4F8`, intensidade 0.6.

