# Câmeras que respeitam o cenário

## A câmera do estúdio não é a câmera do filme

Os seis ambientes são conjuntos finitos. A vista de catálogo mostra a maquete completa, incluindo a borda do piso e o lado aberto do cômodo. Para a animação, o padrão é **imersivo**: o quadro deve parecer parte de um lugar contínuo. A vista de maquete só entra quando for uma escolha explícita de linguagem.

## Planejar uma região filmável

Para cada ambiente, registre: limites do piso, paredes existentes, lados abertos, altura dos elementos de fundo, obstáculos, caminho dos atores e região permitida para câmera. Use a composição real, já com transformações e escala.

| Ambiente | Limites e risco principal | Direção inicial |
|---|---|---|
| Sala/quarto | Piso 8 × 6 m; parede ao fundo em Z≈−3 e à esquerda em X≈−4; altura 2,85 m. Frente +Z e direita +X abertas. | Filmagem pelo lado aberto olhando para as paredes. Evitar vista aérea que revele a borda frontal do piso. |
| Sala de aula | Piso 9 × 8 m; paredes em Z≈−4 e X≈−4,5; altura 2,85 m. | Médios e detalhes com quadro/janelas ao fundo, sem passar pela parede esquerda. |
| Escola | Pátio de 25 m e fachada finita. Árvores, postes e bancos podem ocultar o ator. | Geral frontal e aproximações pelo pátio; confira o telhado e a borda do chão em toda a trajetória. |
| Bairro | Terreno de 38 m, rua de 28 m; as fachadas não compõem uma cidade infinita. | Eixo da rua e vistas de calçada. Evitar orbitais que revelem fundos vazios ou uma casa na frente do ator. |
| Praça | Terreno de 24 m e piso central de 9 m; poucos elementos no horizonte. | Médios com árvores/casa como fundo; detalhe/reação para variar sem afastar além do conjunto. |

As medidas são ponto de partida extraído dos presets atuais, não uma certificação de câmera. Uma composição editada precisa de nova checagem.

## Escolher planos com propósito

- **Situação:** localiza quem está onde; não precisa mostrar o piso inteiro.
- **Médio/duplo:** lê gesto e relação entre personagens.
- **Sobre o ombro:** mantém a relação espacial; ombro não cobre olhos ou objeto importante.
- **Detalhe:** mão, livro, maçaneta, reação pequena ou resultado de uma ação.
- **Reação/close:** acompanha mudança emocional; deixe espaço para a direção do olhar.

Alterne tamanho e direção o suficiente para tornar o corte legível. Mantenha o eixo de 180° de uma conversa e a direção do deslocamento. Para cruzar o eixo, use plano neutro ou movimento que situe o público. Não faça uma órbita de 360° para obter variedade.

## Movimento seguro

Comece com câmera fixa ou um push-in curto. Travelling lateral, pan e aproximação devem apoiar a ação. Prefira interpolação sem overshoot para posição/alvo. Um deslocamento discreto de alguns por cento é opção estética, não obrigação por plano.

Valide **todos os frames** da trajetória, não apenas os extremos. A câmera pode atravessar uma parede ou revelar uma borda no meio de um arco mesmo com início e fim corretos. Confira near plane, volume da câmera, alvos e objetos que entram na linha de visão. Distância câmera–alvo não prova ausência de colisão.

## Evitar bordas, costas falsas e céu abaixo do chão

1. Projete os limites reais do cenário no enquadramento final.
2. Lance raios pelas bordas do quadro para verificar se encontram paredes/piso/fundo válido. Amplie a checagem para o quadro inteiro e para o trajeto.
3. Inspecione o render: um raio pode atingir um objeto de costas ou uma placa fina sem representar fundo convincente.
4. Se faltar cobertura, aproxime/reoriente a câmera ou complete a geometria de fundo. Estenda piso, parede e decoração em uma cópia da produção; não altere o mestre.
5. Não use `DoubleSide`, desfoque, uma barra preta ou uma órbita automática para mascarar uma área que não foi construída.

O céu PNG é um fundo distante: não corrige buracos de chão ou de parede. Os interiores abertos podem exigir uma terceira parede ou extensão de cenário para um contraplano. Faça essa peça antes de aprovar o plano.

## Formato e margem

Planeje por formato. Um enquadramento seguro em 16:9 pode revelar teto aberto ou chão em 9:16. Recalcule câmera e layout; não corte automaticamente o vídeo horizontal. Uma margem inicial de 5–8% para ação/texto é apenas uma referência editorial. Confira a interface atual da plataforma ao preparar uma entrega específica.

`exemplos/camera-segura.mjs` oferece uma checagem geométrica conservadora para o cômodo de duas paredes. O exemplo testa ambos os formatos. Ela não verifica móveis, rostos ocultos, iluminação, materiais ou colisão de uma câmera em movimento. Isso exige revisão do plano real.
