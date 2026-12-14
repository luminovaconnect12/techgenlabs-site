#!/usr/bin/env python3
"""Replaces the shared template copy on the 23 service pages with service-specific copy from service_content.py.
Idempotent: run it again after build_services.py or a design rebuild. Afterwards run tools/seo/apply_seo.py so the
FAQPage JSON-LD matches the visible FAQ.
Touches only body copy: hero step labels, 'What you get', the three fact tiles, a details section, the FAQ,
the generic 'Helpful resources' paragraph and the closing line. Titles, meta, H1s and schema are left alone."""
import os, re, sys, html
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from service_content import C

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
e = lambda x: html.escape(x, quote=False)
CSS = ('<style id="tg-svc-detail">.svm-d .svd-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,22rem),1fr));'
       'gap:2.4rem 3.2rem;margin-top:2rem}.svm-d h3{font-family:var(--display);font-size:1.25rem;line-height:1.25;margin:0 0 .6rem}'
       '.svm-d p{color:var(--dim);line-height:1.65;margin:0;max-width:62ch}.svm-d p a{color:var(--ink)}</style>')


def sub1(pat, rep, s, name, what):
    n = len(re.findall(pat, s, flags=re.S))
    if n != 1:
        raise SystemExit(f'{name}: expected one {what}, found {n}')
    return re.sub(pat, lambda m: rep, s, count=1, flags=re.S)


def apply(slug, d, s):
    name = f'service-{slug}.html'
    # hero step labels
    hud = ''.join(f'<span style="--k:{i}"><i></i>{e(t)}</span>' for i, (t, _) in enumerate(d['get']))
    s = sub1(r'(?<=<div class="svm-hud" aria-hidden="true">).*?(?=</div>)', hud, s, name, 'hero labels')
    # What you get
    cards = ''.join(f'<div class="dcard"><span class="n">{i+1:02d}</span><h4>{e(t)}</h4><p>{e(x)}</p></div>'
                    for i, (t, x) in enumerate(d['get']))
    s = sub1(r'(?<=<h2 class="big svm-h">What you get</h2><div class="deliv">).*?(?=</div></div></section>)',
             cards, s, name, 'What you get block')
    # fact tiles
    tiles = ''.join(f'<div class="out"><div class="n">{e(n)}</div><div class="l">{e(l)}</div></div>' for n, l in d['stats'])
    s = sub1(r'(?<=<section class="outb svm-f"><div class="wrap">).*?(?=</div></section>)', tiles, s, name, 'fact tiles')
    # details section, right after the fact tiles
    s = re.sub(r'<!--tg-detail-start-->.*?<!--tg-detail-end-->', '', s, flags=re.S)
    items = ''.join(f'<div><h3>{e(h)}</h3><p>{t}</p></div>' for h, t in d['detail'])
    block = (f'<!--tg-detail-start--><section class="pad svm-d" style="padding-top:0"><div class="wrap">'
             f'<h2 class="big svm-h">{e(d["dh"])}</h2><div class="svd-grid">{items}</div></div></section><!--tg-detail-end-->')
    i = s.find('<section class="outb svm-f">'); j = s.find('</section>', i) + len('</section>')
    s = s[:j] + block + s[j:]
    # FAQ
    faq = ''.join(f'<details{" open" if k == 0 else ""}><summary>{e(q)}</summary><p>{a}</p></details>'
                  for k, (q, a) in enumerate(d['faq']))
    s = sub1(r'(?<=<section class="pad svm-q"><div class="wrap"><h2 class="big svm-h" style="margin-bottom:1.4rem">Questions, answered</h2><div class="faq">).*?(?=</div></div></section>)',
             faq, s, name, 'FAQ')
    # generic resources paragraph (the page's own guides are linked in 'Further reading' and in the details)
    s = re.sub(r'<section class="pad" style="padding-top:0"><div class="wrap"><p class="eyebrow rv" style="margin-bottom:1rem">Helpful resources</p>.*?</section>', '', s, flags=re.S)
    # closing line
    s = sub1(r'(?<=<h2 class="svm-ch">).*?(?=</h2>)', e(d['close']), s, name, 'closing line')
    if 'id="tg-svc-detail"' not in s:
        s = s.replace('</head>', CSS + '</head>', 1)
    return s


if __name__ == '__main__':
    for slug, d in C.items():
        f = os.path.join(ROOT, f'service-{slug}.html')
        s = open(f, encoding='utf-8').read()
        t = apply(slug, d, s)
        if t != s:
            open(f, 'w', encoding='utf-8').write(t)
    print('service pages', len(C))
