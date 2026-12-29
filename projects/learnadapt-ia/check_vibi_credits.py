import urllib.request
import json

api_key = "sk_dc83059e10b88c5320d0e8886e5057ceb8b16ddc561d"

url = "https://api.vibi.pro/v1/auth/me"

req = urllib.request.Request(url, headers={
    "xi-api-key": api_key,
    "User-Agent": "Mozilla/5.0"
})

try:
    with urllib.request.urlopen(req) as resp:
        data = json.loads(resp.read().decode())
        print("User / credits info:", json.dumps(data, indent=2))
except Exception as e:
    print("Error:", e)

