import os
import json
import urllib.request
import urllib.error

API_KEY = os.environ.get("ELEVENLABS_API_KEY")

req = urllib.request.Request("https://api.elevenlabs.io/v1/voices")
req.add_header("xi-api-key", API_KEY)

try:
    with urllib.request.urlopen(req) as response:
        data = json.loads(response.read().decode())
        voices = data.get("voices", [])
        print(f"Total voices available: {len(voices)}")
        for v in voices:
            labels = v.get("labels", {})
            name = v.get("name")
            voice_id = v.get("voice_id")
            category = v.get("category")
            # print all voices or filter
            accent = labels.get("accent", "")
            lang = labels.get("language", "")
            gender = labels.get("gender", "")
            description = labels.get("description", "")
            if "portuguese" in str(labels).lower() or "brazil" in str(labels).lower() or gender == "female":
                print(f"ID: {voice_id} | Name: {name} | Gender: {gender} | Lang: {lang} | Accent: {accent} | Category: {category}")
except urllib.error.HTTPError as e:
    print(f"HTTP Error: {e.code} - {e.read().decode()}")
except Exception as e:
    print(f"Error: {e}")

