import os
import json
import urllib.request
import urllib.error

API_KEY = os.environ.get("ELEVENLABS_API_KEY")
VOICE_ID = "m151rjrbWXbBqyq56tly"

req = urllib.request.Request(f"https://api.elevenlabs.io/v1/voices/{VOICE_ID}")
req.add_header("xi-api-key", API_KEY)

try:
    with urllib.request.urlopen(req) as resp:
        v = json.loads(resp.read().decode())
        print(f"Voice Name: {v.get('name')}")
        print(f"Category: {v.get('category')}")
        print(f"Labels: {v.get('labels')}")
        print(f"Description: {v.get('description')}")
except urllib.error.HTTPError as e:
    print(f"HTTP Error: {e.code} - {e.read().decode()}")
except Exception as e:
    print("Error:", e)

