#!/usr/bin/env python3
"""Writes llms.txt from each page's current title and meta description, so it never drifts from the site."""
import os, re, glob, html
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
def meta(n):
    s = open(os.path.join(ROOT, n), encoding='utf-8').read()
    t = html.unescape(re.search(r'<title>([^<]*)</title>', s).group(1)).split(' | ')[0].replace(' — TechGen Labs', '')
    d = html.unescape(re.search(r'<meta name="description" content="([^"]*)"', s).group(1))
    return t, d, s
def line(n):
    t, d, _ = meta(n); return f'- [{t}](https://techgenlabs.com/{"" if n == "index.html" else n}): {d}'
PRACTICES = {'AI & Automation': [], 'Development': [], 'Design': [], 'Growth': []}
guides = []
for p in sorted(glob.glob(os.path.join(ROOT, '*.html'))):
    n = os.path.basename(p); s = open(p, encoding='utf-8').read()
    if n.startswith('service-'):
        pr = html.unescape((re.search(r'data-practice="([^"]+)"', s) or re.search(r'class="eyebrow rv"[^>]*>([^<]+)', s)).group(1))
        PRACTICES[pr].append(line(n))
    elif '"BlogPosting"' in s or n == 'ai-automation-readiness-checklist.html':
        guides.append(line(n))
out = ['# TechGen Labs', '',
 '> TechGen Labs is a digital product studio that designs and builds AI agents, workflow automation, custom software, SaaS products, web and mobile apps, and growth systems. One senior team covers AI and automation, design, development and growth. It works with companies of roughly 50–500 employees in the United States, the United Kingdom, Canada, Australia and the Middle East. Contact: info@techgenlabs.com.', '',
 'Key facts:',
 '- Engagements start with a fixed-scope pilot on one workflow, with a working demo every Friday and a go or no-go decision before further work.',
 '- Published AI agent price ranges: simple pilots $5,000–$50,000, mid-tier builds $20,000–$80,000, advanced multi-agent systems $100,000 and up. These are indicative ranges, not quotes.',
 '- TechGen Labs is a young studio. The Work page describes the systems it builds and how each is measured; it does not list client results.', '',
 '## Company'] + [line(n) for n in ('index.html', 'about.html', 'services.html', 'work.html', 'contact.html')]
out += ['', '## Services']
for pr, items in PRACTICES.items():
    out += ['', f'### {pr}'] + items
out += ['', '## Guides'] + guides
out += ['', '## Optional', line('blog.html'), line('privacy.html'), line('terms.html')]
open(os.path.join(ROOT, 'llms.txt'), 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print('llms.txt lines', len(out))
