# Cartoon e estúdio de cenários — escopo e verificação

1. Preservar os modelos Pixal, UVs, mapas, rig e 18 clipes. Guardar o V3 PBR aprovado em `versoes/v3_pixal_original/` antes da edição. Não alterar o projeto de origem dos cenários.
2. Cartoon padrão: contorno escuro aparente em pixels, luz/sombra em faixas duras e retícula apenas nas sombras; controles para comparar original/cel/quadrinhos e ajustar o traço.
3. Estilo compartilhado entre os personagens e os objetos do novo estúdio. Contorno acompanha a skin; o rosto permanece separado e funcional.
4. Catálogo curado de cenários em `assets/cenarios/`, com origem, medidas em metros e export GLB. Selecionar ambientes narrativos; não encher a biblioteca com máquinas/processos incompatíveis.
5. Complementar com interiores e escola: móveis, aberturas, objetos e composições utilizáveis. Portas/móveis proporcionais a Rafa 1,85 m e Kai 1,98 m, com referência humana visível.
6. Fundos de céu diurno, pôr do sol e nublado consistentes; copiar os arquivos gerados para o projeto, registrar prompts e proveniência.
7. Estúdio separado com biblioteca, busca/filtros, cenas prontas, referência dos personagens, câmera, seleção e transformação de objetos, salvar/reabrir composição, exportar e capturar.
8. Verificar: shaders sem erros, antes/depois com mesma pose/luz/câmera, animação sentada preservada, sombras/retícula/contorno visíveis, escalas e apoio dos assets, exportações reabertas e telas dos cenários inspecionadas. Registrar medidas e limites reais.

Estado: concluído. Evidências em RELATORIO.md, 04_validacao/ e 05_capturas/. Os efeitos de cartoon são de runtime; a exportação GLB conserva materiais PBR e um arquivo companion com o estilo.
