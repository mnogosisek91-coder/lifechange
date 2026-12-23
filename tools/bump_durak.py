#!/usr/bin/env python3
"""Метка ?v= у картинок игры «Дурак» (durak/a/*) по их содержимому. Запускай после замены любой картинки."""
import re, hashlib, os
d = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'durak')
h = hashlib.md5(b''.join(open(os.path.join(d, 'a', f), 'rb').read() for f in sorted(os.listdir(os.path.join(d, 'a'))))).hexdigest()[:8]
p = os.path.join(d, 'index.html'); s = open(p, encoding='utf-8').read()
open(p, 'w', encoding='utf-8').write(re.sub(r'(\.webp|V="|V = ")\?v=[0-9a-f]+', lambda m: m[1] + '?v=' + h, s)); print('durak', h)
