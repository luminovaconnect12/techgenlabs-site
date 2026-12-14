#!/usr/bin/env python3
"""Writes sitemap.xml from the indexable .html pages. Usage: python3 tools/seo/build_sitemap.py [YYYY-MM-DD]
The date is the lastmod for every page; use the date the pages last really changed (for example the launch date)."""
import os, re, sys, glob, datetime
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
day = sys.argv[1] if len(sys.argv) > 1 else datetime.date.today().isoformat()
urls = []
for p in sorted(glob.glob(os.path.join(ROOT, '*.html'))):
    s = open(p, encoding='utf-8').read()
    if re.search(r'<meta name="robots" content="[^"]*noindex', s): continue
    n = os.path.basename(p)
    urls.append('https://techgenlabs.com/' + ('' if n == 'index.html' else n))
urls.sort(key=lambda u: (u != 'https://techgenlabs.com/', u))
out = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
out += [f'  <url><loc>{u}</loc><lastmod>{day}</lastmod></url>' for u in urls]
out.append('</urlset>')
open(os.path.join(ROOT, 'sitemap.xml'), 'w').write('\n'.join(out) + '\n')
print(len(urls), 'urls,', day)
