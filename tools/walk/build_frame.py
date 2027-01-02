# Режет рамку окна «По моим следам» из картинки золотого сертификата: верх с драконом, повторяемая середина, низ с печатью, шёлк.
import glob, hashlib, os
import numpy as np
from PIL import Image
a = np.asarray(Image.open(glob.glob('assets/cert/g.*.webp')[0]).convert('RGB')).astype(float)
X0, X1 = 36, 830; IN0, IN1 = 110, 754
st = lambda y: np.concatenate([a[y:y+10, 42:106], a[y:y+10, 758:824]], 1)
# шаг косички и место стыка с низом: там, где ряды совпадают лучше всего
best = min(((np.abs(st(y) - st(y + p)).mean(), y, p) for y in range(318, 345) for p in range(40, 90)))
_, y0, P = best
yb = min(range(860, 940), key=lambda y: np.abs(st(y0) - st(y)).mean())
print('шаг', P, 'верх до', y0, 'низ с', yb, 'ошибка', round(best[0], 1), round(np.abs(st(y0) - st(yb)).mean(), 1))
def rgba(y1, y2, fade):
    c = a[y1:y2, X0:X1]; h, w = c.shape[:2]; al = np.ones((h, w)) * 255
    yy = np.arange(h)[:, None]; xx = np.arange(w)[None]; inn = (xx >= IN0 - X0) & (xx < IN1 - X0)
    if fade == 'top': k = np.clip((h - yy) / 70, 0, 1)
    elif fade == 'bot': k = np.clip(yy / 60, 0, 1)
    else: k = np.zeros((h, 1))
    al = np.where(inn, al * k, al)
    return Image.fromarray(np.dstack([c, al]).astype('uint8'), 'RGBA')
# низ на фото темнее середины: выравниваем яркость рамки у стыка, к углам разница сходит на нет
mid_l = np.stack([st(y0 + k).mean() for k in range(0, P, 5)]).mean()
for side in (slice(0, IN0), slice(IN1, None)):
    for y in range(yb, yb + 130):
        g = mid_l / max(1, np.mean([st(q).mean() for q in range(yb, yb + P, 5)])); k = 1 - (y - yb) / 130
        a[y, side] = np.clip(a[y, side] * (1 + (g - 1) * k), 0, 255)
def save(im, n):
    for f in glob.glob(f'assets/walk/{n}.*.webp'): os.remove(f)
    im.save('/tmp/w.webp', quality=86, method=6); b = open('/tmp/w.webp', 'rb').read(); f = f'assets/walk/{n}.{hashlib.sha256(b).hexdigest()[:8]}.webp'; open(f, 'wb').write(b); print(f, len(b))
save(rgba(22, y0, 'top'), 'top'); save(rgba(y0, y0 + P, 'mid'), 'mid'); save(rgba(yb, 1129, 'bot'), 'bot')
save(Image.fromarray(a[300:880, IN0 + 6:IN1 - 6].astype('uint8')), 'silk')
