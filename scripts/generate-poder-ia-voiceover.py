import asyncio
import os
import edge_tts

# Voz neural masculina profissional, moderna e cinematográfica de tecnologia brasileira
VOICE = "pt-BR-AntonioNeural"

SCENES = [
    {
        "id": "poder_cena1",
        "text": "E se você pudesse transformar suas ideias em projetos reais, usando inteligência artificial?",
        "output": "public/audio/poder_cena1.mp3",
        "rate": "+2%"
    },
    {
        "id": "poder_cena2",
        "text": "Antes, criar um site, desenvolver um sistema ou produzir uma animação podia exigir muito tempo e conhecimento técnico.",
        "output": "public/audio/poder_cena2.mp3",
        "rate": "+4%"
    },
    {
        "id": "poder_cena3",
        "text": "Com a IA, você pode descrever o que deseja criar e receber ajuda para escrever o código, estruturar páginas e desenvolver funcionalidades.",
        "output": "public/audio/poder_cena3.mp3",
        "rate": "+4%"
    },
    {
        "id": "poder_cena4",
        "text": "Em poucos passos, você pode transformar uma descrição em um site visualmente completo, personalizar o design e preparar a experiência para diferentes dispositivos.",
        "output": "public/audio/poder_cena4.mp3",
        "rate": "+4%"
    },
    {
        "id": "poder_cena5",
        "text": "Você também pode usar a IA para desenvolver sistemas de agendamento, painéis administrativos, aplicações e ferramentas que ajudam empresas a resolver problemas reais.",
        "output": "public/audio/poder_cena5.mp3",
        "rate": "+4%"
    },
    {
        "id": "poder_cena6",
        "text": "E não para por aí. A inteligência artificial também pode ajudar você a criar imagens, vídeos, personagens, animações e experiências visuais.",
        "output": "public/audio/poder_cena6.mp3",
        "rate": "+3%"
    },
    {
        "id": "poder_cena7",
        "text": "E tem um detalhe importante: este próprio motion foi criado inteiramente com inteligência artificial, da concepção à produção visual.",
        "output": "public/audio/poder_cena7.mp3",
        "rate": "+2%"
    },
    {
        "id": "poder_cena8",
        "text": "Mas existe uma diferença entre apenas usar uma ferramenta e saber transformar essa ferramenta em resultados. Aprender a orientar, avaliar e aprimorar a IA faz toda a diferença.",
        "output": "public/audio/poder_cena8.mp3",
        "rate": "+3%"
    },
    {
        "id": "poder_cena9",
        "text": "Aprenda a usar IA. Transforme ideias em realidade. Comece a criar.",
        "output": "public/audio/poder_cena9.mp3",
        "rate": "+1%"
    }
]

async def generate():
    os.makedirs("public/audio", exist_ok=True)
    print("Iniciando geração das 9 narrações neurais pt-BR com edge_tts...")
    for sc in SCENES:
        print(f"Gerando áudio neural para {sc['id']} ({VOICE})...")
        communicate = edge_tts.Communicate(sc["text"], VOICE, rate=sc["rate"], pitch="+0Hz")
        await communicate.save(sc["output"])
        print(f"[OK] Salvo em {sc['output']}")

if __name__ == "__main__":
    asyncio.run(generate())

