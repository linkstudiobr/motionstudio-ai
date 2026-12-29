# Fontes e seleção

Este guia sintetiza materiais fornecidos pelo criador e os adapta ao runtime atual. Os dois projetos de referência foram consultados em leitura; não foram modificados.

## Projeto 3D explicativo

Origem: `video estilo 3d simples de explicacao`.

Consultados: `AGENTE.md`, `docs/storyboard.md` e `docs/processos.md`. Aproveitados: plano por frase, mostrar o processo em ação, continuidade de composição, alternância de planos, coordenadas e atenção à câmera dentro de paredes, apoio em pisos de alturas diferentes e revisão de quadros antes do final.

Não foram importados: motor de storyboard antigo, catálogo de personagens antigo, comandos de voz/render, regras de postagem, configuração de canal ou obrigatoriedade de vídeo vertical. Os nomes de ações e o campo de giro desse motor não têm a mesma interface do V3.

## Motion Studio 2D

Origem: `motion-studio-pack`, na pasta fornecida pelo criador.

Consultados: `AGENTS.md`, `README.md`, `docs/01-workflow.md`, `02-movimento.md`, `05-critica.md`, `06-formatos.md`, `07-pegadinhas.md`, `presets/halftone-mascot.md` e os auxiliares de movimento em `engine/runtime/motion.js`.

Aproveitados: tempo absoluto, molas analíticas, continuidade ao mudar de alvo, atraso entre partes, preparação/acomodação, múltiplos formatos com reenquadramento, rascunho antes do final, folha de contato, frames consecutivos e revisão por timestamps.

Adaptados: deriva contínua virou movimento opcional de câmera; regras de corte viraram referências de ritmo; respiração por escala virou preferência por rig; metas de loudness viraram parâmetros de entrega; hold em poucos quadros virou uma escolha estilística. Em 24 fps, animar “em dois” corresponde a 12 poses/s; isso não é a mesma coisa que 12 fps para qualquer FPS de saída.

Não foram copiados: engine Canvas 2D, comandos de render/voz, presets gráficos incompatíveis, projetos de exemplo, fontes, músicas ou pastas `node_modules` desse outro pack. O guia não manda esperar aprovação por tempo, não muda a persona do agente nem presume autorização para serviços pagos.

O Motion Studio menciona como referências o estudo de motion design de `@0xMovez` e o curta `0xCodez/leviathan`. São créditos registrados no material de origem; esses conteúdos externos não foram reavaliados nesta etapa.

## Registro verificável

O arquivo `fontes.json` registra caminhos relativos, papel editorial e SHA-256 dos arquivos consultados. Os caminhos completos de origem ficam no registro do processo, para auditoria do criador. Os guias finais usam caminhos relativos ao pack e funcionam sem acesso às duas pastas de referência.
