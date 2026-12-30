import urllib.request

url = 'https://cdn.horizonx.so/lotus-perfume/lotus-perfume-scroll-card.mp4'
try:
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req) as resp:
        data = resp.read()
        with open('scratch/lotus_video.mp4', 'wb') as f:
            f.write(data)
        print(f"Downloaded lotus_video.mp4 ({len(data)} bytes)")
except Exception as e:
    print("Failed to download video:", e)

