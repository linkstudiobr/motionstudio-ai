import json
import sys
from faster_whisper import WhisperModel

audio_path = sys.argv[1]
model = WhisperModel("base", device="cpu", compute_type="int8")
segments, info = model.transcribe(audio_path, language="pt", word_timestamps=True)

words = []
for seg in segments:
    if seg.words:
        for w in seg.words:
            words.append({
                "word": w.word.strip(),
                "startSec": round(float(w.start), 3),
                "endSec": round(float(w.end), 3),
            })

print(json.dumps({"source": "faster-whisper-1.2.1", "words": words}, ensure_ascii=False))

