# Integração real com este projeto

## Entradas e versões

- `v3.html`: elenco Pixal atual, rig e cartoon.
- `cenarios.html`: biblioteca de cenários e composições editáveis.
- `assets/Modelos refeitos no Pixal/`: cinco GLBs de origem; preservar.
- `assets/v3_pixal/rig/`: calibração, índices, pesos e dados específicos por personagem.
- `assets/cenarios/catalogo.js` / `catalogo.json`: catálogo de 61 peças e medidas.
- `assets/cenarios/cenas/presets.js` e `*.json`: seis ambientes iniciais.
- `src/v3/pixal.js`: `loadPixal(id)`, que monta o personagem com material original, rig, ações e rosto.
- `src/style/cartoon.js`: `CartoonStyle`, usado pelo elenco e pelos cenários.

`index.html`, V1/V2, amostras de Beto e `versoes/` são histórico para comparação. O V3 aprovado antes do cartoon está em `versoes/v3_pixal_original/`. O guia de estilo antigo em `docs/GUIA_DE_ESTILO.md` descreve também o pipeline anterior; para os modelos Pixal atuais, este guia e o runtime V3 são a referência de integração.

## Elenco e clipes existentes

| ID | Nome | Altura |
|---|---|---|
| `rafa` | Rafa | 1,85 m |
| `lua` | Lua | 1,76 m |
| `beto` | Beto | 1,48 m |
| `cida` | Cida | 1,58 m |
| `kai` | Kai | 1,98 m |

Os 18 IDs reais são: `idle`, `walk`, `run`, `wave`, `talk`, `jump`, `cheer`, `sad`, `think`, `point`, `dance`, `nod_yes`, `shake_no`, `sit`, `look_around`, `surprised`, `angry`, `shrug`.

Não use `push`, `carry`, máscaras corporais ou sincronização automática do motor antigo como se já existissem aqui. Os 18 clipes são uma base; novas ações específicas precisam ser implementadas e testadas sem estragar as já aprovadas.

## Coordenadas, unidades e composição

Metros, Y para cima, frente do asset em +Z. `rotation.y` do Three.js usa **radianos**. Os `yaw` dos presets atuais também usam radianos. O storyboard do outro pack usava graus; não misture os dois.

Carregue uma composição por seus IDs de catálogo, `params`, `pos`, `yaw` e `scale`. Uma referência humana do estúdio não deve ser exportada duas vezes quando um ator real ocupar o mesmo lugar. Mantenha a escala original do personagem; ajuste cenário e blocking de forma coerente.

## Uso mínimo, sem criar outro motor

Uma página de produção servida pelo mesmo projeto pode usar:

```js
import {loadPixal} from '/src/v3/pixal.js';
import {CartoonStyle} from '/src/style/cartoon.js';
import {samplePose} from '/instrucoes_de_animacao/exemplos/amostrar-v3.mjs';

const personagem = await loadPixal('beto');
scene.add(personagem.group);
const estilo = new CartoonStyle({width:3, dots:.65});
estilo.apply(personagem.group); // uma vez, depois de carregar

function seek(t) {
  samplePose(personagem, {
    clip:'idle', time:t, position:[.2,0,.5], yaw:0,
    eyes:'neutral', mouth:'smile', showDemoSeat:false
  });
  // Avaliar câmera, objetos e som visual a partir do mesmo t.
  estilo.update(renderer);
  renderer.render(scene,camera);
}
```

`scene`, `renderer` e `camera` são os objetos da página de produção, não variáveis globais garantidas pelo pack. A página precisa do importmap de Three.js, como os estúdios existentes. Use servidor HTTP: módulos e fetch não devem ser abertos por `file://`.

`samplePose` é um auxiliar para **uma pose/um clip por amostra**, com rosto explícito e tempo absoluto. Não faz blend, root motion, contato com cadeira, sincronização labial ou render de vídeo. Para blends, componha pesos/tempos absolutos antes do mixer, conforme o plano de animação.

## Determinismo: cuidado específico do V3

O preview usa relógio em tempo real. O `FaceController` também sorteia piscadas e formas de boca. Isso é adequado à demonstração, mas não garante que `seek(3)` e outra chamada `seek(3)` mostrem o mesmo rosto.

Para o filme, espere os assets carregarem; use seed fixa onde houver variação; derive movimentos de `t`; desative a fala/piscada automáticas e aplique eventos faciais explícitos **depois** de amostrar o clip. O auxiliar `amostrar-v3.mjs` faz esse último passo. Não altere o controlador compartilhado nem o rig só para capturar um frame.

O loop de preview pode chamar `seek(t)`, mas o resultado da cena não deve depender da ordem das chamadas. Teste tempos fora de ordem e o mesmo tempo repetido. Uma mudança de FPS não pode mudar a duração da história ou a trajetória.

## Cartoon e exportação

O GLB conserva geometria, materiais PBR, rig e clipes quando presentes. Contorno, cel e retícula são efeitos do runtime; configure `CartoonStyle` na página do filme ou um shader equivalente na engine de destino. Os arquivos `.style.json` descrevem a intenção de render, sem tornar o GLSL parte padrão do GLB.

Preserve luz/sombra coerentes em todos os planos do mesmo ambiente. Atualize o estilo ao trocar o tamanho de render, para manter contorno e pontos em pixels. Renderizar tudo muito pequeno e ampliar depois deixa o traço irregular.

## O que roda hoje

`npm start` inicia o servidor local na porta 5178. Os dois `.cmd` da raiz abrem os estúdios no Windows. `node tools/validar_guia_animacao.mjs` testa os auxiliares e as referências deste guia. Os scripts de auditoria das etapas anteriores podem depender dos caminhos locais das fontes; não são uma instalação obrigatória para quem baixar.

Não existem aqui `Film.scene`, `M.sp`, `npm run render`, `tools/voice.py` ou um exportador MP4 completo do pack 2D. Não prometa esses comandos antes de realmente integrar e verificar a capacidade necessária.
