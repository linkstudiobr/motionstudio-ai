# Movimento fluido, com intenção

## Peso e timing

Comece pela intenção do personagem. O olhar pode preceder a cabeça; a cabeça pode preceder o tronco; o braço chega ao gesto e depois assenta. Faça os atrasos em função da ação e da escala. Evite mover todas as partes no mesmo instante e na mesma curva.

Use preparação, ação e acomodação. Um gesto leve pode antecipar por alguns frames e assentar rapidamente; uma ação pesada pede aceleração mais lenta e reação mais longa. Valores como 0,1–0,25 s de preparação e 0,2–0,5 s de acomodação são pontos de partida editoriais, não limites do motor.

Interpolações suaves ajudam câmera e deslocamentos; arcos dão naturalidade às mãos. Molas analíticas servem para acomodação e movimento secundário, com overshoot pequeno e controlado. **Não aplique overshoot a um pé apoiado, a uma mão que segura algo ou à câmera perto de uma parede.** Fluidez não significa deixar tudo elástico.

Os auxiliares em `exemplos/movimento.mjs` calculam curvas por tempo absoluto. Não dependem do FPS nem da ordem dos frames. Eles não substituem a animação do esqueleto.

## Locomoção e contato

O clip `walk` movimenta as pernas; o deslocamento pelo cenário precisa ser dirigido separadamente. Relacione distância, duração e fase da passada. Meça o deslocamento do pé durante o apoio; ajustar só a velocidade do clip por intuição não prova que não há patinação.

Faça o corpo desacelerar antes de parar. Gire com o tronco acompanhando o percurso; evite virar 180° num frame. Para mudar de direção, use quaternions e o menor arco, sem interpolar Euler através da quebra de 360°.

O chão não é sempre Y=0: a calçada do kit fica em 0,20 m; o asfalto em 0,06 m. Considere degraus e objetos. Um único offset de grupo não resolve uma escada com apoios diferentes para cada pé.

## Transições de ação

Use sobreposição de pesos com soma normalizada, fases coerentes e tempos definidos pela linha do tempo. Uma faixa de 0,15–0,35 s pode iniciar uma transição comum, mas deve ser revisada. Pulo, tropeço, sentar e levantar exigem desenho próprio dos contatos.

Não reinicie `play()` a cada frame. Para tocar em tempo real, chame ao mudar de ação. Para render fora de ordem, reconstrua tempos e pesos de todas as ações ativas a partir de `t`; um crossfade acumulado por `dt` não basta.

O clip `sit` aprovado representa a **pose sentada**. Não confunda isso com uma sequência completa de aproximar-se, virar, dobrar os joelhos e apoiar o quadril. Posicione o assento e confira a altura real; mantenha a sola apoiada e os joelhos para a frente. Ao usar uma cadeira do cenário, desative o banquinho de demonstração do personagem.

## Interação e movimento secundário

Uma mão precisa alcançar a maçaneta ou o livro antes de o objeto responder. Use estados claros: livre → aproximação → contato → preso à mão → solto. O objeto deve manter a mesma transformação mundial na troca de pai, evitando saltos. Corrija uma trajetória que atravesse o corpo.

Não simule dedos inexistentes no modelo. Use a silhueta, a palma, a orientação do punho e o objeto para comunicar o gesto. Roupa e cabelo só devem ganhar movimento secundário se a estrutura suportar; não remodele ou re-rigue os arquivos aprovados sem necessidade.

## Rosto e fala

Olhos/sobrancelhas e boca são atlas separados. Preserve nariz e textura originais. Use uma expressão por intenção, com mudanças alinhadas a olhar, reação ou palavra; não sorteie emoções a cada frame. Uma piscada pode mascarar a troca de olhar, mas não deve esconder toda reação.

A fala automática do estúdio é uma demonstração aleatória, não sincronização labial precisa. Para um filme, programe boca e piscadas por tempo absoluto, usando palavras, energia do áudio ou visemas quando disponíveis. Em silêncio, a boca fecha. Nunca faça todos os personagens piscarem ou gesticularem juntos por acaso.

Em planos imóveis, respiração discreta, mudança de foco e reação do ouvinte podem sustentar a cena. Não escale o corpo inteiro fazendo o pé atravessar o piso; prefira o rig e a atuação já existentes.
