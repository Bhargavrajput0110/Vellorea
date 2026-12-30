import urllib.request

urls = [
    ('cover.webp', 'https://cdn.horizonx.so/lotus-perfume/lotus-perfume-cover.webp'),
    ('breaths.webp', 'https://cdn.horizonx.so/lotus-perfume/lotus-perfume-g-breaths.webp'),
    ('lift.webp', 'https://cdn.horizonx.so/lotus-perfume/lotus-perfume-g-lift.webp'),
    ('dive.webp', 'https://cdn.horizonx.so/lotus-perfume/lotus-perfume-g-dive.webp'),
    ('showroom.webp', 'https://cdn.horizonx.so/lotus-perfume/lotus-perfume-g-showroom.webp'),
]

for name, u in urls:
    try:
        req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as resp:
            data = resp.read()
            with open(f'scratch/{name}', 'wb') as f:
                f.write(data)
            print(f"Downloaded {name} ({len(data)} bytes)")
    except Exception as e:
        print(f"Failed {name}:", e)

