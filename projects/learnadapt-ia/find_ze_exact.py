import urllib.request
import re

req = urllib.request.Request("https://vibi.pro/assets/PublicAPIDocs-BaFN5l86.js", headers={"User-Agent": "Mozilla/5.0"})
with urllib.request.urlopen(req) as resp:
    js = resp.read().decode('utf-8', errors='ignore')

idx = js.find('.split("{{BASE_URL}}").join(')
print("Context around Ze:")
print(js[max(0, idx-200):min(len(js), idx+200)])

