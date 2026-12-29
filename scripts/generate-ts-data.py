import json

with open('formatted_parts.json', 'r', encoding='utf-8') as f:
    parts = json.load(f)

ts_code = '''import { PartConfig, AcademicMeta } from './types';

export const ACADEMIC_META: AcademicMeta = {
  universitySubject: 'Inteligência Artificial e Sociedade: soluções e desafios para o futuro',
  professor: 'Prof. Cesar Augusto Bana',
  projectTitle: 'Mentor IA',
  projectSubtitle: 'Educação personalizada, inclusiva e responsável',
};

// Conversão de segundos para frames em 60 FPS
const s2f = (sec: number) => Math.round(sec * 60);

export const PARTS_DATA: PartConfig[] = [
'''

total_frames = 0

for i in range(1, 11):
    p = parts[str(i)]
    total_frames += p['totalDurationFrames']
    ts_code += f'''  // PARTE {p['id']} — {p['speaker']}
  {{
    id: {p['id']},
    partNumber: '{p['partNumber']}',
    speaker: '{p['speaker']}',
    theme: '{p['theme']}',
    audioFile: '{p['audioFile']}',
    introDurationFrames: {p['introDurationFrames']},
    mainDurationFrames: {p['mainDurationFrames']},
    totalDurationFrames: {p['totalDurationFrames']},
    subtitles: [
'''
    for c in p['cues']:
        # Escape quotes in text
        escaped_text = c['text'].replace("'", "\\'")
        ts_code += f"      {{ text: '{escaped_text}', startFrame: s2f({c['startSec']}), endFrame: s2f({c['endSec']}) }},\n"

    ts_code += '    ],\n  },\n\n'

ts_code += '];\n'

with open('src/compositions/MentorIA/data.ts', 'w', encoding='utf-8') as f:
    f.write(ts_code)

print(f'data.ts generated successfully! Total frames: {total_frames} ({total_frames / 60:.2f}s = {total_frames / 3600:.2f}min)')

