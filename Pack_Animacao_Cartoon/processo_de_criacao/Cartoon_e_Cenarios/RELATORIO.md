# V3 cartoon e estúdio de cenários — 06/11/2026

## Resultado

O elenco Pixal aprovado recebeu uma camada de renderização cartoon: contorno escuro aparente, sombras duras e retícula de quadrinhos nas sombras. O V3 tem modos Original, Cel e Quadrinhos, espessura de contorno de 1–6 px e intensidade ajustável das bolinhas. As expressões continuam separadas da textura original e acompanham os personagens.

Um segundo estúdio, `cenarios.html`, organiza **61 peças, seis ambientes e três céus**. Há biblioteca com miniaturas e busca, prévia isolada com referência humana, edição da composição, variantes, duplicação, desfazer, exportação GLB, captura e salvar/reabrir JSON.

## Como contar esta etapa no vídeo

1. Mostrar o V3 aprovado em `versoes/v3_pixal_original/`, preservado antes da edição.
2. Abrir o V3 atual e alternar Original → Cel → Quadrinhos. Usar a mesma câmera e pose para comparar. O contorno trabalha em pixels; sua espessura não depende do tamanho do modelo.
3. Explicar a separação entre textura e luz: o albedo Pixal permanece intacto. O shader classifica a luz em faixas, colore a sombra e acrescenta bolinhas apenas nessa região. O normal map original continua disponível no material PBR; as faixas cartoon usam a normal da superfície antes dele para evitar microdetalhes ruidosos.
4. Mostrar a pose sentada de frente e de perfil. O contorno usa os mesmos atributos de skin e o mesmo esqueleto da malha, por isso acompanha as articulações sem um segundo rig.
5. Abrir o estúdio de cenários. Examinar Sala de casa, Quarto e estudo, Sala de aula, Pátio da escola, Rua de bairro e Praça e encontro.
6. Selecionar uma cadeira na biblioteca e comparar com Rafa/Kai. Adicionar a peça à composição, mover e salvar o JSON. Abrir o arquivo novamente para demonstrar a reutilização.
7. Mostrar a biblioteca exportada e os três céus. Explicar que os efeitos GLSL do estúdio precisam de shader equivalente ao levar o GLB para outra engine.

## Preservação

Os cinco GLBs originais Pixal têm o mesmo SHA-256 do inventário inicial. `pixal.js`, rig, runtime de personagens, rosto e clipes são idênticos à cópia do V3 aprovado. Os 11 módulos copiados de cenário coincidem com os originais, e o projeto de origem não foi alterado. Evidência: `04_validacao/preservacao.json` e `01_inventario/fontes_e_selecao.json`.

V1, V2 e suas exportações continuam nas pastas anteriores. O V3 aprovado ficou congelado em `versoes/v3_pixal_original/`; a única adaptação dessa cópia foi o caminho do importmap e seu título. Exportações opcionais do V3 cartoon usam uma pasta nova, `assets/v3_pixal/export_cartoon/`.

## Curadoria e criação

Foram selecionadas 34 peças do projeto `video estilo 3d simples de explicacao`: casas, prédios, loja, galpão, ponte, árvores, ruas, campo, veículos e objetos urbanos. As formas simples funcionam com contorno, cores chapadas e sombra cel. Máquinas técnicas e etapas de construção não foram expostas no catálogo.

Foram criadas 27 peças novas em Three.js: sofá, poltrona, mesas, cadeira, tapete, estante com livros, luminária, vaso, quadro, janela, porta, cama, criado-mudo, armário, escrivaninha, carteiras e cadeiras escolares, quadro escolar, relógio, livros, mochila, rack, grade escolar, abrigo de ônibus, escola e módulo de interior. São volumes arredondados ou facetados com detalhes modelados, em uma paleta de creme, madeira, azul, verde azulado e terracota. Não foi necessário gerar novos modelos de personagens ou usar Trellis/Pixal nesta etapa.

