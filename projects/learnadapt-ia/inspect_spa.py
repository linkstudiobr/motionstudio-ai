import urllib.request
import re

req = urllib.request.Request("https://vibi.pro/docs", headers={"User-Agent": "Mozilla/5.0"})
try:
    with urllib.request.urlopen(req) as resp:
        html = resp.read().decode('utf-8', errors='ignore')
        # find script tags
        scripts = re.findall(r'<script[^>]*src="([^"]+)"', html)
        print("Found scripts:", scripts)
        # find any links
        links = re.findall(r'href="([^"]+)"', html)
        print("Found links:", [l for l in links if 'api' in l or 'doc' in l])
except Exception as e:
    print(e)

