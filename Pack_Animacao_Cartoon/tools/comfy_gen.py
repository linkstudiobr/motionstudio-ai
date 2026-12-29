"""Gera imagens no ComfyUI local (Krea 2 Turbo) via API.

Uso:  python tools/comfy_gen.py tools/jobs_concept.json
jobs: [{"name":..., "prompt":..., "w":1024, "h":1024, "seed":1, "out":"assets/concept"}]
Cada imagem tambem e copiada para processo_de_criacao/01_concept_comfyui/ quando "process": true.
"""
import json, sys, time, urllib.request, urllib.parse, os, random, shutil

HOST = "http://127.0.0.1:8188"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def graph(prompt, w, h, seed, steps=8):
    return {
        "1": {"class_type": "CLIPLoader", "inputs": {"clip_name": "Krea 2\\qwen3vl_4b_fp8_scaled.safetensors", "type": "krea2", "device": "default"}},
        "2": {"class_type": "UNETLoader", "inputs": {"unet_name": "Krea 2\\krea2_turbo_fp8_scaled.safetensors", "weight_dtype": "default"}},
        "3": {"class_type": "ModelAttentionBackend", "inputs": {"model": ["2", 0], "attention": "comfy kitchen attention"}},
        "4": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["1", 0], "text": prompt}},
        "5": {"class_type": "ConditioningZeroOut", "inputs": {"conditioning": ["4", 0]}},
        "6": {"class_type": "EmptyLatentImage", "inputs": {"width": w, "height": h, "batch_size": 1}},
        "7": {"class_type": "KSampler", "inputs": {"model": ["3", 0], "positive": ["4", 0], "negative": ["5", 0], "latent_image": ["6", 0],
              "seed": seed, "steps": steps, "cfg": 1.0, "sampler_name": "euler", "scheduler": "simple", "denoise": 1.0}},
        "8": {"class_type": "VAELoader", "inputs": {"vae_name": "qwen_image_vae.safetensors"}},
        "9": {"class_type": "VAEDecode", "inputs": {"samples": ["7", 0], "vae": ["8", 0]}},
        "10": {"class_type": "SaveImage", "inputs": {"images": ["9", 0], "filename_prefix": "ANIMACAO_ESTILOSA/img"}},
    }


def post(path, data):
    req = urllib.request.Request(HOST + path, data=json.dumps(data).encode(), headers={"Content-Type": "application/json"})
    return json.load(urllib.request.urlopen(req))


def get(path):
    return json.load(urllib.request.urlopen(HOST + path))


def main():
    jobs = json.load(open(sys.argv[1], encoding="utf-8"))
    ids = []
    for j in jobs:
        g = graph(j["prompt"], j.get("w", 1024), j.get("h", 1024), j.get("seed", random.randint(1, 10**9)), j.get("steps", 8))
        r = post("/prompt", {"prompt": g})
        ids.append((j, r["prompt_id"]))
        print("queued", j["name"], flush=True)
    for j, pid in ids:
        h = {}
        while True:
            h = get("/history/" + pid)
            if pid in h and h[pid].get("outputs"):
                break
            if pid in h and h[pid].get("status", {}).get("status_str") == "error":
                print("ERROR", j["name"], h[pid]["status"], flush=True)
                break
            time.sleep(2)
        for node in h.get(pid, {}).get("outputs", {}).values():
            for im in node.get("images", []):
                q = urllib.parse.urlencode({"filename": im["filename"], "subfolder": im["subfolder"], "type": im["type"]})
                out = os.path.join(ROOT, j["out"])
                os.makedirs(out, exist_ok=True)
                dst = os.path.join(out, j["name"] + ".png")
                urllib.request.urlretrieve(HOST + "/view?" + q, dst)
                print("saved", dst, flush=True)
                if j.get("process", True):
                    pdir = os.path.join(ROOT, "processo_de_criacao", "01_concept_comfyui")
                    os.makedirs(pdir, exist_ok=True)
                    shutil.copy(dst, os.path.join(pdir, j["name"] + ".png"))
    # registra os prompts usados (bom para mostrar no video)
    pdir = os.path.join(ROOT, "processo_de_criacao", "01_concept_comfyui")
    os.makedirs(pdir, exist_ok=True)
    with open(os.path.join(pdir, "prompts_usados.md"), "a", encoding="utf-8") as f:
        for j in jobs:
            f.write(f"## {j['name']}  (seed {j.get('seed')}, {j.get('w',1024)}x{j.get('h',1024)}, Krea 2 Turbo, 8 passos)\n\n{j['prompt']}\n\n")


if __name__ == "__main__":
    main()
