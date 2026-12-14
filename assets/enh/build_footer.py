#!/usr/bin/env python3
"""Replace every page's footer with The TechGen Digital Universe footer (idempotent).
Keeps the original footer-smoke canvas on pages that had it, and keeps #yr / #yr2 hooks for existing scripts."""
import os, re, glob
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
COLS = [
 ('AI &amp; Automation', [('service-ai-agents.html','AI Agents'),('service-ai-chatbots.html','AI Chatbots'),('service-voice-ai-agents.html','Voice AI Agents'),('service-workflow-automation.html','Workflow Automation'),('service-crm-automation.html','CRM Automation'),('service-lead-generation-systems.html','Lead Generation Systems')]),
 ('Development', [('service-saas-development.html','SaaS Development'),('service-custom-software.html','Custom Software'),('service-web-development.html','Web Development'),('service-mobile-development.html','Mobile Development'),('service-api-integrations.html','API Integrations')]),
 ('Design', [('service-ui-ux-design.html','UI/UX Design'),('service-product-design.html','Product Design'),('service-website-design.html','Website Design'),('service-mobile-app-design.html','Mobile App Design'),('service-branding.html','Branding'),('service-logo-design.html','Logo Design'),('service-motion-design.html','Motion Design'),('service-design-systems.html','Design Systems')]),
 ('Growth', [('service-seo.html','SEO'),('service-conversion-optimization.html','Conversion Optimization'),('service-analytics.html','Analytics'),('service-marketing-automation.html','Marketing Automation')]),
 ('Studio', [('/','Home'),('services.html','All services'),('work.html','Work'),('about.html','About'),('contact.html','Contact'),('blog.html','Blog'),('ai-automation-readiness-checklist.html','Readiness checklist'),('what-is-an-ai-agent.html','What is an AI agent?')]),
]
def nav():
    out = []
    for h, links in COLS:
        li = ''.join(f'<li><a href="{u}">{t}</a></li>' for u, t in links)
        out.append(f'<div class="tg-col"><h3>{h}</h3><ul>{li}</ul></div>')
    return ''.join(out)

def kind(name):
    import re as _r
    if name=='index.html': return 0
    if name.startswith('service-'):
        return None
    if name in ('about.html','work.html','services.html','contact.html'): return {'about.html':3,'work.html':2,'services.html':1,'contact.html':4}[name]
    return 5

def footer(smoke, yr_ids, k=0):
    hooks = ''.join(f'<span id="{i}" hidden></span>' for i in yr_ids)
    sm = '<canvas class="footer-smoke" aria-hidden="true"></canvas>' if smoke else ''
    return f'''<!--tg-uni-start--><footer class="site-footer tg-uni" id="universe" data-k="{k}">
 <div class="tg-uni-stage">
  <canvas class="tg-uni-gl" aria-hidden="true"></canvas>{sm}
  <div class="tg-uni-hero wrap">
   <p class="tg-uni-eyebrow" data-in="4">The final chapter</p>
   <h2 class="tg-uni-title"><span class="tg-w"><span>Let&rsquo;s</span></span> <span class="tg-w"><span>build</span></span> <span class="tg-w"><span>what&rsquo;s</span></span> <span class="tg-w"><span class="serif">next.</span></span></h2>
   <p class="tg-uni-sub" data-in="2">One senior team for AI agents, automation, software, design and growth, built as one system you own.</p>
   <div class="tg-uni-cta" data-in="3"><a class="tg-btn" href="contact.html">Start a project <span aria-hidden="true">&#8599;</span></a><a class="tg-mail" href="mailto:info@techgenlabs.com">info@techgenlabs.com</a></div>
  </div>
 </div>
 <div class="tg-uni-deck">
  <div class="tg-uni-nav wrap" role="navigation" aria-label="Footer">
   <div class="tg-uni-about"><a href="/" aria-label="TechGen Labs home"><img src="logo-footer.png" alt="TechGenLabs, Next Gen Solutions. Limitless Possibilities." width="160" height="44" loading="lazy"></a><p>A digital product studio building AI agents, automation, custom software, SaaS, web and mobile products and growth systems.</p><a class="tg-mail" href="mailto:info@techgenlabs.com">info@techgenlabs.com</a></div>
   {nav()}
  </div>
  <p class="tg-uni-brand" aria-hidden="true">TECHGEN LABS</p>
  <div class="tg-uni-bottom wrap"><span>&copy; <span data-year>2026</span> TechGen Labs. All rights reserved.</span><span>Next Gen Solutions. Limitless Possibilities.</span><span class="tg-legal"><a href="privacy.html">Privacy</a> &middot; <a href="terms.html">Terms</a> &middot; <a href="#cookie-settings" data-consent-open>Cookie settings</a></span><a class="tg-top" href="#">Back to top <span aria-hidden="true">&uarr;</span></a></div>
 </div>{hooks}
</footer><!--tg-uni-end-->'''

n = 0
for p in sorted(glob.glob(os.path.join(ROOT, '*.html'))):
    s = open(p, encoding='utf-8').read()
    if '<!--tg-uni-start-->' in s:
        i = s.find('<!--tg-uni-start-->'); j = s.find('<!--tg-uni-end-->') + len('<!--tg-uni-end-->')
        old = s[i:j]
        smoke = 'footer-smoke' in old; ids = re.findall(r'<span id="(yr2?)" hidden>', old)
    else:
        i = s.find('<footer'); j = s.find('</footer>', i) + len('</footer>')
        if i < 0: print('no footer', p); continue
        old = s[i:j]; smoke = 'footer-smoke' in old; ids = re.findall(r'id="(yr2?)"', old)
    name=os.path.basename(p); k=kind(name)
    if k is None:
        pm=re.search(r'data-practice="([^"]+)"',s) or re.search(r'class="eyebrow rv"[^>]*>([^<]+)',s); pr=pm.group(1).replace('&amp;','&')
        k={'AI & Automation':1,'Development':2,'Design':3,'Growth':4}[pr]
    s = s[:i] + footer(smoke, ids, k) + s[j:]
    if 'assets/enh/universe.css' not in s:
        s = s.replace('</head>', '<link rel="stylesheet" href="assets/enh/universe.css">\n</head>', 1)
    if 'assets/enh/universe.js' not in s:
        k = s.rfind('</body>')
        if k < 0: print('no body', p); continue
        s = s[:k] + '<script src="assets/enh/universe.js" defer></script>\n' + s[k:]
    open(p, 'w', encoding='utf-8').write(s); n += 1
print('pages', n)
