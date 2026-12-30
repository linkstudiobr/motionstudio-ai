# Relatório de Auditoria e Limpeza do Repositório (Fase 0)

**Data:** 29/12/2026  
**Branch:** `feat/studio-curtas`  
**Critério:** Todo arquivo no repositório precisa de motivo técnico ou operacional. Duplicatas exatas, caches e lixo saem imediatamente; conteúdo único com valor histórico vai para a lista **ARQUIVAR** e só é removido após aprovação expressa.

---

## 1. Resumo Executivo (Antes × Depois da Limpeza Segura)

> Medições do diretório de trabalho sem `.git` e sem `node_modules/`.

| Métrica | Antes | Depois (Limpeza Segura) | Economia Imediata |
|---|---:|---:|---:|
| **Total de arquivos (com `renders/` e `Referencias/` locais)** | 4.855 | 3.959 | **-896 arquivos** |
| **Tamanho total (com `renders/` e `Referencias/` locais)** | 3.044,97 MB | 2.712,87 MB | **-332,10 MB** |
| **Arquivos versionados no Git (sem `renders/` e `Referencias/`)** | 4.097 | 3.201 | **-896 arquivos** |
| **Tamanho versionado no Git (sem `renders/` e `Referencias/`)** | 2.115,28 MB | 1.783,18 MB | **-332,10 MB** |
| **Skills duplicadas (`skills/` vs `.agents/skills/`)** | 61 duplicadas | 0 (132 unificadas em `.agents/skills/`) | **100% consolidado** |
| **Duplicatas exatas SHA256 removidas (assets/projetos)** | 247 extras | 0 (exceto pacotes internos de skills) | **-326,05 MB** |

---

## 2. O que foi Executado Imediatamente (Seguro)

### 2.1 Consolidação de Skills (`MOVER` + `REMOVER` duplicatas)
- **38 skills únicas** movidas de `skills/` para a fonte canônica `.agents/skills/`.
- **61 pastas duplicadas** removidas de `skills/` e `agent/skills/motion-design` (já existentes em `.agents/skills/`).
- Referências atualizadas em `AGENTS.md`, `README.md` e `docs/SKILL_REGISTRY.md`.

### 2.2 Remoção de Caches e Temporários (`REMOVER`)
- `Pack_Animacao_Cartoon/node_modules/` removido e coberto por `**/node_modules/` no `.gitignore`.
- Arquivos temporários sem referência no código removidos da raiz:
  - `temp_script_dump.txt`
  - `scratch_transcripts.json`
  - `test_thalita.mp3`
  - `formatted_parts.json`
- `.gitignore` reforçado com: `**/node_modules/`, `renders/`, `Referencias/`, `temp_*`, `scratch_*`, `*.tmp`, `*.bak`, `*.log`.

### 2.3 Remoção de Duplicatas Exatas por SHA256 (`REMOVER`)
- **247 arquivos idênticos** removidos, preservando a cópia canônica de maior prioridade (`public/models/` > `Pack_Animacao_Cartoon/assets/v3_pixal/` > `assets/cenarios/` > `projects/`):
  - `Pack_Animacao_Cartoon/assets/v3_pixal/export/rafa/rafa_v3.glb` (70,22 MB, hash `c9d64f18fd5f`) — idêntico a `public/models/rafa_v3.glb`.
  - `Pack_Animacao_Cartoon/assets/v2_trellis/modelos_hq/rafa/rafa_hq_trellis_pbr_00001.glb` (30,04 MB, hash `eaa96342e849`) — idêntico a `rafa.glb`.
  - Cópias idênticas entre `assets/`, `processo_de_criacao/`, `versoes/`, `public/images/` e `projects/learnadapt-ia/`.

---

## 3. Inventário por Diretório e Classificação

