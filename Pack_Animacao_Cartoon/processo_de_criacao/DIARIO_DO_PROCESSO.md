# Diário do processo — personagens "Animação Estilosa"

Roteiro do que foi feito, na ordem, com os arquivos de cada etapa (bom para mostrar no vídeo).

## Revisão posterior — 05/11/2026 (`V2_revisao_qualidade/`)

Os prints enviados mostraram manchas na mistura das texturas, dedos unidos, pernas da Lua conectadas
e articulações estimadas incorretamente. A revisão preserva a V2 anterior em `versoes/v2_trellis_original/`.

- Albedo limpo por regiões 3D e cores por vértice, sem sombras pintadas nem projeção de cabelo sobre a pele.
- Mãos reconstruídas com quatro dedos, polegar e duas juntas por dedo; gesto de apontar e palma do aceno ajustados.
- Duas pernas de calça novas para a Lua; pescoço/colarinho novos no Beto; aros e ponte dos óculos da Cida em 3D.
- Rig com pontos anatômicos individuais e continuidade dos pesos através das arestas da malha.
- Ensaios reprovados mantidos: o Beto chegava a esticar arestas mais de 40 vezes na virilha ao correr;
  medir os clipes foi essencial para achar o defeito que a pose parada escondia.
- Novos GLBs em `assets/v2_trellis/export_revisado/`, com cores portáveis, 43 juntas e os 18 clipes.
- Folhas antes/depois, animações, expressões, turnarounds e relatórios dentro de `V2_revisao_qualidade/`.
  O roteiro detalhado e os limites da técnica estão no `README.md` dessa pasta.

---

## 00 — Referências (`00_referencias/`)
3 imagens: road-trip ao pôr do sol (anos 70), cidade pintada em guache, motoboy na chuva com traço grosso.
O que tirei delas: **sombras coloridas (lilás/rosa), luz de borda laranja, formas simples, contorno de tinta, cenário pintado**.

## 01 — Concepts no ComfyUI (`01_concept_comfyui/`)
- Modelo: **Krea 2 Turbo** (8 passos, CFG 1), no ComfyUI local.
- 5 folhas de personagem (frente + 3/4) e 3 cenários pintados (estrada ao pôr do sol, cidadezinha, tempestade).
- Os prompts exatos estão em `prompts_usados.md`.
- Os concepts viraram a "bíblia" visual para modelar.

---

# V1 — procedural, SEM IA 3D (`V1_procedural_sem_IA_3D/`)

Tudo modelado **em código** (Three.js): formas por "loft" (anéis empilhados), tubos ao longo dos ossos,
cascas de esfera recortadas para cabelo, mãos com 4 dedos + polegar, sapatos, roupas com textura pintada em canvas.

### O sistema que vale para V1 e V2
1. **Rig universal** — 23 ossos, mesmos nomes, repouso em T-pose com rotação zero.
   Só os comprimentos mudam por personagem → toda animação serve em todos.
2. **Cel shader próprio** — 2 tons, sombra multiplicada por uma cor da cena (não cinza), luz de borda quente,
   "luz de rosto" na pele, faixa de brilho estilo anime no cabelo.
3. **Contorno "inverted hull"** — uma cópia da malha, inflada pela normal e com faces de trás → vira o traço.
4. **Rosto 2D** — olhos/sobrancelhas e boca desenhados em código num atlas 4×4 (16 + 16 células) e aplicados
   como um "decal" curvo na frente da cabeça. Troca instantânea, piscar automático, fala (A/E/O/U/M).
5. **Pack de 18 animações** — poses-chave em graus → spline suave → 30 fps. Cada clipe traz sua expressão.

### Etapas e arquivos
- `03_iteracoes/` — o antes/depois das correções (bom para mostrar que é um processo!):
  - **v1 → v2 do elenco**: o contorno saía **cinza** (peças com textura têm cor base branca e o traço misturava com ela).
    Correção: o traço usa a cor média da textura. Também a abertura da capa da Lua estava **serrilhada**
    (recorte por triângulo) → passei a gerar o casaco já aberto em arco.
  - `rostos_v1.png` — close dos 5 rostos.
- `02_expressoes/` — atlas de olhos e boca de cada um + folha de 12 expressões em 3D.
- `04_modelos_turnaround/` — frente, 3/4, perfil, 3/4 costas, costas.
  (Aqui achei a nuca careca do Rafa por trás → corrigi a linha do cabelo.)
