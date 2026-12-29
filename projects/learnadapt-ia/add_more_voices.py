import os
import json
import urllib.request
import urllib.error

API_KEY = os.environ.get("ELEVENLABS_API_KEY")

VOICES = [
    # (name, voice_id, public_user_id)
    ("Juliana - Bright and Encouraging", "nczLZ6GvJGozyc3FlLte", "64cbc624eb5aab4e95a968e1f41d75402277cca6e549036ed17e56ea33bbbc9e"),
    ("Mayla - Engaging Versatile", "NS7yU4WmAouJsg84X3Mg", "0bab4ee324112a44edd0e18a813f4a9aeeed0165f95fcda2997446aa2a6e3320"),
    ("Clara - Clear and Dynamic", "Fcg9ByV62Oba8WIA7k11", "64cbc624eb5aab4e95a968e1f41d75402277cca6e549036ed17e56ea33bbbc9e"),
]

for name, voice_id, public_user_id in VOICES:
    url = f"https://api.elevenlabs.io/v1/voices/add/{public_user_id}/{voice_id}"
    req = urllib.request.Request(url, data=json.dumps({"new_name": name}).encode(), headers={"xi-api-key": API_KEY, "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req) as resp:
            print(f"Added {name}: {resp.read().decode()}")
    except Exception as e:
        print(f"Error {name}: {e}")