| Diretório | Arquivos | Tamanho (MB) | Classificação | Motivo / Destino |
|---|---:|---:|---|---|
| `src/` | 190 | 1,54 MB | **MANTER** | Código-fonte React / Remotion / Three.js |
| `scripts/` | 80 | 0,33 MB | **MANTER** | Validadores, render, pipeline e VoiceStudio bridge |
| `pipeline_defs/` | 11 | 0,06 MB | **MANTER** | Manifestos YAML/JSON e registry de skills |
| `docs/` | 13 | 0,05 MB | **MANTER** | Documentação técnica e relatórios |
| `.agents/skills/` | 132 skills | ~6,00 MB | **MANTER** | Fonte canônica única das skills |
| `knowledge/prompts-library/` | 1.009 | 2,57 MB | **MANTER** | Base indexada por `scripts/search-prompts.js` |
| `public/models/` | 6 | 78,05 MB | **MANTER + OTIMIZAR** | Usado por `staticFile('models/...')` |
| `public/audio/` | 97 | 140,95 MB | **MANTER (revisar antigos)** | Narrações e SFX de composições |
| `public/images/` | ~77 | ~2,4 MB | **MANTER** | Logos e imagens estáticas |
| `projects/` | ~154 | ~58,3 MB | **MANTER** | Projetos existentes (`learnadapt-ia`, `placas-google-avaliacao`, `hyperframes_showcase`) |
| `Pack_Animacao_Cartoon/assets/v3_pixal/` | ~40 | ~270 MB | **MANTER + OTIMIZAR** | Rigs e exports canônicos V3 (Beto, Cida, Kai, Lua + rig Rafa) |
| `Pack_Animacao_Cartoon/assets/cenarios/` | 134 | 20,72 MB | **MANTER** | 61 assets modulares de cenário |
| `renders/` | 228 | 660,57 MB | **IGNORADO (`.gitignore`)** | Saídas de vídeo locais |
| `Referencias/` | 530 | 269,12 MB | **IGNORADO (`.gitignore`)** | Referências locais (inclui MP4 de 165,17 MB) |

---

## 4. Lista ARQUIVAR FORA DO REPO (Aguardando Sua Aprovação)

Os itens abaixo são **conteúdo histórico ou versões antigas** não referenciados pelo código em `src/` ou `scripts/`. **Nenhum deles foi apagado ainda.** Se você aprovar movê-los para fora do repositório (ex.: backup local/Drive), o repo cairá de **~1,78 GB** para **~650 MB** antes mesmo de otimizar os `.glb`:

| Caminho | Tamanho aprox. | Motivo |
|---|---:|---|
| `Pack_Animacao_Cartoon/processo_de_criacao/` | ~340 MB | Etapas intermediárias de criação, capturas e avaliações antigas |
| `Pack_Animacao_Cartoon/assets/v2_trellis/` | ~530 MB | Geração anterior V2 (substituída por `v3_pixal`) |
| `Pack_Animacao_Cartoon/assets/Modelos refeitos no Pixal/` | 217,05 MB | Modelos intermediários antes do rig final `v3_pixal/export/` |
| `Pack_Animacao_Cartoon/assets/beto_estilo_simples/` | 43,52 MB | Experimentos antigos do Beto |
| `Pack_Animacao_Cartoon/assets/v1_procedural/` | 23,29 MB | Versão procedural V1 (substituída por V3) |
| `Pack_Animacao_Cartoon/versoes/` | ~0,5 MB | Snapshots antigos de código |
| `Audio Integrantes A3/` | 3,54 MB | Áudios brutos sem referência em `src/` ou `scripts/` |

---

## 5. Proposta de Otimização de Binários Pesados (Aguardando Sua Aprovação)

Os 5 modelos canônicos V3 (`beto_v3.glb`, `cida_v3.glb`, `kai_v3.glb`, `lua_v3.glb`, `rafa_v3.glb`) têm **62,93 MB a 70,51 MB** cada (~339 MB no total) e geram avisos de arquivo > 50 MB no GitHub.

1. **Compressão Draco / Meshopt (`gltf-transform optimize`)**: pode reduzir cada `.glb` em ~60–80% sem perda visual perceptível (com validação visual antes de substituir).
2. **Git LFS**: rastrear `*.glb` e `*.mp4` no Git LFS para manter o histórico Git leve e clones rápidos.

