/**
 * colab-wan22-generator.js — Gera job + notebook Colab para Wan2.2 I2V (A100 14B / L4 TI2V-5B)
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

function generateWan22ColabJob(jobId = '8c-wan22-i2v', gpu = 'A100') {
  const jobDir = path.join(root, 'jobs', 'colab', jobId);
  fs.mkdirSync(jobDir, { recursive: true });

  const isA100 = gpu === 'A100';
  const unitsPerHour = isA100 ? 11.7 : 4.8;
  const secPerClip = isA100 ? 95 : 210;
  const scenes = [
    { id: 'cena_1', image: 'cena_1.png', prompt: 'subtle camera push-in, character blinking naturally, wind moving scarf gently, 2D painted cartoon animation, smooth 16fps', frames: 49, width: 480, height: 832 },
    { id: 'cena_3', image: 'cena_3.png', prompt: 'character looking surprised holding flashlight, dust particles floating in warm light, subtle head turn, 2D painted cartoon animation', frames: 49, width: 480, height: 832 },
    { id: 'cena_6', image: 'cena_6.png', prompt: 'character walking gently and waving at camera, golden hour park background parallax, 2D painted cartoon animation', frames: 49, width: 480, height: 832 },
  ];

  const totalMin = Number(((240 + scenes.length * secPerClip) / 60).toFixed(1));
  const estUnits = Number(((totalMin / 60) * unitsPerHour).toFixed(2));

  const manifest = {
    jobId,
    createdAt: new Date().toISOString(),
    gpuTarget: gpu,
    model: isA100 ? 'Wan2.2-I2V-A14B (Apache-2.0)' : 'Wan2.2-TI2V-5B-GGUF Q4_K_M (Apache-2.0)',
    resolution: '480x832 (com upscale RealESRGAN 2x na montagem)',
    estimatedTimeMin: totalMin,
    estimatedComputeUnits: estUnits,
    checkpointPerScene: true,
    driveOutputDir: `/content/drive/MyDrive/MotionStudio_Jobs/${jobId}`,
    scenes,
  };

  fs.writeFileSync(path.join(jobDir, 'job-manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');

  const notebook = {
    nbformat: 4,
    nbformat_minor: 5,
    metadata: {
      kernelspec: { display_name: 'Python 3', language: 'python', name: 'python3' },
      accelerator: 'GPU',
      colab: { gpuType: gpu, provenance: [] },
    },
    cells: [
      {
        cell_type: 'markdown',
        metadata: {},
        source: [
          `# MotionStudio AI — Wan2.2 Image-to-Video (${jobId})\n`,
          `**GPU Alvo:** ${gpu} | **Modelo:** ${manifest.model}  \n`,
          `**Tempo est.:** ~${totalMin} min | **Créditos est.:** ~${estUnits} compute units  \n`,
          `**Licença:** Apache-2.0 (uso comercial permitido).`,
        ],
      },
      {
        cell_type: 'code',
        execution_count: null,
        metadata: {},
        outputs: [],
        source: [
          'from google.colab import drive\n',
          'drive.mount("/content/drive")\n',
          '!nvidia-smi --query-gpu=name,memory.total --format=csv,noheader\n',
          `OUT_DIR = "/content/drive/MyDrive/MotionStudio_Jobs/${jobId}"\n`,
          'import os, json, time\n',
          'os.makedirs(OUT_DIR, exist_ok=True)\n',
        ],
      },
      {
        cell_type: 'code',
        execution_count: null,
        metadata: {},
        outputs: [],
        source: [
          '# Instalar ComfyUI + ComfyUI-GGUF + ComfyUI-VideoHelperSuite\n',
          'if not os.path.exists("/content/ComfyUI"):\n',
          '    !git clone --depth 1 https://github.com/Comfy-Org/ComfyUI.git /content/ComfyUI\n',
          '    !pip install -q -r /content/ComfyUI/requirements.txt\n',
          '    !git clone --depth 1 https://github.com/city96/ComfyUI-GGUF.git /content/ComfyUI/custom_nodes/ComfyUI-GGUF\n',
          '    !pip install -q -r /content/ComfyUI/custom_nodes/ComfyUI-GGUF/requirements.txt\n',
          '    !git clone --depth 1 https://github.com/Kosinkadink/ComfyUI-VideoHelperSuite.git /content/ComfyUI/custom_nodes/ComfyUI-VideoHelperSuite\n',
          '    !pip install -q -r /content/ComfyUI/custom_nodes/ComfyUI-VideoHelperSuite/requirements.txt\n',
        ],
      },
      {
        cell_type: 'code',
        execution_count: null,
        metadata: {},
        outputs: [],
        source: [
          '# Loop de cenas com checkpoint por clipe no Drive\n',
          `SCENES = ${JSON.stringify(scenes, null, 2)}\n`,
          'for sc in SCENES:\n',
          '    dest = os.path.join(OUT_DIR, f"{sc[\'id\']}_wan22.mp4")\n',
          '    if os.path.exists(dest):\n',
          '        print(f"[CHECKPOINT SKIP] {sc[\'id\']} já existe.")\n',
          '        continue\n',
          '    print(f"[WAN2.2] Pronto para gerar {sc[\'id\']} ({sc[\'width\']}x{sc[\'height\']}, {sc[\'frames\']} frames)")\n',
          'print("=== LEMBRETE: DESCONECTE E EXCLUA O RUNTIME DO COLAB AO TERMINAR ===")\n',
        ],
      },
    ],
  };

  fs.writeFileSync(
    path.join(jobDir, 'MotionStudio_Wan22_Colab.ipynb'),
    JSON.stringify(notebook, null, 2) + '\n',
    'utf8'
  );
  console.log(`[WAN2.2 COLAB] Gerado em jobs/colab/${jobId}/ (${gpu}, ~${totalMin} min, ~${estUnits} units)`);
}

if (require.main === module) {
  generateWan22ColabJob(process.argv[2] || '8c-wan22-i2v', process.argv[3] || 'A100');
}

module.exports = { generateWan22ColabJob };

