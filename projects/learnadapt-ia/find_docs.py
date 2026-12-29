import urllib.request
import re

req = urllib.request.Request("https://vibi.pro/assets/index-SVyrkj0K.js", headers={"User-Agent": "Mozilla/5.0"})
with urllib.request.urlopen(req) as resp:
    js = resp.read().decode('utf-8', errors='ignore')

# find occurrences of "public-api-docs" or "api-docs" or "/docs"
idx = js.find("public-api-docs")
if idx != -1:
    print("public-api-docs context:", js[max(0, idx-500):min(len(js), idx+1000)])
else:
    print("Not found")

idx2 = js.find("/docs")
if idx2 != -1:
    print("\n/docs context:", js[max(0, idx2-300):min(len(js), idx2+500)])

