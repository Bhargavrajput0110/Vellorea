with open('scratch/horizonx_lotus.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re

# Find paragraphs and text blocks describing Lotus Perfume
overview = re.findall(r'<p[^>]*>(.*?)</p>', html)
for p in overview[:25]:
    # Strip HTML tags
    clean = re.sub(r'<[^>]+>', '', p).strip()
    if clean and len(clean) > 20:
        print("P:", clean)

