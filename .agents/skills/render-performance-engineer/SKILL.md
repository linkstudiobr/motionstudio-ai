---
name: render-performance-engineer
description: Otimização do pipeline de renderização, flags Chromium headless, aceleração WebGL ANGLE, processamento de codecs FFmpeg e validação técnica em alta performance para o MotionStudio AI.
---

# Skill: Video Render & Performance Engineer

Esta skill governa o pipeline de renderização, parâmetros de hardware, codificação de codecs e otimização de exportação no **MotionStudio AI**.

---

## 1. Padrões de Renderização do Estúdio

- **Motor de Renderização**: Remotion CLI 4.0+ acoplado a Chromium Headless.
- **Aceleração Gráfica**: Flag mandatória `--gl=angle` em sistemas Windows para aceleração Direct3D 11/OpenGL sem artefatos em Three.js e WebGL.
- **Taxa de Quadros**: 60.00 FPS mandatório para todas as peças comerciais.
- **Qualidade de Imagem**: JPEG 90% para frames intermediários em `remotion.config.ts`, balanceando fidelidade visual máxima e velocidade de renderização.

---

## 2. Isolamento de Pastas por Projeto

Conforme `AGENTS.md` v2.4, nenhum arquivo renderizado pode ser jogado solto na raiz de `renders/`. Todo projeto é salvo em sua pasta isolada:

```powershell
node scripts/render-video.js NomeDaComposicao nome_do_arquivo.mp4
# Salva em: renders/NomeDaComposicao/nome_do_arquivo.mp4
# Pré-visualizações em: renders/NomeDaComposicao/previews/
```

---

## 3. Gestão de Memória e Three.js Disposal

Durante renderizações longas com Three.js (ex: composições de 60s ou 120s a 60 FPS = mais de 7.000 frames), instâncias de materiais e geometrias não descartadas podem causar estouro de memória (OOM):

```ts
useEffect(() => {
  return () => {
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
}, []);
```

---

## 4. Validação Técnica com FFprobe

O script `scripts/validate-video.js` é executado automaticamente ao término de cada renderização para garantir:
1. Resolução exata sem downscaling acidental;
2. Frame rate real contínuo a 60.00 fps;
3. Integridade do stream de áudio estéreo AAC a 48.000 Hz;
4. Bitrate equilibrado (3.500 a 6.000 kbps para Reels).

