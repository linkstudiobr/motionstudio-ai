import asyncio
import edge_tts
import os
import subprocess

audioDir = os.path.abspath('public/audio/como_criar_videos_ia')
os.makedirs(audioDir, exist_ok=True)

narrationParts = [
    {
        'id': 'cena_01_imaginacao',
        'title': 'Cena 01 — A Imaginação Não Tem Limites',
        'text': 'E se você pudesse transformar qualquer ideia em um vídeo, mesmo sem uma equipe de produção, câmeras ou equipamentos profissionais?',
        'target_start': 0.0,
        'target_end': 10.0
    },
    {
        'id': 'cena_02_ideia_prompt',
        'title': 'Cena 02 — Tudo Começa Com Uma Ideia',
        'text': 'Com a inteligência artificial, tudo começa com uma ideia. Você descreve o que deseja criar e transforma suas palavras em imagens, personagens, cenários e conceitos visuais.',
        'target_start': 10.0,
        'target_end': 21.0
    },
    {
        'id': 'cena_03_criando_imagens',
        'title': 'Cena 03 — Criando Imagens Impressionantes',
        'text': 'Você pode criar personagens, produtos, ambientes, ilustrações e cenas cinematográficas. O limite deixa de ser apenas o que você consegue fotografar e passa a ser o que consegue imaginar.',
        'target_start': 21.0,
        'target_end': 32.0
    },
    {
        'id': 'cena_04_transformando_em_videos',
        'title': 'Cena 04 — Transformando Imagens em Vídeos',
        'text': 'E não para por aí. Com ferramentas de geração de vídeo, imagens podem ganhar movimento, personagens podem realizar ações e cenários podem se transformar em verdadeiras sequências cinematográficas.',
        'target_start': 32.0,
        'target_end': 45.0
    },
    {
        'id': 'cena_05_motion_design_vfx',
        'title': 'Cena 05 — Criando Motion Design e Efeitos Visuais',
        'text': 'Também é possível criar motion design, animações 3D, efeitos visuais, apresentações de produtos e identidades visuais com combinações de ferramentas inteligentes.',
        'target_start': 45.0,
        'target_end': 58.0
    },
    {
        'id': 'cena_06_voz_musica_sonorizacao',
        'title': 'Cena 06 — Voz, Música e Sonorização',
        'text': 'Você também pode gerar narrações, criar vozes, produzir efeitos sonoros e sincronizar tudo para construir uma experiência audiovisual completa.',
        'target_start': 58.0,
        'target_end': 69.0
    },
    {
        'id': 'cena_07_timeline_final',
        'title': 'Cena 07 — Da Ideia ao Vídeo Final',
        'text': 'Mas o segredo não está apenas em gerar imagens. Está em combinar as ferramentas certas, construir uma boa narrativa, dirigir os movimentos e revisar cada detalhe até chegar ao resultado desejado.',
        'target_start': 69.0,
        'target_end': 81.0
    },
    {
        'id': 'cena_08_futuro_criador',
        'title': 'Cena 08 — O Futuro É de Quem Cria',
        'text': 'A inteligência artificial não substitui sua criatividade. Ela amplia suas possibilidades. Sua próxima grande criação pode começar agora.',
        'target_start': 81.0,
        'target_end': 90.0
    }
]

VOICE = 'pt-BR-AntonioNeural'

async def generate():
    print(f'=== SÍNTESE DE VOZ: COMO CRIAR VÍDEOS COM IA ({VOICE}) ===\n')
    
    total_audio_sec = 0.0
    results = []

    for idx, part in enumerate(narrationParts):
        out_path = os.path.join(audioDir, f"{part['id']}.mp3")
        # Leve ajuste de entonação para estilo confiante e cinematográfico
        comm = edge_tts.Communicate(part['text'], VOICE, rate='+2%', pitch='-1Hz')
        await comm.save(out_path)
        
        cmd = f'ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "{out_path}"'
        dur = float(subprocess.check_output(cmd, shell=True, text=True).strip())
        total_audio_sec += dur
        
        target_slot = part['target_end'] - part['target_start']
        print(f"[{idx+1}/8] {part['title']}: {dur:.2f}s (Slot Planejado: {target_slot:.1f}s)")
        results.append({**part, 'actual_duration': dur, 'path': out_path})

    print(f'\nDuração somada de narração pura: {total_audio_sec:.2f} segundos')

    # Montagem da faixa contínua master de narração sincronizada para 90 segundos exatos
    # Utilizando FFmpeg para posicionar cada fala em seu timestamp de cena respectivo
    filter_parts = []
    inputs = []
    for i, r in enumerate(results):
        inputs.extend(['-i', r['path']])
        # Atraso em milissegundos para o início da cena (+ 0.6s de respiro cinematográfico após a transição)
        delay_ms = int((r['target_start'] + 0.6) * 1000)
        filter_parts.append(f"[{i}:a]adelay={delay_ms}|{delay_ms}[a{i}]")
    
    mix_inputs = ''.join([f"[a{i}]" for i in range(len(results))])
    filter_complex = f"{';'.join(filter_parts)};{mix_inputs}amix=inputs={len(results)}:normalize=0[aout]"
    
    master_path = os.path.join(audioDir, 'narracao_master_90s.mp3')
    ffmpeg_cmd = ['ffmpeg', '-y'] + inputs + ['-filter_complex', filter_complex, '-map', '[aout]', '-t', '90.0', master_path]
    
    subprocess.run(ffmpeg_cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    
    cmd_full = f'ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "{master_path}"'
    master_dur = float(subprocess.check_output(cmd_full, shell=True, text=True).strip())
    print(f'✅ Faixa master de narração sincronizada gerada com sucesso: {master_path} ({master_dur:.2f}s)')

if __name__ == '__main__':
    asyncio.run(generate())

