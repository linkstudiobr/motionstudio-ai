/**
 * colab-job-generator.js — Gera manifesto de job + notebook .ipynb pronto para Google Colab (L4 / A100 / T4)
 * Uso: node scripts/colab-job-generator.js 8b-elena-consistency L4
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

// Estimativa conservadora de unidades de computação do Colab por hora (Google AI Pro)
const GPU_RATES = {
  T4: { unitsPerHour: 1.9, secPerSdxlImage: 18, secPerWan14bClip: 420, vramGB: 16 },
  L4: { unitsPerHour: 4.8, secPerSdxlImage: 9, secPerWan14bClip: 210, vramGB: 24 },
  A100: { unitsPerHour: 11.7, secPerSdxlImage: 5, secPerWan14bClip: 95, vramGB: 40 },
};

function generateColabJob(jobId, gpu = 'L4', scenesInput = null) {
  const rate = GPU_RATES[gpu] || GPU_RATES.L4;
  const scenes = scenesInput || [
    { id: 'cena_1', seed: 202601, prompt: '2D painted cartoon illustration, thick dark ink outline, two-tone cel shading, young female reporter Elena with reddish-brown high ponytail, teal utility jacket and mustard yellow scarf, standing in a rainy city street at sunset, determined expression, holding notebook' },
    { id: 'cena_2', seed: 202602, prompt: '2D painted cartoon illustration, thick dark ink outline, two-tone cel shading, young female reporter Elena with reddish-brown high ponytail, teal utility jacket and mustard yellow scarf, sitting inside a warm cozy neighborhood cafe with coffee cup, happy smiling expression' },
    { id: 'cena_3', seed: 202603, prompt: '2D painted cartoon illustration, thick dark ink outline, two-tone cel shading, young female reporter Elena with reddish-brown high ponytail, wearing a dark brown trench coat over cream shirt, inside a dusty old archive library holding a flashlight, surprised expression' },
    { id: 'cena_4', seed: 202604, prompt: '2D painted cartoon illustration, thick dark ink outline, two-tone cel shading, young female reporter Elena with reddish-brown high ponytail, wearing a yellow raincoat, standing on a city rooftop at night under purple moonlight, worried cautious expression' },
    { id: 'cena_5', seed: 202605, prompt: '2D painted cartoon illustration, thick dark ink outline, two-tone cel shading, young female reporter Elena with reddish-brown high ponytail, wearing a light cream blazer, inside a bright modern TV studio with microphone, laughing joyful expression' },
    { id: 'cena_6', seed: 202606, prompt: '2D painted cartoon illustration, thick dark ink outline, two-tone cel shading, young female reporter Elena with reddish-brown high ponytail, teal utility jacket and mustard scarf, walking through a sunlit park square at golden hour, confident waving gesture' },
  ];

  // Setup time ~3.5 min + generation
  const setupSec = 210;
  const genSec = scenes.length * rate.secPerSdxlImage;
  const totalMin = Number(((setupSec + genSec) / 60).toFixed(1));
  const estimatedUnits = Number(((totalMin / 60) * rate.unitsPerHour).toFixed(2));

  const jobDir = path.join(root, 'jobs', 'colab', jobId);
  fs.mkdirSync(jobDir, { recursive: true });

  const manifest = {
    jobId,
    createdAt: new Date().toISOString(),
    gpuTarget: gpu,
    vramGB: rate.vramGB,
    estimatedTimeMin: totalMin,
    estimatedComputeUnits: estimatedUnits,
    checkpointPerScene: true,
    driveOutputDir: `/content/drive/MyDrive/MotionStudio_Jobs/${jobId}`,
    referenceImage: 'elena_ref.png',
    model: 'sd_xl_base_1.0.safetensors + ip-adapter-plus_sdxl_vit-h.safetensors',
    license: 'CreativeML Open RAIL++-M + Apache-2.0 (uso comercial permitido)',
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
          `# MotionStudio AI — Colab Runner (${jobId})\n`,
          `**GPU Recomendada:** ${gpu} (${rate.vramGB} GB VRAM)  \n`,
          `**Tempo estimado:** ~${totalMin} min | **Créditos estimados:** ~${estimatedUnits} compute units  \n`,
          `**Checkpoint por cena:** Ativo (se a sessão cair, re-execute sem regerar cenas concluídas).`,
        ],
      },
      {
        cell_type: 'code',
        execution_count: null,
        metadata: {},
        outputs: [],
        source: [
          '# 1. Montar Google Drive e verificar GPU\n',
          'from google.colab import drive\n',
          'drive.mount("/content/drive")\n',
          '!nvidia-smi --query-gpu=name,memory.total --format=csv,noheader\n',
          `JOB_ID = "${jobId}"\n`,
          `OUT_DIR = f"/content/drive/MyDrive/MotionStudio_Jobs/{JOB_ID}"\n`,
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
          '# 2. Instalar ComfyUI + IPAdapter_plus (fora do repo, sessão temporária)\n',
          'if not os.path.exists("/content/ComfyUI"):\n',
          '    !git clone --depth 1 https://github.com/Comfy-Org/ComfyUI.git /content/ComfyUI\n',
          '    !pip install -q -r /content/ComfyUI/requirements.txt\n',
          '    !git clone --depth 1 https://github.com/cubiq/ComfyUI_IPAdapter_plus.git /content/ComfyUI/custom_nodes/ComfyUI_IPAdapter_plus\n',
        ],
      },
      {
        cell_type: 'code',
        execution_count: null,
        metadata: {},
        outputs: [],
        source: [
          '# 3. Baixar modelos comerciais (SDXL 1.0 + IP-Adapter Plus Apache-2.0)\n',
          'from huggingface_hub import hf_hub_download\n',
          'os.makedirs("/content/ComfyUI/models/checkpoints", exist_ok=True)\n',
          'os.makedirs("/content/ComfyUI/models/ipadapter", exist_ok=True)\n',
          'os.makedirs("/content/ComfyUI/models/clip_vision", exist_ok=True)\n',
          'hf_hub_download("stabilityai/stable-diffusion-xl-base-1.0", "sd_xl_base_1.0.safetensors", local_dir="/content/ComfyUI/models/checkpoints")\n',
          'hf_hub_download("h94/IP-Adapter", "sdxl_models/ip-adapter-plus_sdxl_vit-h.safetensors", local_dir="/content/ComfyUI/models/ipadapter")\n',
          'hf_hub_download("h94/IP-Adapter", "models/image_encoder/model.safetensors", local_dir="/content/ComfyUI/models/clip_vision")\n',
        ],
      },
      {
        cell_type: 'code',
        execution_count: null,
        metadata: {},
        outputs: [],
        source: [
          '# 4. Executar fila de cenas com checkpoint no Google Drive\n',
          `SCENES = ${JSON.stringify(scenes, null, 2)}\n`,
          'import subprocess, urllib.request, shutil\n',
          'os.makedirs("/content/ComfyUI/input", exist_ok=True)\n',
          '# Copia elena_ref.png do Drive se existir, senão usa prompt direto\n',
          'ref_drive = os.path.join(OUT_DIR, "elena_ref.png")\n',
          'has_ref = os.path.exists(ref_drive)\n',
          'if has_ref:\n',
          '    shutil.copy(ref_drive, "/content/ComfyUI/input/elena_ref.png")\n',
          'proc = subprocess.Popen(["python", "/content/ComfyUI/main.py", "--listen", "127.0.0.1", "--port", "8188"])\n',
          'for _ in range(40):\n',
          '    try:\n',
          '        urllib.request.urlopen("http://127.0.0.1:8188/system_stats", timeout=2)\n',
          '        break\n',
          '    except Exception:\n',
          '        time.sleep(2)\n',
          'report = []\n',
          'for sc in SCENES:\n',
          '    dest = os.path.join(OUT_DIR, f"{sc[\'id\']}.png")\n',
          '    if os.path.exists(dest):\n',
          '        print(f"[CHECKPOINT SKIP] {sc[\'id\']} já existe no Drive.")\n',
          '        continue\n',
          '    t0 = time.time()\n',
          '    wf = {\n',
          '        "3": {"class_type": "KSampler", "inputs": {"seed": sc["seed"], "steps": 22, "cfg": 6.8, "sampler_name": "euler", "scheduler": "normal", "denoise": 1, "model": ["12" if has_ref else "4", 0], "positive": ["6", 0], "negative": ["7", 0], "latent_image": ["5", 0]}},\n',
          '        "4": {"class_type": "CheckpointLoaderSimple", "inputs": {"ckpt_name": "sd_xl_base_1.0.safetensors"}},\n',
          '        "5": {"class_type": "EmptyLatentImage", "inputs": {"width": 768, "height": 1024, "batch_size": 1}},\n',
          '        "6": {"class_type": "CLIPTextEncode", "inputs": {"text": sc["prompt"], "clip": ["4", 1]}},\n',
          '        "7": {"class_type": "CLIPTextEncode", "inputs": {"text": "3d render, photorealistic, blurry, deformed hands, watermark, text", "clip": ["4", 1]}},\n',
          '        "8": {"class_type": "VAEDecode", "inputs": {"samples": ["3", 0], "vae": ["4", 2]}},\n',
          '        "9": {"class_type": "SaveImage", "inputs": {"filename_prefix": sc["id"], "images": ["8", 0]}}\n',
          '    }\n',
          '    if has_ref:\n',
          '        wf["10"] = {"class_type": "LoadImage", "inputs": {"image": "elena_ref.png"}}\n',
          '        wf["11"] = {"class_type": "IPAdapterUnifiedLoader", "inputs": {"preset": "PLUS (high strength)", "model": ["4", 0]}}\n',
          '        wf["12"] = {"class_type": "IPAdapterAdvanced", "inputs": {"weight": 0.58, "weight_type": "linear", "combine_embeds": "concat", "start_at": 0.0, "end_at": 0.85, "embeds_scaling": "V only", "model": ["11", 0], "ipadapter": ["11", 1], "image": ["10", 0]}}\n',
          '    req = urllib.request.Request("http://127.0.0.1:8188/prompt", data=json.dumps({"prompt": wf}).encode(), headers={"Content-Type": "application/json"})\n',
          '    pid = json.loads(urllib.request.urlopen(req).read())["prompt_id"]\n',
          '    while True:\n',
          '        time.sleep(1.5)\n',
          '        hist = json.loads(urllib.request.urlopen(f"http://127.0.0.1:8188/history/{pid}").read())\n',
          '        if pid in hist:\n',
          '            for out in hist[pid]["outputs"].values():\n',
          '                if "images" in out:\n',
          '                    fn = out["images"][0]["filename"]\n',
          '                    urllib.request.urlretrieve(f"http://127.0.0.1:8188/view?filename={fn}&type=output", dest)\n',
          '                    break\n',
          '            break\n',
          '    elapsed = round(time.time() - t0, 2)\n',
          '    print(f"[DONE] {sc[\'id\']} em {elapsed}s -> {dest}")\n',
          '    report.append({"id": sc["id"], "elapsedSec": elapsed, "gpu": "' + gpu + '"})\n',
          'with open(os.path.join(OUT_DIR, "colab-report.json"), "w") as f:\n',
          '    json.dump({"jobId": JOB_ID, "gpu": "' + gpu + '", "scenes": report}, f, indent=2)\n',
          'print("\\n=== CONCLUÍDO! DESCONECTE E EXCLUA O RUNTIME DO COLAB PARA ECONOMIZAR CRÉDITOS ===")\n',
        ],
      },
    ],
  };

  fs.writeFileSync(
    path.join(jobDir, 'MotionStudio_Colab_Runner.ipynb'),
    JSON.stringify(notebook, null, 2) + '\n',
    'utf8'
  );

  console.log(`[COLAB JOB] Criado em jobs/colab/${jobId}/`);
  console.log(`  GPU alvo: ${gpu} (${rate.vramGB} GB VRAM) | Tempo est.: ~${totalMin} min | Créditos est.: ~${estimatedUnits} units`);
  return manifest;
}

if (require.main === module) {
  const jobId = process.argv[2] || '8b-elena-consistency';
  const gpu = process.argv[3] || 'L4';
  generateColabJob(jobId, gpu);
}

module.exports = { generateColabJob, GPU_RATES };

