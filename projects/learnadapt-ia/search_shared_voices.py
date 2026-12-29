import os
import json
import urllib.request
import urllib.error

API_KEY = os.environ.get("ELEVENLABS_API_KEY")

# Search shared/community voice library
req = urllib.request.Request("https://api.elevenlabs.io/v1/shared-voices?category=high_quality&gender=female&language=pt")
req.add_header("xi-api-key", API_KEY)

try:
    with urllib.request.urlopen(req) as response:
        data = json.loads(response.read().decode())
        voices = data.get("voices", [])
        print(f"Found {len(voices)} pt voices in shared library:")
        for v in voices[:15]:
            print(f"ID: {v.get('voice_id')} | Name: {v.get('name')} | Lang: {v.get('language')} | Category: {v.get('category')} | Public Owner: {v.get('public_owner_id')}")
except Exception as e:
    print(f"Shared error: {e}")

