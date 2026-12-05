"""Captioned storyboard contact sheet + IG safe-area check. Run from the project folder with the library venv:
   ../../.venv/bin/python tools/storyboard_sheet.py"""
import shutil
from PIL import Image, ImageDraw, ImageFont
F = [  # (shot, still time, framing, time range, duration, caption)
 ('01', '4.5', 'full · push', '0.0–7.0', '7', 'Cold open: $50.700 ke $41.400'),
 ('02', '7.75', 'full · slam', '7.0–8.5', '1.5', 'Sting: plate jadi bug'),
 ('03', '12.1', 'full', '8.5–12.5', '4', 'Rundown: 3 cerita (musik)'),
 ('04', '19.4', 'peta · push+pan', '12.5–22.0', '9.5', 'Washington kirim 3 dokumen'),
 ('05', '27.9', 'medium · push', '22.0–29.0', '7', 'Anthropic: tak berdampak'),
 ('06', '35.4', 'medium · stamp', '29.0–37.0', '8', 'NSA + stempel vonis'),
 ('07', '40.9', 'full', '37.0–41.0', '4', 'Kamis sekitar $50.700'),
 ('08', '46.9', 'full', '41.0–47.0', '6', 'ETF −$715,6 juta'),
 ('09a', '48.36', 'full · shake', '47.0–52.5', '5.5', 'Puncak: garis jebol $50.000'),
 ('09b', '52.0', 'full', '47.0–52.5', '5.5', 'Readout: di bawah $50.000'),
 ('10', '58.9', 'full · hard cut', '52.5–59.0', '6.5', 'Flash crash 35 menit'),
 ('11', '66.5', 'full · chain', '59.0–67.5', '8.5', 'Domino likuidasi $3,8–3,9 M'),
 ('12', '71.6', 'full', '67.5–72.0', '4.5', 'Sabtu $41.400–44.000'),
 ('13', '85.1', 'full · grid', '72.0–86.5', '14.5', 'Tekanan lain (2×2)'),
 ('14', '94.9', 'full', '86.5–96.5', '10', 'Turun >50% / ~67% dari rekor'),
 ('15', '98.4', 'full · ticks', '96.5–98.5', '2', 'Rundown dicentang'),
 ('16', '105.4', 'full', '98.5–105.5', '7', 'Pantau pekan depan'),
 ('17', '110.4', 'full · slant wipe', '105.5–113.0', '7.5', 'End card + disclaimer'),
]
files = []
for sh, t, *_ in F:
    dst = f'storyboard/frames/S{sh}_t{float(t):05.2f}.jpg'; shutil.copy(f'stills/t_{t}.jpg', dst); files.append(dst)
shutil.copy('stills/t_37.0.jpg', 'storyboard/frames/W_t37.00_wipe.jpg')
fb = ImageFont.truetype('fonts/barlow800.woff2', 30); fs = ImageFont.truetype('fonts/sans700.woff2', 19); fm = ImageFont.truetype('fonts/plexmono500.woff2', 16)
cols, w = 6, 300; h = w * 1920 // 1080; ch = 92
rows = (len(files) + cols - 1) // cols
S = Image.new('RGB', (cols * w + (cols + 1) * 12, rows * (h + ch + 12) + 12 + 70), (12, 13, 15)); d = ImageDraw.Draw(S)
d.text((12, 18), 'DRACK News · Bitcoin anjlok 3 hari · STORYBOARD (Reels 1080×1920)', font=ImageFont.truetype('fonts/barlow800.woff2', 34), fill=(62, 199, 240))
for k, (f, (sh, t, fr, rg, du, cap)) in enumerate(zip(files, F)):
    x = 12 + (k % cols) * (w + 12); y = 70 + (k // cols) * (h + ch + 12)
    S.paste(Image.open(f).convert('RGB').resize((w, h), Image.LANCZOS), (x, y))
    d.rectangle([x, y + h, x + w, y + h + ch], fill=(27, 30, 35))
    d.text((x + 10, y + h + 6), sh, font=fb, fill=(62, 199, 240))
    d.text((x + 70, y + h + 14), f'{rg} s · {du} s', font=fm, fill=(217, 188, 130))
    d.text((x + 10, y + h + 44), fr, font=fm, fill=(201, 204, 210))
    d.text((x + 10, y + h + 64), cap, font=fs, fill=(244, 241, 232))
S.save('storyboard/contact-sheet.jpg', quality=90); print('storyboard/contact-sheet.jpg', S.size)
# IG safe-area overlay on three frames
out = []
for f in [files[3], files[8], files[12]]:
    im = Image.open(f).convert('RGBA'); o = Image.new('RGBA', im.size, (0, 0, 0, 0)); od = ImageDraw.Draw(o)
    for box in [(0, 0, 1080, 220), (0, 1540, 1080, 1920), (960, 220, 1080, 1540)]: od.rectangle(box, fill=(214, 60, 200, 95))
    od.rectangle((60, 220, 960, 1540), outline=(255, 255, 255, 200), width=3)
    out.append(Image.alpha_composite(im, o).convert('RGB').resize((540, 960), Image.LANCZOS))
G = Image.new('RGB', (540 * 3 + 48, 960 + 70), (12, 13, 15)); gd = ImageDraw.Draw(G)
gd.text((12, 16), 'IG safe area: magenta = tertutup UI Instagram (atas 220, bawah 380, kanan 120 px); kotak putih = area aman', font=fs, fill=(244, 241, 232))
for i, im in enumerate(out): G.paste(im, (12 + i * 552, 58))
G.save('storyboard/safe-area-check.jpg', quality=88); print('storyboard/safe-area-check.jpg')
