# Estúdio V3 — critérios do pedido

Escopo em vigor: cinco GLBs refeitos pelo usuário no Pixal, com texturas originais preservadas; novo estúdio V3, rig por personagem, mesmas 18 animações e atlas de expressões simples da V1. Não regenerar, retocar, pintar ou substituir texturas. V1, V2 e amostras anteriores precisam continuar disponíveis.

1. **Preservação:** comparar SHA-256 dos cinco GLBs fornecidos antes/depois; não sobrescrever estúdios ou assets anteriores.
2. **Materiais:** usar mapas, UVs, normais, tangentes e fatores PBR importados. O exportador glTF normaliza normais de vértice, inclusive alguns vetores zero das fontes; o mapa normal permanece idêntico. A normalização de escala/posição é uma transformação conhecida. Na cópia preparada da Lua, separar somente a pequena ponte de 93 triângulos entre as barras da calça, que esticava ao mover as pernas; conservar todos os atributos e a fonte original.
3. **Rig:** anatomia calibrada para cada corpo; pesos finitos e quatro influências normalizadas. O painel da virilha mistura as coxas gradualmente; abaixo dessa transição, manter pernas esquerda/direita isoladas. Rest pose deve reproduzir a malha normalizada.
4. **Sentar:** coxas para frente, joelhos no lugar anatômico, canelas para baixo e pés coerentes; medir articulações e deformação, além de inspecionar frente/perfil dos cinco. Os casacos de Lua e Kai exigem tratamento próprio. A Cida Pixal usa calça.
5. **Animações:** os 18 clipes devem existir e produzir movimento real. Inspecionar amostras de caminhada, corrida, aceno, salto e sentado; verificar finitude e alcance dos vértices em todos os clipes.
6. **Rosto:** mesmo sistema V1, com 16 olhos e 16 bocas, piscar e fala; decal encaixado individualmente, só na superfície visível da frente da cabeça e preso ao osso Head.
7. **Estúdio:** elenco completo, seleção individual, animações, pausa/tempo, expressões, cenários, ossos, exportação e captura. V3 em URL própria.
8. **Exportação:** cinco GLBs animados e atlas/metadados em `assets/v3_pixal/`; recarregar e verificar skin/18 animações. Registrar resultado e limitações reais antes da entrega.

Evidências em `01_inventario/`, `02_calibracao/`, `03_validacao/` e `04_capturas/`; arquivos finais em `assets/v3_pixal/export/`.

Estado: concluído. Resultados e limites em `RELATORIO.md`.
