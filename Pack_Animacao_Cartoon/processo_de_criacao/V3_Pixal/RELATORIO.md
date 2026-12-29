# Estúdio V3 — elenco Pixal

Entregue em 06/11/2026: Rafa, Lua, Beto, Cida e Kai no estúdio independente `http://localhost:5178/v3.html`, com as texturas fornecidas pelo usuário, rig calibrado por corpo, 18 ações e o sistema de expressões simples da V1.

As versões anteriores e seus assets continuam nos mesmos caminhos. Nenhum modelo foi regenerado por IA nesta etapa. Os cinco GLBs de entrada permanecem byte a byte iguais ao inventário inicial (SHA-256).

## O que foi feito

1. Inventário dos arquivos e 15 vistas originais (frente, perfil e costas). Normalização uniforme de escala/posição, mantendo as proporções de cada malha e os materiais PBR completos.
2. Juntas medidas dentro do corpo de cada personagem: quadril, joelho, tornozelo, ombro, cotovelo, punho, pescoço e cabeça. O esqueleto mantém os 23 nomes universais usados pelo pack anterior.
3. Pesos anatômicos com quatro influências, soldagem lógica das costuras de UV e 85 iterações de suavização sobre a topologia. As mangas acompanham o braço; o painel da virilha mistura as coxas gradualmente; as pernas ficam independentes após essa transição. Bolsa e caudas dos casacos recebem tratamento próprio.
4. Adaptação do clip sentado às direções de repouso de cada perna. Coxas para frente, canelas para baixo e pés horizontais. O contato da sola é calculado sobre a malha real nos 121 frames do clip; o banco acompanha a altura resultante.
5. Olhos, sobrancelhas e boca desenhados nos atlas transparentes da V1. A posição é calibrada em cada rosto e a máscara limita o desenho à pele. Nariz, cabelo e demais detalhes continuam sendo os do Pixal. Franja e bigode podem ocultar partes do desenho, como volumes reais.
6. Estúdio com elenco/individual, 18 animações, pausa e linha do tempo, câmera frontal/perfil/costas/rosto, ossos, contorno opcional, quatro cenários, quatro luzes, piscar, fala, exportação e captura.

## Verificação final

Os testes finais passaram sem falhas. Evidência numérica completa: `03_validacao/relatorio.json`. Preservação de imagens/atributos/fontes: `03_validacao/preservacao.json`.

| Personagem | Clipes reabertos no GLB | Joelho sentado L/R | Sola acima do chão | Maior erro de bind pose |
|---|---:|---:|---:|---:|
| Rafa | 18 | 88,57° / 88,57° | 3,15 mm | 0,000000218 m |
| Lua | 18 | 88,57° / 88,57° | 3,00 mm | 0,000000181 m |
| Beto | 18 | 88,57° / 88,57° | 2,99 mm | 0,000000121 m |
| Cida | 18 | 88,57° / 88,57° | 3,03 mm | 0,000000155 m |
| Kai | 18 | 88,57° / 88,57° | 3,07 mm | 0,000000183 m |

- Pesos verificados em todos os vértices: finitos e normalizados.
- Bind pose amostrada a cada 127 vértices; o teste de posições/UVs dos exports compara todos os vértices. As medidas de contato da sola usam amostras densas dos pés.
- Cada um dos 18 clipes por personagem foi medido em 13 instantes, com movimento real, vértices finitos e alcance limitado.
- A malha inteira foi medida em corrida, sentado, aceno e pensando. Nenhuma aresta válida dessas poses ultrapassou o limite conservador de esticamento de 8×; foram corrigidos os degraus de influência encontrados nas primeiras montagens.
- Cinco GLBs exportados e recarregados: 23 ossos, 18 animações, todos os vértices e mapas PBR esperados.
- Cor, ORM, normal e o mapa usado para oclusão: pixels idênticos aos originais em todos os cinco exports. UVs idênticos. Posições correspondem à transformação uniforme conhecida, com erro máximo menor que 0,000001 m.
- Revisão visual realizada nas folhas de rostos/expressões, movimentos, ações fortes e nas duas vistas dos cinco sentados. A pausa, a linha do tempo e os ossos também foram conferidos na interface, incluindo Beto sentado de perfil.

Essas medidas cobrem o pack entregue; não são garantia de ausência de colisão em qualquer pose futura criada fora dele.

## Ajustes locais e limites reais

- A Lua tinha uma pequena ponte original entre as barras da calça. Na cópia preparada para skin foram retirados somente os 93 triângulos dessa ponte (de 699.968). Isso elimina a tira que esticava entre as pernas durante a corrida. As posições dos vértices, UVs, imagens e o GLB de entrada permanecem preservados.
- O exportador glTF normaliza normais de vértice. Alguns vetores zero das fontes são substituídos pelo padrão do exportador; o **mapa normal** é preservado pixel por pixel. Tangentes diferem apenas por arredondamento numérico da transformação uniforme.
- O pack usa o rig universal de 23 ossos: as mãos acompanham os punhos, sem atuação individual de cada dedo nesta versão. Casacos acompanham a skin; não há simulação física de tecido.
- O GLB abre com olhos neutros e sorriso. As trocas de expressão, o piscar e a fala funcionam no estúdio. Para outro motor, os atlas e eventos faciais estão nos metadados; GLTF não define animação de deslocamento UV como canal padrão.
- Os modelos mantêm cerca de 700 mil triângulos cada e suas imagens originais. A V3 prioriza a qualidade fornecida pelo usuário; não houve redução de resolução nem otimização destrutiva.

## Material organizado para o vídeo

- `01_inventario/`: hashes, materiais, contagens e vistas dos cinco originais sem rig.
- `02_calibracao/`: medidas, juntas, pesos e `primeira_montagem/` com exemplos dos problemas encontrados antes dos ajustes.
- `03_validacao/`: testes finais do rig/ações/exports e comparação dos pixels e atributos.
- `04_capturas/elenco_em_pe.png`: elenco na mesma pose.
- `04_capturas/sentados_frente_e_perfil.png`: comparação essencial de joelhos/assento/pés.
- `04_capturas/movimentos.png`: aceno, corrida, apontar e dança.
- `04_capturas/acoes_fortes.png`: salto, comemoração, pensar e dar de ombros.
- `04_capturas/rostos.png` e `expressoes.png`: encaixe e variações dos rostos.
- `04_capturas/estudio_v3_final.png`: elenco junto no cenário Estrada, capturado no estúdio entregue.
- `assets/v3_pixal/export/{personagem}/`: GLB, dois PNGs de atlas e metadados finais.

Reprodução: `tools/prepare_v3.py` prepara o rig (Python + NumPy/Pillow/SciPy); `v3.html?qa=1` oferece o botão que mede as ações, gera capturas, exporta e reabre os GLBs; `tools/verify_v3.py` compara as fontes e os dados exportados. O lançador `INICIAR_ESTUDIO_V3.cmd` inicia o servidor quando necessário e abre o estúdio.
