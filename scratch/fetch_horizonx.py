import urllib.request
import json
import re

url = 'https://horizonx.so/explore/lotus-perfume'
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'})
try:
    with urllib.request.urlopen(req) as resp:
        html = resp.read().decode('utf-8')
        with open('scratch/horizonx_lotus.html', 'w', encoding='utf-8') as f:
            f.write(html)
        print(f"Fetched {len(html)} bytes")
        
        # Extract title and meta tags
        title = re.search(r'<title>(.*?)</title>', html)
        print("Title:", title.group(1) if title else "No title")
        
        # Look for og:image, og:description
        for meta in re.findall(r'<meta[^>]+>', html):
            if 'og:' in meta or 'description' in meta:
                print("Meta:", meta)
                
except Exception as e:
    print("Error:", e)

