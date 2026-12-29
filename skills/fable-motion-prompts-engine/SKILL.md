---
name: fable-motion-prompts-engine
description: Motor de interpretação e expansão de prompts de alta abstração (estilo Claude Fable 5.5). Converte briefs de uma única linha em vídeos completos com física, 3D, música sintetizada e gráficos cinéticos a 60 FPS.
---

# Skill: Fable Motion Prompts Engine

Inspirada no repertório viral do repositório **awesome-fable5-5-videos**, esta skill habilita o agente a receber prompts de alta concisão e ambição criativa (e.g. *"whats the biggest opportunity in humanity, no words allowed"*, *"A four-movement symphony with every note visualized"*, *"Extremely complicated 3d rube goldberg machine"*) e transformá-los autonomamente em produções audiovisuais cinematográficas completas em código.

---

## 1. Princípios Fundamentais do Padrão "Fable 5.5"

No ecossistema Fable 5.5, a IA não pede clarificações infinitas para prompts poéticos ou ousados; ela assume a **direção de arte completa**:
1. **Decodificação de Conceito & Metáfora Visual**: Traduz ideias abstratas em sistemas visuais concretos (e.g., "oportunidade da humanidade sem palavras" $\rightarrow$ jornada cósmica de uma única faísca de consciência, células se dividindo em SVG, ferramentas ancestrais fundindo-se em circuitos quânticos e Dyson spheres).
2. **Síntese Algorítmica Total**: Visual, narrativa e trilha sonora/efeitos são gerados deterministicamente por código (TypeScript, Three.js, Canvas, SVG, Web Audio API).
3. **Resolução e Framerate de Cinema**: Sempre 60.00 FPS em 1080p Full HD (1920x1080 ou 1080x1920), com temporalidade milimétrica calculada em frames.
4. **Zero Placeholder**: Nunca use placeholders estáticos. Cada curva, partícula, acorde e elemento tipográfico é renderizado com física real ou interpolações senoidais amortecidas.

---

## 2. As 5 Categorias Mapeadas do Repositório Fable 5.5

| Categoria Fable | Gênero Visual | Skill Especializada Ativada | Runtime Principal |
|---|---|---|---|
| **Motion Graphics & Illusions** | Simulações cinéticas, ilusões de ótica, transformações geométricas, tipografia fluida | `fable-audiovisual-symphony` / `hyper-dynamic-motion` | HyperFrames ou Remotion |
| **Audiovisual Symphonies** | Sinfonias completas em código, visualizador de cada nota, partículas reativas | `fable-audiovisual-symphony` | Remotion (Web Audio + Canvas) |
| **3D Scenes & Physics** | Órbitas planetárias, buracos negros, Rube Goldberg, arquitetura procedural (Versalhes, Coliseu) | `fable-procedural-3d-scenes` | Remotion (Three.js + Shaders) |
| **Scientific & History Explainers** | Glicólise química, lançamentos de foguetes, provas matemáticas em 3D, speedrun de história | `fable-scientific-explainer` | Remotion (Animated SVG + Canvas) |
| **Launch Films & Product Ads** | Trailers de lançamento SaaS, snaps de dispositivos, estética tech dark-mode, neon | `fable-launch-films` | HyperFrames ou Remotion |
| **Games & Interactive Simulators** | Recreações arcade 1:1 (Dig Dug, etc.), fluidos, autômatos celulares | `fable-interactive-games` | Remotion / Canvas 2D |

---

## 3. Matriz de Expansão de Prompts de Uma Linha

Quando o usuário fornecer um prompt minimalista no estilo Fable 5.5, siga este protocolo automático:

```mermaid
flowchart TD
    A["Prompt Curto de Uma Linha (Fable Style)"] --> B{"Classificar Intenção Primária"}
    B -->|"Música + Visualização"| C["fable-audiovisual-symphony"]
    B -->|"Espaço / 3D / Física"| D["fable-procedural-3d-scenes"]
    B -->|"Ciência / História / Prova"| E["fable-scientific-explainer"]
    B -->|"Produto / Marca / SaaS"| F["fable-launch-films"]
    B -->|"Arcade / Interativo / Jogo"| G["fable-interactive-games"]
    
    C --> H["Decupagem em Atos Temporais (60 FPS)"]
    D --> H
    E --> H
    F --> H
    G --> H
    
    H --> I["Geração de Código Determinístico (Three.js / SVG / GSAP)"]
    I --> J["Portão de Qualidade Pré-Render (audit-motion / hyperframes check)"]
    J --> K["Renderização MP4 a 60 FPS"]
```

### Exemplos Canônicos de Expansão:

#### Exemplo A: *"make a motion design for vizzbees"*
- **Análise**: Marca tech com identidade visual arrojada.
- **Expansão Autônoma**: 
  - Paleta: Preto profundo `#090A0F`, Dourado elétrico `#FCD34D`, Âmbar neon `#F59E0B`.
  - Cenas:
    1. Grid de colmeia isométrica pulsando com dados.
    2. Logo morphing de partículas hexagonais em voo sincronizado.
    3. Tipografia cinética de impacto com tracking dinâmico e glow Bloom.
    4. Sfx de transição com sub-bass drops e clicks mecânicos.

#### Exemplo B: *"whats the biggest opportunity in humanity, no words allowed"*
- **Análise**: Narrativa puramente visual, sem texto, profunda e poética.
- **Expansão Autônoma**:
  - Estilo: Pintura de luz procedural em Canvas + iluminação volumétrica Three.js.
  - Cenas:
    1. Fagulha de fogo primordial no escuro infinito (nascimento da curiosidade).
    2. Traço de pintura rupestre conectando-se a constelações astronômicas.
    3. Mãos humanas entrelaçadas compartilhando conhecimento luminoso.
    4. Esfera de Dyson viva orbitando uma estrela alimentando planetas harmoniosos.

---

## 4. Checklist de Entrega Fable 5.5
- [ ] Taxa de quadros cravada em 60.00 FPS.
- [ ] Trilha sonora ou ambientação sonora procedural perfeitamente acoplada aos eventos visuais.
- [ ] Zero dependência de bibliotecas pesadas de assets externos; todos os visuais são sintetizados por código vetorial ou 3D.
- [ ] Validação pós-render através de `validate-video.js` e geração de preview frames.

