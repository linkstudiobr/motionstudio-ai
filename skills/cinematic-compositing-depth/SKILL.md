---
name: cinematic-compositing-depth
description: Composição cinematográfica, profundidade espacial, parallax multicamadas, iluminação volumétrica e materiais refinados para o MotionStudio AI. Cria ambientes ricos e tridimensionais sem depender de loops genéricos.
---

# Skill: Cinematic Compositing & Depth

Esta skill governa a atmosfera visual, iluminação, profundidade e dimensionalidade espacial de todos os vídeos produzidos no **MotionStudio AI**.

---

## 1. O Princípio da Iluminação Física e Materiais

Elementos de vídeo não devem parecer colagens bidimensionais recortadas sobre um fundo escuro. Eles devem existir dentro de um **ambiente volumétrico** com iluminação consistente:

- **Fonte de Luz Global**: Se a luz principal vem de cima e da esquerda, todos os chanfros metálicos, sombras projetadas e reflexos especulares devem obedecer a essa orientação.
- **Sombras Projetadas com Multi-Stop**:
  ```css
  /* Sombra cinematográfica com camadas de dispersão suave */
  box-shadow:
    0 10px 25px rgba(0, 0, 0, 0.5),
    0 35px 70px rgba(0, 0, 0, 0.8),
    0 0 50px rgba(212, 175, 55, 0.25);
  ```

---

## 2. Parallax Multicamadas Determinístico

O olho humano percebe profundidade instantaneamente através da diferença de velocidade entre planos:

```tsx
// Camada 1 (Profundidade / Fundo): Move-se a 25% da velocidade da câmera
const bgOffsetY = (frame / fps) * -10;

// Camada 2 (Objeto Herói / Celular / Card): Move-se a 100% da velocidade
const heroOffsetY = (frame / fps) * -40;

// Camada 3 (Foreground / Partículas e Reflexos de Lente): Move-se a 160%
const fgOffsetY = (frame / fps) * -65;
```

---

## 3. Composição 2D/3D Híbrida

Aproveite o Three.js instalado (`TechCore3D`, `PuffyShapes3D`) ou CSS 3D Transforms (`transformStyle: 'preserve-3d'`, `perspective: 1200px`) para dar volume aos mockups:

- **Rotações Suaves**: Pequena inclinação em `rotateY(6deg)` e `rotateX(4deg)` cria volume tridimensional imediato sem deformar a leitura.
- **Shimmer / Reflexo Especular**: Uma faixa de luz percorrendo a moldura chanfrada de ouro ou titânio a cada 3 segundos eleva o acabamento para o nível de agência de publicidade.

---

## 4. Checklist de Composição Cinematográfica

- [ ] A iluminação do mockup coincide com a iluminação do fundo?
- [ ] O fundo possui gradientes radiais volumétricos em vez de cor sólida pura?
- [ ] Existe separação visual nítida entre o primeiro plano e o fundo?
- [ ] Partículas flutuantes adicionam vida sem obscurecer os textos essenciais?

