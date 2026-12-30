/**
 * run-8b-consistency.js — Gera 6 cenas variadas da protagonista Elena via IP-Adapter Plus SDXL
 */
const fs = require('fs');
const path = require('path');
const { runWorkflow } = require('./comfyui-client');

const root = path.resolve(__dirname, '..');
const baseWf = JSON.parse(
  fs.readFileSync(path.join(root, 'workflows/comfyui/sdxl_ipadapter_scene.json'), 'utf8')
);

const SCENES = [
  {
    id: 'cena_1',
    seed: 202601,
    prompt: '2D painted cartoon illustration, thick dark ink outline, two-tone cel shading, young female reporter Elena with reddish-brown high ponytail, teal utility jacket and mustard yellow scarf, standing in a rainy city street at sunset, determined expression, holding notebook, medium shot, vertical composition',
  },
  {
    id: 'cena_2',
    seed: 202602,
    prompt: '2D painted cartoon illustration, thick dark ink outline, two-tone cel shading, young female reporter Elena with reddish-brown high ponytail, teal utility jacket and mustard yellow scarf, sitting inside a warm cozy neighborhood cafe with coffee cup, happy smiling expression, close-up shot',
  },
  {
    id: 'cena_3',
    seed: 202603,
    prompt: '2D painted cartoon illustration, thick dark ink outline, two-tone cel shading, young female reporter Elena with reddish-brown high ponytail, wearing a dark brown trench coat over cream shirt, inside a dusty old archive library holding a flashlight, surprised expression, dramatic lighting',
  },
  {
    id: 'cena_4',
    seed: 202604,
    prompt: '2D painted cartoon illustration, thick dark ink outline, two-tone cel shading, young female reporter Elena with reddish-brown high ponytail, wearing a yellow raincoat, standing on a city rooftop at night under purple moonlight, worried cautious expression, wind blowing',
  },
  {
    id: 'cena_5',
    seed: 202605,
    prompt: '2D painted cartoon illustration, thick dark ink outline, two-tone cel shading, young female reporter Elena with reddish-brown high ponytail, wearing a light cream blazer, inside a bright modern TV studio with microphone, laughing joyful expression',
  },
  {
    id: 'cena_6',
    seed: 202606,
    prompt: '2D painted cartoon illustration, thick dark ink outline, two-tone cel shading, young female reporter Elena with reddish-brown high ponytail, teal utility jacket and mustard scarf, walking through a sunlit park square at golden hour, confident waving gesture, wide shot',
  },
];

async function main() {
  const results = [];
  const tmpWf = path.join(root, 'renders/entregas/8B/_tmp_ipadapter_wf.json');

  for (const s of SCENES) {
    const wf = JSON.parse(JSON.stringify(baseWf));
    wf['3'].inputs.seed = s.seed;
    wf['6'].inputs.text = s.prompt;
    wf['9'].inputs.filename_prefix = `elena_${s.id}`;
    fs.mkdirSync(path.dirname(tmpWf), { recursive: true });
    fs.writeFileSync(tmpWf, JSON.stringify(wf, null, 2));

    const outEntrega = path.join(root, 'renders/entregas/8B/cenas', `${s.id}.png`);
    const outPublic = path.join(root, 'public/images/cenas/elena', `${s.id}.png`);
    fs.mkdirSync(path.dirname(outPublic), { recursive: true });

    if (fs.existsSync(outEntrega) && fs.statSync(outEntrega).size > 50000) {
      fs.copyFileSync(outEntrega, outPublic);
      results.push({ id: s.id, elapsedSec: 0, cached: true });
      continue;
    }

    const r = await runWorkflow(tmpWf, outEntrega);
    fs.copyFileSync(outEntrega, outPublic);
    results.push({ id: s.id, elapsedSec: r.elapsedSec, vramFreeGB: r.vramFreeGB, ramFreeGB: r.ramFreeGB });
  }

  if (fs.existsSync(tmpWf)) fs.unlinkSync(tmpWf);
  fs.writeFileSync(
    path.join(root, 'renders/entregas/8B/consistency-metrics.json'),
    JSON.stringify({ model: 'SDXL 1.0 + IP-Adapter Plus', scenes: results }, null, 2)
  );
  console.log('[DONE] 6 cenas IP-Adapter concluídas!');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

