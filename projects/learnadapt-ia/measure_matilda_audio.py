import subprocess
import glob
import os

files = sorted(glob.glob("assets/audio_matilda/*.mp3"))
print("Scene audio measurements (Matilda ElevenLabs):")
total_dur = 0
for f in files:
    cmd = ["ffprobe", "-i", f, "-show_entries", "format=duration", "-v", "error", "-of", "default=noprint_wrappers=1:nokey=1"]
    out = subprocess.check_output(cmd).decode().strip()
    dur = float(out)
    total_dur += dur
    print(f"{os.path.basename(f)}: {dur:.2f}s ({dur*60:.0f} frames)")
print(f"Total narration duration: {total_dur:.2f}s (~{total_dur/60:.2f} min)")

