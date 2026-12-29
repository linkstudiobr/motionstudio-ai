"""Ajusta caminhos do snapshot V1 (versoes/v1_procedural) para rodar e salvar nas pastas da V1."""
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = os.path.join(ROOT, 'versoes', 'v1_procedural', 'src', 'preview', 'main.js')
s = open(p, encoding='utf-8').read()
s = s.replace("'assets/backgrounds/", "'../../assets/backgrounds/")
s = s.replace('processo_de_criacao/', 'processo_de_criacao/V1_procedural_sem_IA_3D/')
s = s.replace('assets/export/', 'assets/v1_procedural/export/')
open(p, 'w', encoding='utf-8').write(s)
print('ok', s.count('V1_procedural_sem_IA_3D'))
