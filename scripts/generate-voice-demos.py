import asyncio
import edge_tts
import os
import subprocess

DEMO_DIR = os.path.abspath("public/audio/voice_demos")
os.makedirs(DEMO_DIR, exist_ok=True)

DEMO_TEXT = "Você tem um bom negócio, oferece um ótimo serviço, mas parece que os clientes simplesmente não chegam? A LinkStudio ajuda sua empresa a ser encontrada."

VOICES_TO_TEST = [
    {
        "id": "01_thalita_ptbr_feminina",
        "voice": "pt-BR-ThalitaMultilingualNeural",
        "label": "Thalita (pt-BR) — Feminina Moderna & Comercial (Multilingual Neural)",
        "rate": "+0%",
        "pitch": "+0Hz"
    },
    {
        "id": "02_francisca_ptbr_feminina",
        "voice": "pt-BR-FranciscaNeural",
        "label": "Francisca (pt-BR) — Feminina Institucional, Suave & Acolhedora",
        "rate": "+0%",
        "pitch": "+0Hz"
    },
    {
        "id": "03_antonio_locutor_grave",
        "voice": "pt-BR-AntonioNeural",
        "label": "Antonio (pt-BR) — Masculina Encorpada / Tom Grave Publicitário",
        "rate": "-3%",
        "pitch": "-4Hz"
    },
    {
        "id": "04_antonio_comercial_dinamico",
        "voice": "pt-BR-AntonioNeural",
        "label": "Antonio (pt-BR) — Masculina Comercial Ágil & Confiante",
        "rate": "+5%",
        "pitch": "+1Hz"
    },
    {
        "id": "05_duarte_ptpt_masculino",
        "voice": "pt-PT-DuarteNeural",
        "label": "Duarte (pt-PT) — Masculina Clássica Nobre",
        "rate": "+0%",
        "pitch": "+0Hz"
    },
    {
        "id": "06_raquel_ptpt_feminina",
        "voice": "pt-PT-RaquelNeural",
        "label": "Raquel (pt-PT) — Feminina Elegante & Articulada",
        "rate": "+0%",
        "pitch": "+0Hz"
    }
]

async def generate_demos():
    print("=== GERANDO DEMONSTRAÇÕES DE TODAS AS VOZES DISPONÍVEIS ===")
    results = []
    for item in VOICES_TO_TEST:
        out_file = os.path.join(DEMO_DIR, f"{item['id']}.mp3")
        print(f"Gerando: {item['label']} ({item['voice']})...")
        try:
            comm = edge_tts.Communicate(DEMO_TEXT, item["voice"], rate=item["rate"], pitch=item["pitch"])
            await comm.save(out_file)
            
            # Checar duração via ffprobe
            cmd = f'ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "{out_file}"'
            dur_str = subprocess.check_output(cmd, shell=True, text=True).strip()
            dur = float(dur_str)
            print(f"  -> Concluído: {dur:.2f}s | Arquivo: {out_file}")
            results.append({
                "label": item["label"],
                "voice": item["voice"],
                "file": out_file,
                "duration": dur
            })
        except Exception as e:
            print(f"  -> Erro com {item['voice']}: {e}")
            
    print("\n=== TODAS AS DEMONSTRAÇÕES FORAM GERADAS COM SUCESSO! ===")

if __name__ == "__main__":
    asyncio.run(generate_demos())
