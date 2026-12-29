import urllib.request
import re

req = urllib.request.Request("https://vibi.pro/assets/index-SVyrkj0K.js", headers={"User-Agent": "Mozilla/5.0"})
with urllib.request.urlopen(req) as resp:
    js = resp.read().decode('utf-8', errors='ignore')

# find export containing "as Ze" or "Ze as" or search for export statement
# Usually: export{..., something as Ze, ...}
m = re.findall(r'(\b\w+\s+as\s+Ze\b)', js)
print("Export match for Ze:", m)

if m:
    var_name = m[0].split()[0]
    print(f"Original var name is {var_name}")
    # find declaration of var_name
    decl = re.findall(rf'(\b{var_name}\s*=\s*[^,;]+)', js)
    print("Declaration:", decl)

