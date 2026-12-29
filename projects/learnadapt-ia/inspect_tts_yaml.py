import urllib.request
import json

req = urllib.request.Request("https://vibi.pro/assets/text-to-speech-DdZFgIIb.js", headers={"User-Agent": "Mozilla/5.0"})
try:
    with urllib.request.urlopen(req) as resp:
        content = resp.read().decode('utf-8', errors='ignore')
        print("text-to-speech YAML JS content:")
        print(content[:2000])
except Exception as e:
    print(e)

