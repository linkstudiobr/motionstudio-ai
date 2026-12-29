import urllib.request
import re

req = urllib.request.Request("https://vibi.pro/assets/PublicAPIDocs-BaFN5l86.js", headers={"User-Agent": "Mozilla/5.0"})
try:
    with urllib.request.urlopen(req) as resp:
        content = resp.read().decode('utf-8', errors='ignore')
        print(f"Docs JS size: {len(content)}")
        # find endpoints, headers, example curls
        curls = re.findall(r'curl[^\n\r]+', content)
        print("Curls:", curls[:5])
        # search for URL strings
        urls = re.findall(r'https?://[^\s"\'`<>]+', content)
        print("URLs in docs:", set(urls[:20]))
        # search for endpoints
        endpoints = re.findall(r'["\'](/(?:v1|api)[^"\']+)["\']', content)
        print("Endpoints in docs:", set(endpoints[:20]))
except Exception as e:
    print(e)

