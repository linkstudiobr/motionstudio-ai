---
name: fable-audiovisual-symphony
description: Síntese de sinfonias audiovisuais em código. Cria trilhas musicais procedurais (acordes, arpejos, percussão, sintetizadores) e mapeia cada nota e frequência 1:1 para visualizadores sonoros, partituras cinéticas, espectrogramas e partículas reativas.
---

# Skill: Fable Audiovisual Symphony

Inspirada no clássico do Fable 5.5 *"A four-movement symphony with every note visualized"* (por @imjustnewatai) e vídeos de ritmo cinético (*"Claude hits the beat"*), esta skill governa a **composição musical programática e a sincronização visual milimétrica** onde cada som existe simultaneamente como onda acústica e elemento visual renderizado.

---

## 1. Princípios de Arquitetura Audiovisual

1. **Determinismo Frame a Frame**:
   - Para um framerate de $60\text{ FPS}$, cada quadro corresponde a exatamente $\Delta t = \frac{1}{60} \approx 0.01667\text{ s}$.
   - O tempo musical atual no frame $f$ é dado por:
     $$t = \frac{f}{60}$$
   - Notas, bumbo, caixa e arpeggios são triggados em timestamps determinísticos $t_{\text{hit}}$, garantindo que o visual coincida com o áudio no milissegundo exato.

2. **Acoplamento Auditivo-Visual 1:1**:
   - Cada nota possui 5 atributos físicos renderizados:
     - **Pitch (Frequência $Hz$ / Tom)** $\rightarrow$ Posição no eixo Y ou raio radial.
     - **Velocity (Intensidade/Volume $0..1$)** $\rightarrow$ Tamanho do burst de partículas e espessura do traço.
     - **Duração (Sustain)** $\rightarrow$ Comprimento do rastro da nota (piano roll ribbon).
     - **Timbre / Instrumento** $\rightarrow$ Matiz de cor (Violinos = Dourado/Âmbar, Baixo = Roxo/Ciano, Pianos = Branco pérola, Sintetizador = Verde esmeralda).
     - **Envelope ADSR (Attack, Decay, Sustain, Release)** $\rightarrow$ Curva de escala e brilho luminoso da partícula emissora.

---

## 2. Motor de Síntese Musical Procedural

O estúdio suporta geração procedural de áudio tanto via **Web Audio API** (renderização offline para WAV/MP3) quanto por matrizes matemáticas senoidais acopladas:

```typescript
// Exemplo de sintetizador aditivo determinístico por frame
export interface NoteEvent {
  pitch: number;      // Frequência em Hz (ex: 440 = A4)
  startFrame: number; // Frame de início
  durationFrames: number;
  velocity: number;   // 0 a 1
  instrument: 'piano' | 'synth' | 'bass' | 'percussion';
}

export function evaluateActiveNotes(notes: NoteEvent[], currentFrame: number) {
  return notes.filter(n => currentFrame >= n.startFrame && currentFrame < n.startFrame + n.durationFrames);
}
```

---

## 3. Tipos de Visualizadores Reativos Disponíveis

1. **Piano Roll Cósmico (Note Stream)**:
   - As notas se deslocam da direita para a esquerda ou caem em perspectiva 3D (estilo Synthesia estelar).
   - Ao colidirem com a linha de gatilho ($X = \text{trigger}$), emitem ondas de choque circulares e faíscas incandescentes.

2. **Espectrograma Harmônico Circular**:
   - 128 bandas de frequência dispostas em anel circular com glow de difração.
   - Deformação radial baseada na energia de graves e agudos.

3. **Partículas Quânticas de Ressonância**:
   - Emitters de partículas que orbitam centros de massa harmônicos, reagindo à amplitude com repulsão eletrostática instantânea e relaxamento amortecido (`damping = 0.85`).

4. **Curvas de Lissajous e Osciloscópio**:
   - Representação direta dos osciladores $X = \sin(a \cdot t + \delta)$, $Y = \sin(b \cdot t)$ desenhados com SVG fluído ou WebGL lines.

---

## 4. Estrutura de Movimentos de uma Sinfonia Completa

Ao criar uma peça musical longa no estilo Fable 5.5, estruture em 4 movimentos clássicos:

1. **Movimento I — Allegro Maestoso (Introdução & Tema)**:
   - Tom menor épico, arpeggios rápidos em piano e introdução dos eixos visuais principais.
2. **Movimento II — Adagio Contemplativo (Exploração Harmônica)**:
   - Ritmo desacelerado, transição para cores frias e azuis profundos, notas sustentadas e partículas em levitação lenta.
3. **Movimento III — Scherzo / Presto (Interação Polifônica)**:
   - Polirritmia acelerada, múltiplos instrumentos colidindo e gerando formas geométricas complexas.
4. **Movimento IV — Grand Finale (Clímax Audiovisual)**:
   - Todos os temas sobrepostos, acordes maciços, explosões de luz volumétrica e desaceleração gradual até o silêncio.

