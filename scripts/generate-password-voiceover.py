import asyncio
import os
import edge_tts

# Voz neural masculina profissional, amigável e educativa para pt-BR
VOICE = "pt-BR-AntonioNeural"

SCENES = [
    {
        "id": "senha_cena1",
        "text": "Você ainda usa senhas simples como '123456'? Cuidado: senhas fracas deixam suas contas desprotegidas.",
        "output": "public/audio/senha_narration_cena1.mp3",
        "rate": "+14%"
    },
    {
        "id": "senha_cena2",
        "text": "Para quem tenta invadir, sequências previsíveis são descobertas em questão de segundos.",
        "output": "public/audio/senha_narration_cena2.mp3",
        "rate": "+12%"
    },
    {
        "id": "senha_cena3",
        "text": "O segredo é misturar letras maiúsculas, minúsculas, números e símbolos, criando uma senha longa e única.",
        "output": "public/audio/senha_narration_cena3.mp3",
        "rate": "+12%"
    },
    {
        "id": "senha_cena4",
        "text": "Quanto mais complexa a senha, muito mais difícil e demorada se torna qualquer tentativa de descoberta.",
        "output": "public/audio/senha_narration_cena4.mp3",
        "rate": "+12%"
    },
    {
        "id": "senha_cena5",
        "text": "Use senhas longas, nunca repita chaves entre contas e ative sempre a verificação em duas etapas.",
        "output": "public/audio/senha_narration_cena5.mp3",
        "rate": "+12%"
    },
    {
        "id": "senha_cena6",
        "text": "Sua segurança digital começa com a sua senha. Proteja suas contas. Proteja seus dados.",
        "output": "public/audio/senha_narration_cena6.mp3",
        "rate": "+14%"
    }
]

async def generate():
    os.makedirs("public/audio", exist_ok=True)
    for sc in SCENES:
        print(f"Gerando áudio neural para {sc['id']} ({VOICE})...")
        communicate = edge_tts.Communicate(sc["text"], VOICE, rate=sc["rate"], pitch="+0Hz")
        await communicate.save(sc["output"])
        print(f"[OK] Salvo em {sc['output']}")

if __name__ == "__main__":
    asyncio.run(generate())
