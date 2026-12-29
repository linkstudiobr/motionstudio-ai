# Da ideia à animação

## 1. Definir a intenção

Identifique tema, duração, formato, personagens, cenário, tom, estilo e se haverá voz. Use o que já foi informado; proponha padrões razoáveis para detalhes secundários. Pergunte apenas o que mudar materialmente o resultado. Silêncio não equivale a aprovação quando uma aprovação for necessária.

O padrão deste pack é cartoon em 16:9 para YouTube. O formato, a duração e o tom pedidos pelo usuário prevalecem. Não suponha que toda história precise de narrador, música ou cortes rápidos.

Crie `producoes/<nome>/` com briefing, roteiro, plano de animação, lista de planos, composição, mídia local, revisões e saídas. Preserve os assets mestres e as versões históricas. O template `templates/BRIEFING.md` ajuda a começar.

## 2. Escrever o que acontece

Para cada frase ou beat, registre: **intenção → preparação → ação → reação/resultado**. O personagem deve fazer algo relacionado ao conteúdo. Uma câmera orbitando um boneco falando não substitui uma ação.

Em uma explicação, mostre o processo citado: abrir um livro, entregar um objeto, comparar duas alternativas, observar um resultado. Em uma cena dramática, um olhar ou uma pausa podem ser a ação principal. Não imponha partículas e gestos constantes a uma cena que pede silêncio.

Escolha primeiro os assets existentes em `assets/cenarios/catalogo.json` e o elenco V3. Não invente IDs. Use poucos elementos importantes por plano. Só crie o que faltar para contar a cena.

## 3. Planejar os planos e montar o espaço

Faça uma lista com início/fim, cenário, enquadramento, posição/alvo da câmera, ação principal, expressão, som e risco de borda/oclusão. Uma lista típica alterna plano de situação, plano médio, detalhe e reação. A variedade deve esclarecer a história.

Defina posições canônicas dos móveis e personagens por ambiente. Reuse essa composição nos cortes. Planeje percursos, assentos e áreas disponíveis para câmera antes de animar. Os interiores do catálogo são abertos como uma maquete: o enquadramento do estúdio não é uma câmera final de filme.

## 4. Bloquear e revisar barato

Monte poses-chave e câmeras com a duração real da voz, quando houver. Confira quadros no início, meio e fim de cada plano, nos extremos do movimento e imediatamente antes/depois de cortes. Revise também em movimento: imagens isoladas não revelam patinação, travadas ou emendas de loop.

Teste primeiro um trecho que represente os riscos: caminhada, transição para assento, interação com objeto e travelling. Corrija o mecanismo antes de replicar no filme inteiro.

## 5. Refinar em ordem

1. Atuação e silhueta.
2. Apoio dos pés, mãos, quadril e objetos.
3. Transições e continuidade entre planos.
4. Movimento secundário, rosto e som.
5. Luz cartoon, contorno, retícula e acabamento.

Preserve o visual aprovado; não repinte personagens para resolver erro de luz. Corrija a câmera ou complete o cenário antes de tentar esconder uma borda com desfoque.

## 6. Exportar e entregar

Confirme qual ferramenta de vídeo está disponível. Este projeto tem estúdios e exportação de GLB/PNG; não tem um comando pronto de MP4. Um agente que criar um filme deve preparar a linha do tempo e o render, testar o trecho e documentar o comando real usado. Não anuncie ferramentas do pack 2D como se estivessem instaladas aqui.

Rascunho de resolução menor para ritmo; render final depois da revisão. Entregue o vídeo quando solicitado, uma imagem de capa, fontes editáveis, lista dos assets usados e registro dos checks realmente feitos. Grave aprendizados relevantes em `processo_de_criacao/`.
