# Beto — teste de estilo simples e uma expressão

## Direção solicitada pelo usuário

Nova referência recebida em 05/11/2026. Substitui o teste anterior de dedos separados: o usuário quer mãos pequenas arredondadas sem dedos, em um estilo mais simples e bonito que combine com essa escolha. O rosto deste teste **deve ter uma expressão**, com olhos mais elaborados (brancos, pupilas e pálpebras), inspirada na imagem fornecida. A instrução anterior de cabeça sem olhos e boca não se aplica a esta amostra de expressão.

Escopo: somente Beto, uma expressão sorridente, modelo estático sem ossos ou animações. Preservar identidade, cabelo e roupa do Beto. Usar a imagem nova como referência de linguagem visual, sem copiar a roupa da criança.

## Critérios

- Mãos arredondadas compactas, punhos definidos, sem dedos ou aparência de luvas infladas.
- Volumes simples, cores pintadas e limpas, traço e detalhes gráficos coerentes com a referência.
- Olhos com branco aparente, pupilas, pálpebras e sobrancelhas; uma expressão simpática legível.
- Vão entre pernas e separação das mãos em relação ao corpo.
- Verificar frente, três quartos, perfil e costas do GLB real; não apresentar concept 2D como resultado 3D.
- GLB sem skins e sem animations; originais preservados.

## Processo

1. Editar o Beto usando Qwen Image 2.1 local com duas referências: identidade e estilo.
2. Inspecionar o concept e corrigir o que conflita com a direção solicitada.
3. Reconstruir no Trellis 2 local e inspecionar a malha e as texturas.
4. Preparar prévia e arquivo para avaliação do usuário.

As tentativas anteriores e downloads parciais do UltraTex foram preservados. O download de pesos foi interrompido para concentrar este teste na nova direção visual.

## Esclarecimento sobre a expressão

O usuário esclareceu durante a execução que a expressão deve continuar **separada em textura**. O concept com rosto serve para definir o desenho; o modelo base terá a cabeça limpa. Entregar PNG RGBA da única expressão sorridente, GLB base sem expressão e prévia composta com a expressão como malha/material separados. O primeiro Trellis com a expressão embutida foi apenas uma tentativa intermediária e não é o formato final.

Estado: amostra entregue para avaliação; aprovação do usuário pendente.


## Expressão independente

O desenho foi construído em SVG editável (`assets/beto_estilo_simples/expressoes/sorriso.svg`) para controlar olhos, pupilas, brilho, pálpebras, sobrancelhas, sorriso e transparência. É rasterizado em PNG RGBA 2048 × 1200. Nariz e orelhas pertencem à cabeça 3D; o PNG contém somente os elementos da expressão.

A base é regenerada no Trellis a partir do concept `beto_base_sem_rosto_94102.png`, sem olhos, sobrancelhas, boca ou blush. A pintura frontal limpa desse concept pode ser recuperada nas UVs, sem embutir a expressão. O PNG é aplicado por uma malha de decal separada, com pequeno afastamento físico para evitar sobreposição de profundidade. O material da expressão é transparente e sem iluminação para manter o desenho legível. O GLB base e a prévia composta são exportações distintas.
