# MotionStudio AI — Estúdio Profissional de Motion Graphics por Código

O **MotionStudio AI** é um ambiente profissional de criação, direção e controle de qualidade para Motion Graphics determinístico via código. Operando sob o **Master Motion Design System (v5.0 Universal)**, o estúdio combina os motores **Remotion** (React 19 + Three.js + GSAP), **HyperFrames** (HTML5 + CSS3 + Headless Chrome) e o **VoiceStudio** (síntese local de voz) em um pipeline robusto governado por contratos declarativos e portões estritos de qualidade.

---

## 🚀 Destaques da Arquitetura v5.0 Master

- **Governança por Contratos Declarativos**: Todo projeto é governado por um manifesto versionado (`pipeline_defs/production-manifest.json`) com schema estrito (`production-manifest.schema.json`), mapeando shots, timing in/out em frames, assets aprovados e hashes criptográficos SHA256.
- **Supervisor Mestre & Portões de Governança (Gates A a F)**: O `universal-master-quality-controller` orquestra a produção em estágios progressivos, bloqueando o render final no **Gate F** até a confirmação formal expressa do usuário.
- **Auditorias Estruturadas JSON**: Todas as auditorias retornam o formato padronizado com `{ skill, status, severity, score, rule, evidence, impact, fix, revalidation }`.
- **Amostragem Adaptativa Temporal**: Análise multi-frame por shot através do `adaptive-temporal-sampler.js`, cobrindo entrada, meio de ação/contato, repouso tipográfico, saídas e continuidade inter-cenas.
- **Correção Automática Protegida com Rollback**: Módulo `protected-auto-fix.js` com snapshot pré-alteração, diff detalhado, limites de tentativas e bloqueio para aprovação humana em alterações críticas (marca, produto, copy, personagem).
- **Resolução de Assets Multiplataforma**: Sistema agnóstico de sistema operacional (`asset-resolver.js`), corrigindo divergências de casing (ex: `Referencias` vs `referencias`) e atestando hashes SHA256.
- **Integridade Anatômica Comprovada por Pixels**: Prevenção ativa de bugs de SVG no Chromium com camada dupla de base sólida e comprovação visual decodificando rawvideo RGB24 via FFmpeg.
- **Dual-Engine Determinístico a 60 FPS**: Remotion para animações com rigs complexos e Three.js; HyperFrames para motion graphics leves e renders paralelos acelerados por GPU.

---

## 🛠️ Comandos Principais

```bash
# 1. Inspecionar o pipeline e as skills ativadas antes de alterar arquivos
node scripts/inspect-pipeline.js [manifest.json]

# 2. Executar o supervisor mestre de auditorias e governança (Gates A a F)
node scripts/universal-master-quality-controller.js

# 3. Executar a suíte completa de testes automatizados (24 assertions)
node scripts/test-master-system.js

# 4. Iniciar o Remotion Studio interativo no navegador
npm start

# 5. Renderizar o filme de produção aprovado (após liberação formal do Gate F)
node scripts/render-video.js LinkStudioFilm renders/LinkStudioFilm/filme_publicitario_60s.mp4

# 6. Validar conformidade técnica do arquivo MP4 com FFprobe
node scripts/validate-video.js renders/LinkStudioFilm/filme_publicitario_60s.mp4

# 7. Iniciar o Studio Web Local (Editor, Timeline, Player, Pedido em Texto e Campanha)
npm run studio:api   # Terminal 1: API local (porta 4173)
npm run studio       # Terminal 2: Interface Vite + Remotion Player (porta 5173)

# 8. Validar todo o sistema declarativo (personagens, marcas, estilos, formatos, áudio, Studio)
npm run validate:registry && npm run test:registry && npm run test:formats && npm run test:video && npm run test:audio && npm run test:studio && npm run typecheck
```

---

## 🎬 Como Criar Qualquer Vídeo do Zero em 5 Passos (Sem Escrever Código)

1. **Configure seu Brand Kit (`brands/linkstudio.json` ou aba Brand Kits no Studio):** informe logo, cores, fontes, WhatsApp, endereço, horário, Instagram e CTA padrão.
2. **Escolha ou crie seus Personagens (`characters/`):** use o elenco Pixal V3 (5 personagens), o novo elenco 2D (12 personagens em 3 famílias) ou crie um novo no Studio.
3. **Escolha o Estilo e Formato (`styles/` + `src/formats/safeZones.ts`):** selecione `flat-chibi`, `poster-limitado`, `cartoon-pintado` ou `editorial-comercial` e adapte automaticamente para `9:16`, `4:5`, `1:1` ou `16:9` com zonas seguras versionadas.
4. **Gere o Roteiro Declarativo (`projects/<id>/video.json`):** cole uma história/brief em texto ou parta de um dos 5 templates em `templates/`, ajuste na timeline/inspetor ou peça em texto com Diff validado.
5. **Gere Voz/Lip-Sync e Exporte:** rode `npm run audio:build -- projects/<id>/video.json` (VoiceStudio + visemas 60fps + trilha com ducking + `.srt`) e exporte no Studio após liberar o **Gate F**.

---

## 📁 Estrutura de Diretórios Canônica

```
├── AGENTS.md                                   # Constituição técnica e memória permanente de agentes
├── pipeline_defs/                              # Contratos de produção e registries
│   ├── production-manifest.schema.json         # Schema JSON formal do contrato
│   ├── production-manifest.json                # Contrato declarativo do projeto ativo
│   ├── skill-registry.json                     # Registry central com 131 capacidades
│   └── last-audit-report.json                  # Relatório consolidado da última auditoria
├── .agents/skills/                             # Diretório canônico único de execução do agente Antigravity (132 skills)
├── agent/                                      # Padrões e diretrizes complementares (director/patterns/reference)
├── scripts/                                    # Suíte de governança, validadores e render
│   ├── universal-master-quality-controller.js  # Supervisor master v5.0
│   ├── asset-resolver.js                       # Resolução case-sensitive multiplataforma
│   ├── protected-auto-fix.js                   # Snapshot, rollback e portão humano
│   ├── adaptive-temporal-sampler.js            # Amostragem adaptativa temporal
│   ├── inspect-pipeline.js                     # CLI de inspeção pré-render
│   ├── test-master-system.js                   # 24 testes automatizados do sistema
│   └── audit-rendered-images.js                # Prova visual por pixels RGB24 via FFmpeg
├── docs/                                       # Documentação e manuais do estúdio
│   ├── SKILL_REGISTRY.md                       # Inventário e agrupamento funcional
│   ├── ARCHITECTURE_GAP_ANALYSIS.md            # Diagnóstico de gaps e soluções de causa-raiz
│   ├── CHANGELOG_ARCHITECTURE.md               # Histórico técnico permanente
│   └── WORKFLOW.md                             # Pipeline universal em 10 etapas
├── Referencias/                                # Assets oficiais aprovados (ex: logo oficial da LinkStudio)
├── public/                                     # Mídias estáticas (áudios, narrações e fontes)
├── renders/                                    # Diretório de prévias e exportações MP4
└── src/                                        # Código-fonte React / Remotion / Three.js
```
