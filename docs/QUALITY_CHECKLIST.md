# Checklist de Qualidade Visual e Técnica — v2.0

Antes de considerar qualquer novo vídeo concluído, realize a verificação dos seguintes itens:

---

## 0. Padrões Globais Obrigatórios (v2.0)
- [ ] **60 FPS**: A composição em `Root.tsx` tem `fps: 60`. O arquivo MP4 tem `r_frame_rate: "60/1"` confirmado por ffprobe.
- [ ] **Resolução mínima**: Nenhuma dimensão abaixo de 1280px. Padrão: 1080×1920 (9:16) ou 1920×1080 (16:9).
- [ ] **Zero Emojis**: Nenhum emoji Unicode visível no vídeo. Todos os ícones são Lucide SVG ou SVG inline.
- [ ] **Tipografia mínima (9:16)**: Títulos >= 4.5rem, subtítulos >= 2.4rem, labels >= 1.4rem, contadores >= 5rem.

---

## 1. Qualidade Visual e Direção de Arte
- [ ] **Legibilidade**: Todos os textos permanecem legíveis mesmo contra fundos dinâmicos e partículas.
- [ ] **Hierarquia Tipográfica**: O título principal possui destaque evidente em relação a subtítulos e descritivos.
- [ ] **Ritmo e Easing**: Nenhuma animação entra ou sai com movimento linear artificial. Todas possuem curvas de aceleração/desaceleração suaves (`easeOutExpo`, spring).
- [ ] **Consistência de Cores**: As cores pertencem à paleta escolhida (ex: `cyberTech` com ciano e magenta) sem cores aleatórias sem propósito.
- [ ] **Enquadramento e Margens**: Nenhum texto ou elemento visual essencial está cortado nas bordas da tela (respeito à zona de segurança de pelo menos 60px).
- [ ] **Profundidade e Luz**: Presença de gradientes de iluminação, sombras e elementos 3D/partículas para evitar visual plano de apresentação de slides.

---

## 2. Qualidade Técnica e Renderização
- [ ] **Determinismo 100%**: Animações testadas e renderizadas sem depender de tempo real ou timers assíncronos.
- [ ] **Áudio Sincronizado**: Trilha sonora possui fade-in inicial, fade-out suave no final e os impactos visuais coincidem com o ritmo do áudio.
- [ ] **Sem Frames Pretos**: Não há cortes abruptos para tela preta durante a transição entre cenas.
- [ ] **60 FPS Confirmado**: `r_frame_rate` = "60/1" no ffprobe — NÃO apenas "fps: 60 no código".
- [ ] **Resolução Correta**: `width` × `height` correto para o formato. Mínimo: 1280 em qualquer dimensão.
- [ ] **Validação com FFprobe**: Executar `ffprobe -v error -show_entries format=duration,size:stream=width,height,r_frame_rate,codec_name -of json "renders/arquivo.mp4"` e confirmar todos os campos.
- [ ] **Codec**: `codec_name = "h264"` para vídeo, `codec_name = "aac"` para áudio.
- [ ] **Tamanho e Desempenho**: Arquivo final em `renders/` com bitrate adequado (1.5–8 Mbps para 1080p 60fps).
- [ ] **FFmpeg**: Usar `-fps_mode vfr` (não `-vsync vfr` depreciado no ffmpeg 9.0.2+).

