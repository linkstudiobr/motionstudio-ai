# Instalação e Preparação do Ambiente

Este guia descreve os requisitos de sistema e passos para configurar o ambiente do **MotionStudio AI**.

---

## 1. Requisitos de Sistema

- **Sistema Operacional**: Windows 10/11, macOS ou Linux.
- **Node.js**: v18.0.0 ou superior (testado com sucesso no Node.js v26.12.1).
- **Gerenciador de Pacotes**: npm v9+ ou pnpm/yarn.
- **FFmpeg & FFprobe**: Versão 5.0+ instalada e acessível via `PATH`.
  - No Windows, pode ser instalado facilmente via WinGet:
    ```powershell
    winget install Gyan.FFmpeg
    ```
  - Verifique a instalação:
    ```powershell
    ffmpeg -version
    ffprobe -version
    ```

---

## 2. Instalação das Dependências

No diretório do projeto, instale as dependências:

```bash
npm install
```

As dependências principais incluem:
- `remotion`, `@remotion/cli`, `@remotion/media-utils`, `@remotion/three`
- `gsap`
- `three`, `@types/three`
- `react`, `react-dom`
- `typescript`

---

## 3. Verificação do Ambiente

Execute a verificação de integridade e tipos:

```bash
npm run typecheck
```

Para listar as composições configuradas:

```bash
npx remotion compositions src/index.ts
```

Se o Chromium headless do Remotion ainda não estiver presente, ele será baixado automaticamente na primeira execução.

