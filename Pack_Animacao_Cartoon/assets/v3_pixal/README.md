# Elenco V3 — Pixal

Abrir `http://localhost:5178/v3.html` com o servidor do projeto ativo (`npm start`), ou dar dois cliques em `INICIAR_ESTUDIO_V3.cmd` na raiz.

As fontes ficam em `assets/Modelos refeitos no Pixal/`. São somente leitura: o carregador usa seus materiais PBR completos (cor, ORM e normal), UVs e tangentes. A expressão é uma camada adicional, sem pintar a textura original.

- `rig/`: calibração em frações da altura, juntas, quatro influências por vértice, máscara de pele para limitar o decal e índices preparados para animação.
- `export/{personagem}/`: GLB com esqueleto e 18 animações, atlas PNG transparentes e metadados das expressões.
- `src/v3/pixal.js`: carregador e adaptação anatômica do clip sentado.
- `src/v3/studio.js`: estúdio independente, sem substituir as versões anteriores.

O GLB abre com expressão neutra e sorriso. As trocas de célula, piscar e fala são controlados pelo estúdio; os eventos faciais de cada animação estão no `metadata.json` para integração. GLTF não define animação de deslocamento UV como canal padrão.

Para usar em outra cena Three.js:

```js
import { loadPixal } from './src/v3/pixal.js';
const beto = await loadPixal('beto');
scene.add(beto.group);
beto.play('sit');
// Em cada frame: beto.update(deltaSeconds).
// Expressão manual: beto.faceTrack = null;
// beto.face.set({ eyes: 'happy', mouth: 'smile' });
```

O preparo reproduzível é `tools/prepare_v3.py` (Python, NumPy, Pillow e SciPy). Ele não escreve nos modelos de entrada. Relatórios e capturas ficam em `processo_de_criacao/V3_Pixal/`.
