---
name: hybrid-2d3d-motion
description: Motor profissional de animação 2.5D combinando personagens 2D expressivos com cenários 3D estilizados, profundidade em planos Z, parallax cinematográfico, cel shading, luz solar quente volumétrica e textura de papel no Remotion.
---

# Skill: Hybrid 2D/3D Motion (2.5D Animation Engine)

Esta skill implementa o pipeline de animação 2.5D no **MotionStudio AI**, fundindo o apelo de personagens 2D ilustrados com a profundidade espacial de ambientes tridimensionais, iluminação volumétrica e movimentos de câmera cinematográficos, em conformidade com a referência `referencia video 2d e 3d.mp4`.

---

## 1. Princípios Estéticos e Técnicos da Referência

A estética 2.5D fundamenta-se nos seguintes pilares visuais:
- **Personagens 2D Ilustrados**: Personagens desenhados com contornos escuros sólidos (`strokeWidth: 4-6px`), articulação anatômica completa (ombros, braços, antebraços, punhos e mãos com dedos individuais), expressões faciais ricas e sombreamento cel shading.
- **Cenários 3D / 2.5D em Planos Z**: Camadas organizadas no eixo Z (Background, Midground, Foreground) reagindo dinamicamente à movimentação da câmera através de parallax determinístico.
- **Luz Solar Quente (Warm Sunlight Shaft)**: Feixe de luz volumétrico diagonal incidindo de janelas superiores com partículas de poeira suspensas (*dust motes*) flutuando suavemente.
- **Textura de Papel e Livro Ilustrado (Paper Texture Overlay)**: Granulação orgânica sutil (`feTurbulence`) que remove a frieza digital e confere aspecto tátil editorial.
- **Legendas Cinéticas de Alto Contraste**: Tipografia em caixa alta, preenchimento branco puro com contorno preto espesso (`paintOrder: stroke fill`), animadas com presets elásticos (`textPop`, `captionSlide`).

---

## 2. Componentes Reutilizáveis (`src/components/hybrid2d3d/`)

| Componente | Função |
|---|---|
| `Scene` | Contêiner raiz da cena 2.5D com textura de papel, vinheta e rigs integrados |
| `CameraRig` | Câmera em perspectiva ou ortográfica com pan, tilt, zoom, push-in, pull-out, DoF e shake |
| `ParallaxLayer` | Camada de profundidade Z com cálculo automático de parallax e desfoque focal |
| `Character2D` | Rig completo de personagem 2D anatômico (tronco, cabeça, braços íntegros, mãos, props) |
| `CharacterPart` | Segmento ou membro corporal articulado com ponto de ancoragem e rotação |
| `CharacterExpression` | Sistema facial com 8 tipos de olhos, 7 tipos de boca, sobrancelhas e gota de suor |
| `StylizedObject3D` | Objetos do cenário (`desk`, `chair`, `paper`, `plant`, `closet`, `door`, `phone`) |
| `LightRig` | Feixe solar volumétrico, luz ambiente quente, sombras e partículas de poeira |
| `AnimatedCaption` | Legenda cinética em destaque com pop elástico, slide ou revelação em máscara |
| `AudioTrack` | Faixa de áudio contínua com curvas de volume, fade-in e fade-out |
| `SoundEffect` | Disparador de efeitos sonoros (SFX) foley alinhados a frames exatos |
| `MotionPreset` | Wrapper que aplica qualquer um dos 13 presets de movimento a seus filhos |
| `TimelineController` | Orquestrador de pistas (*cues*) e marcações temporais para sincronização |

---

## 3. Propriedades Aceitas por Camada (`ParallaxLayerProps`)

