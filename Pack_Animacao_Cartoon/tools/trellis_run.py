"""Roda o workflow Trellis 2 (curso, PBR + quad rig-ready) para cada personagem via API do ComfyUI.

Uso: python tools/trellis_run.py rafa=assets/v2_trellis/entrada/rafa_tpose_a.png lua=... [--seed 33] [--tex 2048]
- copia a imagem para ComfyUI/input/animacao_estilosa/<id>/ (o nó LoadImages lê uma pasta)
- ajusta prefixos de saída, seed, resolução de textura
- espera terminar e copia o GLB + texturas + OBJ quad para assets/v2_trellis/modelos/<id>/
"""
import json, sys, os, time, shutil, urllib.request, glob

HOST = "http://127.0.0.1:8188"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COMFY = "C:/Users/WillianIA/Documents/1. IA Local/ComfyUI_windows_portable/ComfyUI"
UI_ONLY = {"PixaromaNote", "PixaromaLabel", "PixaromaRunTimer", "Preview3DAdvanced"}


def post(path, data):
    req = urllib.request.Request(HOST + path, data=json.dumps(data).encode(), headers={"Content-Type": "application/json"})
    try:
        return json.load(urllib.request.urlopen(req))
    except urllib.error.HTTPError as e:
        print(e.read().decode()[:3000])
        raise


def get(path):
    return json.load(urllib.request.urlopen(HOST + path))


def build(cid, img_dir, seed, tex, remesh=512, quad=15000, tag=""):
    g = json.load(open(os.path.join(ROOT, "assets/v2_trellis/trellis_workflow_api.json"), encoding="utf-8"))
    g = {k: v for k, v in g.items() if v["class_type"] not in UI_ONLY}
    # PixaromaPreview pausa a execução esperando clique → liga o recorte direto no Trellis
    g["299"]["inputs"]["image"] = ["312", 0]
    g.pop("326", None)
    g["40"]["inputs"]["unet_name"] = "3D\\trellis_2_int8_convrot.safetensors"
    g["324"]["inputs"]["directory_path"] = img_dir
    g["327"]["inputs"]["seed"] = seed
    g["327"]["inputs"]["SeedState"] = json.dumps({"runSeed": seed})
    g["288"]["inputs"]["value"] = tex
    g["241"]["inputs"]["resolution"] = remesh
    g["340"]["inputs"]["target_base_vertices"] = quad
    pre = f"animacao_estilosa/{cid}{tag}"
    g["322"]["inputs"]["filename_prefix"] = f"3D/{pre}_trellis_pbr"
    g["340"]["inputs"]["quad_obj_prefix"] = f"3D/{pre}_quad"
    for nid, name in (("341", "BaseColor"), ("342", "Metallic"), ("343", "Roughness"), ("344", "Normal"), ("345", "AO")):
        g[nid]["inputs"]["filename_prefix"] = f"textures/{pre}_{name}"
    return g


def main():
    args = [a for a in sys.argv[1:] if "=" in a and not a.startswith("--")]
    seed = int(next((a.split("=")[1] for a in sys.argv if a.startswith("--seed=")), 33))
    tex = int(next((a.split("=")[1] for a in sys.argv if a.startswith("--tex=")), 2048))
    remesh = int(next((a.split("=")[1] for a in sys.argv if a.startswith("--remesh=")), 512))
    quad = int(next((a.split("=")[1] for a in sys.argv if a.startswith("--quad=")), 15000))
    tag = next((a.split("=")[1] for a in sys.argv if a.startswith("--tag=")), "")
    for a in args:
        cid, img = a.split("=", 1)
        d = os.path.join(COMFY, "input", "animacao_estilosa", cid)
        os.makedirs(d, exist_ok=True)
        for f in glob.glob(d + "/*"):
            os.remove(f)
        shutil.copy(os.path.join(ROOT, img), os.path.join(d, os.path.basename(img)))
        t0 = time.time()
        r = post("/prompt", {"prompt": build(cid, d.replace("\\", "/"), seed, tex, remesh, quad, tag)})
        pid = r["prompt_id"]
        print(cid, "na fila", pid, flush=True)
        while True:
            h = get("/history/" + pid)
            st = h.get(pid, {}).get("status", {})
            if st.get("completed") or st.get("status_str") in ("success", "error"):
                break
            time.sleep(5)
        print(cid, st.get("status_str"), f"{time.time() - t0:.0f}s", flush=True)
        if st.get("status_str") == "error":
            for m in st.get("messages", []):
                if m[0] == "execution_error":
                    print(json.dumps(m[1])[:2000])
            continue
        out = os.path.join(ROOT, "assets", "v2_trellis", "modelos" + (tag and "_" + tag.strip("_")), cid)
        os.makedirs(out, exist_ok=True)
        od = os.path.join(COMFY, "output")
        pats = [f"3D/animacao_estilosa/{cid}{tag}_trellis_pbr*", f"3D/animacao_estilosa/{cid}{tag}_quad*", f"textures/animacao_estilosa/{cid}{tag}_*"]
        for p in pats:
            files = [f for f in glob.glob(os.path.join(od, p)) if os.path.getmtime(f) >= t0 - 1]
            for f in files:
                shutil.copy(f, out)
                if f.endswith(".glb"):
                    shutil.copy(f, os.path.join(out, f"{cid}.glb"))
                print("  copiado", os.path.basename(f), os.path.getsize(f), flush=True)


if __name__ == "__main__":
    main()
