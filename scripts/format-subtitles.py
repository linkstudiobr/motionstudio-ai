import json
import math

with open('scratch_transcripts.json', 'r', encoding='utf-8') as f:
    raw = json.load(f)

def clean_text(txt):
    txt = txt.strip()
    # Correct names, acronyms and transcription quirks
    replaces = [
        ('Mentoria', 'Mentor IA'),
        ('mentoria', 'Mentor IA'),
        ('mentor IA', 'Mentor IA'),
        ('um Entoi A', 'o Mentor IA'),
        ('aumentoria', 'o Mentor IA'),
        ('aumentar IA', 'o Mentor IA'),
        ('IA Arc, Europeu', 'AI Act europeu'),
        ('IA Arc', 'AI Act'),
        ('IA Act', 'AI Act'),
        ('PatronDocs', 'python-docx'),
        ('Paelo', 'Pillow'),
        ('FFMPag', 'FFmpeg'),
        ('Unesco', 'UNESCO'),
        ('cumprienda', 'compreenda'),
        ('impreenda', 'compreenda'),
        ('Plataformos', 'Plataformas'),
        ('Isso se considera', 'Isso desconsidera'),
        ('Quando é dia todos', 'Olá a todos'),
        ('com o mentor IA na uma ferramenta', 'que o Mentor IA não é uma ferramenta'),
        ('Dessa forma, o nosso protótipo busca oferecer uma experiência de aprendizagem bem mais eficiente, transparente e personalizada, sem tirar a autonomia do estudante.', 'Dessa forma, nosso protótipo busca oferecer uma aprendizagem eficiente, transparente e personalizada, com total autonomia.'),
    ]
    for old, new in replaces:
        txt = txt.replace(old, new)
    return txt

all_parts = {}

# Titles, speakers, themes, and mp3 files
meta = {
    1: ('Michel Arcanjo', 'Abertura e objetivo', 'audio/mentor_ia/01_michel_arcanjo.mp3'),
    2: ('Daniel Trejo Barbosa Santos', 'Contextualização e problema', 'audio/mentor_ia/02_daniel_trejo.mp3'),
    3: ('Eric Bortoleto', 'Público afetado e necessidade', 'audio/mentor_ia/03_eric_bortoleto.mp3'),
    4: ('Gabriel Lucas Marques', 'Proposta do Mentor IA', 'audio/mentor_ia/04_gabriel_lucas.mp3'),
    5: ('Leonardo Ribeiro De Sousa', 'Funcionamento do protótipo', 'audio/mentor_ia/05_leonardo_ribeiro.mp3'),
    6: ('Victor José dos Santos', 'Demonstração visual e experiência', 'audio/mentor_ia/06_victor_jose.mp3'),
    7: ('André Rodrigues Castanheda', 'Ética, LGPD e supervisão humana', 'audio/mentor_ia/07_andre_rodrigues.mp3'),
    8: ('Paulo Victor Peres Reis', 'Ferramentas e uso da IA pelo grupo', 'audio/mentor_ia/08_paulo_victor.mp3'),
    9: ('Lucas Melo', 'Resultados esperados e ODS', 'audio/mentor_ia/09_lucas_melo.mp3'),
    10: ('Kevin de Santana Carvalho', 'Conclusão, limites e agradecimento', 'audio/mentor_ia/10_kevin_de_santana.mp3'),
}

for i in range(1, 11):
    part_data = raw[str(i)]
    speaker, theme, audio_file = meta[i]
    dur = part_data['duration']
    main_frames = math.ceil(dur * 60)
    
    cues = []
    for s in part_data['segments']:
        txt = clean_text(s['text'])
        cues.append({
            'text': txt,
            'startSec': s['start'],
            'endSec': s['end']
        })
    
    all_parts[i] = {
        'id': i,
        'partNumber': f'{i:02d}',
        'speaker': speaker,
        'theme': theme,
        'audioFile': audio_file,
        'introDurationFrames': 180,
        'mainDurationFrames': main_frames,
        'totalDurationFrames': 180 + main_frames + (180 if i == 10 else 0),
        'cues': cues
    }

with open('formatted_parts.json', 'w', encoding='utf-8') as f:
    json.dump(all_parts, f, ensure_ascii=False, indent=2)

print('formatted_parts.json generated successfully!')

