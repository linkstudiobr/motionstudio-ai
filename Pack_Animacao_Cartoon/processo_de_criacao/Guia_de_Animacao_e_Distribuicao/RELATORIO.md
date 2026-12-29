# Guia de animação e distribuição — 06/11/2026

## Pedido e escopo

O criador pediu absorver apenas o que fosse útil de dois packs locais, deixar as instruções no projeto atual e compactar o projeto inteiro para compartilhar com o público. Esta etapa prepara o guia e a distribuição; não recebeu roteiro para renderizar um novo filme.

## Seleção e adaptação

Foram consultados 12 arquivos dos projetos 3D explicativo e Motion Studio 2D. A seleção aproveita plano de ação por frase, atuação, massa, preparação/acomodação, tempo absoluto, continuidade, variedade de enquadramentos, rascunhos e revisão por frames/timestamps.

As instruções novas estão em `instrucoes_de_animacao/`: sete guias de produção/integração/revisão, um registro de fontes e adaptações, prompt para o agente, quatro templates e exemplos auxiliares. `AGENTS.md` e `INICIAR_AQUI.md` na raiz indicam a entrada para quem baixar o pack.

Não foram copiados motores, catálogos, exemplos completos, vozes ou dependências dos outros projetos. Regras incompatíveis foram adaptadas: sem obrigação de câmera sempre em movimento, sem eliminar o contorno aprovado, sem impor vídeo vertical ou supor que comandos do outro motor existem aqui. Nenhum timeout foi tratado como autorização do usuário.

## Cuidados específicos encontrados

Os interiores atuais são maquetes abertas; o guia explica como filmar de maneira imersiva e completar o conjunto quando um contraplano exige outra parede. Há um mapa dos limites dos seis ambientes e orientações de raio, projeção, colisão, margem e reenquadramento.

O FaceController do preview sorteia piscadas e movimentos de boca. Isso foi explicitado como limitação para um filme determinístico. O exemplo de amostragem aplica rosto por tempo/expressão explícitos após avaliar a pose. Os rigs, texturas e controladores compartilhados não foram alterados.

Também ficou explícito que `sit` é a pose sentada; aproximar, virar, sentar e levantar precisam de planejamento de contato. O runtime atual não tem automaticamente as máscaras, os clipes extras e o exportador de vídeo do pack anterior.

## Exemplos e verificação

`node tools/validar_guia_animacao.mjs` verifica IDs reais de assets/clipes, continuidade de quatro planos em 16 s, curvas analíticas, estabilidade ao amostrar tempos fora de ordem e o contrato do auxiliar facial com um personagem simulado.

O exemplo de câmera foi amostrado a 60 Hz nos formatos 16:9 e 9:16: **1.928 câmeras**, com uma grade de **99 raios** por câmera. Dois controles negativos verificam se a checagem detecta câmera atrás de parede e fundo descoberto. Os testes passaram. Essa é uma verificação parcial do piso e de duas paredes; não é um render do filme nem uma avaliação visual de atores e móveis. Os guias exigem a revisão real antes de aprovar uma produção.

`fontes_locais.json` registra origens e hashes; `instrucoes_de_animacao/fontes.json` guarda os nomes relativos para a versão distribuída. Os projetos de origem permaneceram em leitura.

## ZIP completo

O empacotador `tools/empacotar_projeto.py` cria um ZIP64 fora da pasta de origem, com **todos os arquivos** do projeto, inclusive modelos originais, V1/V2/V3, tentativas, cenários, dependência Three.js e material do processo. O inventário inicial tinha aproximadamente 1,91 GB; a contagem e o tamanho finais são medidos no manifesto da entrega.

O ZIP contém `MANIFESTO_DO_ZIP.json`, com caminho, tamanho e SHA-256 de cada arquivo de origem. O empacotador reabre e lê cada entrada, conferindo CRC, SHA-256, contagem e estabilidade dos arquivos durante a cópia. O resultado, tamanho final e hash do ZIP ficam no arquivo `.verificacao.json` e no `.sha256` ao lado do ZIP, evitando a autorreferência impossível de colocar o hash final dentro do próprio arquivo.

Destino desta entrega: pasta `C:/Users/WillianIA/Documents/Entregas Animacao Cartoon/`, arquivo `Pack_Animacao_Cartoon_Completo_2026-11-06.zip`. O relatório externo de verificação é a evidência final do empacotamento. Nenhum upload no Drive foi realizado.
