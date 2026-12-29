"""
Geração de narração profissional para a propaganda de Plaquinhas Google Avaliação
Voz: pt-BR-FranciscaNeural (feminina, profissional, comercial)
Fallback do VoiceStudio via edge-tts
"""
import asyncio
import edge_tts
import os

OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "assets", "audio")
os.makedirs(OUTPUT_DIR, exist_ok=True)

VOICE = "pt-BR-FranciscaNeural"

NARRACOES = {
    "cena01": "Se seus clientes gostam do seu negócio... por que não transformar essa satisfação em avaliações no Google?",
    "cena02": "Com a plaquinha de avaliação do Google, você facilita o acesso dos seus clientes à página de avaliações do seu negócio.",
    "cena03": "É simples: o cliente aproxima o celular usando NFC ou escaneia o QR Code. Em poucos instantes, ele acessa o link de avaliação do seu estabelecimento.",
    "cena04": "Você facilita o processo, incentiva seus clientes satisfeitos a compartilharem suas experiências e fortalece a presença do seu negócio na internet.",
    "cena05": "Uma solução prática para qualquer negócio que queira aproveitar melhor a satisfação dos seus clientes.",
    "cena06": "Não deixe boas experiências passarem sem uma avaliação! Peça agora sua plaquinha e facilite o caminho entre um cliente satisfeito e uma nova avaliação no Google!",
}

async def gerar_narracoes():
    for nome, texto in NARRACOES.items():
        output_path = os.path.join(OUTPUT_DIR, f"{nome}.mp3")
        print(f"Gerando: {nome} -> {output_path}")
        communicate = edge_tts.Communicate(texto, VOICE, rate="+5%", volume="+10%")
        await communicate.save(output_path)
        print(f"  OK: {output_path}")
    print("\nTodas as narrações geradas com sucesso!")

asyncio.run(gerar_narracoes())

