#!/usr/bin/env python3
"""Service master layer: give every service page its own recipe of hero entrance, section compositions,
closing scene and motif. Markup-only hooks (data attributes, two decorative layers, reveal classes);
copy, URLs, metadata and structured data are untouched. Idempotent."""
import os, re, glob, html
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FAM = {'AI & Automation':'ai','Development':'dev','Design':'design','Growth':'growth'}
MOTIF = ['grid','dots','contour','lines','hex','rays']
pages = sorted(glob.glob(os.path.join(ROOT,'service-*.html')))
out=[]
for i,p in enumerate(pages):
    s = open(p,encoding='utf-8').read()
    slug = os.path.basename(p)[8:-5]
    if 'data-svm=' in s:
        out.append((slug,'skip')); continue
    eb = re.search(r'<p class="eyebrow rv"[^>]*>([^<]+)</p>', s).group(1).strip()
    fam = FAM.get(html.unescape(eb),'ai')
    r = dict(a=(i*5)%8+1, f=(i*3)%4+1, q=(i+i//4)%4+1, r=((i//2)+i*3)%4+1, c=((i//3)+i)%4+1, e=(i*2)%5+1, m=MOTIF[i%6])
    attrs = ' data-svm="%s" data-fam="%s" data-a="%d" data-f="%d" data-q="%d" data-r="%d" data-c="%d" data-e="%d" data-m="%s"' % (slug,fam,r['a'],r['f'],r['q'],r['r'],r['c'],r['e'],r['m'])
    s = s.replace('<body data-theme="slate">','<body data-theme="slate"'+attrs+'>',1)
    # hero: backdrop layer + HUD chips from the page's own deliverable titles
    hi = s.find('<header class="phero pad">'); assert hi>0, p
    titles = re.findall(r'<div class="dcard rv"><span class="n">\d+</span><h4>(.*?)</h4>', s)[:4]
    hud = '<div class="svm-hud" aria-hidden="true">' + ''.join('<span style="--k:%d"><i></i>%s</span>'%(k,t) for k,t in enumerate(titles)) + '</div>'
    s = s.replace('<header class="phero pad">','<header class="phero pad svm-hero"><div class="svm-bg" aria-hidden="true"><i class="svm-floor"></i><i class="svm-light"></i></div>',1)
    he = s.find('</header>',hi)
    s = s[:he] + hud + s[he:]
    # first deliverables section
    m = re.search(r'<section class="pad" style="padding-top:0"><div class="wrap intro"><h2 class="big rv">What you get</h2><div class="deliv">', s)
    assert m, p
    s = s[:m.start()] + '<section class="pad svm-a" style="padding-top:0"><div class="wrap intro"><h2 class="big svm-h">What you get</h2><div class="deliv">' + s[m.end():]
    a0 = m.start(); a1 = s.find('</section>', a0)
    s = s[:a0] + s[a0:a1].replace('class="dcard rv"','class="dcard"') + s[a1:]
    # outcomes strip
    s = s.replace('<section class="outb">','<section class="outb svm-f">',1)
    # faq
    m = re.search(r'<section class="pad"><div class="wrap"><h2 class="big rv" style="margin-bottom:1.4rem">Questions, answered</h2><div class="faq rv">', s)
    assert m, p
    s = s[:m.start()] + '<section class="pad svm-q"><div class="wrap"><h2 class="big svm-h" style="margin-bottom:1.4rem">Questions, answered</h2><div class="faq">' + s[m.end():]
    # related
    m = re.search(r'<section class="pad" style="padding-top:0"><div class="wrap"><p class="eyebrow rv" style="margin-bottom:1rem">Related services</p>', s)
    assert m, p
    s = s[:m.start()] + '<section class="pad svm-r" style="padding-top:0"><div class="wrap"><p class="eyebrow" style="margin-bottom:1rem">Related services</p>' + s[m.end():]
    # closing
    m = re.search(r'<section class="pad cta" style="border-top:1px solid var\(--line\)"><div class="wrap"><span class="eyebrow rv" style="display:block;margin-bottom:1.4rem">Let’s talk</span><h2 class="rv">', s)
    assert m, p
    s = s[:m.start()] + '<section class="pad cta svm-close" style="border-top:1px solid var(--line)"><div class="wrap"><span class="eyebrow rv" style="display:block;margin-bottom:1.4rem">Let’s talk</span><h2 class="svm-ch">' + s[m.end():]
    # other section headings get the page's heading motion
    s = re.sub(r'<h2 class="big rv"', '<h2 class="big rv svm-h"', s)
    # assets
    s = s.replace('<link rel="stylesheet" href="assets/enh/genesis.css">','<link rel="stylesheet" href="assets/enh/genesis.css"><link rel="stylesheet" href="assets/enh/master.css">',1)
    s = s.replace('<script src="assets/enh/svcworld.js"></script>','<script src="assets/enh/master.js"></script><script src="assets/enh/svcworld.js"></script>',1)
    assert 'master.js' in s and 'master.css' in s, p
    open(p,'w',encoding='utf-8').write(s); out.append((slug,fam,r))
for o in out: print(o)
