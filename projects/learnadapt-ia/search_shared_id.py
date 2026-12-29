import os
import json
import urllib.request
import urllib.error

API_KEY = os.environ.get("ELEVENLABS_API_KEY")
VOICE_ID = "m151rjrbWXbBqyq56tly"

# Search shared voices for this ID
url = f"https://api.elevenlabs.io/v1/shared-voices?search={VOICE_ID}"
req = urllib.request.Request(url)
req.add_header("xi-api-key", API_KEY)

try:
    with urllib.request.urlopen(req) as resp:
        data = json.loads(resp.read().decode())
        voices = data.get("voices", [])
        print(f"Search for voice_id in shared: {len(voices)} found")
        for v in voices:
            print(v)
except Exception as e:
    print("Search error:", e)

# Try shared voices without search filter, iterating
url_all = "https://api.elevenlabs.io/v1/shared-voices?page_size=100"
req2 = urllib.request.Request(url_all)
req2.add_header("xi-api-key", API_KEY)
try:
    with urllib.request.urlopen(req2) as resp:
        data = json.loads(resp.read().decode())
        voices = data.get("voices", [])
        match = [v for v in voices if v.get("voice_id") == VOICE_ID]
        print("Match in first 100 shared:", match)
except Exception as e:
    print("Search all error:", e)

