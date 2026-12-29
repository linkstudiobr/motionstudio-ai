import asyncio
import os
import edge_tts

VOICE = "pt-BR-AntonioNeural" # Voz masculina profissional, autoritária e natural de publicidade brasileira

SCENES = [
    {
        "id": "cena1",
        "text": "Você abre as portas todos os dias, oferece um ótimo produto... mas a sua loja continua vazia. Por que tantas pessoas passam em frente e não entram?",
        "output": "public/audio/narration_cena1.mp3"
    },
    {
        "id": "cena2",
        "text": "A verdade é que as pessoas estão procurando o que você vende. Agora mesmo, clientes na sua cidade estão no celular buscando onde comprar ou quem contratar.",
        "output": "public/audio/narration_cena2.mp3"
    },
    {
        "id": "cena3",
        "text": "Com uma estratégia de tráfego pago, sua empresa aparece para o público certo, no momento exato em que ele precisa. Divulgação precisa para quem quer comprar.",
        "output": "public/audio/narration_cena3.mp3"
    },
    {
        "id": "cena4",
        "text": "O resultado? Pessoas reais descobrindo o seu espaço, entrando pela sua porta e criando novas oportunidades de venda para o seu negócio.",
        "output": "public/audio/narration_cena4.mp3"
    },
    {
        "id": "cena5",
        "text": "Não importa se você tem uma barbearia, um restaurante, uma clínica ou presta serviços: o tráfego pago coloca a sua marca em evidência.",
        "output": "public/audio/narration_cena5.mp3"
    },
    {
        "id": "cena6",
        "text": "Quer atrair mais clientes e colocar sua empresa em destaque? Fale com a LinkStudio agora mesmo. Clique no link da bio e solicite seu orçamento.",
        "output": "public/audio/narration_cena6.mp3"
    }
]

async def generate():
    os.makedirs("public/audio", exist_ok=True)
    for sc in SCENES:
        print(f"Gerando voz neural para {sc['id']} ({VOICE})...")
        communicate = edge_tts.Communicate(sc["text"], VOICE, rate="+3%", pitch="+0Hz")
        await communicate.save(sc["output"])
        print(f"Salvo em {sc['output']}")

if __name__ == "__main__":
    asyncio.run(generate())
