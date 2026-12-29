import urllib.request
import re

req = urllib.request.Request("https://vibi.pro/assets/index-SVyrkj0K.js", headers={"User-Agent": "Mozilla/5.0"})
try:
    with urllib.request.urlopen(req) as resp:
        js = resp.read().decode('utf-8', errors='ignore')
        print(f"JS file size: {len(js)} chars")
        # search for API base urls or /docs
        matches = re.findall(r'https?://[a-zA-Z0-9\.\-_/]+api[a-zA-Z0-9\.\-_/]*', js)
        print("API matches in JS:", set(matches[:20]))
        # search for text-to-speech or docs or endpoints
        endpoints = re.findall(r'["\'](/api/[^"\']+)["\']', js)
        print("Endpoints matches in JS:", set(endpoints[:20]))
        # search for docs routes
        docs = [m for m in re.findall(r'["\']([^"\']*docs[^"\']*)["\']', js)]
        print("Docs matches in JS:", set(docs[:20]))
        # search for baseURL
        base_urls = re.findall(r'baseURL\s*:\s*["\']([^"\']+)["\']', js)
        print("Base URLs in JS:", set(base_urls))
        # search for elevenlabs in JS
        elev = re.findall(r'["\']([^"\']*elevenlabs[^"\']*)["\']', js, re.IGNORECASE)
        print("Elevenlabs mentions:", set(elev[:10]))
except Exception as e:
    print(e)