As unidades do projeto de origem já eram metros. Foram mantidas e conferidas contra o elenco: Rafa 1,85 m e Kai 1,98 m. A porta nova mede cerca de 2,27 m no total; a folha da escola tem 2,22 m. Cadeiras novas têm assento em aproximadamente 0,48 m, mesa de jantar em 0,79 m e carteira escolar em 0,77 m. O personagem pode ser trocado na prévia para avaliar cada composição. A calçada permanece em 0,20 m, e o asfalto em 0,06 m.

## Céus

Foram produzidos três PNGs com a skill ImageGen e a ferramenta `image_gen.imagegen`: dia claro, fim de tarde e nublado. O primeiro céu guiou as duas variantes, mantendo composição, traço e linguagem das nuvens. Os arquivos foram copiados para `assets/cenarios/fundos/`; os arquivos gerados originais também permanecem no diretório de geração. Registro de prompts e proveniência: `03_criacao/CEUS.md`.

## Validação e revisão visual

| Verificação | Resultado |
|---|---|
| Shaders no navegador | Sem erros de compilação observados no V3 e nos cenários. |
| Cinco personagens × 18 ações | 90 ações amostradas; posições finitas. |
| Material original | Os cinco mapas do material continuam sendo os mesmos objetos de textura. |
| Skin do contorno | Mesmos atributos de posição, normal, UV, índices/pesos de skin e mesmo esqueleto do corpo. |
| Pose sentada | Joelhos medidos em 88,57° nos dois lados dos cinco personagens; coxa para frente e canela para baixo. |
| Biblioteca | 61 peças com dimensões positivas e vértices finitos. |
| GLBs individuais | 61 exportados e reabertos; mesma contagem de malhas, erro máximo de dimensões ≈ 1,8 × 10⁻¹⁵ m. |
| GLBs dos ambientes | Seis exportados e reabertos; erro de dimensões zero na medição. |
| JSON dos ambientes | Seis salvos e reconstruídos; mesmas peças e transformações. |
| Edição no navegador | Busca, prévia, adicionar, posição, duplicar/desfazer e salvar/reabrir testados pelos controles reais. |
| Integridade | Cinco fontes Pixal, 11 módulos de cenário e cinco módulos centrais do rig/animação preservados. |

As imagens `05_capturas/v3_original_cel_quadrinhos.png` e `v3_sentados_cartoon.png` foram inspecionadas: o contorno acompanha as mãos, pernas, cabelo e roupa; a pose sentada mantém a direção correta dos joelhos. O comparativo usa a mesma pose, luz e câmera em cada personagem. Não foi repetida a retopologia ou recalibração já aprovada.

O catálogo e os seis ambientes foram inspecionados visualmente. A revisão corrigiu o enquadramento de miniaturas para não cortar casas e veículos, centralizou a face do relógio e moveu a referência humana da rua para uma posição visível na calçada. A sala e a escola têm móveis em proporção ao personagem. As nuvens mantêm o mesmo desenho nas três iluminações.

Relatórios completos: `04_validacao/cartoon_v3.json`, `cenarios.json` e `preservacao.json`. Capturas em `05_capturas/`. O modo de validação pode ser aberto por `v3.html?qa=1` e `cenarios.html?qa=1`.

O teste da interface identificou um clique que podia ser ignorado durante a reconstrução assíncrona de uma cena. Os controles agora ficam desativados até o carregamento terminar. O fluxo foi testado novamente: uma sala com uma peça acrescentada foi salva, trocada pela sala de aula e reaberta com as 13 peças corretas. Evidência em `04_validacao/interface.json`. Capturas novas do V3 são gravadas na pasta desta etapa, preservando as imagens históricas do V3 aprovado.

## Limites práticos

Os cenários são conjuntos modulares para preparar animações. A referência de personagem fica em pé para conferir escala; a direção da cena e o encaixe de uma ação específica em sofá/cadeira continuam sendo decisões de encenação. Os seis ambientes não incluem uma história animada pronta.

O GLB exporta materiais PBR, geometria e, no caso dos personagens, seus clipes. Cel shading, retícula e contorno são aplicados pelo runtime compartilhado do estúdio e descritos num `.style.json` ou no metadata. Capturas PNG incluem os efeitos. As sombras dinâmicas de cenários usam um mapa de 2048 px para a região central; composições muito maiores podem pedir ajuste da câmera de sombra.
