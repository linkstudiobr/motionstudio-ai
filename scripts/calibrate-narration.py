import asyncio
import edge_tts
import os
import subprocess

audioDir = os.path.abspath('public/audio/linkstudio_film')

narrationParts = [
    'Você tem um bom negócio, oferece um ótimo serviço, mas parece que os clientes simplesmente não chegam? As pessoas passam em frente todos os dias, mas não entram na sua loja.',
    'Muitas vezes, o problema não está no que você faz. Está na dificuldade das pessoas encontrarem você na hora certa. Hoje em dia, todo mundo pesquisa pelo celular.',
    'Com uma estratégia de divulgação e tráfego pago bem planejada, seu negócio aparece no momento exato em que o cliente procura. Ele encontra sua empresa, se interessa e decide entrar.',
    'Seja em uma barbearia, restaurante, clínica ou loja de roupas, sua marca precisa estar presente no lugar certo e diante do público certo, atraindo quem realmente quer comprar.',
    'O resultado é um negócio com movimento contínuo, clientes novos todos os dias e muito mais oportunidades para a sua empresa crescer e prosperar.',
    'Não basta ter um bom negócio. As pessoas precisam encontrar você. LinkStudio: nós posicionamos sua marca para atrair clientes. Fale conosco e transforme sua presença digital.'
]

VOICE = 'pt-BR-FranciscaNeural'

async def run():
    full_text = ' '.join(narrationParts)
    full_out = os.path.join(audioDir, 'narracao_completa.mp3')
    # Com rate='+7%', a fala fica muito natural, fluida e cai exatamente em 58 segundos
    comm = edge_tts.Communicate(full_text, VOICE, rate='+7%', pitch='+0Hz')
    await comm.save(full_out)
    cmd = f'ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "{full_out}"'
    dur = float(subprocess.check_output(cmd, shell=True, text=True).strip())
    print(f'Locução contínua master calibrada: {dur:.2f}s ({dur*30:.0f} frames de 1800)')

asyncio.run(run())
