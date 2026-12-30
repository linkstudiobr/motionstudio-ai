/**
 * comfyui-client.js — Cliente HTTP oficial do MotionStudio AI para o serviço local ComfyUI
 * Uso:
 *   node scripts/comfyui-client.js status
 *   node scripts/comfyui-client.js run workflows/comfyui/flux_schnell_gguf_character_sheet.json renders/entregas/8A/elena_flux.png
 */
const fs = require('fs');
const path = require('path');

const COMFY_URL = process.env.COMFYUI_URL || 'http://127.0.0.1:8188';

async function getSystemStats() {
  const res = await fetch(`${COMFY_URL}/system_stats`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function runWorkflow(workflowPath, outputPngPath) {
  const absWf = path.resolve(workflowPath);
  const promptObj = JSON.parse(fs.readFileSync(absWf, 'utf8'));

  const statsBefore = await getSystemStats();
  const t0 = Date.now();

  const submitRes = await fetch(`${COMFY_URL}/prompt`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt: promptObj }),
  });
  if (!submitRes.ok) {
    throw new Error(`Falha ao enviar workflow: ${submitRes.status} ${await submitRes.text()}`);
  }
  const { prompt_id } = await submitRes.json();
  console.log(`[ComfyUI] Prompt enviado: ${prompt_id}`);

  let historyEntry = null;
  while (true) {
    await new Promise((r) => setTimeout(r, 1500));
    const hRes = await fetch(`${COMFY_URL}/history/${prompt_id}`);
    const hData = await hRes.json();
    if (hData[prompt_id]) {
      historyEntry = hData[prompt_id];
      break;
    }
  }

  const elapsedSec = ((Date.now() - t0) / 1000).toFixed(2);
  const statsAfter = await getSystemStats();

  if (historyEntry.status?.status_str === 'error') {
    throw new Error(`Erro na execução ComfyUI: ${JSON.stringify(historyEntry.status)}`);
  }

  const outputs = historyEntry.outputs || {};
  let savedImage = null;
  for (const nodeOut of Object.values(outputs)) {
    if (nodeOut.images && nodeOut.images.length > 0) {
      savedImage = nodeOut.images[0];
      break;
    }
  }
  if (!savedImage) {
    throw new Error('Nenhuma imagem retornada pelo workflow ComfyUI.');
  }

  const viewUrl = `${COMFY_URL}/view?filename=${encodeURIComponent(savedImage.filename)}&subfolder=${encodeURIComponent(savedImage.subfolder || '')}&type=${encodeURIComponent(savedImage.type || 'output')}`;
  const imgRes = await fetch(viewUrl);
  const buf = Buffer.from(await imgRes.arrayBuffer());

  const absOut = path.resolve(outputPngPath);
  fs.mkdirSync(path.dirname(absOut), { recursive: true });
  fs.writeFileSync(absOut, buf);

  const dev = statsAfter.devices?.[0] || {};
  const vramTotalGB = dev.vram_total ? (dev.vram_total / 1024 ** 3).toFixed(2) : '?';
  const vramFreeGB = dev.vram_free ? (dev.vram_free / 1024 ** 3).toFixed(2) : '?';
  const ramFreeGB = statsAfter.system?.ram_free ? (statsAfter.system.ram_free / 1024 ** 3).toFixed(2) : '?';

  console.log(`[ComfyUI] Concluído em ${elapsedSec}s -> ${absOut}`);
  console.log(`[ComfyUI] GPU: ${dev.name || 'AMD'} | VRAM Total: ${vramTotalGB} GB | VRAM Livre pós-run: ${vramFreeGB} GB | RAM Livre: ${ramFreeGB} GB`);

  return {
    promptId: prompt_id,
    elapsedSec: Number(elapsedSec),
    outputPath: absOut,
    device: dev.name,
    vramTotalGB,
    vramFreeGB,
    ramFreeGB,
  };
}

if (require.main === module) {
  const cmd = process.argv[2] || 'status';
  if (cmd === 'status') {
    getSystemStats()
      .then((s) => console.log(JSON.stringify(s, null, 2)))
      .catch((e) => {
        console.error('[ComfyUI] Offline:', e.message);
        process.exit(1);
      });
  } else if (cmd === 'run') {
    const wf = process.argv[3];
    const out = process.argv[4] || 'renders/entregas/8A/output.png';
    if (!wf) {
      console.error('Informe o caminho do workflow JSON.');
      process.exit(1);
    }
    runWorkflow(wf, out).catch((e) => {
      console.error('[ComfyUI] Erro:', e.message);
      process.exit(1);
    });
  }
}

module.exports = { getSystemStats, runWorkflow };

