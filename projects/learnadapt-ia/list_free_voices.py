import os
import json
import urllib.request

API_KEY = os.environ.get("ELEVENLABS_API_KEY")
req = urllib.request.Request('https://api.elevenlabs.io/v1/voices', headers={'xi-api-key': API_KEY})
voices = json.loads(urllib.request.urlopen(req).read().decode())['voices']

print("=== VOZES GRATUITAS NATIVAS NA SUA CONTA (PREMADE) ===")
females = []
males = []

for v in voices:
    if v.get('category') == 'premade':
        vid = v.get('voice_id')
        name = v.get('name')
        labels = v.get('labels', {})
        gender = labels.get('gender', 'unknown')
        desc = labels.get('description', '') or labels.get('accent', '')
        info = f"- **{name}** (ID: `{vid}`): {labels.get('accent', '')}, {labels.get('age', '')}, {desc}"
        if gender == 'female':
            females.append(info)
        else:
            males.append(info)

print("\n--- FEMININAS ---")
for f in females:
    print(f)

print("\n--- MASCULINAS ---")
for m in males:
    print(m)

