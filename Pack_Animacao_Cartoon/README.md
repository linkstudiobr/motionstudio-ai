# Animação Estilosa — assets de personagens

**Baixou o pack?** Comece por [INICIAR_AQUI.md](INICIAR_AQUI.md). As orientações para o agente, animação fluida, câmeras seguras, planejamento e revisão estão em [instrucoes_de_animacao/README.md](instrucoes_de_animacao/README.md). O projeto inclui todos os assets e o histórico; o guia novo foi adaptado aos modelos Pixal e aos cenários atuais.

**Atualização de 06/11/2026:** [Estúdio V3 cartoon](http://localhost:5178/v3.html) e [Estúdio de Cenários](http://localhost:5178/cenarios.html). O V3 usa os cinco modelos Pixal aprovados, com texturas originais, contorno ajustável, sombras duras e retícula. O novo estúdio tem 61 peças, seis ambientes e três céus. Inicie por `INICIAR_ESTUDIO_V3.cmd` ou `INICIAR_ESTUDIO_CENARIOS.cmd`. O V3 anterior permanece em `versoes/v3_pixal_original/`. Guia dos cenários: `assets/cenarios/README.md`; registro desta etapa: `processo_de_criacao/Cartoon_e_Cenarios/RELATORIO.md`.

Personagens 3D com cara de 2D: **cel shader de 2 tons com sombra colorida**, **luz de borda quente**,
**contorno de tinta** e **rosto 2D trocável** (expressões + fala) — todos no **mesmo rig universal**,
então qualquer animação funciona em qualquer personagem.

Duas versões do elenco, lado a lado:

| | V1 — procedural (sem IA 3D) | V2 — Trellis 2 (IA 3D no ComfyUI) |
|---|---|---|
| Malha | modelada 100% em código (`src/characters/*.js`) | gerada pelo Trellis 2 a partir de imagens em T-pose |
| Textura | pintada em código (canvas) | textura do Trellis (base color) |
| Rig, shader, contorno, rosto, animações | **iguais** | **iguais** |

## Rodar o estúdio (preview)

```bash
npm start
```

Abra http://localhost:5178 — escolha a versão (V1 / V2 / V1×V2), o personagem, a animação,
as expressões, a luz da cena e o cenário. Botões de exportar GLB e salvar print na pasta de processo.

**Revisão de qualidade (05/11/2026):** a V2 agora abre com cores limpas por vértice, mãos reconstruídas
com dedos articulados, calças separadas para a Lua, colarinho/pescoço do Beto refeitos e óculos 3D na Cida.
Cada personagem usa medidas anatômicas próprias e pesos suavizados pela topologia da malha.
São **43 ossos na V2 revisada** (23 do corpo + 20 juntas dos dedos); a V1 permanece com 23.
Os novos GLBs ficam em `assets/v2_trellis/export_revisado/`.

O original está preservado em http://localhost:5178/versoes/v2_trellis_original/.
O ensaio reproduzível fica em http://localhost:5178/revisao.html?fase=depois.
Comparações, relatórios e decisões: [processo de revisão](processo_de_criacao/V2_revisao_qualidade/README.md).

A V1 congelada também roda sozinha em http://localhost:5178/versoes/v1_procedural/

## Elenco

| Personagem | Quem é |
|---|---|
| **Rafa** | viajante tranquilo, jaqueta de camurça, bigode, cabelo cacheado |
| **Lua** | artista, capa de chuva amarela, chanel com franja |
| **Beto** | funcionário de escritório, baixinho e redondo, sempre emburrado |
| **Dona Cida** | avó doce, coque prateado, óculos redondos, cardigã lilás |
| **Kai** | adolescente alto, gorro vinho, sobretudo preto, fones no pescoço |

## Rig universal (23 ossos, iguais em todos)

```
Root → Hips → Spine → Chest → Neck → Head → HeadTop
                       Chest → Shoulder_L/R → UpperArm → LowerArm → Hand
               Hips → UpperLeg_L/R → LowerLeg → Foot → Toe
```
- Repouso em **T-pose**, olhando para **+Z**, esquerda do personagem = **+X**.
- Todas as rotações de repouso são **identidade** → os clipes (rotações) servem para qualquer proporção.
- A posição do quadril nos clipes é escalada pelo tamanho da perna de cada personagem.

## Pack de animações (18 clipes, 30 fps)

`idle` parado · `walk` andar · `run` correr · `wave` acenar · `talk` conversar (gestos + fala) ·
`jump` pular · `cheer` comemorar · `sad` triste · `think` pensar (mão no queixo) · `point` apontar ·
`dance` dançar · `nod_yes` sim · `shake_no` não · `sit` sentado (com banquinho) ·
`look_around` olhar em volta · `surprised` susto · `angry` bravo · `shrug` dar de ombros

Cada clipe já traz a trilha de expressão do rosto (ex.: `cheer` → olhos felizes + gargalhada).
Definições em `src/anim/clips.js` (poses em graus, convenções documentadas no topo do arquivo).

## Rosto (expressões)

Atlas 4×4 desenhado em código por personagem (`src/core/face.js`):
- **Olhos (16):** neutral, blink, happy, sad, angry, surprised, sleepy, worried, wink, look_left, look_right, smug, shocked, love, dizzy, cry
- **Boca (16):** neutral, smile, grin, laugh, frown, flat, smirk, o, A, E, U, M, surprised, grit, wavy, tongue
- Piscar automático e boca de fala (`face.setTalking(true)`).

## Usar num código de animação

```js
import { buildCharacter } from './src/core/character.js';
import { buildAllClips } from './src/anim/clips.js';
import rafa from './src/characters/rafa.js';

const c = buildCharacter(rafa);                 // V1
// const c = await loadTrellisCharacter(defV2); // V2 (src/v2/trellis.js + src/characters/v2.js)
c.addClips(buildAllClips(c.rig, { armSpread: rafa.armSpread || 0 }));
scene.add(c.group);
c.play('walk');                                  // troca com crossfade
c.face.set({ eyes: 'happy', mouth: 'grin' });   // expressão manual
c.face.setTalking(true);                         // fala
// no loop: c.update(dt)
```
Luz da cena para todos de uma vez: `applyMood('Pôr do sol' | 'Dia claro' | 'Hora dourada' | 'Tempestade' | 'Noite')`.

## Pastas

```
src/core/        rig universal, geometria, cel shader + contorno, rosto, runtime
src/characters/  definições dos 5 personagens (V1) e v2.js (V2)
src/v2/          carregador Trellis: encaixe do rig, pesos, decal do rosto
src/anim/        pack de animações
src/preview/     estúdio (preview)
assets/
  concept/        concepts gerados no ComfyUI (Krea 2)
  backgrounds/    cenários pintados (Krea 2)
  v1_procedural/export/   GLB + atlas de rosto + JSON por personagem (V1)
  v2_trellis/     entradas T-pose, modelos do Trellis, export (V2)
tools/           scripts: geração no ComfyUI, limpeza de rosto, lote do Trellis
processo_de_criacao/   material para o vídeo (ver DIARIO_DO_PROCESSO.md)
versoes/v1_procedural/ cópia congelada da V1
```

## Pipeline da V2 (Trellis 2)

1. `python tools/comfy_gen.py tools/jobs_v2_tpose.json` — imagens em T-pose (Krea 2 Turbo).
2. `python tools/face_clean.py` — apaga os traços do rosto (coordenadas marcadas por personagem no script).
3. `python tools/trellis_run.py rafa=assets/v2_trellis/entrada/rafa_entrada_limpa.png ... --seed=33`
   → `assets/v2_trellis/modelos/<id>/<id>.glb` (o Rafa usa a seed 34).
4. No estúdio, `src/v2/trellis.js` encaminha as definições revisadas para `src/v2/refinedCharacter.js`:
   normaliza a malha, aplica as correções locais, separa os materiais por regiões 3D, usa o rig calibrado
   de `qualityProfiles.js`, condiciona os pesos e aplica cel shader, contorno e rosto animado.
   A projeção frontal antiga continua disponível no código preservado; ela não colore a revisão.
   Se regenerar um GLB, recalibre as proporções e as âncoras faciais antes de reutilizar os perfis existentes.

## Sobre os GLB exportados

V1 em `assets/v1_procedural/export/`, V2 revisada em `assets/v2_trellis/export_revisado/`.
Levam malha, esqueleto, os 18 clipes e o rosto na expressão neutra. A V2 revisada leva as cores limpas
por vértice e todas as juntas dos dedos, sem depender da projeção frontal.
As exportações antigas permanecem em `assets/v2_trellis/export/`. O **cel shader e o contorno
são aplicados em tempo real** (não existem no formato glTF) — em outra engine, use um toon shader +
contorno "inverted hull" ou pós-processo. As outras expressões estão no atlas PNG + JSON ao lado.