- `05_animacoes/` — folhas com as 18 animações por personagem. Histórias de correção:
  - Poses "misturadas" no primeiro print (crossfade de duração zero não termina sem o tempo passar) → função de pose exata.
  - "Acenar" com o antebraço deitado → ordem de rotação: torcer o antebraço no próprio eixo **antes** de dobrar.
  - "Pensar": a mão não chegava ao queixo → **resolvi a pose numericamente** (otimização que acha UMA pose
    que leva a mão ao queixo nos 5 corpos diferentes).
  - **Saia da Dona Cida** rasgava ao correr e virava ao sentar → pesos: frente da saia segue as coxas,
    trás segue o quadril, e abaixo do joelho segue a canela (ao sentar ela cai dos joelhos).
- `06_cenas_finais/` — personagens 3D sobre os cenários pintados (2D + 3D).
- `07_rig_e_wireframe/` — esqueleto e malha de todos.
- `08_video_demo/reel_v1_procedural.mp4` — reel de 27 s.

---

# V2 — com IA 3D: Trellis 2 (`V2_trellis/`)

Ideia: a malha vem do **Trellis 2** (imagem → 3D) e eu aplico por cima **exatamente o mesmo sistema da V1**
(rig universal, cel shader, contorno, rosto com expressões, mesmas 18 animações).

### 01 — Entradas em T-pose (`01_entrada_tpose_rosto_limpo/`)
- Krea 2 Turbo: personagem inteiro, **de frente, em T-pose, fundo neutro**, estilo "render 3D" (o Trellis entende melhor volume).
- Pedi "rosto sem olhos e sem boca", mas o modelo de imagem desenhou mesmo assim.
  Se fosse assim pro Trellis, o rosto ficaria "queimado" na textura e brigaria com o rosto animado.
- Solução: **apaguei olhos, sobrancelhas e boca em 2D** (inpainting com a pele ao redor), mantendo nariz, bigode e óculos.
  `rostos_antes_depois.png` mostra o antes/depois.

### 02 — Trellis 2 no ComfyUI
- Workflow do curso "TRELLIS2_COURSE_CHARACTER_PBR_QUAD_RIG_READY": remove fundo → 4 estágios do Trellis
  (blob → forma → refino → cores) → remesh → **retopologia quad (~15k vértices)** → UV → bake da textura → GLB.
- Rodado em lote pela API (`tools/trellis_run.py`), ~5–6 min por personagem numa RTX 5060 Ti.
- Precisei baixar os 2 VAEs do Trellis (forma e textura) que faltavam no ComfyUI.
- O nó de pré-visualização com pausa travava a execução pela API → liguei a imagem direto no Trellis.
- Resultado: ~98 mil triângulos por personagem + textura 2048 + mapas PBR + OBJ quad.

### 03 — Encaixe do rig universal (`03_iteracoes/`)
- O código **mede o corpo na T-pose** (linha dos braços, largura do tronco, virilha pelo "vão" entre as pernas,
  pescoço pela fatia mais estreita, altura da cabeça) e monta o **mesmo esqueleto da V1** com essas medidas.
- **Pesos automáticos**: distância de cada vértice aos ossos, com máscaras por região (braço/perna/tronco/cabeça
  rígida) e depois **suavização pela malha** (Laplaciano) → transições macias, sem rasgos.
- Ferramenta de **visualização de pesos** (cada osso uma cor): `rafa_v2_tpose_pesos.png`, `rafa_v2_idle_pesos.png`.
- Mesmos 18 clipes da V1 funcionando sem mudar nada → `05_animacoes/folha_animacoes_lua_v2.png` e `..._beto_v2.png`.

### 02 — A textura (a parte mais trabalhosa) (`02_projecao_textura/` e `03_iteracoes/`)
1. A textura que o Trellis "assa" vem **muito picotada** (centenas de ilhas de UV) e com erros de cor
   (manchas brancas da camiseta na jaqueta). → `rafa_v2_teste1.png`
2. Ideia: a imagem de entrada é uma vista frontal perfeita → **projetar a imagem de frente na malha**,
   com teste de profundidade (só onde a superfície está visível) e alinhamento automático das silhuetas
   (`rafa_alinhamento_silhueta.png`, sobreposição de ~88%).
3. Problema: a UV do Trellis tem **ilhas sobrepostas** (o mesmo pedaço da textura serve ao rosto do Beto e a uma
   mecha de cabelo) → a projeção "assada" brigava. `beto_v2_idle.png` (mancha preta no olho).
