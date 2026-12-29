import urllib.request
import re

req = urllib.request.Request("https://vibi.pro/assets/get-history-detail-DcbfXt5y.js", headers={"User-Agent": "Mozilla/5.0"})
try:
    with urllib.request.urlopen(req) as resp:
        content = resp.read().decode('utf-8', errors='ignore')
        print("get-history-detail YAML content:")
        print(content)
except Exception as e:
    print(e)