Cada `ParallaxLayer` aceita formalmente todas as propriedades abaixo:
- `x`: Deslocamento horizontal em pixels
- `y`: Deslocamento vertical em pixels
- `z`: Profundidade no eixo Z (positivo = fundo; zero = foco; negativo = primeiro plano)
- `scale`: Escala uniforme ou vetor `[scaleX, scaleY]`
- `rotation`: Rotação angular em graus ou vetor 3D `[rotX, rotY, rotZ]`
- `opacity`: Nível de opacidade entre 0 e 1
- `anchor`: Ponto pivô (`'center'`, `'top-left'`, `'bottom-center'`, ou coordenadas normalizadas `[x, y]`)
- `blur`: Desfoque gaussiano em pixels
- `shadow`: Objeto de sombra `{ color, blur, offsetX, offsetY, opacity }`
- `visible`: Booleano determinando visibilidade
- `keyframes`: Interpolações temporais por frame para qualquer propriedade
- `easing`: Curva de transição (`easeOutCubic`, `easeInOutQuad`, `springBouncy`, etc.)

---

## 4. Os 13 Presets de Movimento Implementados

1. **`cinematicPushIn`**: Avanço suave de câmera no eixo Z com enquadramento focado no personagem.
2. **`cinematicPullOut`**: Recuo suave revelando o ambiente completo do cenário.
3. **`parallaxReveal`**: Revelação de camadas com velocidades diferenciais de parallax e desfoque progressivo.
4. **`storybookCamera`**: Movimento flutuante orgânico contínuo estilo documentário ilustrado.
5. **`textPop`**: Entrada cinética elástica com overshoot (impacto cômico e comercial).
6. **`captionSlide`**: Deslize vertical/horizontal suave com frenagem cúbica.
7. **`maskReveal`**: Revelação via máscara vetorial circular expansiva.
8. **`subtleShake`**: Tremor de câmera para impacto narrativo ou tensão emocional.
9. **`blurTransition`**: Transição de foco óptico (*rack focus*) entre primeiro e segundo plano.
10. **`lowerThird`**: Entrada e saída elegante de tarja informativa com barra de destaque.
11. **`characterBlink`**: Ciclo procedural de piscar de olhos automático a cada 80-90 frames.
12. **`headTurn`**: Movimento sutil da cabeça com deslocamento de feições faciais.
13. **`eyeMovement`**: Direcionamento dinâmico do olhar (leitura de papel, foco no celular ou olhar para câmera).

---

## 5. Integração com Remotion Agent Skills

O motor utiliza como base as bibliotecas oficiais:
- [Remotion Dev Skills](https://github.com/remotion-dev/skills)
- [Documentação Oficial de Agent Skills Remotion](https://www.remotion.dev/docs/ai/skills)
- [Three.js Documentation](https://threejs.org/docs/)
- [GSAP Timeline Documentation](https://gsap.com/docs/v3/GSAP/Timeline/)

Skills públicas recomendadas para uso em conjunto:
- `/remotion-best-practices`: Estrutura padrão de componentes Remotion determinísticos.
- `/remotion-create`: Inicialização de novas composições no arquivo `Root.tsx`.
- `/remotion-markup`: Melhores práticas de tipografia, cores e SVG.
- `/remotion-studio`: Pré-visualização interativa frame a frame.
- `/remotion-render`: Exportação determinística H.264 acelerada por GPU.
- `/remotion-interactivity`: Gestão de parâmetros dinâmicos via props.

---

## 6. Exemplo de Composição Canônica

```tsx
import { Scene, ParallaxLayer, Character2D, StylizedObject3D, AnimatedCaption } from '../components/hybrid2d3d';

export const MyHybridScene = () => (
  <Scene camera={{ type: 'perspective', fov: 50, zoom: 1.15 }} light={{ warmSunlight: true }}>
    <ParallaxLayer z={300}>
      <StylizedObject3D type="closet" x={240} y={1050} />
      <StylizedObject3D type="door" x={860} y={1020} />
    </ParallaxLayer>

    <ParallaxLayer z={0}>
      <Character2D x={540} y={1180} bodyType="sitting" />
      <StylizedObject3D type="desk" x={540} y={1480} />
      <StylizedObject3D type="paper" x={420} y={1410} />
    </ParallaxLayer>

    <AnimatedCaption text="EM UM DIA SÓ" preset="textPop" startFrame={15} durationInFrames={45} />
  </Scene>
);
```