4. Solução final: **não assar**. A imagem vira uma 2ª textura com UV própria (projeção frontal por vértice) e um
   peso por vértice decide imagem (frente) × textura do Trellis (costas/laterais). O shader mistura as duas.
   `cida_v2_peso_projecao.png` mostra esse peso (laranja = imagem, azul = Trellis).

### 04 — Rosto animado em cima do Trellis
- O rosto da malha veio liso (graças à limpeza da etapa 01). Um "decal" é recortado da própria superfície da cabeça.
- Primeira tentativa: achar o nariz como o ponto mais à frente → falhou na Lua (a **franja** fica mais à frente
  que o nariz) — `lua_v2_rosto.png`.
- Solução: **eu sei onde os olhos e a boca estavam na imagem original** (os pontos que apaguei) → converto
  esses pixels para 3D pela mesma projeção e encaixo o atlas de expressões exatamente ali (posição + escala).
  `rosto_v2b_lua.png`.
- Contorno: na malha do Trellis o traço "furava" concavidades → recuo de profundidade no traço (só aparece na silhueta).

### 05 — Mão quebrada do Rafa
- O Rafa (seed 33) saiu com a mão esquerda em pedaços (defeito da malha).
- Testei uma versão mais densa (remesh 768, retopo 40k): consertou a mão mas triplicou os polígonos (281 mil) e
  piorou a "casca dupla" do rosto → descartada. `rafa_padrao_vs_hq.png`
- Solução simples: **outra seed** (34) → mão inteira. `rafa_seed33_vs_seed34.png`

### 06 — Resultado V2
- `03_iteracoes/elenco_v2_frente.png`, `rostos_v2.png` — os 5 no Trellis com cel shader + contorno + rosto animado.
- `02_expressoes/` — as mesmas 12 expressões, agora sobre a malha do Trellis.
- `04_modelos_turnaround/`, `05_animacoes/` (as 18 animações em todos), `07_rig_e_wireframe/`.
- `06_cenas_finais/` — as **mesmas 3 cenas** da V1, mesmas câmeras, para comparar.
- `08_video_demo/reel_v2_trellis.mp4` — mesmo roteiro do reel V1.
- Material bruto: `01_entrada_tpose_rosto_limpo/geradas_krea_tpose/` (as 10 imagens geradas, 2 por personagem)
  e `02_modelos_trellis_brutos/` (a textura picotada que o Trellis gera — ótimo para mostrar o "antes").

---

# COMPARAÇÃO V1 × V2 (`COMPARACAO_V1_vs_V2/`)
- `video/reel_lado_a_lado_v1_x_v2.mp4` — **os dois reels sincronizados lado a lado** (o melhor para o vídeo).
- `v1_vs_v2_frente.png`, `v1_vs_v2_3quartos.png`, `v1_vs_v2_comemorando.png`, `v1_vs_v2_andando.png` — elenco, mesma pose.
- `cena_*_v1_x_v2.png` — cada cena V1 em cima, V2 embaixo.
- `expressoes_*_v1_x_v2.png`, `turnaround_*_v1_x_v2.png` — por personagem.
- `06_cenas_finais/comparacao_estrada_rafa_v1_v2.png` — Rafa V1 e V2 acenando juntos no mesmo cenário.

### O que cada versão faz melhor (honesto)
| | V1 procedural | V2 Trellis 2 |
|---|---|---|
| Visual | 2D "puro", cores chapadas, traço limpo | volume e detalhe (tricô, dobras, cachos), visual "3D estilizado" |
| Controle | total (cada peça é código, fácil mudar cor/roupa) | depende da imagem de entrada; mudar roupa = gerar de novo |
| Peso | leve (~20–40 mil triângulos) | ~98 mil triângulos, carrega em ~2 s cada |
| Costas | iguais à frente | textura do próprio Trellis (mais simples, às vezes com emendas — ver costas da Dona Cida) |
| Defeitos típicos | formas mais "de boneco" | casca dupla na malha, ilhas de UV sobrepostas, às vezes uma parte quebrada (mão do Rafa seed 33) |

Rig, animações, expressões, shader e contorno são **os mesmos** nas duas — esse é o ponto do sistema.

---

## Ferramentas criadas (para reaproveitar)

- `tools/comfy_gen.py` — gera imagens no Krea 2 Turbo via API do ComfyUI (concepts, cenários, T-poses).
- `tools/face_clean.py` — apaga olhos/sobrancelhas/boca da imagem de entrada (inpainting).
- `tools/trellis_run.py` — roda o workflow do Trellis 2 em lote, com seed/qualidade configuráveis.
- `tools/make_comparisons.py` — monta as imagens V1 × V2.
- No estúdio (`window.studio` no console): `sheet()`, `faceSheet()`, `turnaround()`, `rigShot()`, `cena()`,
  `reel()`, `compareSheet()`, `weightView()`, `restPose()` — tudo salva direto aqui no processo.


