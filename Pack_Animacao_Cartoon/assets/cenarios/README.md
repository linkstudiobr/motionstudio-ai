# Biblioteca de cenários cartoon

Abra `http://localhost:5178/cenarios.html` com `npm start`, ou use `INICIAR_ESTUDIO_CENARIOS.cmd` na raiz.

São **61 peças em metros**: 34 selecionadas do projeto anterior e 27 peças novas. A frente dos objetos aponta para +Z; a base fica em Y=0. Ruas e terrenos conservam suas camadas reais: asfalto em 0,06 m e calçada em 0,20 m. O módulo de interior tem piso em zero e laje abaixo dele.

## Usar o estúdio

Escolha Sala de casa, Quarto e estudo, Sala de aula, Pátio da escola, Rua de bairro ou Praça e encontro. Clique numa miniatura para examinar uma peça isolada ao lado de um personagem. **Usar na cena** devolve a composição e acrescenta a peça selecionada. **Voltar à composição** apenas fecha a prévia.

Clique numa peça da cena ou na lista à direita para mover, girar ou escalar. Os campos numéricos permitem ajustes precisos. O encaixe usa passos de 10 cm, 15 graus e 0,1 de escala. Duplicar, retirar e desfazer operam sobre as instâncias da composição.

O seletor de referência mostra Rafa, Lua, Beto, Cida ou Kai nas mesmas proporções aprovadas no V3. Rafa mede 1,85 m, e Kai 1,98 m. As cadeiras têm assento por volta de 0,48 m, as mesas escolares 0,77 m e as portas novas mais de 2,20 m. Uma encenação com personagens menores pode pedir apoio de pés ou ajuste de cadeira.

**Salvar composição** grava um JSON com peças, posições, variantes, escalas, câmera, céu e estilo. **Reabrir última** recupera o último arquivo salvo neste navegador. **Abrir JSON** carrega uma composição previamente salva. Os seis ambientes iniciais também estão disponíveis em `cenas/*.json`.

## Pastas

| Pasta | Conteúdo |
|---|---|
| `importados/` | Cópias dos módulos do projeto anterior, com proveniência registrada. O original não foi editado. |
| `novos/` | Móveis, decoração, escola, aberturas e módulo de interior criados em código. |
| `fundos/` | Três céus PNG: dia, tarde e nublado, gerados com ImageGen usando o mesmo céu como referência. |
| `miniaturas/` | Uma imagem renderizada de cada peça. |
| `cenas/` | Definições e JSONs dos seis ambientes, além das composições salvas pelo usuário. |
| `export/pecas/` | 61 GLBs independentes com arquivos de configuração do estilo. |
| `export/cenas/` | Seis cenários completos em GLB, sem o personagem de referência. |
| `catalogo.json` | Lista, origem, variantes, dimensões e contagens de geometria. |

## Estilo e exportação

O renderizador compartilhado é `src/style/cartoon.js`. **Original**, **Cel** e **Quadrinhos** permitem comparar o material PBR, o cel shading e o cel com retícula. Contorno e bolinhas são ajustáveis. As imagens originais dos personagens permanecem intactas. No modo cartoon a iluminação usa a normal da superfície antes do normal map, para evitar que microdetalhes produzam manchas nas faixas duras de sombra.

O GLB leva geometria e materiais PBR. **Contorno, faixas de sombra e retícula são efeitos do runtime**, e ficam descritos no arquivo `.style.json` ao lado de cada GLB. Ao importar em Blender ou outra engine, é necessário configurar o shader cartoon correspondente. As capturas PNG do estúdio já incluem o visual completo.

O personagem de referência não integra a exportação dos cenários. Seus rigs, expressões e animações continuam no Estúdio V3.

## Curadoria

Casas, prédios, árvores, ruas, carros, ônibus e objetos urbanos foram reaproveitados. Máquinas industriais, processos de construção e formas técnicas não aparecem na biblioteca. Alguns módulos compartilhados ficaram na cópia de origem por organização e dependência; apenas os 34 IDs selecionados são expostos.

Inventário, prompts, relatório e capturas para o vídeo: `processo_de_criacao/Cartoon_e_Cenarios/`.
