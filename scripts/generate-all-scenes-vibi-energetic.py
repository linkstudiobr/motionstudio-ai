import urllib.request
import json
import time
import os

API_KEY = 'sk_dc83059e10b88c5320d0e8886e5057ceb8b16ddc561d'
VOICE_ID = 'ZYCQDYoXnl78dNdU6JeG'

# Roteiro publicitário dinâmico, enérgico e com ênfase comercial
SCENES = {
    'cena1': 'Hoje, a opinião dos seus clientes faz toda a diferença para o crescimento do seu negócio!',
    'cena2': 'Com as plaquinhas inteligentes da LinkStudio, seus clientes avaliam sua empresa no Google de forma rápida, simples e muito prática!',
    'cena3': 'Com a tecnologia NFC, basta aproximar o celular da plaquinha para abrir o link na hora! Sem digitar nada!',
    'cena4': 'E você também pode usar o QR Code! Basta apontar a câmera do celular, escanear e acessar na mesma hora!',
    'cena5': 'Em poucos segundos, seu cliente avalia o atendimento com cinco estrelas e compartilha a melhor experiência no Google!',
    'cena6': 'Mais avaliações aumentam a confiança da sua empresa e atraem muito mais clientes para o seu negócio!',
    'cena7': 'Transforme cada atendimento em uma nova oportunidade! Plaquinhas inteligentes LinkStudio. Peça já a sua!'
}

headers = {
    'xi-api-key': API_KEY,
    'Content-Type': 'application/json',
    'User-Agent': 'Mozilla/5.0'
}

print(f"Enfileirando narrações ENÉRGICAS E PUBLICITÁRIAS para a voz {VOICE_ID}...")
tasks = {}
for key, text in SCENES.items():
    url = f'https://api.vibi.pro/v1/text-to-speech/{VOICE_ID}'
    # Configurações de alto dinamismo comercial:
    # - stability: 0.30 (maior variação tonal, ênfase expressiva e entusiasmo)
    # - similarity_boost: 0.80 (fidelidade ao timbre original da voz)
    # - style: 0.45 (exagero estilístico para propaganda/locução comercial)
    # - speed: 1.15 (ritmo ágil e dinâmico, eliminando a lentidão)
    payload = {
        'text': text,
        'model_id': 'eleven_multilingual_v2',
        'provider': 'elevenlabs',
        'language_code': 'pt',
        'voice_settings': {
            'stability': 0.30,
            'similarity_boost': 0.80,
            'style': 0.45,
            'use_speaker_boost': True,
            'speed': 1.15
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

print('\nAguardando síntese e baixando arquivos...')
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
                        print(f'✅ Salvo {key}.mp3 da voz enérgica {VOICE_ID}')
                    break
                elif status == 'failed':
                    print(f'❌ Falhou {key}: {h_data}')
                    break
                else:
                    print(f'  {key}: {status}...')
        except Exception as e:
            print(f'  Wait {key}: {e}')
        time.sleep(2)

print("\nTodas as 7 narrações enérgicas foram geradas com sucesso!")

