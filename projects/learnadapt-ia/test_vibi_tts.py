import urllib.request
import json
import time

api_key = "sk_dc83059e10b88c5320d0e8886e5057ceb8b16ddc561d"
voice_id = "m151rjrbWXbBqyq56tly"

url = f"https://api.vibi.pro/v1/text-to-speech/{voice_id}"

payload = {
    "text": "Olá, este é um teste da voz Carla do Vibi Pro para o projeto acadêmico Mentor IA.",
    "model_id": "eleven_multilingual_v2",
    "provider": "elevenlabs",
    "language_code": "pt",
    "voice_settings": {
        "stability": 0.5,
        "similarity_boost": 0.85,
        "speed": 1.0
    }
}

data = json.dumps(payload).encode("utf-8")
req = urllib.request.Request(url, data=data, headers={
    "xi-api-key": api_key,
    "Content-Type": "application/json"
})

try:
    with urllib.request.urlopen(req) as resp:
        res = json.loads(resp.read().decode())
        print("Initial response (Task queued):", res)
        task_id = res.get("id")
        
        # Now poll history or task status
        # Let's check history endpoint: /v1/tts/history/{task_id} or /v1/tts/history
        history_url = f"https://api.vibi.pro/v1/tts/history/{task_id}"
        print("Checking status at:", history_url)
        for _ in range(15):
            time.sleep(2)
            h_req = urllib.request.Request(history_url, headers={"xi-api-key": api_key})
            try:
                with urllib.request.urlopen(h_req) as h_resp:
                    h_res = json.loads(h_resp.read().decode())
                    print("Task status:", h_res.get("status"), h_res.get("audio_url", ""))
                    if h_res.get("status") == "completed" or h_res.get("audio_url"):
                        print("Completed!", h_res)
                        break
                    elif h_res.get("status") == "failed":
                        print("Failed:", h_res)
                        break
            except Exception as e:
                print("Poll error:", e)
except urllib.error.HTTPError as e:
    print(f"HTTPError {e.code}: {e.read().decode()}")
except Exception as e:
    print("Error:", e)

