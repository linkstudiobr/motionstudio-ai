---
name: render-performance
description: Otimização de performance de renderização — preview em baixa resolução, configuração de 60fps, concorrência de Chromium, Three.js disposal, budget de texturas, memoização de componentes e identificação de cenas lentas.
---

# Render Performance — Otimização de Renderização

Qualidade e velocidade não são mutuamente exclusivas. Esta skill define como manter vídeos Full HD a 60fps renderizando de forma confiável e eficiente.

---

## 1. Configuração de Renderização (remotion.config.ts)

```ts
// remotion.config.ts — configuração atual do projeto
import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(90);
Config.setScale(1);
Config.setChromiumOpenGlRenderer('angle'); // melhor compatibilidade Windows
```

---

## 2. Comando de Renderização e Opções

```powershell
# Renderização padrão (usa todas as configurações do remotion.config.ts)
node scripts/render-video.js NomeDaComposicao arquivo.mp4

# Renderização manual com controle de concorrência
npx remotion render NomeDaComposicao renders/arquivo.mp4 --concurrency=4

# Preview rápido (baixa resolução para verificar antes de renderizar full)
npx remotion render NomeDaComposicao renders/preview.mp4 --scale=0.25 --frames=0-60
```

---

## 3. Configurações de Concorrência

O ambiente atual suporta **7 instâncias Chromium** paralelas.

```powershell
# Máximo de velocidade (pode esquentar CPU)
npx remotion render ... --concurrency=7

# Equilibrado (recomendado para renders longos)
npx remotion render ... --concurrency=4

# Conservador (se RAM for limitada ou outros processos estiverem rodando)
npx remotion render ... --concurrency=2
```

**Regra:** Para composições com Three.js pesado, use `--concurrency=2` para evitar conflitos de contexto WebGL.

---

## 4. Budget de Performance por Cena

| Tipo de cena | Alvo de renderização | Limite |
|---|---|---|
| Texto + fundo simples | < 100ms/frame | 200ms |
| Texto + gráficos SVG | < 200ms/frame | 400ms |
| Cena com Three.js | < 500ms/frame | 800ms |
| Three.js + pós-processamento | < 800ms/frame | 1500ms |

Para medir: observe o log de progresso durante a renderização — frames lentos aparecem como atrasos no counter.

---

## 5. Otimizações de Componentes React

### Memoização
```tsx
import { useMemo } from 'react';

// Para computações pesadas (ex: gerar pontos de um gráfico)
const chartPoints = useMemo(() => {
  return data.map((val, i) => ({ x: (i / data.length) * width, y: val }));
}, []); // array vazio = calculado uma vez

// Para componentes que não mudam entre frames (backgrounds estáticos)
const StaticBackground = React.memo(() => (
  <div style={{ background: '#0a0a0f', position: 'absolute', inset: 0 }} />
));
```

### Evitar Recálculos por Frame
```tsx
// ERRADO: recalcula a cada frame
const colors = Array.from({ length: 100 }, (_, i) => `hsl(${i * 3.6}, 70%, 50%)`);

// CORRETO: calcula uma vez fora do componente
const COLORS = Array.from({ length: 100 }, (_, i) => `hsl(${i * 3.6}, 70%, 50%)`);
```

---

## 6. Three.js Performance

```tsx
// Geometrias compartilhadas entre instâncias
const sharedGeometry = useMemo(() => new THREE.SphereGeometry(1, 32, 32), []);
const sharedMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: '#00f0ff' }), []);

// InstancedMesh para muitos objetos idênticos (muito mais eficiente)
const instancedMesh = new THREE.InstancedMesh(geometry, material, COUNT);
for (let i = 0; i < COUNT; i++) {
  const matrix = new THREE.Matrix4();
  matrix.setPosition(x, y, z);
  instancedMesh.setMatrixAt(i, matrix);
}

// Desativar recursos desnecessários
renderer.shadowMap.enabled = false; // sombras são caras
renderer.setPixelRatio(1);          // pixel ratio 1 = determinístico + rápido
```

---

## 7. Workflow de Preview Antes de Renderizar

```powershell
# 1. Verificar primeiros 3s (frames 0–180)
npx remotion render MinhaComp renders/preview_start.mp4 --scale=0.5 --frames=0-180

# 2. Verificar transição entre cenas (ex: frame 150–210)
npx remotion render MinhaComp renders/preview_transition.mp4 --scale=0.5 --frames=150-210

# 3. Verificar cena final
npx remotion render MinhaComp renders/preview_end.mp4 --scale=0.5 --frames=800-900

# 4. Apenas quando satisfeito: renderizar full resolution
node scripts/render-video.js MinhaComp video_final.mp4
```

---

## 8. Diagnóstico de Renderização Lenta

```powershell
# Se a renderização travar ou for muito lenta:

# 1. Verificar uso de CPU/RAM durante o render
# (abrir Task Manager paralelamente)

# 2. Testar com concorrência 1 para isolar problema
npx remotion render MinhaComp renders/test.mp4 --concurrency=1 --frames=0-30

# 3. Verificar se o problema é em um frame específico
# (o render vai travar ou demorar muito no frame problemático)

# 4. Comum em Three.js: forçar contexto perdido e novo renderer
# Adicionar no cleanup: renderer.forceContextLoss()
```

---

## 9. Checklist de Performance

- [ ] Composições 16:9 HD: `--concurrency=7` OK
- [ ] Composições com Three.js: `--concurrency=2` para segurança
- [ ] Geometrias/materiais Three.js com `dispose()` no cleanup
- [ ] Computações pesadas fora do componente ou em `useMemo([], [])`
- [ ] Nenhum `Math.random()` direto — usar `createPRNG(seed)` (cria seed-consistent values)
- [ ] Preview em `--scale=0.25` antes de renderizar full HD
- [ ] `npm run typecheck` sem erros antes de qualquer renderização