## 05/11/2026 — Beto: teste de estilo simples

O usuário redirecionou o teste: mãos pequenas arredondadas, sem dedos, e uma única expressão facial mais detalhada, inspirada em uma nova imagem. Esta amostra usa olhos com branco, pupilas e pálpebras. O pedido anterior de rosto limpo fica reservado às versões anteriores, não a esta amostra.

Processo, referência enviada, prompts de duas referências, seeds e workflows exatos: `Beto_estilo_simples/`. Regeneração local Qwen Image 2.1 → Trellis 2. Somente Beto estático, sem rig ou animações. A avaliação visual e os arquivos finais ficam nessa mesma pasta. As tentativas anteriores permanecem preservadas.


### Esclarecimento e entrega do teste do Beto

A expressão foi mantida separada: base 3D com cabeça limpa + PNG RGBA transparente de um sorriso + GLB composto com duas malhas. O desenho editável é SVG, com olhos claros, pupilas, brilho, pálpebras, sobrancelhas, boca e bochechas. A prévia permite desligar a expressão. Relatório, limitações e renders reais: `Beto_estilo_simples/05_avaliacao/RESULTADO.md`. Não houve rig ou alteração dos demais personagens. A aprovação visual continua pendente.

## 06/11/2026 — Estúdio V3 com modelos refeitos no Pixal

O usuário forneceu novos GLBs dos cinco personagens e pediu preservar suas texturas. Foi criado um estúdio independente em `/v3.html`, mantendo V1, V2 e amostras anteriores. A V3 tem rig anatômico por corpo, o pack de 18 ações, expressões simples da V1 ajustadas a cada rosto, piscar e fala. O clip sentado foi adaptado e medido para evitar a dobra errada dos joelhos.

O processo completo está em `V3_Pixal/RELATORIO.md`: inventário inicial, primeira montagem, correção do decal sobre a franja, suavização dos pesos dos ombros/roupas, separação da pequena ponte entre as barras da Lua e validação final. Foram reabertos os cinco GLBs com 23 ossos e 18 clipes. As imagens exportadas continuam idênticas às originais, pixel por pixel; os arquivos Pixal de entrada mantêm os SHA-256 iniciais. As folhas de poses, sentados frente/perfil e expressões estão em `V3_Pixal/04_capturas/` para a comparação no vídeo.

## 06/11/2026 — V3 cartoon e biblioteca de cenários

O elenco Pixal aprovado recebeu contorno em pixels, sombras cel duras e retícula ajustável. As fontes, mapas e o rig continuam preservados. O V3 anterior foi congelado em `versoes/v3_pixal_original/`. O novo `cenarios.html` reúne 34 assets selecionados do projeto anterior, 27 peças novas, seis ambientes completos e três céus gerados com ImageGen. A biblioteca inclui GLBs, miniaturas, composições JSON e referência dos personagens na escala real. Comparativos, prompts, curadoria e medições estão em `Cartoon_e_Cenarios/RELATORIO.md`. Foram conferidas 90 ações dos personagens, as poses sentadas e a reabertura das 61 peças e seis cenários exportados.

## 06/11/2026 — Guia de animação e pack completo para distribuição

Foram sintetizadas instruções úteis de dois projetos locais: o pack 3D explicativo e o Motion Studio 2D. O novo diretório `instrucoes_de_animacao/` reúne fluxo de produção, atuação e fluidez, câmeras que respeitam as bordas dos cenários, continuidade, som, formatos, integração V3 e revisão. Inclui templates, prompt para o agente e exemplos matemáticos; `INICIAR_AQUI.md` e `AGENTS.md` orientam quem baixar o projeto.

A checagem parcial das câmeras do exemplo amostrou 1.928 estados nos formatos horizontal e vertical; o guia distingue isso de uma aprovação visual do filme. As cinco fontes Pixal e os 12 arquivos consultados permaneceram preservados. O projeto inteiro será incluído em ZIP64 com manifesto e reabertura/CRC/SHA-256 de todos os arquivos. O processo e os limites estão em `Guia_de_Animacao_e_Distribuicao/RELATORIO.md`; o relatório externo ao lado do ZIP registra o resultado final da compactação.
