import os
import json
import urllib.request
import urllib.error

API_KEY = os.environ.get("ELEVENLABS_API_KEY")

# Add voice to library
# POST https://api.elevenlabs.io/v1/voices/add/{public_user_id}/{voice_id}
public_user_id = "64cbc624eb5aab4e95a968e1f41d75402277cca6e549036ed17e56ea33bbbc9e"
voice_id = "IWjNPa0ORoXjItd6yur0" # Beatriz - Warm and Natural

url = f"https://api.elevenlabs.io/v1/voices/add/{public_user_id}/{voice_id}"
req = urllib.request.Request(url, data=json.dumps({"new_name": "Beatriz - Warm and Natural"}).encode(), headers={"xi-api-key": API_KEY, "Content-Type": "application/json"})

try:
    with urllib.request.urlopen(req) as resp:
        print("Added voice:", resp.read().decode())
except urllib.error.HTTPError as e:
    print(f"HTTP Error: {e.code} - {e.read().decode()}")
except Exception as e:
    print("Error:", e)

