import urllib.request
import re

req = urllib.request.Request("https://vibi.pro/assets/index-SVyrkj0K.js", headers={"User-Agent": "Mozilla/5.0"})
with urllib.request.urlopen(req) as resp:
    js = resp.read().decode('utf-8', errors='ignore')

# Search for "export{" at the end of the file
idx = js.rfind("export{")
if idx != -1:
    export_block = js[idx:]
    print("Export block length:", len(export_block))
    # search for Ze in export block
    m = re.findall(r'(\b\w+\s*as\s*Ze\b|\bZe\b)', export_block)
    print("Matches in export block:", m)
    # find where Ze appears
    pos = export_block.find("Ze")
    print("Surrounding export:", export_block[max(0, pos-50):pos+50])

