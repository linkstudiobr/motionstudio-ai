import os
import json
import time
import urllib.request
import urllib.error

API_KEY = "sk_dc83059e10b88c5320d0e8886e5057ceb8b16ddc561d"
VOICE_ID = "ErXwobaYiN019PkySvjV" # Antoni - Confident, natural, friendly Portuguese

SCENES = {
    "cena1": "Fala pessoal, aqui é o Rafa! Hoje em dia a nossa vida inteira está conectada, mas você já parou para pensar em como proteger seus dados de verdade?",
    "cena2": "O perigo mais comum ainda chega direto na sua caixa de entrada: o golpe do e-mail falso. Mensagens alarmistas fingindo ser do seu banco, de entregas ou de cobranças urgentes.",
    "cena3": "Para não cair nessa armadilha, olhe sempre o endereço real do remetente. Jamais clique em links suspeitos e nunca baixe anexos sem ter certeza absoluta da origem.",
    "cena4": "Outra dica de ouro é ativar a autenticação em duas etapas em todas as suas contas e usar senhas fortes. Isso cria uma barreira quase impossível de ser quebrada.",
    "cena5": "Cuidar da sua segurança digital é simples e garante que você navegue, trabalhe e se comunique com total tranquilidade no seu dia a dia.",
    "cena6": "Proteja suas informações e fique sempre atento. E para soluções digitais completas e inteligentes para o seu negócio, acompanhe a LinkStudio!"
}

out_dir = "public/audio/rafa_seguranca"
os.makedirs(out_dir, exist_ok=True)

headers = {
    "xi-api-key": API_KEY,
    "Content-Type": "application/json",
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
}

tasks = {}

print("1. Enfileirando síntese vocal das 6 cenas do Rafa no Vibi...")
for key, text in SCENES.items():
    print(f"Queuing {key}...")
    url = f"https://api.vibi.pro/v1/text-to-speech/{VOICE_ID}"
    payload = {
        "text": text,
        "model_id": "eleven_multilingual_v2",
        "provider": "elevenlabs",
        "language_code": "pt",
        "voice_settings": {
            "stability": 0.48,
            "similarity_boost": 0.85,
            "speed": 1.02
        }
    }
    req = urllib.request.Request(url, data=json.dumps(payload).encode("utf-8"), headers=headers)
    try:
        with urllib.request.urlopen(req) as resp:
            data = json.loads(resp.read().decode())
            task_id = data.get("id")
            tasks[key] = task_id
            print(f"  -> {key} Task ID: {task_id}")
    except Exception as e:
        print(f"Erro em {key}: {e}")
    time.sleep(1)

print("\n2. Aguardando conclusão e baixando áudios de alta fidelidade...")
completed = {}
for key, task_id in tasks.items():
    hist_url = f"https://api.vibi.pro/v1/history/{task_id}"
    for attempt in range(25):
        try:
            h_req = urllib.request.Request(hist_url, headers=headers)
            with urllib.request.urlopen(h_req) as h_resp:
                h_data = json.loads(h_resp.read().decode())
                status = h_data.get("status")
                if status == "completed":
                    audio_url = h_data.get("result", {}).get("audio_url")
                    print(f"  [{key}] Pronto! Baixando de {audio_url}...")
                    dl_req = urllib.request.Request(audio_url, headers=headers)
                    with urllib.request.urlopen(dl_req) as dl_resp:
                        audio_bytes = dl_resp.read()
                        out_path = os.path.join(out_dir, f"{key}.mp3")
                        with open(out_path, "wb") as f:
                            f.write(audio_bytes)
                        print(f"  [{key}] Salvo em {out_path} ({len(audio_bytes)} bytes)")
                    completed[key] = out_path
                    break
                elif status == "failed":
                    print(f"  [{key}] Falhou: {h_data.get('error')}")
                    break
                else:
                    time.sleep(2)
        except Exception as e:
            print(f"  [{key}] Erro de polling: {e}")
            time.sleep(2)

print(f"\nConcluído com sucesso! {len(completed)} áudios gerados.")

