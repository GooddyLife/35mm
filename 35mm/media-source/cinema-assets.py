"""Rasterize original vector paths for the Windows icon, favicons and film title."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from io import BytesIO
from PIL import Image

root = Path(__file__).resolve().parents[2]
web = root/'35mm/web'
logo = (web/'35mm.svg').read_text('utf8')
digits = logo.split('<use href="#holes" x="75"/>')[1].split('</g>')[0]
film = ''.join(f'<rect x="{x}" y="{y}" rx="1.1" width="5" height="7.8"/>' for x in [9,86] for y in [25,39,53,67])
icon = f'''<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
<defs>
 <linearGradient id="rim" x1=".2" x2=".85" y2="1">
  <stop stop-color="#fff1cc"/><stop offset=".22" stop-color="#ed9155"/>
  <stop offset=".48" stop-color="#6d3a20"/><stop offset=".76" stop-color="#9d4f29"/><stop offset="1" stop-color="#ffcb89"/>
 </linearGradient>
 <linearGradient id="glass" x1=".35" x2=".68" y2="1">
  <stop stop-color="#523221"/><stop offset=".29" stop-color="#211b1a"/>
  <stop offset=".56" stop-color="#0b0a0a"/><stop offset=".9" stop-color="#0e0c0b"/><stop offset="1" stop-color="#291c15"/>
 </linearGradient>
 <linearGradient id="gold" x1=".14" y1="0" x2=".83" y2="1">
  <stop stop-color="#fff1ca"/><stop offset=".38" stop-color="#ffbf78"/>
  <stop offset=".8" stop-color="#fb8d43"/><stop offset="1" stop-color="#ffbe77"/>
 </linearGradient>
</defs>
<rect x="2" y="2" width="96" height="96" rx="23" fill="url(#glass)" stroke="url(#rim)" stroke-width="2.1"/>
<path d="M5 29 Q5 5 28 5 H72 Q88 5 92 17 Q65 37 5 47Z" fill="#fff" opacity=".037"/>
<g fill="url(#gold)">
{film}
<g transform="translate(3.65 8.4) scale(1.12 1.46)">{digits}</g>
</g></svg>'''
(web/'icon.svg').write_text(icon,'utf8')
(root/'assets/images/35mm.svg').write_text(logo,'utf8')
with sync_playwright() as w:
    browser = w.chromium.launch()
    page = browser.new_page()
    def raster(svg,w,h):
        page.set_viewport_size({'width':w,'height':h})
        page.set_content('<style>body{margin:0}svg{display:block;width:100%;height:100%}</style>'+svg)
        return Image.open(BytesIO(page.screenshot(omit_background=True))).convert('RGBA')
    im = raster(icon,2048,2048)
    for fname in ['icon','icon_196x196','icon_512x512','maskable_icon','maskable_icon_196x196','maskable_icon_512x512','stremio_symbol']:
        size=196 if '196' in fname else 512
        x=im.resize((size,size),Image.Resampling.LANCZOS)
        x.save(root/'assets/images'/(fname+'.png'))
    x.save(web/'cinema.png')
    for f in [web/'cinema.ico',root/'assets/favicons/favicon.ico']:
        x.save(f,sizes=[(n,n) for n in [16,20,24,32,40,48,64,96,128,256]])
    # Flat, single-channel silhouette for maskable UI.
    mask=raster('<svg viewBox="0 0 100 100"><g fill="white" transform="translate(-8 10) scale(1.4)">'+digits+'</g></svg>',512,512)
    mask.save(root/'assets/images/monochrome_icon_512x512.png')
    browser.close()
# Modified by 35mm contributors, 2026-12-17. See NOTICES.md.
