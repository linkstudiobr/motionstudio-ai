import os
import asyncio
import subprocess
import edge_tts

VOICE = "pt-BR-AntonioNeural"

SCENES = [
    {
        "id": "cena1",
        "text": "Fala pessoal, aqui é o Rafa! Hoje em dia quase tudo que fazemos está na internet, mas você já parou pra pensar em como proteger seus dados de verdade?",
        "output": "public/audio/rafa_seguranca/cena1.mp3"
    },
    {
        "id": "cena2",
        "text": "O perigo mais comum chega direto na sua caixa de entrada: o golpe do e-mail falso. Mensagens alarmistas fingindo ser do seu banco, de entregas ou de cobranças urgentes.",
        "output": "public/audio/rafa_seguranca/cena2.mp3"
    },
    {
        "id": "cena3",
        "text": "Para não cair nessa cilada, olhe sempre o endereço real do remetente. Jamais clique em links suspeitos e nunca baixe anexos sem ter certeza absoluta da origem.",
        "output": "public/audio/rafa_seguranca/cena3.mp3"
    },
    {
        "id": "cena4",
        "text": "Outra regra de ouro é ativar a verificação em duas etapas nas suas contas e usar senhas fortes. Isso cria uma barreira quase impossível de ser invadida.",
        "output": "public/audio/rafa_seguranca/cena4.mp3"
    },
    {
        "id": "cena5",
        "text": "Segurança digital não é complicação, é um hábito de tranquilidade que protege sua privacidade e seu trabalho no dia a dia.",
        "output": "public/audio/rafa_seguranca/cena5.mp3"
    },
    {
        "id": "cena6",
        "text": "Fique atento e cuide do que é seu! E para soluções digitais inteligentes e seguras, acompanhe a LinkStudio.",
        "output": "public/audio/rafa_seguranca/cena6.mp3"
    }
]

async def generate():
    os.makedirs("public/audio/rafa_seguranca", exist_ok=True)
    total_duration = 0.0
    for sc in SCENES:
        communicate = edge_tts.Communicate(sc["text"], VOICE, rate="+8%", pitch="+0Hz")
        await communicate.save(sc["output"])
        
        cmd = ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", sc["output"]]
        res = subprocess.run(cmd, capture_output=True, text=True)
        dur = float(res.stdout.strip())
        sc["duration"] = dur
        total_duration += dur
        print(f"{sc['id']}: {dur:.2f}s")
        
    print(f"\nDuração total de narração: {total_duration:.2f}s (Ideal para vídeo de 60s: ~53-55s)")

if __name__ == "__main__":
    asyncio.run(generate())
