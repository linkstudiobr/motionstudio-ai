import os
import subprocess
import json

audio_dir = r"projects\learnadapt-ia\assets\audio"
files = [f"cena{i:02d}.mp3" for i in range(1, 9)]
total_dur = 0.0

print(f"{'CENA':<10} | {'DURACAO_FALA':<14} | {'DURACAO_ROTEIRO':<16}")
print("-" * 45)

roteiro_tempos = [20, 30, 25, 30, 35, 35, 25, 25]

data_durations = []
for i, f in enumerate(files):
    path = os.path.join(audio_dir, f)
    cmd = ["ffprobe", "-v", "quiet", "-print_format", "json", "-show_format", path]
    res = subprocess.run(cmd, capture_output=True, text=True)
    info = json.loads(res.stdout)
    dur = float(info["format"]["duration"])
    total_dur += dur
    r_dur = roteiro_tempos[i]
    data_durations.append({"scene": f, "audio_dur": dur, "roteiro_dur": r_dur})
    print(f"{f:<10} | {dur:<14.2f}s | {r_dur:<14.2f}s")

print("-" * 45)
print(f"Total áudios: {total_dur:.2f}s ({total_dur/60:.2f} min)")
print(f"Total roteiro: {sum(roteiro_tempos):.2f}s ({sum(roteiro_tempos)/60:.2f} min)")

