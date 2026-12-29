import os
import json
import time
import urllib.request
import urllib.error

API_KEY = "sk_dc83059e10b88c5320d0e8886e5057ceb8b16ddc561d"
VOICE_ID = "m151rjrbWXbBqyq56tly" # Carla - Inviting, Warm and Helpful (Brazilian PT)

SCRIPTS = {
    "cena01": "Olá. Este vídeo apresenta o Mentor IA, uma proposta de educação personalizada para a Microsoft Learn. A solução foi criada para adaptar o aprendizado às necessidades de cada estudante, sem abrir mão da inclusão, da privacidade e da supervisão humana.",
    "cena02": "Muitas plataformas de aprendizagem oferecem trilhas iguais para pessoas muito diferentes. Cada estudante possui um nível de conhecimento, um ritmo e um objetivo. Para quem está começando, o conteúdo pode ser difícil e causar sobrecarga. Para quem já tem experiência, pode parecer repetitivo. Essa diferença pode gerar frustração, desmotivação e abandono dos cursos.",
    "cena03": "Esse problema afeta estudantes universitários, profissionais que estão mudando de carreira, pessoas em busca de requalificação e usuários com deficiência ou acesso limitado à internet. São pessoas que precisam de flexibilidade para estudar, mas nem sempre encontram uma experiência adequada à sua realidade.",
    "cena04": "Nossa solução é o Mentor IA, um assistente de aprendizagem personalizado. Ele começa entendendo o objetivo e o nível do estudante. Depois, apresenta diferentes caminhos para alcançar o mesmo resultado. A ferramenta explica suas recomendações e permite que o estudante aceite, recuse ou edite a trilha. A inteligência artificial apoia o processo, mas não substitui professores, tutores ou a autonomia do usuário.",
    "cena05": "O funcionamento é simples. Primeiro, o estudante informa seu objetivo, seu nível e suas preferências. Em seguida, a inteligência artificial analisa somente dados necessários, como exercícios realizados, conteúdos concluídos e dificuldades declaradas. O sistema identifica lacunas e recomenda revisões, conteúdos complementares e exercícios adaptados. Se o estudante não concordar, pode escolher outra opção ou solicitar ajuda humana.",
    "cena06": "A inclusão e a ética estão no centro do projeto. O protótipo oferece legendas, transcrição, ajuste de fonte, leitura simplificada e possibilidade de baixar conteúdos para estudar com conexão limitada. A solução segue os princípios da LGPD, com finalidade clara, coleta mínima, segurança e transparência. Não utiliza reconhecimento facial nem dados biométricos. Além disso, todas as recomendações podem ser questionadas e revisadas por um tutor.",
    "cena07": "Esperamos reduzir o abandono, melhorar o desempenho e aumentar a autonomia dos estudantes. A proposta se relaciona ao ODS 4, porque promove uma educação mais inclusiva, equitativa e contínua. Também se relaciona ao ODS 8, pois ajuda a desenvolver competências técnicas para o trabalho e para o crescimento profissional.",
    "cena08": "Para concluir, o Mentor IA mostra que a inteligência artificial pode ampliar oportunidades quando é usada com responsabilidade. Ela pode adaptar caminhos, mas não deve criar rótulos ou limitar o futuro de ninguém. Por isso, os limites da solução são transparência, equidade, proteção de dados, acessibilidade e supervisão humana. O nosso princípio é simples: a IA deve apoiar cada estudante a aprender melhor, sem deixar ninguém para trás. Obrigado."
}

out_dir = "assets/audio_carla_vibi"
os.makedirs(out_dir, exist_ok=True)

headers = {
    "xi-api-key": API_KEY,
    "Content-Type": "application/json",
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
}

tasks = {}

# 1. Enfileirar todas as cenas
for key, text in SCRIPTS.items():
    print(f"Queuing {key} with Carla via Vibi.pro...")
    url = f"https://api.vibi.pro/v1/text-to-speech/{VOICE_ID}"
    payload = {
        "text": text,
        "model_id": "eleven_multilingual_v2",
        "provider": "elevenlabs",
        "language_code": "pt",
        "voice_settings": {
            "stability": 0.50,
            "similarity_boost": 0.85,
            "speed": 1.0
        }
    }
    req = urllib.request.Request(url, data=json.dumps(payload).encode("utf-8"), headers=headers)
    try:
        with urllib.request.urlopen(req) as resp:
            data = json.loads(resp.read().decode())
            task_id = data.get("id")
            tasks[key] = task_id
            print(f"  -> {key} queued with Task ID: {task_id}")
    except Exception as e:
        print(f"Error queuing {key}: {e}")
    time.sleep(1)

# 2. Polling e download dos arquivos de áudio
print("\nWaiting for all tasks to complete and downloading audio...")

completed = {}
for key, task_id in tasks.items():
    hist_url = f"https://api.vibi.pro/v1/history/{task_id}"
    for attempt in range(30):
        try:
            h_req = urllib.request.Request(hist_url, headers=headers)
            with urllib.request.urlopen(h_req) as h_resp:
                h_data = json.loads(h_resp.read().decode())
                status = h_data.get("status")
                if status == "completed":
                    audio_url = h_data.get("result", {}).get("audio_url")
                    print(f"  [{key}] Completed! Downloading from {audio_url}...")
                    
                    # Download mp3
                    dl_req = urllib.request.Request(audio_url, headers=headers)
                    with urllib.request.urlopen(dl_req) as dl_resp:
                        audio_bytes = dl_resp.read()
                        out_path = os.path.join(out_dir, f"{key}.mp3")
                        with open(out_path, "wb") as f:
                            f.write(audio_bytes)
                        print(f"  [{key}] Saved to {out_path} ({len(audio_bytes)} bytes)")
                    completed[key] = out_path
                    break
                elif status == "failed":
                    print(f"  [{key}] FAILED: {h_data.get('error')}")
                    break
                else:
                    print(f"  [{key}] status: {status}...")
        except Exception as e:
            print(f"  [{key}] Poll error: {e}")
        time.sleep(2)

print(f"\nAll done! Successfully downloaded {len(completed)} of {len(SCRIPTS)} audios.")

