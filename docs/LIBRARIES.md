# Registro de Bibliotecas e Licenciamento

Este documento lista todas as tecnologias adotadas no **MotionStudio AI**, suas versões, licenças e orientações para uso comercial.

---

## 1. Tecnologias Centrais

| Biblioteca | Versão | Licença | Finalidade | Justificativa |
|---|---|---|---|---|
| **Remotion** | `^4.0.220` | Remotion License / Company License | Motor central de vídeo, controle de frames e composição React | Padrão da indústria para programmatic video; renderização paralela com Chromium. |
| **GSAP (GreenSock)** | `^3.12.5` | Standard 'No-Charge' GreenSock License / Club GreenSock (Business) | Timelines complexas, tipografia cinética e interpolação | Melhor motor de animação web do mercado para precisão visual e curvas de aceleração. |
| **Three.js** | `^0.160.0` | MIT License | Renderização tridimensional, iluminação, partículas e WebGL | Padrão aberto e leve para 3D em browsers sem dependências pesadas. |
| **FFmpeg & FFprobe** | `9.0.2+` | LGPL / GPL | Processamento, codecs (H.264, AAC) e validação técnica | Ferramenta universal mais confiável para muxing de vídeo e extração de metadados. |
| **React & React-DOM** | `^19.0.0` | MIT License | Camada declarativa de componentes de UI | Ecossistema moderno e componentização reutilizável. |
| **TypeScript** | `^5.4.5` | Apache 2.0 | Tipagem estática e segurança de contratos de props | Prevenção de erros em tempo de compilação. |

---

## 2. Orientações sobre Licenciamento Comercial

### Remotion
- Para indivíduos e pequenas empresas com até 3 colaboradores ou empresas que utilizam Remotion para fins internos / não comerciais, a licença é gratuita sob a Remotion License.
- Empresas que utilizem Remotion comercialmente acima desses critérios devem adquirir uma **Remotion Company License** oficial (consulte https://www.remotion.dev/license).

### GSAP (GreenSock)
- O GSAP é gratuito para a vasta maioria dos casos sob a Standard 'No-Charge' License.
- Caso o produto final seja vendido como uma ferramenta comercial onde múltiplos clientes pagam diretamente para acessar recursos do GreenSock, pode ser necessária a licença comercial **Club GreenSock Business** (consulte https://gsap.com/pricing/).

### Three.js
- Totalmente aberto sob a licença **MIT**, livre para qualquer finalidade comercial e privada sem restrições.

### FFmpeg
- Distribuído sob **LGPL v2.1+** (ou GPL dependendo dos filtros compilados). Como o MotionStudio AI invoca o FFmpeg como binário CLI externo em subprocesso (sem linkagem estática proprietária), o uso comercial é plenamente compatível com o ecossistema.

---

## 3. Bibliotecas Complementares Instaladas (v2.0)

| Biblioteca | Versão | Licença | Finalidade |
|---|---|---|---|
| **lucide-react** | `latest` | ISC License | Ícones SVG profissionais. SUBSTITUI emojis. Use: `import { Shield } from 'lucide-react'` |
| **@remotion/motion-blur** | `latest` | Remotion License | Motion blur cinemático. Exports: `CameraMotionBlur`, `HtmlInCanvasMotionBlur`, `Trail` |
| **@fontsource/plus-jakarta-sans** | `latest` | OFL-1.1 | Tipografia principal do estúdio — geométrica moderna |
| **@fontsource/inter** | `latest` | OFL-1.1 | Tipografia para dados e contadores — tabular nums |

### Como Usar

```tsx
// lucide-react (ícones SVG)
import { Shield, Wifi, Lock, Globe } from 'lucide-react';
<Shield size={54} strokeWidth={1.5} color="#00f0ff" />

// @remotion/motion-blur
import { CameraMotionBlur } from '@remotion/motion-blur';
<CameraMotionBlur shutterAngle={180} samples={10}>
  {/* conteúdo em movimento */}
</CameraMotionBlur>

// Fontes (importar no arquivo de composição)
import '@fontsource/plus-jakarta-sans/900.css';
import '@fontsource/inter/700.css';
// Usar: fontFamily: "'Plus Jakarta Sans', sans-serif"
```

---

## 4. Avaliação de Bibliotecas Opcionais

### Theatre.js
- **Status**: Não instalada.
- **Avaliação**: Útil para keyframes visuais em editor. Por ora, o controle por `frame/fps` + GSAP cobre todas as necessidades com menor overhead.

### Motion for React (antigo Framer Motion)
- **Status**: Não instalada.
- **Avaliação**: Remotion + GSAP cobrem 100% com renderização determinística garantida. Framer Motion usa RAF e não é determinístico por padrão.

### D3.js
- **Status**: Não instalada.
- **Avaliação**: Para visualizações de dados complexas (mapas, treemaps, force graphs), D3 seria a adição mais valiosa. Instalar quando um projeto de infográfico complexo exigir.

### Phosphor Icons
- **Status**: Não instalada.
- **Avaliação**: Lucide-react já cobre >1000 ícones com alta qualidade. Instalar Phosphor apenas se um projeto exigir ícones específicos não disponíveis no Lucide.

### Anime.js
- **Status**: Não instalada.
- **Avaliação**: O GSAP já executa com perfeição todas as animações SVG e tipográficas.

