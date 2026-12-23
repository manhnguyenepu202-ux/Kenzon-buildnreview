#!/usr/bin/env python3
"""Make 1200x630 link-preview cards for blog posts: public/og/<slug>.jpg (needs Pillow and the Inter font).
Run after adding a post: python3 scripts/make-og.py  (only missing cards; add --force to redo all)."""
import pathlib, re, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
BG, INK, MUTED, LIME, LINE = '#f7f4ee', '#121318', '#55565c', '#d4f34a', '#e4e0d8'

def font(style, size):
    path = subprocess.check_output(['fc-match', '-f', '%{file}', f'Inter:style={style}'], text=True)
    return ImageFont.truetype(path, size)

def wrap(d, text, f, width):
    lines = ['']
    for word in text.split():
        t = f'{lines[-1]} {word}'.strip()
        if d.textlength(t, font=f) <= width or not lines[-1]:
            lines[-1] = t
        else:
            lines.append(word)
    return lines

def card(meta, out):
    img = Image.new('RGB', (1200, 630), BG)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((70, 56, 130, 116), 12, fill=INK)
    d.text((100, 86), 'B', font=font('Bold', 38), fill=LIME, anchor='mm')
    d.text((146, 86), 'BuildNReview', font=font('Bold', 34), fill=INK, anchor='lm')
    pill, pf = (meta.get('topic') or 'Guide').upper(), font('SemiBold', 22)
    w = d.textlength(pill, font=pf)
    d.rounded_rectangle((1130 - w - 52, 62, 1130, 110), 24, fill='white', outline=LINE, width=2)
    d.text((1130 - w / 2 - 26, 86), pill, font=pf, fill=INK, anchor='mm')
    for size in range(76, 39, -4):
        f = font('Bold', size)
        lines = wrap(d, meta['title'].strip('"'), f, 1060)
        if len(lines) <= 3:
            break
    y = 170
    for i, line in enumerate(lines):
        if i == len(lines) - 1:
            d.rectangle((70, y + size * 0.82, 70 + d.textlength(line, font=f), y + size * 1.08), fill=LIME)
        d.text((70, y), line, font=f, fill=INK)
        y += int(size * 1.18)
    sf = font('Regular', 30)
    sub = wrap(d, (meta.get('strapline') or meta.get('description', '')).strip('"'), sf, 1060)
    if len(sub) > 2:
        sub = [sub[0], sub[1].rstrip(' ,;:.') + '…']
    y += 22
    fit = max(0, int((500 - y) // 42) + 1)
    if fit < len(sub):
        sub = sub[:fit]
        if sub:
            sub[-1] = sub[-1].rstrip(' ,;:.') + '…'
    for line in sub:
        d.text((70, y), line, font=sf, fill=MUTED)
        y += 42
    d.line((70, 540, 1130, 540), fill=LINE, width=2)
    d.text((70, 578), 'buildnreview.com', font=font('SemiBold', 28), fill=INK, anchor='lm')
    d.text((1130, 578), '3D printing · laser engraving · scanning', font=font('Regular', 24), fill=MUTED, anchor='rm')
    img.save(out, quality=90)

out_dir = ROOT / 'public' / 'og'
out_dir.mkdir(exist_ok=True)
made = 0
for md in sorted((ROOT / 'content' / 'blog').glob('*.md')):
    m = re.match(r'---\n(.*?)\n---\n', md.read_text(), re.S)
    if not m:
        continue
    meta = dict((k.strip(), v.strip()) for k, v in (l.split(':', 1) for l in m[1].split('\n') if ':' in l))
    out = out_dir / f"{meta.get('slug') or md.stem}.jpg"
    if meta.get('title') and (not out.exists() or '--force' in sys.argv):
        card(meta, out)
        made += 1
print(made, 'cards made')
