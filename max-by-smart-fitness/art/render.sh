#!/bin/sh
# Re-renders every picture on the site. Needs Python with `pip install bpy pillow`, and ffmpeg.
# On a 4-core machine without a graphics card this takes about an hour.
set -e
cd "$(dirname "$0")" && mkdir -p out/tall out/wide
for n in strength combat cardio balance; do python kit.py $n 1120 1400 72 $PWD/out/$n.png; done
python kit.py aqua 2000 1125 36 $PWD/out/aqua.png
python kit.py door 1000 1200 64 $PWD/out/door.png
python kit.py plate 1400 260 48 $PWD/out/plate.png
python kit.py pinhead 320 320 48 $PWD/out/pin.png
python hero.py wide 2560 1440 64 $PWD/out/hero-wide.png
python hero.py tallA 1170 2080 64 $PWD/out/hero-tall.png
python hero.py tallA 648 1152 10 $PWD/out/tall/f 0 49 1
python hero.py wide 1440 810 10 $PWD/out/wide/f 0 49 1
python - <<'P'
from PIL import Image
for n in ('strength','combat','cardio','balance','aqua','door','plate','pin','hero-wide','hero-tall'):
    im=Image.open(f'out/{n}.png'); im=im if n in('plate','pin') else im.convert('RGB')
    if n=='door': im=im.resize((800,960),Image.LANCZOS)
    if n=='pin': im=im.resize((240,240),Image.LANCZOS)
    im.save(f'../site/assets/img/{n}.webp',quality=84,method=6)
P
for s in tall wide; do ffmpeg -y -v error -framerate 24 -start_number 7 -i out/$s/f%03d.png -c:v libx264 -preset veryslow -crf 20 -pix_fmt yuv420p -movflags +faststart ../site/assets/video/hero-$s.mp4; done
