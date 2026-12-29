# Revisão de qualidade — 05/11/2026

Escopo: Rafa, Lua, Beto, Dona Cida e Kai. Preservar identidade visual, modelos brutos e V1.

- [x] Cores limpas sem projeção de cabelo na pele, sombras pintadas ou mosaicos no pescoço; verificar frente, 3/4 e costas.
- [x] Mãos com palma, polegar e quatro dedos separados; verificar os dois lados em repouso e acenando.
- [x] Lua com pernas geometricamente separadas e sem membrana entre elas.
- [x] Quadril, joelhos, tornozelos, ombros, cotovelos e pulsos posicionados por personagem; sentar dobra nas articulações corretas.
- [x] Pesos finitos, soma 1, índices válidos, sem influência da perna oposta; cabeça rígida e roupa longa com pesos próprios.
- [x] Avaliar os 18 clipes nos cinco personagens, em tempos amostrados; posições finitas e animações movendo a malha.
- [x] GLBs revisados exportados e recarregados para validar esqueleto, cores e clipes fora do shader do estúdio.
- [x] Prints antes/depois, dados de validação e decisões registrados nesta pasta e no diário.

As verificações visuais são manuais por inspeção de imagens; os números vêm de um ensaio executado no navegador. Não considerar uma malha perfeita só porque o teste numérico passou.

## Evidências da entrega

- `02_comparacoes/antes.png` e `depois.png`: cinco personagens, seis vistas por personagem.
- `04_modelos_turnaround/`: frente, 3/4, perfil, 3/4 de costas e costas dos cinco.
- `05_animacoes/`: 18 poses por personagem; `02_expressoes/`: 12 expressões por personagem.
- `03_validacao/relatorio.json`: 360 poses amostradas; nenhum índice inválido; erro máximo na soma dos pesos de **5,22 × 10⁻⁸**; erro de bind de **3,53 × 10⁻⁸ da altura**. Joelhos medidos em **94°** na pose sentada. A malha não atravessou o chão nessa pose.
- `03_validacao/glbs_recarregados.json`: 18 clipes e 43 juntas por GLB; diferença máxima entre as poses exportadas e as do estúdio de **3,45 × 10⁻⁸ da altura**.
- `03_validacao/manifesto_final.json`: hashes SHA-256 dos GLBs e do código utilizado.
- `node tools/verify_revision.mjs`: verificação independente da estrutura dos arquivos salvos, concluída com `REVISAO_VERIFICADA`.

O limite técnico de estiramento do ensaio é 6× em arestas amostradas (o máximo final foi 5,20× em uma região pequena da virilha do Beto, contra mais de 40× antes do condicionamento). Esse limite detecta explosões da malha e não equivale a uma certificação de retopologia para cinema. As superfícies e transições continuam estilizadas, com as limitações descritas no README.
