import asyncio
import edge_tts
import os
import subprocess

audioDir = os.path.abspath('public/audio/linkstudio_film')
os.makedirs(audioDir, exist_ok=True)

narrationParts = [
  {
    'id': 'scene1_problema',
    'text': 'Você tem um bom negócio, oferece um ótimo serviço, mas parece que os clientes simplesmente não chegam?'
  },
  {
    'id': 'scene2_dificuldade',
    'text': 'Muitas vezes, o problema não está na qualidade do que você oferece. Está na dificuldade de fazer as pessoas encontrarem sua empresa.'
  },
  {
    'id': 'scene3_solucao',
    'text': 'Com uma estratégia de divulgação bem planejada, seu negócio pode aparecer justamente quando alguém está procurando pelo serviço que você oferece.'
  },
  {
    'id': 'scene4_aplicacoes',
    'text': 'Seja em uma barbearia, restaurante, clínica ou loja, sua empresa precisa estar presente no momento certo, diante das pessoas certas.'
  },
  {
    'id': 'scene5_transformacao',
    'text': 'Mais visibilidade significa mais oportunidades para atrair clientes, fortalecer sua marca e desenvolver seu negócio.'
  },
  {
    'id': 'scene6_marca',
    'text': 'A LinkStudio ajuda sua empresa a conquistar espaço no digital. Faça seu negócio ser encontrado. Fale com a LinkStudio.'
  }
]

VOICE = 'pt-BR-FranciscaNeural'

async def gen():
    print(f'=== GERANDO LOCUÇÃO COM A VOZ FRANCISCA ({VOICE}) ===')
    full_text = ' '.join([p['text'] for p in narrationParts])
    
    for idx, part in enumerate(narrationParts):
        out_path = os.path.join(audioDir, f"{part['id']}.mp3")
        comm = edge_tts.Communicate(part['text'], VOICE, rate='+0%', pitch='+0Hz')
        await comm.save(out_path)
        cmd = f'ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "{out_path}"'
        dur = float(subprocess.check_output(cmd, shell=True, text=True).strip())
        print(f"[{idx+1}/6] {part['id']}: {dur:.2f}s")

    full_out = os.path.join(audioDir, 'narracao_completa.mp3')
    comm_full = edge_tts.Communicate(full_text, VOICE, rate='+0%', pitch='+0Hz')
    await comm_full.save(full_out)
    cmd_full = f'ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "{full_out}"'
    full_dur = float(subprocess.check_output(cmd_full, shell=True, text=True).strip())
    print(f'Locução completa gerada: {full_dur:.2f}s')

if __name__ == '__main__':
    asyncio.run(gen())

