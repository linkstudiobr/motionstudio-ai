import os
import json
import urllib.request
import urllib.error

API_KEY = os.environ.get("ELEVENLABS_API_KEY")

user_req = urllib.request.Request("https://api.elevenlabs.io/v1/user/subscription")
user_req.add_header("xi-api-key", API_KEY)

try:
    with urllib.request.urlopen(user_req) as resp:
        sub = json.loads(resp.read().decode())
        char_count = sub.get("character_count", 0)
        char_limit = sub.get("character_limit", 0)
        tier = sub.get("tier", "unknown")
        remaining = char_limit - char_count
        print(f"Tier: {tier} | Used: {char_count} / {char_limit} | Remaining: {remaining}")
except Exception as e:
    print("Sub error:", e)

