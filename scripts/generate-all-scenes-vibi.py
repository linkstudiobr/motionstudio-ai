import urllib.request
import json
import time
import os

API_KEY = 'sk_dc83059e10b88c5320d0e8886e5057ceb8b16ddc561d'
VOICE_ID = 'ohZOfA9iwlZ5nOsoY7LB'

SCENES = {
    'cena1': 'Hoje, a opinião dos seus clientes faz toda a diferença para o crescimento do seu negócio.',
    'cena2': 'Com as plaquinhas inteligentes da LinkStudio, seus clientes avaliam sua empresa no Google de forma rápida, simples e prática.',
    'cena3': 'Com a tecnologia NFC, basta aproximar o celular da plaquinha para abrir o link de avaliação. Sem digitar nada!',
    'cena4': 'E também é possível usar o QR Code. Basta apontar a câmera do celular, escanear e acessar na hora.',
    'cena5': 'Em poucos segundos, o cliente avalia o atendimento com cinco estrelas e compartilha a experiência no Google.',
    'cena6': 'Mais avaliações aumentam a confiança da sua empresa e atraem muito mais clientes para o seu negócio.',
    'cena7': 'Transforme cada atendimento em uma nova oportunidade. Plaquinhas inteligentes LinkStudio. Peça já a sua!'
}

headers = {
    'xi-api-key': API_KEY,
    'Content-Type': 'application/json',
    'User-Agent': 'Mozilla/5.0'
}

print(f"Enfileirando narrações para a voz {VOICE_ID}...")
tasks = {}
for key, text in SCENES.items():
    url = f'https://api.vibi.pro/v1/text-to-speech/{VOICE_ID}'
    payload = {
        'text': text,
        'model_id': 'eleven_multilingual_v2',
        'provider': 'elevenlabs',
        'language_code': 'pt',
        'voice_settings': {
            'stability': 0.50,
            'similarity_boost': 0.85,
            'speed': 1.05
        }
    }
    req = urllib.request.Request(url, data=json.dumps(payload).encode('utf-8'), headers=headers)
    try:
        with urllib.request.urlopen(req) as resp:
            data = json.loads(resp.read().decode())
            tasks[key] = data.get('id')
            print(f'Queued {key}: Task ID {tasks[key]}')
    except Exception as e:
        print(f'Error queuing {key}: {e}')
    time.sleep(0.5)

out_dir = 'public/audio/plaquinha_google'
os.makedirs(out_dir, exist_ok=True)

print('\nWaiting for audio generation...')
for key, task_id in tasks.items():
    hist_url = f'https://api.vibi.pro/v1/history/{task_id}'
    for attempt in range(40):
        try:
            h_req = urllib.request.Request(hist_url, headers=headers)
            with urllib.request.urlopen(h_req) as h_resp:
                h_data = json.loads(h_resp.read().decode())
                status = h_data.get('status')
                if status == 'completed':
                    audio_url = h_data.get('result', {}).get('audio_url')
                    dl_req = urllib.request.Request(audio_url, headers=headers)
                    with urllib.request.urlopen(dl_req) as dl_resp:
                        out_path = os.path.join(out_dir, f'{key}.mp3')
                        with open(out_path, 'wb') as f:
                            f.write(dl_resp.read())
                        print(f'✅ Saved {key}.mp3 from Vibi {VOICE_ID}')
                    break
                elif status == 'failed':
                    print(f'❌ Failed {key}: {h_data}')
                    break
                else:
                    print(f'  {key}: {status}...')
        except Exception as e:
            print(f'  Wait {key}: {e}')
        time.sleep(2)

print("\nTodas as narrações foram geradas e salvas com sucesso!")

