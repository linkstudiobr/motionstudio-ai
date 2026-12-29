import asyncio
import edge_tts
import os
import subprocess

audioDir = os.path.abspath('public/audio/linkstudio_film')
os.makedirs(audioDir, exist_ok=True)

# Roteiro expandido e contínuo cobrindo 100% dos 60 segundos
narrationParts = [
    {
        'id': 'scene1_problema',
        'text': 'Você tem um bom negócio, oferece um ótimo serviço, mas parece que os clientes simplesmente não chegam? As pessoas passam em frente todos os dias, mas não entram na sua loja.'
    },
    {
        'id': 'scene2_dificuldade',
        'text': 'Muitas vezes, o problema não está no que você faz. Está na dificuldade das pessoas encontrarem você na hora certa. Hoje em dia, todo mundo pesquisa pelo celular.'
    },
    {
        'id': 'scene3_solucao',
        'text': 'Com uma estratégia de divulgação e tráfego pago bem planejada, seu negócio aparece no momento exato em que o cliente procura. Ele encontra sua empresa, se interessa e decide entrar.'
    },
    {
        'id': 'scene4_aplicacoes',
        'text': 'Seja em uma barbearia, restaurante, clínica ou loja de roupas, sua marca precisa estar presente no lugar certo e diante do público certo, atraindo quem realmente quer comprar.'
    },
    {
        'id': 'scene5_transformacao',
        'text': 'O resultado é um negócio com movimento contínuo, clientes novos todos os dias e muito mais oportunidades para a sua empresa crescer e prosperar.'
    },
    {
        'id': 'scene6_marca',
        'text': 'Não basta ter um bom negócio. As pessoas precisam encontrar você. LinkStudio: nós posicionamos sua marca para atrair clientes. Fale conosco e transforme sua presença digital.'
    }
]

VOICE = 'pt-BR-FranciscaNeural'

async def generate():
    print(f'=== GERANDO LOCUÇÃO CONTÍNUA COMPLETA COM A VOZ FRANCISCA ({VOICE}) ===')
    full_text = ' '.join([p['text'] for p in narrationParts])
    
    total_scene_dur = 0.0
    for idx, part in enumerate(narrationParts):
        out_path = os.path.join(audioDir, f"{part['id']}.mp3")
        comm = edge_tts.Communicate(part['text'], VOICE, rate='+0%', pitch='+0Hz')
        await comm.save(out_path)
        cmd = f'ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "{out_path}"'
        dur = float(subprocess.check_output(cmd, shell=True, text=True).strip())
        total_scene_dur += dur
        print(f"[{idx+1}/6] {part['id']}: {dur:.2f}s ({dur*30:.0f} frames a 30fps)")

    print(f'Soma das cenas: {total_scene_dur:.2f}s')

    # Faixa mestre contínua de narração para todo o comercial
    full_out = os.path.join(audioDir, 'narracao_completa.mp3')
    comm_full = edge_tts.Communicate(full_text, VOICE, rate='+0%', pitch='+0Hz')
    await comm_full.save(full_out)
    cmd_full = f'ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "{full_out}"'
    full_dur = float(subprocess.check_output(cmd_full, shell=True, text=True).strip())
    print(f'Locução contínua master gerada: {full_dur:.2f}s ({full_dur*30:.0f} frames a 30fps de 1800)')

if __name__ == '__main__':
    asyncio.run(generate())

