import urllib.request
import re

req = urllib.request.Request("https://vibi.pro/assets/PublicAPIDocs-BaFN5l86.js", headers={"User-Agent": "Mozilla/5.0"})
with urllib.request.urlopen(req) as resp:
    js = resp.read().decode('utf-8', errors='ignore')

# Search for BASE_URL or apiUrl
idx = js.find("BASE_URL")
while idx != -1:
    print("BASE_URL context:", js[max(0, idx-100):min(len(js), idx+150)])
    idx = js.find("BASE_URL", idx+1)
    if idx > 100000: break

