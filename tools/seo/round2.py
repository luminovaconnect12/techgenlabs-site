"""Round 2 (imported by apply_seo.py): service H1s that name the service, FAQ schema rebuilt from the visible FAQ,
and extra structured data (breadcrumbs on guides, CollectionPage on the blog, Service schema clean-up)."""
import re, json, html as H

ORG_ID = 'https://techgenlabs.com/#org'
ORG_REF = {'@type': 'Organization', '@id': ORG_ID, 'name': 'TechGen Labs', 'url': 'https://techgenlabs.com/',
           'logo': 'https://techgenlabs.com/apple-touch-icon.png'}
WEBSITE_REF = {'@type': 'WebSite', '@id': 'https://techgenlabs.com/#website', 'name': 'TechGen Labs', 'url': 'https://techgenlabs.com/'}
MARKETS = [{'@type': 'Country', 'name': n} for n in ('United States', 'United Kingdom', 'Canada', 'Australia')] + [{'@type': 'Place', 'name': 'Middle East'}]

SERVICE_H1 = {
 'ai-agents': 'AI agent development', 'ai-chatbots': 'AI chatbot development', 'voice-ai-agents': 'Voice AI agents',
 'workflow-automation': 'Workflow automation services', 'crm-automation': 'CRM automation with AI',
 'lead-generation-systems': 'B2B lead generation systems', 'ui-ux-design': 'UI/UX design services',
 'product-design': 'Product design services', 'website-design': 'Website design services', 'mobile-app-design': 'Mobile app design',
 'branding': 'Branding and brand identity', 'logo-design': 'Logo design', 'motion-design': 'Motion design and animation',
 'design-systems': 'Design systems', 'saas-development': 'SaaS development', 'web-development': 'Web development services',
 'mobile-development': 'Mobile app development', 'custom-software': 'Custom software development',
 'api-integrations': 'API integration services', 'seo': 'SEO services', 'conversion-optimization': 'Conversion rate optimization',
 'analytics': 'Analytics and reporting', 'marketing-automation': 'Marketing automation',
}
H1_CSS = ('<style id="tg-svc-h1">.phero h1.svm-kicker{font-family:var(--mono);font-weight:400;font-size:.72rem;line-height:1.6;'
          'letter-spacing:.24em;text-transform:uppercase;color:var(--dim);max-width:none;margin:0 0 1rem}'
          '.svm-hero .svm-title .r{overflow:visible!important}.svm-hero .svm-title .r>span{transform:none!important}</style>')

def ld_blocks(s):
    return list(re.finditer(r'(?s)<script type="application/ld\+json">\s*(.*?)\s*</script>', s))

def dump(o): return '<script type="application/ld+json">' + json.dumps(o, ensure_ascii=False, separators=(',', ':')) + '</script>'

def text(x): return re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', ' ', x))).strip()

def visible_faq(s):
    out = []
    for m in re.finditer(r'(?s)<details[^>]*>(.*?)</details>', s):
        b = m.group(1); q = re.search(r'(?s)<summary[^>]*>(.*?)</summary>', b)
        if not q: continue
        qt, at = text(q.group(1)), text(b[q.end():])
        if qt and at: out.append({'@type': 'Question', 'name': qt, 'acceptedAnswer': {'@type': 'Answer', 'text': at}})
    return out

def service_h1(s, slug):
    name = SERVICE_H1[slug]
    if 'class="svm-kicker' not in s:
        m = re.search(r'<p class="eyebrow rv" style="margin-bottom:1rem">([^<]*)</p><h1>(.*?)</h1>', s, re.S)
        if not m: return s
        practice = H.unescape(m.group(1))
        s = s[:m.start()] + (f'<h1 class="eyebrow rv svm-kicker" data-practice="{H.escape(practice)}">{H.escape(name)}</h1>'
                             f'<p class="svm-title">{m.group(2)}</p>') + s[m.end():]
    s = s.replace('.phero h1 .r>span', '.phero .svm-title .r>span').replace('.phero h1 .r{', '.phero .svm-title .r{')
    s = s.replace('.phero h1{', '.phero .svm-title{')
    if 'id="tg-svc-h1"' not in s: s = s.replace('</head>', H1_CSS + '</head>', 1)
    # visible FAQ wording: "What exactly is AI Agents at TechGen Labs?"
    s = re.sub(r'What exactly is ([^<?"]+) at TechGen Labs\?', lambda m: f"What does the {m.group(1)} service include?", s)
    return s

