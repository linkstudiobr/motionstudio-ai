# Beto — cores sólidas, nariz 3D e expressão separada

## Pedido

Eliminar recortes e emendas de pintura visíveis na lateral da amostra anterior. Testar uma referência com cores lisas, sem sombras ou textura pintada, e separar luz/contorno por cel shader. Manter a expressão aprovada, retirando bochechas do PNG: somente olhos, sobrancelhas e boca em 2D. Nariz precisa ter volume 3D visível de perfil. Continuar somente com Beto estático, sem rig.

## Causa observada

A versão anterior misturava a textura do Trellis com a imagem frontal. Essa combinação pintava tecido, sombras e brilhos no albedo e a transição entre projeção frontal e textura lateral ficava exposta. A nova versão não deve usar essa projeção misturada.

## Critérios

- Referência nova gerada localmente com materiais de cor uniforme, sem expressão.
- Reconstrução Trellis preservada como intermediária, com registro de seed e workflow.
- Cores finais uniformes por material em toda a volta. Sombras produzidas pela iluminação, não gravadas na cor.
- Nariz como geometria separada no modelo, com projeção real em perfil; sem nariz desenhado no PNG.
- Mesmos olhos, sobrancelhas e sorriso da amostra aprovada; expressão em PNG RGBA independente e com controle de visibilidade.
- Frente, ¾, perfil e costas em modo cor pura, cinza e cel shader; verificar também com luz invertida.
- Exportar base e conjunto sem skins e sem animações; preservar versões anteriores.

## Organização

`01_diagnostico/`: screenshot do usuário, decisões e fontes.

`02_referencias/`: referência lisa local.

`03_workflows/`: grafos API e históricos ComfyUI.

`04_modelos/`: saídas brutas e modelos tratados.

`05_avaliacao/`: renders reais, verificações e comparação.

Estado: em execução; aprovação da nova versão pendente.
