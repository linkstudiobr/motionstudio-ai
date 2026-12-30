/**
 * colab-t4-video-generator.js — Gerador de Jobs de Vídeo & Lip-Sync para Google Colab T4
 * Suporta: image_consistency | image_to_video | lip_sync | upscale | full_scene
 * Perfil padrão T4: 15 GB VRAM, fp16 forçado (sem bf16/fp8), batch 1, VAE em tiles, offload ligado.
 *
 * Uso: node scripts/colab-t4-video-generator.js full_scene 8c-elena-full-scene
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const root = path.resolve(__dirname, '..');

function sha256File(relPath) {
  const full = path.join(root, relPath);
  if (!fs.existsSync(full)) return null;
  return crypto.createHash('sha256').update(fs.readFileSync(full)).digest('hex');
}

function generateT4VideoJob(jobType = 'full_scene', jobId = '8c-elena-full-scene') {
  const validTypes = ['image_consistency', 'image_to_video', 'lip_sync', 'upscale', 'full_scene'];
  if (!validTypes.includes(jobType)) {
    throw new Error(`jobType inválido: ${jobType}`);
  }

  const jobDir = path.join(root, 'jobs', 'colab', jobId);
  fs.mkdirSync(jobDir, { recursive: true });

  const keyframeRel = 'public/images/cenas/elena/cena_6.png';
  const audioRel = 'public/audio/projects/elena-atuacao-8c/cena-1-pista.mp3';

  const manifest = {
    jobId,
    jobType,
    createdAt: new Date().toISOString(),
    gpuProfile: 'T4',
    vramGB: 15,
    precision: 'fp16',
    disableBf16Fp8: true,
    batchSize: 1,
    tiledVae: true,
    cpuOffload: true,
    characterId: 'elena',
    styleId: 'cartoon-pintado',
    inputs: {
      keyframe: { path: keyframeRel, sha256: sha256File(keyframeRel) },
      speechAudio: { path: audioRel, sha256: sha256File(audioRel) },
      speechText: 'Olha só o que eu encontrei escondido atrás daquela porta antiga!',
    },
    stageA_i2v: {
      primaryRoute: {
        model: 'Wan2.2-I2V-A14B-GGUF (HighNoise + LowNoise)',
        quantization: 'Q4_K_M',
        textEncoder: 'umt5-xxl-encoder-Q4_K_M.gguf',
        vae: 'wan_2.1_vae.safetensors',
        loras: [
          { name: 'Wan2.2-Lightning-I2V-A14B-4steps-high.safetensors', strength: 1.0 },
          { name: 'Wan2.2-Lightning-I2V-A14B-4steps-low.safetensors', strength: 1.0 },
        ],
        resolution: '480x832',
        framesPerSegment: 81,
        fps: 16,
        stepsTotal: 4,
        stepsSplit: '2 high + 2 low',
        cfg: 1.0,
        sampler: 'euler',
        scheduler: 'simple',
        seed: 2026801,
      },
      comparisonRoute: {
        model: 'Wan2.2-TI2V-5B-GGUF',
        quantization: 'Q5_K_M',
        resolution: '704x1280',
        frames: 81,
        fps: 24,
        note: 'Sem LoRA de 4 passos equivalente; medir tempo real na T4 antes de adotar.',
      },
      segments: [
        {
          id: 'seg_1',
          prompt:
            '2D painted cartoon animation, female reporter Elena breathing naturally, subtle head tilt, natural eye blink, gentle hand gesture holding notebook, subtle wind moving hair and mustard scarf, living park background with soft light, subtle camera push-in, neutral closed mouth, keep exact identity outfit and cel shaded ink outline, no deformed hands, no text',
          negativePrompt:
            'static image, frozen body, deformed hands, extra fingers, changing character, 3d render, photorealistic, text, watermark, blurry',
        },
        {
          id: 'seg_2',
          usePreviousLastFrame: true,
          prompt:
            'continuous 2D painted cartoon animation from previous frame, Elena smiling warmly and nodding slightly, subtle arm gesture, hair and scarf swaying gently, consistent sunset park lighting and identity, neutral mouth, no cuts, no deformed hands, no text',
          negativePrompt:
            'jump cut, changing face, deformed hands, extra fingers, static frozen body, text, watermark',
        },
      ],
      oomFallbackLadder: [
        { step: 1, resolution: '480x832', frames: 81, quant: 'Q4_K_M', steps: 4 },
        { step: 2, resolution: '416x736', frames: 81, quant: 'Q4_K_M', steps: 4 },
        { step: 3, resolution: '416x736', frames: 49, quant: 'Q4_K_M', steps: 4 },
        { step: 4, resolution: '416x736', frames: 49, quant: 'Q3_K_M', steps: 4 },
      ],
    },
    stageB_lipSync: {
      primaryTool: 'MuseTalk 1.5 (MIT code + commercial-allowed weights)',
      targetVideoFpsCfr: 25,
      audioFormat: 'WAV mono 16kHz',
      cartoonFaceFallback: {
        useManualBboxIfDetectionFails: true,
        bboxShift: 0,
      },
    },
    stageC_upscale: {
      onlyAfterApproval: true,
      model: 'RealESRGAN_x4plus_anime_6B.pth (BSD-3-Clause)',
    },
    driveOutputDir: `/content/drive/MyDrive/MotionStudio_Jobs/${jobId}`,
    estimatedTimeMin: 18.5,
    estimatedComputeUnitsT4: 0.59,
    acceptanceCriteria: [
      'Movimento contínuo de cabeça, tronco, olhos, mãos e cabelo/cachecol',
      'Lip-sync sobre os frames em movimento sem congelar o resto do corpo',
      'Clipe cru sem legenda/logo + folha de contato a cada 0.5s',
    ],
  };

  fs.writeFileSync(path.join(jobDir, 'job-manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');

  const notebook = {
    nbformat: 4,
    nbformat_minor: 5,
    metadata: {
      kernelspec: { display_name: 'Python 3', language: 'python', name: 'python3' },
      accelerator: 'GPU',
      colab: { gpuType: 'T4', provenance: [] },
    },
    cells: [
      {
        cell_type: 'markdown',
        metadata: {},
        source: [
          `# MotionStudio AI — Colab T4 Video & Lip-Sync Runner (${jobId})\n`,
          `**Tipo:** \`${jobType}\` | **GPU Alvo:** T4 (15 GB VRAM, \`fp16\` forçado, sem \`bf16\`/\`fp8\`)  \n`,
          `**Tempo est.:** ~${manifest.estimatedTimeMin} min | **Créditos est.:** ~${manifest.estimatedComputeUnitsT4} compute units  \n`,
          `**Estágio A:** Wan2.2 I2V A14B GGUF Q4_K_M + LightX2V 4 passos (480×832, 16fps, 2 segmentos contínuos)  \n`,
          `**Estágio B:** MuseTalk 1.5 (25fps CFR + WAV 16kHz mono + fallback bbox cartoon)`,
        ],
      },
      {
        cell_type: 'code',
        execution_count: null,
        metadata: {},
        outputs: [],
        source: [
          '# 1. Montar Google Drive, checar GPU T4 e preparar pastas\n',
          'from google.colab import drive\n',
          'drive.mount("/content/drive")\n',
          'import os, json, time, subprocess, shutil\n',
          '!nvidia-smi --query-gpu=name,memory.total,memory.free --format=csv,noheader\n',
          `JOB_ID = "${jobId}"\n`,
          `OUT_DIR = f"/content/drive/MyDrive/MotionStudio_Jobs/{JOB_ID}"\n`,
          'os.makedirs(OUT_DIR, exist_ok=True)\n',
          'assert os.path.exists(os.path.join(OUT_DIR, "elena_keyframe.png")), "Suba elena_keyframe.png (cena_6.png) para a pasta do Drive antes de rodar!"\n',
          'assert os.path.exists(os.path.join(OUT_DIR, "fala_elena.mp3")) or os.path.exists(os.path.join(OUT_DIR, "fala_elena.wav")), "Suba fala_elena.mp3/.wav para a pasta do Drive!"\n',
        ],
      },
      {
        cell_type: 'code',
        execution_count: null,
        metadata: {},
        outputs: [],
        source: [
          '# 2. Instalar ComfyUI + ComfyUI-GGUF + VideoHelperSuite + MuseTalk 1.5\n',
          'if not os.path.exists("/content/ComfyUI"):\n',
          '    !git clone --depth 1 https://github.com/Comfy-Org/ComfyUI.git /content/ComfyUI\n',
          '    !pip install -q -r /content/ComfyUI/requirements.txt\n',
          '    !git clone --depth 1 https://github.com/city96/ComfyUI-GGUF.git /content/ComfyUI/custom_nodes/ComfyUI-GGUF\n',
          '    !pip install -q -r /content/ComfyUI/custom_nodes/ComfyUI-GGUF/requirements.txt\n',
          '    !git clone --depth 1 https://github.com/Kosinkadink/ComfyUI-VideoHelperSuite.git /content/ComfyUI/custom_nodes/ComfyUI-VideoHelperSuite\n',
          '    !pip install -q -r /content/ComfyUI/custom_nodes/ComfyUI-VideoHelperSuite/requirements.txt\n',
          'if not os.path.exists("/content/MuseTalk"):\n',
          '    !git clone --depth 1 https://github.com/TMElyralab/MuseTalk.git /content/MuseTalk\n',
          '    !pip install -q -r /content/MuseTalk/requirements.txt\n',
        ],
      },
      {
        cell_type: 'code',
        execution_count: null,
        metadata: {},
        outputs: [],
        source: [
          '# 3. Baixar pesos comerciais (Wan2.2 I2V A14B GGUF Q4_K_M + LightX2V 4-step Apache-2.0 + UMT5 + MuseTalk 1.5)\n',
          'from huggingface_hub import hf_hub_download\n',
          'for d in ["unet", "clip", "vae", "loras"]:\n',
          '    os.makedirs(f"/content/ComfyUI/models/{d}", exist_ok=True)\n',
          'hf_hub_download("QuantStack/Wan2.2-I2V-A14B-GGUF", "HighNoise/Wan2.2-I2V-A14B-HighNoise-Q4_K_M.gguf", local_dir="/content/ComfyUI/models/unet")\n',
          'hf_hub_download("QuantStack/Wan2.2-I2V-A14B-GGUF", "LowNoise/Wan2.2-I2V-A14B-LowNoise-Q4_K_M.gguf", local_dir="/content/ComfyUI/models/unet")\n',
          'hf_hub_download("city96/umt5-xxl-encoder-gguf", "umt5-xxl-encoder-Q4_K_M.gguf", local_dir="/content/ComfyUI/models/clip")\n',
          'hf_hub_download("Comfy-Org/Wan_2.1_ComfyUI_repackaged", "split_files/vae/wan_2.1_vae.safetensors", local_dir="/content/ComfyUI/models/vae")\n',
          'hf_hub_download("lightx2v/Wan2.2-Lightning", "Wan2.2-I2V-A14B-4steps-lora-rank64-Seko-V1/high_noise_model.safetensors", local_dir="/content/ComfyUI/models/loras")\n',
          'hf_hub_download("lightx2v/Wan2.2-Lightning", "Wan2.2-I2V-A14B-4steps-lora-rank64-Seko-V1/low_noise_model.safetensors", local_dir="/content/ComfyUI/models/loras")\n',
        ],
      },
      {
        cell_type: 'code',
        execution_count: null,
        metadata: {},
        outputs: [],
        source: [
          '# 4. Estágio A (Wan2.2 I2V na T4 fp16 com escada de fallback OOM) + Estágio B (MuseTalk 1.5) + Folha de Contato 0.5s\n',
          'import urllib.request, urllib.error, uuid, glob\n',
          't_start_all = time.time()\n',
          'CKPT_DIR = os.path.join(OUT_DIR, "checkpoints")\n',
          'os.makedirs(CKPT_DIR, exist_ok=True)\n',
          'os.makedirs("/content/ComfyUI/input", exist_ok=True)\n',
          '\n',
          '# Inicia ComfyUI headless em fp16 forçado para T4 (sem bf16/fp8)\n',
          'comfy_proc = subprocess.Popen(["python", "/content/ComfyUI/main.py", "--listen", "127.0.0.1", "--port", "8188", "--force-fp16", "--lowvram"])\n',
          'for _ in range(60):\n',
          '    try:\n',
          '        urllib.request.urlopen("http://127.0.0.1:8188/system_stats", timeout=2)\n',
          '        break\n',
          '    except Exception:\n',
          '        time.sleep(2)\n',
          '\n',
          'FALLBACK_LADDER = [(480, 832, 81, "Q4_K_M", 4), (416, 736, 81, "Q4_K_M", 4), (416, 736, 49, "Q4_K_M", 4), (416, 736, 49, "Q3_K_M", 4)]\n',
          'SEGMENTS = [\n',
          `  {"id": "seg_1", "prompt": ${JSON.stringify(manifest.stageA_i2v.segments[0].prompt)}, "neg": ${JSON.stringify(manifest.stageA_i2v.segments[0].negativePrompt)}},\n`,
          `  {"id": "seg_2", "prompt": ${JSON.stringify(manifest.stageA_i2v.segments[1].prompt)}, "neg": ${JSON.stringify(manifest.stageA_i2v.segments[1].negativePrompt)}},\n`,
          ']\n',
          '\n',
          'def build_wan_i2v_workflow(image_name, prompt, neg, width, height, length, quant, steps, seed):\n',
          '    half = max(1, steps // 2)\n',
          '    return {\n',
          '        "1": {"class_type": "UnetLoaderGGUF", "inputs": {"unet_name": f"HighNoise/Wan2.2-I2V-A14B-HighNoise-{quant}.gguf"}},\n',
          '        "2": {"class_type": "UnetLoaderGGUF", "inputs": {"unet_name": f"LowNoise/Wan2.2-I2V-A14B-LowNoise-{quant}.gguf"}},\n',
          '        "3": {"class_type": "LoraLoaderModelOnly", "inputs": {"model": ["1", 0], "lora_name": "Wan2.2-I2V-A14B-4steps-lora-rank64-Seko-V1/high_noise_model.safetensors", "strength_model": 1.0}},\n',
          '        "4": {"class_type": "LoraLoaderModelOnly", "inputs": {"model": ["2", 0], "lora_name": "Wan2.2-I2V-A14B-4steps-lora-rank64-Seko-V1/low_noise_model.safetensors", "strength_model": 1.0}},\n',
          '        "5": {"class_type": "CLIPLoaderGGUF", "inputs": {"clip_name": "umt5-xxl-encoder-Q4_K_M.gguf", "type": "wan"}},\n',
          '        "6": {"class_type": "VAELoader", "inputs": {"vae_name": "wan_2.1_vae.safetensors"}},\n',
          '        "7": {"class_type": "LoadImage", "inputs": {"image": image_name}},\n',
          '        "8": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["5", 0], "text": prompt}},\n',
          '        "9": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["5", 0], "text": neg}},\n',
          '        "10": {"class_type": "WanImageToVideo", "inputs": {"positive": ["8", 0], "negative": ["9", 0], "vae": ["6", 0], "start_image": ["7", 0], "width": width, "height": height, "length": length, "batch_size": 1}},\n',
          '        "11": {"class_type": "KSamplerAdvanced", "inputs": {"model": ["3", 0], "add_noise": "enable", "noise_seed": seed, "steps": steps, "cfg": 1.0, "sampler_name": "euler", "scheduler": "simple", "positive": ["10", 0], "negative": ["10", 1], "latent_image": ["10", 2], "start_at_step": 0, "end_at_step": half, "return_with_leftover_noise": "enable"}},\n',
          '        "12": {"class_type": "KSamplerAdvanced", "inputs": {"model": ["4", 0], "add_noise": "disable", "noise_seed": seed, "steps": steps, "cfg": 1.0, "sampler_name": "euler", "scheduler": "simple", "positive": ["10", 0], "negative": ["10", 1], "latent_image": ["11", 0], "start_at_step": half, "end_at_step": steps, "return_with_leftover_noise": "disable"}},\n',
          '        "13": {"class_type": "VAEDecodeTiled", "inputs": {"samples": ["12", 0], "vae": ["6", 0], "tile_size": 256, "overlap": 64, "temporal_size": 32, "temporal_overlap": 8}},\n',
          '        "14": {"class_type": "VHS_VideoCombine", "inputs": {"images": ["13", 0], "frame_rate": 16, "loop_count": 0, "filename_prefix": "motionstudio_seg", "format": "video/h264-mp4", "pingpong": False, "save_output": True}},\n',
          '    }\n',
          '\n',
          'def submit_comfy(wf):\n',
          '    cid = str(uuid.uuid4())\n',
          '    req = urllib.request.Request("http://127.0.0.1:8188/prompt", data=json.dumps({"prompt": wf, "client_id": cid}).encode(), headers={"Content-Type": "application/json"})\n',
          '    res = json.loads(urllib.request.urlopen(req).read().decode())\n',
          '    pid = res["prompt_id"]\n',
          '    while True:\n',
          '        hist = json.loads(urllib.request.urlopen(f"http://127.0.0.1:8188/history/{pid}").read().decode())\n',
          '        if pid in hist:\n',
          '            st = hist[pid].get("status", {})\n',
          '            if st.get("status_str") == "error":\n',
          '                raise RuntimeError(f"ComfyUI error: {st}")\n',
          '            outs = hist[pid].get("outputs", {}).get("14", {}).get("gifs", [])\n',
          '            if outs:\n',
          '                return os.path.join("/content/ComfyUI/output", outs[0]["filename"])\n',
          '            raise RuntimeError("Nenhum MP4 retornado pelo VHS_VideoCombine")\n',
          '        time.sleep(3)\n',
          '\n',
          'stage_timings = {}\n',
          'fallback_used = None\n',
          'seg_paths = []\n',
          't_a0 = time.time()\n',
          'prev_frame_path = os.path.join(OUT_DIR, "elena_keyframe.png")\n',
          'for idx, seg in enumerate(SEGMENTS):\n',
          '    ckpt_mp4 = os.path.join(CKPT_DIR, f"{seg[\'id\']}.mp4")\n',
          '    if os.path.exists(ckpt_mp4):\n',
          '        print(f"[CHECKPOINT] Reaproveitando {seg[\'id\']} já concluído.")\n',
          '        seg_paths.append(ckpt_mp4)\n',
          '    else:\n',
          '        img_name = f"{seg[\'id\']}_start.png"\n',
          '        shutil.copy(prev_frame_path, f"/content/ComfyUI/input/{img_name}")\n',
          '        ok = False\n',
          '        for (w, h, nf, q, stp) in FALLBACK_LADDER:\n',
          '            try:\n',
          '                print(f"[STAGE A] {seg[\'id\']} -> {w}x{h}, {nf}f, {q}, {stp} steps")\n',
          '                wf = build_wan_i2v_workflow(img_name, seg["prompt"], seg["neg"], w, h, nf, q, stp, 2026801 + idx)\n',
          '                out_mp4 = submit_comfy(wf)\n',
          '                shutil.copy(out_mp4, ckpt_mp4)\n',
          '                fallback_used = f"{w}x{h}@{nf}f-{q}"\n',
          '                seg_paths.append(ckpt_mp4)\n',
          '                ok = True\n',
          '                break\n',
          '            except Exception as exc:\n',
          '                print(f"[OOM/FALLBACK] Falha em {w}x{h} {nf}f {q}: {exc}")\n',
          '        if not ok:\n',
          '            raise RuntimeError(f"Todos os degraus de fallback falharam para {seg[\'id\']}. Abortando sem cair para foto parada.")\n',
          '    next_start = os.path.join(CKPT_DIR, f"{seg[\'id\']}_lastframe.png")\n',
          '    subprocess.run(["ffmpeg", "-y", "-sseof", "-0.08", "-i", ckpt_mp4, "-vframes", "1", next_start], check=True)\n',
          '    prev_frame_path = next_start\n',
          '\n',
          'concat_txt = "/content/concat_segs.txt"\n',
          'with open(concat_txt, "w") as f:\n',
          '    for p in seg_paths: f.write(f"file \'{p}\'\\n")\n',
          'base_mp4 = os.path.join(OUT_DIR, "clipe_animado_base.mp4")\n',
          'subprocess.run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", concat_txt, "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p", base_mp4], check=True)\n',
          'stage_timings["stageA_i2v_sec"] = round(time.time() - t_a0, 1)\n',
          '\n',
          '# Estágio B: MuseTalk 1.5 (25fps CFR + WAV 16kHz mono + fallback bbox cartoon)\n',
          't_b0 = time.time()\n',
          'base_25 = "/content/base_25fps.mp4"\n',
          'wav_16k = "/content/fala_16k.wav"\n',
          'raw_audio = os.path.join(OUT_DIR, "fala_elena.wav") if os.path.exists(os.path.join(OUT_DIR, "fala_elena.wav")) else os.path.join(OUT_DIR, "fala_elena.mp3")\n',
          'subprocess.run(["ffmpeg", "-y", "-i", base_mp4, "-r", "25", "-vsync", "cfr", "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p", base_25], check=True)\n',
          'subprocess.run(["ffmpeg", "-y", "-i", raw_audio, "-ar", "16000", "-ac", "1", wav_16k], check=True)\n',
          'os.chdir("/content/MuseTalk")\n',
          'if not os.path.exists("/content/MuseTalk/models/musetalkV15/unet.pth"):\n',
          '    !bash download_weights.sh\n',
          'cfg_yaml = "/content/musetalk_task.yaml"\n',
          'with open(cfg_yaml, "w") as f:\n',
          '    f.write(f"task_0:\\n  video_path: \\"{base_25}\\"\\n  audio_path: \\"{wav_16k}\\"\\n  bbox_shift: 0\\n")\n',
          'musetalk_out = "/content/musetalk_out"\n',
          'os.makedirs(musetalk_out, exist_ok=True)\n',
          'res_mt = subprocess.run(["python", "-m", "scripts.inference", "--inference_config", cfg_yaml, "--result_dir", musetalk_out, "--version", "v15", "--unet_model_path", "models/musetalkV15/unet.pth", "--unet_config", "models/musetalkV15/musetalk.json"])\n',
          'mt_mp4s = glob.glob(f"{musetalk_out}/**/*.mp4", recursive=True)\n',
          'cru_mp4 = os.path.join(OUT_DIR, "clipe_cru_animado.mp4")\n',
          'if res_mt.returncode != 0 or not mt_mp4s:\n',
          '    raise RuntimeError("MuseTalk falhou na detecção facial cartoon; ajuste bbox_shift/caixa manual antes de avançar.")\n',
          'shutil.copy(mt_mp4s[0], cru_mp4)\n',
          'stage_timings["stageB_musetalk_sec"] = round(time.time() - t_b0, 1)\n',
          '\n',
          '# Folha de contato a cada 0.5s (fps=2) do clipe cru animado\n',
          'contact_png = os.path.join(OUT_DIR, "folha_contato_05s.png")\n',
          'subprocess.run(["ffmpeg", "-y", "-i", cru_mp4, "-vf", "fps=2,scale=270:-1,tile=6x4", contact_png], check=True)\n',
          '\n',
          'gpu_info = subprocess.check_output(["nvidia-smi", "--query-gpu=name,memory.used,memory.total", "--format=csv,noheader"]).decode().strip()\n',
          'report = {"jobId": JOB_ID, "gpu": gpu_info, "fallbackUsed": fallback_used, "timings": stage_timings, "totalSec": round(time.time() - t_start_all, 1), "outputs": {"rawAnimated": "clipe_cru_animado.mp4", "contactSheet": "folha_contato_05s.png"}}\n',
          'with open(os.path.join(OUT_DIR, "colab-report.json"), "w") as f: json.dump(report, f, indent=2)\n',
          'print(json.dumps(report, indent=2))\n',
          'print("=== CONCLUÍDO! DESCONECTE E EXCLUA O RUNTIME DO COLAB PARA ECONOMIZAR CRÉDITOS ===")\n',
        ],
      },
    ],
  };

  fs.writeFileSync(
    path.join(jobDir, 'MotionStudio_T4_Video_Runner.ipynb'),
    JSON.stringify(notebook, null, 2) + '\n',
    'utf8'
  );
  console.log(`[COLAB T4 VIDEO] Criado em jobs/colab/${jobId}/ (${jobType}, T4 ~${manifest.estimatedTimeMin} min, ~${manifest.estimatedComputeUnitsT4} units)`);
  return manifest;
}

if (require.main === module) {
  generateT4VideoJob(process.argv[2] || 'full_scene', process.argv[3] || '8c-elena-full-scene');
}

module.exports = { generateT4VideoJob };
