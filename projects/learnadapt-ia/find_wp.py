import urllib.request
import re

req = urllib.request.Request("https://vibi.pro/assets/index-SVyrkj0K.js", headers={"User-Agent": "Mozilla/5.0"})
with urllib.request.urlopen(req) as resp:
    js = resp.read().decode('utf-8', errors='ignore')

idx = js.find("function wP")
if idx != -1:
    print(js[idx:idx+300])
else:
    idx2 = js.find("wP=")
    print(js[idx2:idx2+300])

