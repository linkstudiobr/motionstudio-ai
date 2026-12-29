---
name: performance-and-render-optimization-auditor
description: Auditoria de performance de computação gráfica, otimização de renderizadores Remotion/HyperFrames, aceleração por GPU e gestão de memória.
---

# PERFORMANCE AND RENDER OPTIMIZATION AUDITOR

Auditor de performance, taxa de transferência de frames, eficiência computacional e pipeline de render no **Master Motion Design System**.

## 1. Escopo e Diretrizes de Auditoria

Esta skill governa a velocidade, estabilidade e uso de recursos do motor de renderização:
- **Aceleração por GPU e Backend Gráfico**:
  - Remotion: Flags de aceleração Chromium D3D11 / ANGLE devidamente configuradas (`--use-gl=angle`, `--use-angle=d3d11`).
  - HyperFrames: Parallel workers e hardware acceleration GPU ativos.
- **Prevenção de Gargalos e Memory Leaks**:
  - Descarte adequado de geometrias, texturas e materiais Three.js (`dispose()`).
  - Otimização de SVG vetorial complexo, evitando nós desnecessários e loops de redesenho custosos.
- **Validação de Tipagem e Sintaxe Estática Pré-Render**:
  - Execução obrigatória de `npm run typecheck` com zero erros antes de invocar o renderizador Chromium.
- **Rendimento de Exportação (Frames per Second de Render)**:
  - Garantia de que a renderização ocorra com throughput saudável sem crashes de memória ou timeout de processos headless.

## 2. Regras e Critérios de Reprovação
- Falha de TypeScript no bundle que impeça a compilação.
- Vazamento de contexto WebGL ou memória não desalocada em animações longas.
- Configuração de render em modo puramente de software CPU (SwiftShader) em máquinas com GPU disponível.

