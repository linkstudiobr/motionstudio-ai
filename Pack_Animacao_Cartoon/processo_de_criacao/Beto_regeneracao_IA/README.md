# Beto — regeneração com IA local

## Pedido em vigor

Regenerar somente o Beto no ComfyUI local. Entregar um modelo 3D estático para avaliação. **Sem ossos, skinning ou animações nesta etapa.** O rosto deve vir sem olhos, sobrancelhas e boca; manter cabeça, nariz e orelhas para receber expressões separadas depois. A versão com mãos construídas por código foi rejeitada pelo usuário (aparência de luva inflada) e não é a referência de aprovação.

## Critérios de avaliação

- Preservar cabelo preto repartido, cabeça grande, corpo baixo e robusto, colete azul, camisa branca, gravata escura, calça cinza, sapatos pretos e bolsa marrom transversal.
- Mãos proporcionais ao corpo, com punho mais estreito, palma compacta, polegar identificável e dedos separados e afilados. Inspecionar frente, costas e perfil em material cinza também.
- Pernas separadas por espaço real na geometria. Inspecionar axilas, gola, bolsa, punhos, pescoço e linha do cabelo em vários ângulos.
- Cores e materiais limpos, sem pedaços de roupa ou cabelo pintados sobre a pele. Avaliar textura sem iluminação e depois sob iluminação neutra.
- Arquivo GLB independente, sem skins, joints ou animations; originais preservados.
- Salvar referências, prompts, seeds, workflows API, histórico de execução, tentativas e imagens de inspeção nesta pasta.

## Investigação inicial

Há um workflow UltraTex de 10 vistas instalado. Os nós estão disponíveis, mas na verificação inicial faltam pesos FLUX.2 Klein base 9B, codificador Qwen3 8B, VAE e as duas LoRAs do UltraTex. O decoder de foreground já existe.

O Trellis 2 nativo está funcional com pesos INT8. O pacote customizado ComfyUI-Trellis2 contém suporte multivista, mas falha ao importar por dependências ausentes (`pymeshlab` na inicialização registrada). Um batch de imagens no nó nativo gera vários objetos; não equivale a reconstrução multivista de um objeto. O método deve ser registrado corretamente nas execuções.

O Qwen Image 2.1 instalado permite editar as referências mantendo identidade. A referência antiga mostra as mãos de perfil, com dedos sobrepostos, e precisa ser melhorada antes da reconstrução.

## Organização

- `01_investigacao/`: disponibilidade de nós, dependências, fontes e decisões.
- `02_referencias/`: entradas, candidatos e vistas aprovadas internamente.
- `03_workflows/`: grafos exatos enviados ao ComfyUI e históricos.
- `04_modelos/`: tentativas preservadas e mapas de textura.
- `05_avaliacao/`: vistas reais do modelo, detalhes e relatório.

Estado: em execução. Nenhuma versão regenerada foi aprovada pelo usuário.


## Redirecionamento do usuário

O teste foi substituído pela direção em `../Beto_estilo_simples/`: mãos arredondadas sem dedos e uma expressão mais elaborada. O job 1536 anterior foi interrompido e os downloads UltraTex foram interrompidos com os arquivos parciais preservados. Não houve aprovação ou rig deste teste.
