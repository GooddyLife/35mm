"""Build a signed distance texture from the actual 35mm vector paths."""
from pathlib import Path
from io import BytesIO
import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
svg = (root.parent / 'web/35mm.svg').read_text('utf8')
with sync_playwright() as w:
    b = w.chromium.launch()
    p = b.new_page(viewport={'width': 3320, 'height': 1120})
    p.set_content('<style>body{margin:0}svg{width:100%;height:100%}</style>'+svg)
    image = np.array(Image.open(BytesIO(p.screenshot(omit_background=True))).convert('RGBA'))
    b.close()
inside = (image[:,:,0] > 100) & (image[:,:,3] > 127)
sdf = (distance_transform_edt(~inside)-distance_transform_edt(inside))/1120.
np.save(root/'word.npy', sdf[::-1].astype('f4'))
# Modified by 35mm contributors, 2026-12-17. See NOTICES.md.
