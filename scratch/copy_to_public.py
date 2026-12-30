import os
import shutil

os.makedirs('public/lotus', exist_ok=True)
files = ['cover.webp', 'breaths.webp', 'lift.webp', 'dive.webp', 'showroom.webp', 'lotus_video.mp4']
for f in files:
    src = os.path.join('scratch', f)
    dst = os.path.join('public/lotus', f)
    if os.path.exists(src):
        shutil.copy2(src, dst)
        print(f"Copied {f} to public/lotus/")

