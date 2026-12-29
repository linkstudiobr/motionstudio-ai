import urllib.request
import json
import time

api_key = "sk_dc83059e10b88c5320d0e8886e5057ceb8b16ddc561d"
task_id = "f1dda2c9-ab65-4232-adf1-d013fac5ddfb"

url = f"https://api.vibi.pro/v1/history/{task_id}"

req = urllib.request.Request(url, headers={
    "xi-api-key": api_key,
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
})

try:
    with urllib.request.urlopen(req) as resp:
        data = json.loads(resp.read().decode())
        print("Task details:", json.dumps(data, indent=2))
except Exception as e:
    print("Error:", e)

