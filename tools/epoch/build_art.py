# Режет картинки «Эпох» из исходников Султана: python3 tools/epoch/build_art.py фон.jpg медальоны.jpg баннер.jpg → assets/epoch/*.webp
import sys, io, glob, os, hashlib
from PIL import Image, ImageDraw, ImageEnhance
for f in glob.glob('assets/epoch/*'): os.remove(f)
os.makedirs('assets/epoch', exist_ok=True)
def save(im, n, q):
    b = io.BytesIO(); im.save(b, 'WEBP', quality=q, method=6); b = b.getvalue(); f = f"{n}.{hashlib.sha256(b).hexdigest()[:8]}.webp"; open('assets/epoch/' + f, 'wb').write(b); print(n, f)
a, m, c = [Image.open(x).convert('RGB') for x in sys.argv[1:4]]
if a.width > 1000: a = a.resize((1000, round(a.height * 1000 / a.width)), Image.LANCZOS)
save(a, 'scene', 82); save(c.resize((round(c.width * 480 / c.height), 480), Image.LANCZOS), 'banner', 82)
# фон «Моего вклада»: кусок баннера справа, без золотого круга, чтобы от него не торчал край
z = c.resize((round(c.width * 480 / c.height), 480), Image.LANCZOS).crop((440, 90, 850, 330)); save(ImageEnhance.Color(ImageEnhance.Brightness(z).enhance(1.7)).enhance(1.15).resize((820, 480), Image.LANCZOS), 'silk', 82)
k = m.width / 1024
for i, (x, y) in enumerate([(265, 266), (758.5, 266), (265, 758.5), (758.5, 758.5)], 1):
    w = round(427 * k); l, t = round(x * k - w / 2), round(y * k - w / 2); z = m.crop((l, t, l + w, t + w)); al = Image.new('L', (w * 4, w * 4), 0)
    ImageDraw.Draw(al).ellipse((4, 4, w * 4 - 4, w * 4 - 4), fill=255); z.putalpha(al.resize((w, w), Image.LANCZOS)); save(z.resize((200, 200), Image.LANCZOS), f'm{i}', 88)
