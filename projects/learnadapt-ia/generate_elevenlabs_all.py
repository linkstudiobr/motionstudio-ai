import os
import json
import urllib.request
import urllib.error

API_KEY = os.environ.get("ELEVENLABS_API_KEY")

VOICE_ID = "EXAVITQu4vr4xnSDxMaL" # Sarah - Mature, Reassuring, Confident (Portuguese BR via Multilingual v2)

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

out_dir = "assets/audio_elevenlabs"
os.makedirs(out_dir, exist_ok=True)

total_chars = sum(len(text) for text in SCRIPTS.values())
print(f"Total script characters to synthesize: {total_chars}")

for key, text in SCRIPTS.items():
    print(f"Synthesizing {key} ({len(text)} chars)...")
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE_ID}"
    
    payload = {
        "text": text,
        "model_id": "eleven_multilingual_v2",
        "voice_settings": {
            "stability": 0.55,
            "similarity_boost": 0.85,
            "style": 0.05,
            "use_speaker_boost": True
        }
    }
    
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(url, data=data, headers={
        "xi-api-key": API_KEY,
        "Content-Type": "application/json",
        "Accept": "audio/mpeg"
    })
    
    try:
        with urllib.request.urlopen(req) as resp:
            audio_bytes = resp.read()
            out_file = os.path.join(out_dir, f"{key}.mp3")
            with open(out_file, "wb") as f:
                f.write(audio_bytes)
            print(f"Saved {out_file} ({len(audio_bytes)} bytes)")
    except urllib.error.HTTPError as e:
        print(f"HTTP Error {e.code}: {e.read().decode()}")
        break
    except Exception as e:
        print(f"Error {key}: {e}")
        break

print("ElevenLabs batch completed successfully!")

