import urllib.request
import json

urls_to_test = [
    "https://api.vibi.pro/v1/voices",
    "https://api.vibi.pro/v1/text-to-speech/m151rjrbWXbBqyq56tly",
    "https://vibi.pro/api/v1/voices",
    "https://vibi.pro/api/v1/text-to-speech/m151rjrbWXbBqyq56tly",
    "https://vibi.pro/docs",
]

api_key = "sk_dc83059e10b88c5320d0e8886e5057ceb8b16ddc561d"

for url in urls_to_test:
    print(f"\nTesting {url}:")
    req = urllib.request.Request(url, headers={
        "Authorization": f"Bearer {api_key}",
        "xi-api-key": api_key,
        "x-api-key": api_key,
        "User-Agent": "Mozilla/5.0"
    })
    try:
        with urllib.request.urlopen(req, timeout=5) as resp:
            print("Status:", resp.status)
            content = resp.read()[:300].decode(errors='ignore')
            print("Response:", content)
    except urllib.error.HTTPError as e:
        print(f"HTTPError {e.code}: {e.read()[:300].decode(errors='ignore')}")
    except Exception as e:
        print("Error:", e)

