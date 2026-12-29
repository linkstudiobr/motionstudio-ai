# Revisão dos personagens Trellis 2

Pedido: limpar as manchas e sombras pintadas, corrigir a mistura entre rosto/cabelo, separar os dedos e as pernas da Lua e melhorar o rig para poses como sentar.

## Como comparar

- Estúdio revisado: `http://localhost:5178/`
- Original preservado: `http://localhost:5178/versoes/v2_trellis_original/`
- Ensaio reproduzível: `http://localhost:5178/revisao.html?fase=depois`
- Na página de ensaio, **Gerar folha de revisão** usa as mesmas câmeras da folha `02_comparacoes/antes.png`.
- **Validar e exportar os cinco** só exporta quando o ensaio do rig passa, e então recarrega os GLBs para comparar poses.

## Decisões que valem mostrar no vídeo

1. **Inspecionar a entrada antes de culpar o gerador.** As mãos já eram achatadas e tinham os dedos unidos nas imagens. Uma nova seed sozinha não garante dedos separados.
2. **Preservar os originais.** O código anterior ficou em `versoes/v2_trellis_original/`; os GLBs brutos e as exportações anteriores não foram sobrescritos.
3. **A projeção frontal não era um albedo confiável.** Ela preservava luz pintada e misturava a frente com UVs defeituosas nas laterais. A revisão usa regiões anatômicas e cores lineares por vértice. Essas cores acompanham a malha e também existem no GLB exportado.
4. **Primeiro ensaio visual reprovado.** A classificação baseada só no RGB original pintou faixas de pele no cabelo e confundiu o dourado dos óculos com o nariz. `02_comparacoes/iteracao_01.png` registra isso. A separação passou a usar posição 3D, limites específicos do cabelo e peças próprias para os óculos.
5. **Trocar a geometria defeituosa localizada.** Cada mão ganhou palma, quatro dedos, polegar e duas juntas por dedo. A Lua recebeu duas pernas de calça independentes. O Beto recebeu pescoço, colarinho, gravata e correia da bolsa reconstruídos. Os óculos da Cida agora têm aros e ponte em 3D.
6. **Posicionar articulações por personagem.** Ombro, cotovelo, punho, quadril, joelho e tornozelo usam medidas explícitas em fração da altura; a bainha ou o volume do casaco não decide a articulação.
7. **Não confiar só no personagem parado.** O primeiro ensaio numérico detectou arestas alongando mais de 40 vezes na virilha do Beto ao correr. Relatórios reprovados foram mantidos em `03_validacao/ensaio_*_falhas.json`.
8. **Suavizar os pesos através da topologia.** A difusão percorre arestas reais, solda duplicatas das costuras UV e preserva a separação entre as pernas abaixo da virilha. Saia e sobretudo recebem tratamento de tecido; não se deve confundi-los com uma perna rígida.
9. **Orientar a palma no gesto de acenar.** A mão nova tinha uma orientação diferente da antiga; foi necessário corrigir a rotação do punho, além de adicionar dedos.
10. **Testar o arquivo entregue.** O exportador leva cores por vértice, juntas dos dedos e os 18 clipes. O ensaio recarrega o arquivo e compara a malha deformada com o estúdio.

## Resultado medido

Cinco GLBs entregues em `assets/v2_trellis/export_revisado/`. Cada um tem 43 juntas e 18 clipes.
O ensaio avaliou 360 poses; os relatórios finais não registraram falhas. A recarga dos GLBs confirmou
paridade da deformação com erro inferior a 0,00000004 da altura do personagem. Os detalhes e limites
dos critérios estão em `CRITERIOS.md`.

Os seis prints enviados pelo usuário estão em `00_feedback_usuario/`. A comparação direta dos três
problemas principais está em `02_comparacoes/comparacao_principais_correcoes.png`.

## Arquivos técnicos

- `src/v2/qualityProfiles.js`: medidas anatômicas e paletas individuais.
- `src/v2/faceCalibration.js`: âncoras faciais medidas nos GLBs existentes e teste de visibilidade.
- `src/v2/cleanAlbedo.js`: separação de materiais sem luz pintada.
- `src/v2/repairGeometry.js`: recortes e reconstruções localizadas.
- `src/v2/anatomicalSkin.js`: pesos iniciais por região e articulação.
- `src/v2/conditionWeights.js`: continuidade dos pesos ao longo da superfície.
- `src/v2/refinedCharacter.js`: montagem da versão revisada.
- `src/preview/validateCharacters.js`: ensaio de deformação e paridade da exportação.

## Limites da técnica

O corpo, cabelo e roupas continuam baseados na malha triangulada do Trellis; as reconstruções locais são procedurais. As cores foram simplificadas de propósito, reduzindo também o tricô e outras texturas fotográficas da versão anterior. Uma vista de entrada não revela com exatidão os detalhes das costas. Os ensaios cobrem os clipes existentes em tempos amostrados, não toda animação futura. As âncoras faciais e os perfis devem ser recalibrados se a malha bruta for regenerada. O cel shader e o contorno continuam específicos da visualização; o GLB leva geometria, cores, rig e animações.
