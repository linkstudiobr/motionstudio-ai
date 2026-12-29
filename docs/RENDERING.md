# Guia de Renderização e Otimização

Instruções sobre resolução, formatos de exportação, aceleração gráfica e diagnóstico de renderização.

---

## 1. Comandos de Renderização

### Renderização Rápida via NPM Scripts
- **Vídeo Demo Master (16:9 Full HD 15s)**:
  ```bash
  npm run render:demo
  ```
- **Vídeo Vertical (9:16 para Reels/Shorts/TikTok)**:
  ```bash
  npm run render:vertical
  ```
- **Vídeo Quadrado (1:1 para Feeds)**:
  ```bash
  npm run render:square
  ```

### Renderização Customizada via Script CLI
```bash
node scripts/render-video.js <NomeDaComposicao> <nome_do_arquivo.mp4>
```
Exemplo:
```bash
node scripts/render-video.js DemoShowcase video_final.mp4
```

---

## 2. Configurações de Qualidade e Formatos

As configurações globais estão centralizadas em `remotion.config.ts`:

```ts
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(90);
Config.setOverwriteOutput(true);
Config.setChromiumOpenGlRenderer('angle');
```

- **ANGLE no Windows**: No ambiente Windows, a flag `--gl=angle` (ou `Config.setChromiumOpenGlRenderer('angle')`) utiliza Direct3D 11/12 para acelerar o WebGL do Three.js dentro do Chromium headless sem instabilidades de driver OpenGL.
- **Formato de Frames**: `jpeg` com qualidade 90 reduz o consumo de memória RAM em até 40% em relação a PNG descompactado, com fidelidade visual praticamente idêntica para Motion Graphics.

---

## 3. Renderização em Alta Resolução (4K)

Para renderizar em 4K UHD (3840×2160):
1. Defina a composição com `width={3840}` e `height={2160}` em `src/Root.tsx`.
2. Como alternativa para qualquer composição existente, use a flag de escala:
   ```bash
   npx remotion render src/index.ts DemoShowcase renders/demo_4k.mp4 --scale=2
   ```

---

## 4. Validação Técnica com FFprobe

O script `scripts/validate-video.js` inspeciona o arquivo gerado e emite um relatório com:
- Duração exata de vídeo e áudio.
- Codec de vídeo (`h264`, pixel format `yuvj420p` ou `yuv420p`).
- Codec de áudio (`aac`, taxa de amostragem `48000 Hz`, estéreo).
- Taxa de bits (bitrate médio).
- Tamanho em megabytes.

