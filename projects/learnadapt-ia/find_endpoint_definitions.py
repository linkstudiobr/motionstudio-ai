import urllib.request
import re

req = urllib.request.Request("https://vibi.pro/assets/PublicAPIDocs-BaFN5l86.js", headers={"User-Agent": "Mozilla/5.0"})
with urllib.request.urlopen(req) as resp:
    js = resp.read().decode('utf-8', errors='ignore')

# jo() is where endpoints are loaded: {selectedEndpointId:a,currentEndpoint:l,filteredGroups:t,searchQuery:s,loading:d,error:u}=jo()
idx = js.find("jo()")
print("jo definition search:", idx)
# Find function jo or wherever jo is defined
matches = re.findall(r'function jo\(\)[^}]+', js)
print("function jo matches:", matches[:2])
# find all occurrences of "jo="
matches2 = re.findall(r'(\b\w{1,3}=function\([^)]*\)\{[^}]*api[^}]*\})', js)
print("Other matches:", matches2[:5])

# Let's search for endpoint list in all JS files or chunks!
chunks = re.findall(r'import\("\./([^"]+)"\)', js)
print("Imported chunks from PublicAPIDocs:", chunks)

