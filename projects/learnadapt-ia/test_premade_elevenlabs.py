import os
import json
import urllib.request
import urllib.error

API_KEY = os.environ.get("ELEVENLABS_API_KEY")

# Default premade female voices available to free plan:
# Sarah: EXAVITQu4vr4xnSDxMaL
# Laura: FGY2WhTYpPnrIDTdsKH5
# Alice: Xb7hH8MSUJpSbSDYk0k2
# Matilda: XrExE9yKIg1WjnnlVkGX
# Jessica: cgSgspJ2msm6clMCkdW9
# Lily: pFZP5JQG7iQjIQuC4Bku

TEST_VOICES = {
    "Sarah": "EXAVITQu4vr4xnSDxMaL",
    "Matilda": "XrExE9yKIg1WjnnlVkGX",
    "Jessica": "cgSgspJ2msm6clMCkdW9",
    "Lily": "pFZP5JQG7iQjIQuC4Bku"
}

text = "Olá. Este vídeo apresenta o Mentor IA, uma proposta de educação personalizada para a Microsoft Learn."

for name, vid in TEST_VOICES.items():
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{vid}"
    payload = {
        "text": text,
        "model_id": "eleven_multilingual_v2",
        "voice_settings": {
            "stability": 0.5,
            "similarity_boost": 0.8
        }
    }
    req = urllib.request.Request(url, data=json.dumps(payload).encode(), headers={
        "xi-api-key": API_KEY,
        "Content-Type": "application/json",
        "Accept": "audio/mpeg"
    })
    try:
        with urllib.request.urlopen(req) as resp:
            data = resp.read()
            fn = f"test_{name}.mp3"
            with open(fn, "wb") as f:
                f.write(data)
            print(f"Success with {name}: {len(data)} bytes")
    except urllib.error.HTTPError as e:
        print(f"Error {name}: {e.code} - {e.read().decode()[:150]}")
    except Exception as e:
        print(f"Error {name}: {e}")

