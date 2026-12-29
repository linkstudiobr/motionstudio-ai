import urllib.request

req = urllib.request.Request("https://vibi.pro/assets/text-to-speech-DdZFgIIb.js", headers={"User-Agent": "Mozilla/5.0"})
with urllib.request.urlopen(req) as resp:
    content = resp.read().decode('utf-8', errors='ignore')
    # print examples section
    idx = content.find("examples:")
    if idx != -1:
        print(content[idx:])
    else:
        print(content[2000:])

