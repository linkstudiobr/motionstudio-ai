import urllib.request
import re

req = urllib.request.Request("https://vibi.pro/assets/index-SVyrkj0K.js", headers={"User-Agent": "Mozilla/5.0"})
with urllib.request.urlopen(req) as resp:
    js = resp.read().decode('utf-8', errors='ignore')

# In PublicAPIDocs: import{... K as Ze ...}from"./index-SVyrkj0K.js"
idx = js.rfind("export{")
export_block = js[idx:]
m = re.findall(r'(\b\w+\s+as\s+K\b)', export_block)
print("Export as K:", m)

if m:
    orig = m[0].split()[0]
    print("Orig name:", orig)
    decl = re.findall(rf'(\b{orig}\s*=\s*[^,;]+)', js)
    print("Decl:", decl)

