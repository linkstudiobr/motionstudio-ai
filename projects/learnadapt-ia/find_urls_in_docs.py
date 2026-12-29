import urllib.request
import re

req = urllib.request.Request("https://vibi.pro/assets/PublicAPIDocs-BaFN5l86.js", headers={"User-Agent": "Mozilla/5.0"})
with urllib.request.urlopen(req) as resp:
    js = resp.read().decode('utf-8', errors='ignore')

# Search for the declaration of Ze: "const Ze=" or "let Ze=" or "var Ze=" or ",Ze="
matches = re.findall(r'(\b\w+\b\s*=\s*["\']https?://[^"\']+)', js)
print("URL assignments:", matches)

# Also search top of the file
print("\nTop of file:")
print(js[:1500])

