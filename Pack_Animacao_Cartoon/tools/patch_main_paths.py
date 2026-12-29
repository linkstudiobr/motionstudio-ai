"""Troca caminhos fixos do processo por procRoot() (pasta da versão ativa) no preview."""
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = os.path.join(ROOT, 'src', 'preview', 'main.js')
s = open(p, encoding='utf-8').read()
n = s.count('`processo_de_criacao/')
s = s.replace('`processo_de_criacao/', '`${procRoot()}/')
s = s.replace("chars.forEach((c) => c.group.visible && c.update(dt));", "[...v1Chars, ...v2Chars].forEach((c) => c.group.visible && c.update(dt));")
s = s.replace("if (turntable) chars.forEach((c) => c.group.rotation.y += dt * 0.6);", "if (turntable) [...v1Chars, ...v2Chars].forEach((c) => c.group.visible && (c.group.rotation.y += dt * 0.6));")
s = s.replace("  THREE, scene, camera, controls, renderer, chars, MOOD,", "  THREE, scene, camera, controls, renderer, get chars() { return chars; }, get v1() { return v1Chars; }, get v2() { return v2Chars; }, setVersion, procRoot, MOOD,")
open(p, 'w', encoding='utf-8').write(s)
print('trocados', n)
