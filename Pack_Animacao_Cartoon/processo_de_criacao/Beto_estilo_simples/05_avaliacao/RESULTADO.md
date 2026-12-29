# Resultado da amostra

Entregues uma base 3D estática sem rosto, uma expressão sorridente em PNG RGBA independente e uma prévia GLB composta. A base mantém as mãos pequenas arredondadas. Os cinco personagens não foram alterados para esta amostra e nenhum rig foi feito.

## Evidências

- `simple/`: frente, três quartos, perfil, costas e detalhes da base com o PNG separado; material pintado, luz neutra e geometria cinza.
- `conjunto/`: o GLB final carregado novamente para verificar que o resultado não depende de um shader exclusivo da prévia.
- `simple_inicial/`: tentativa intermediária com o rosto na textura do Trellis, descartada após o esclarecimento do usuário.
- `pintura/`: alinhamento e pintura da **base limpa**, sem embutir a expressão.
- `beto_teste_sorriso.png`: apresentação feita com renders do modelo real.
- `expressao_transparencia.png`: demonstração da transparência do PNG.
- `verificacao_base_glb.json`, `verificacao_conjunto_glb.json`, `malhas_exportadas.json`: estrutura estática, UVs, normais e valores finitos.
- `separacao_da_expressao.json`: PNG RGBA e paridade das posições, índices e UVs da base antes e depois da pintura.
- `arquivos_finais.json`: caminhos, tamanhos e hashes dos cinco arquivos finais.

A cabeça foi inspecionada com a expressão desligada: olhos, sobrancelhas, boca e bochechas desaparecem. Nariz e orelhas continuam na base. A expressão usa malha/material separados, transparência BLEND e material sem iluminação. A base não tem skin nem animações. O conjunto tem 2 malhas (base e expressão), sem skin ou animações.

## Limite deste teste

Esta é uma amostra para avaliar estilo e desenho da expressão. A textura gerada/projetada ainda mostra irregularidades pequenas na gola e em algumas transições laterais do cabelo; não é uma aprovação de acabamento final. Troca animada de expressões, rig, poses e outros personagens ficam para depois da avaliação do usuário.

Estado: amostra entregue para avaliação; aprovação do usuário pendente.
