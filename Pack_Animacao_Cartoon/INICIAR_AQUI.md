# Pack de animação cartoon — comece aqui

## Para quem baixou

1. Extraia **a pasta inteira** do ZIP, mantendo `assets`, `src`, `node_modules`, `versoes` e `processo_de_criacao` juntas.
2. Abra um agente com acesso a essa pasta e peça para ler `AGENTS.md` e `instrucoes_de_animacao/README.md`.
3. Para ver os personagens no Windows, execute `INICIAR_ESTUDIO_V3.cmd`. Para os cenários, execute `INICIAR_ESTUDIO_CENARIOS.cmd`.
4. Em qualquer sistema com Node.js instalado, abra um terminal na raiz e rode `npm start`. Acesse `http://localhost:5178/v3.html` e `http://localhost:5178/cenarios.html`.

O ZIP inclui a dependência Three.js em `node_modules`. Não é necessário instalar os geradores de IA para usar os modelos já criados. Se essa dependência for removida, `npm ci` a restaura conforme o lockfile. O pack não embute o executável Node.js, navegador ou ffmpeg.

## O que você recebe

Cinco personagens Pixal com rig e 18 ações cada; expressões; cartoon com contorno e retícula; 61 peças de cenário; seis ambientes; três céus; modelos, imagens, scripts, versões anteriores e registros de criação. As tentativas antigas continuam disponíveis para comparação e estudo.

As instruções novas estão em `instrucoes_de_animacao/`. Há um prompt para copiar, templates de produção, um planejamento de exemplo e auxiliares matemáticos. Comece por uma história curta e teste um trecho antes de expandir.

## Limites e uso

Os estúdios são ferramentas de assets e preparação de cena. Não há um botão de filme completo ou comando MP4 pronto nesta versão. O agente prepara essa parte a partir do roteiro e das ferramentas disponíveis. Os GLBs levam materiais PBR; o shader cartoon é aplicado no runtime ou configurado na engine de destino.

Os exemplos de câmera são pontos de partida com teste geométrico, não aprovação artística de todo cenário. O agente deve conferir bordas, obstáculos, contatos e continuidade na produção real.

Use arquivos locais e caminhos relativos. Os scripts de geração antigos podem conter caminhos do computador do criador ou depender de ComfyUI/Trellis; não são necessários para abrir os assets finalizados. A distribuição contém esses registros como histórico, não as instalações desses serviços.

O criador disponibilizou este material para estudo e uso pelos alunos. Consulte `USO_E_CREDITOS.md` para a origem dos componentes e cuidados com novas mídias de terceiros.

Para conferir o guia: `node tools/validar_guia_animacao.mjs`. Para criar uma animação, copie `instrucoes_de_animacao/PROMPT_PARA_O_AGENTE.md` e informe a ideia.
