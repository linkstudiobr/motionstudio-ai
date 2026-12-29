---
name: fable-scientific-explainer
description: Produção de vídeos explicativos científicos, históricos e matemáticos de alta densidade visual via SVG e Canvas animados. Cobre reações moleculares (glicólise), lançamentos aeroespaciais (Starship stage separation), provas de matemática 3D e speedruns históricos de séculos em segundos.
---

# Skill: Fable Scientific & Historical Explainer

Inspirada no acervo de explainers virais do Fable 5.5 (*"Glucose to ethanol, as an animated SVG"*, *"16 Starships launching, as an animated SVG"*, *"A 3D walkthrough of the new proof about pi"*, *"Life from the Cambrian to the Quaternary"*, *"40,000 years of art history in 15 seconds"*, *"Lower Manhattan, drawn year by year"*), esta skill comanda a **didática visual em ritmo acelerado**, utilizando diagramação vetorial SVG animada, morphing de caminhos e projeções matemáticas sem sobrecarga de texto falado.

---

## 1. Princípios de Visual Explainer de Alta Densidade

1. **Mostrar em Vez de Narrar (Show, Don't Tell)**:
   - Elimine parágrafos explicativos longos. A dinâmica entre os átomos, vetores de força e eixos temporais deve transmitir a relação de causa e efeito instantaneamente.
   - Legendas concisas e pontuais com números dinâmicos (`Counter` com interpolação suave) e símbolos matemáticos/químicos precisos.

2. **SVG Path Morphing e Vetores Vivos**:
   - As formas não simplesmente somem e aparecem em fade; elas se transformam continuamente através de interpolação paramétrica dos pontos de controle Bézier:
     $$\vec{P}_{\text{morph}}(t) = (1 - \alpha(t)) \vec{P}_{\text{origem}} + \alpha(t) \vec{P}_{\text{destino}}$$
   - Ligações químicas esticam e quebram liberando partículas de energia térmica ($\Delta H < 0$).

3. **Eixo Temporal Dinâmico (Timeline Speedruns)**:
   - Régua cronológica no rodapé ou topo mostrando a evolução veloz de eras (ex: -541M anos $\rightarrow$ presente, ou ano 1600 $\rightarrow$ 2026).
   - Elementos urbanos ou biológicos brotam do solo em timelapse com micro-molas de antecipação e assentamento.

---

## 2. Padrões Específicos Mapeados

### A. Bioquímica e Reações Moleculares (ex: Glicólise para Etanol)
- **Representação Atômica**:
  - Carbono = Cinza grafite `#2D3748`, Oxigênio = Vermelho escarlate `#E53E3E`, Hidrogênio = Branco `#EDF2F7`, Fósforo = Laranja ouro `#DD6B20`.
- **Dinâmica da Quebra de Ligações**:
  - A molécula de glicose ($C_6H_{12}O_6$) vibra sob ação enzimática (agitação browniana).
  - A ligação carbono-carbono central estica, se rompe com um flash de fóton, e duas moléculas de piruvato se formam simultaneamente.
  - O dióxido de carbono ($CO_2$) escapa em vetor ascendente enquanto o acetaldeído recebe $H^+$ para se tornar etanol ($C_2H_5OH$).

### B. Aeroespacial & Mecânica Orbital (ex: Starship Launch & Staging)
- **Sequência de 5 Fases Físicas**:
  1. **Ignition & Lift-Off ($t = 0\text{s}..4\text{s}$)**: Plumas de queima de metano/LOX geradas com gradientes radiais animados e partículas de condensação. Efeito de vibração de câmera com amortecimento.
  2. **Max-Q ($t = 4\text{s}..8\text{s}$)**: Nuvem de vapor de choque aerodinâmico (cone de Prandtl-Glauert) expandindo ao redor da coifa.
  3. **Stage Separation (Hot Staging) ($t = 8\text{s}..12\text{s}$)**: Motores da nave acendem enquanto o Super Heavy desacopla com um pulso lateral e inicia a manobra de flip 180°.
  4. **Boostback Burn & Grid Fins ($t = 12\text{s}..16\text{s}$)**: Trajetória parabólica em vetor SVG indicando o retorno à torre Mechazilla.
  5. **Orbital Insertion ($t = 16\text{s}..20\text{s}$)**: Curvatura da Terra surge no horizonte, a atmosfera escurece para o vácuo espacial com estrelas estáticas.

### C. Provas Matemáticas em 3D e Topologia
- Visualização de espaços n-dimensionais através de projeção estereográfica.
- Fórmulas elegantes renderizadas com fontes monoespaciadas de engenharia (`JetBrains Mono` ou `Fira Code`).
- Gráficos polares, espirais de Ulam para números primos, ou fita de Möbius em rotação contínua com iluminação metálica.

### D. Speedruns Históricos e Evolução Cartográfica
- Mapas SVG com contornos de bairros/continentes que se expandem cronologicamente.
- No caso de cidades (ex: Manhattan): início com costa selvagem verde e rio Hudson, surgimento do forte holandês em 1626, grade de ruas do plano de 1811, e ascensão vertical dos arranha-céus na era do aço.