def apply(name, s):
    if name.startswith('service-'): s = service_h1(s, name[8:-5])
    blocks = ld_blocks(s)
    canon = re.search(r'<link rel="canonical" href="([^"]+)"', s); url = canon.group(1) if canon else None
    title = H.unescape(re.search(r'<title>([^<]*)</title>', s).group(1))
    desc_m = re.search(r'<meta name="description" content="([^"]*)"', s); desc = H.unescape(desc_m.group(1)) if desc_m else ''
    have = set()
    for m in reversed(blocks):
        try: o = json.loads(m.group(1))
        except Exception: continue
        t = o.get('@type') if isinstance(o, dict) else None
        have.add(t)
        new = o
        if t == 'FAQPage':
            qs = visible_faq(s)
            new = {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': qs} if len(qs) >= 1 else None
        elif t == 'Service' and name.startswith('service-'):
            slug = name[8:-5]
            new = {'@context': 'https://schema.org', '@type': 'Service', '@id': url + '#service', 'name': SERVICE_H1[slug],
                   'serviceType': SERVICE_H1[slug], 'description': desc, 'url': url, 'provider': ORG_REF, 'areaServed': MARKETS}
        elif t == 'BlogPosting':
            o['author'] = ORG_REF; o['publisher'] = ORG_REF
            o['isPartOf'] = WEBSITE_REF
        elif t == 'WebSite':
            o['@id'] = 'https://techgenlabs.com/#website'; o['alternateName'] = ['TechGenLabs', 'TechGen']; o['publisher'] = {'@id': ORG_ID}
        elif t == 'ContactPage' and isinstance(o.get('mainEntity'), dict):
            o['mainEntity'].update({'@id': ORG_ID, 'logo': ORG_REF['logo']})
        elif t == 'WebPage' and isinstance(o.get('publisher'), dict) and 'logo' in o['publisher']:
            o['publisher'] = ORG_REF
        rep = '' if new is None else dump(new)
        s = s[:m.start()] + rep + s[m.end():]
    if url and 'BreadcrumbList' not in have and not any('"BreadcrumbList"' in b.group(1) for b in ld_blocks(s)):
        crumbs = None
        if 'BlogPosting' in have:
            h = text(re.search(r'<h1[^>]*>(.*?)</h1>', s, re.S).group(1))
            crumbs = [('Home', 'https://techgenlabs.com/'), ('Blog', 'https://techgenlabs.com/blog.html'), (h, url)]
        elif name in ('blog.html', 'ai-automation-readiness-checklist.html'):
            crumbs = [('Home', 'https://techgenlabs.com/'), ('Blog' if name == 'blog.html' else 'AI Automation Readiness Checklist', url)]
        if crumbs:
            bl = {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
                {'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': u} for i, (n, u) in enumerate(crumbs)]}
            s = s.replace('</head>', dump(bl) + '\n</head>', 1)
    if name == 'blog.html' and '"CollectionPage"' not in s:
        posts = sorted(set(re.findall(r'href="([a-z0-9-]+\.html)"[^>]*>\s*(?:<[^>]+>\s*)*<h3', s)))
        cp = {'@context': 'https://schema.org', '@type': 'CollectionPage', '@id': url + '#page', 'url': url, 'name': title, 'description': desc,
              'isPartOf': WEBSITE_REF, 'publisher': {'@id': ORG_ID}}
        s = s.replace('</head>', dump(cp) + '\n</head>', 1)
    return s
