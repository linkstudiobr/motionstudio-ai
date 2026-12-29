# Solução de Problemas (Troubleshooting)

Problemas comuns e soluções no **MotionStudio AI**.

---

## 1. WebGL / Three.js falha na renderização offline no Windows

### Sintoma:
O vídeo renderiza com fundo preto onde deveria haver o elemento 3D, ou exibe aviso de WebGL context lost.

### Causa:
O Chromium headless no Windows pode não conseguir inicializar o driver OpenGL padrão sem uma sessão gráfica interativa.

### Solução:
Adicione `--gl=angle` no comando de renderização ou configure em `remotion.config.ts`:
```ts
Config.setChromiumOpenGlRenderer('angle');
```
O backend ANGLE traduz chamadas WebGL para Direct3D nativo do Windows, proporcionando máxima estabilidade e performance.

---

## 2. GSAP avisando "GSAP target not found"

### Sintoma:
Mensagens nos logs do Remotion durante a renderização:
`GSAP target [object NodeList] not found`.

### Causa:
Ocorre quando os seletores da timeline buscam elementos antes da montagem completa do DOM ou quando o elemento foi condicionalmente ocultado em determinados frames.

### Solução:
Utilize sempre o hook `useGsapTimeline` com verificação de montagem no `scopeRef` ou envolva seletores com checagem de existência:
```ts
if (!scope.current) return;
const elements = scope.current.querySelectorAll('.target');
if (elements.length > 0) {
  tl.fromTo(elements, ...);
}
```

---

## 3. Elementos piscando ou pulando entre frames (Glitches visuais)

### Sintoma:
Partículas, ruído ou distorções mudam bruscamente de lugar ao renderizar em abas paralelas.

### Causa:
Uso de `Math.random()`. Como as abas renderizam blocos de frames fora de ordem, o gerador não determinístico gera valores diferentes a cada execução.

### Solução:
Substitua por `createPRNG(seed)` de `src/utilities/deterministicRandom.ts`. Calcule a posição determinística de cada partícula em função do `frame`.

---

## 4. O comando `remotion render` demora muito para iniciar

### Causa:
Na primeira execução, o Remotion baixa e extrai o Chromium Headless Shell (~120 MB).

### Solução:
Isso só ocorre uma vez por máquina. A partir da segunda execução, o bundle e o binário ficam em cache, iniciando a renderização em poucos segundos.

