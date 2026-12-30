import re

with open('scratch/horizonx_lotus.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Look for links, iframes, preview urls
urls = re.findall(r'https?://[^\s"\'<>]+', html)
for u in sorted(set(urls)):
    if any(k in u.lower() for k in ['preview', 'demo', 'lotus', 'vercel', 'app', 'github', 'cdn.horizonx']):
        print("Relevant URL:", u)

# Also look for sections, text, headings in the page description
headings = re.findall(r'<h[1-6][^>]*>(.*?)</h[1-6]>', html)
print("\nHeadings:")
for h in headings[:15]:
    print("-", h.strip())
