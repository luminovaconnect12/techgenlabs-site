#!/usr/bin/env python3
"""Phase A SEO fixes for techgenlabs.com. Idempotent: safe to run again after a design rebuild.
Run from anywhere: python3 tools/seo/apply_seo.py
Every change is listed in /mnt/project-files/seo/implementation-log.md (project folder)."""
import os, re, glob, json, html as H, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import round2

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
GA_ID = 'G-MP6YGB7RGG'
LOGO = 'https://techgenlabs.com/apple-touch-icon.png'
MARKETS = ['United States', 'United Kingdom', 'Canada', 'Australia']  # countries; the Middle East is added as a Place below
# EEA + UK + Switzerland + Quebec: analytics off until the visitor accepts.
OPT_IN = ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL',
          'PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH','CA-QC']

GA = ('<!--tg-ga-start--><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}'
      "gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:" + json.dumps(OPT_IN) + "});"
      "gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});"
      "try{var tgc=localStorage.getItem('tg-consent');if(tgc)gtag('consent','update',{analytics_storage:tgc==='granted'?'granted':'denied'});}catch(e){}"
      "gtag('js',new Date());gtag('config','" + GA_ID + "');</script>"
      '<script async src="https://www.googletagmanager.com/gtag/js?id=' + GA_ID + '"></script>'
      '<script src="/assets/seo/consent.js" defer></script><!--tg-ga-end-->')

SERVICE_DESC = {
 'ai-agents': 'AI agent development for support, operations, sales and back-office work. Fixed-scope pilots, built into your tools, with a person reviewing what matters.',
 'ai-chatbots': 'AI chatbots for your website and support channels that answer questions, qualify leads and book calls, with a clear handoff to your team.',
 'voice-ai-agents': 'Voice AI agents that answer calls, handle scheduling and support, and pass callers to your staff when a person is needed.',
 'workflow-automation': 'Workflow automation that connects your tools and uses AI where rules fall short, so data entry, approvals and handoffs run without copy and paste.',
 'crm-automation': 'CRM automation with AI: lead routing, record updates, follow-up reminders and next-step suggestions, so your CRM stays accurate without manual entry.',
 'lead-generation-systems': 'B2B lead generation systems that research, qualify and route accounts automatically, so your sales team spends time on prospects worth a conversation.',
 'ui-ux-design': 'UI/UX design for web apps and SaaS products: research, user flows, wireframes and interfaces tested with real users before development.',
 'product-design': 'End-to-end product design, from discovery and user flows to interactive prototypes and production-ready screens your engineers can build.',
 'website-design': 'Website design for technology and B2B companies: clear messaging, a distinctive look and pages structured to turn visitors into enquiries.',
 'mobile-app-design': 'Mobile app design for iOS and Android: user flows, interface design and interactive prototypes in one consistent design language.',
 'branding': 'Brand identity for technology companies: strategy, voice and a visual system with guidelines, so every touchpoint looks and sounds like you.',
 'logo-design': 'Logo design and brand marks in 2D and 3D, delivered with the variations, file formats and usage rules you need for every surface.',
 'motion-design': 'Motion design for products and brands: interface animation, micro-interactions and brand motion that guide attention without slowing pages down.',
 'design-systems': 'Design systems with tokens, components and documentation that keep every product screen consistent and help your team ship UI faster.',
 'saas-development': 'SaaS development from MVP to scale: architecture, multi-tenant backends, billing and AI features, shipped in weekly cycles by one senior team.',
 'web-development': 'Web development for fast, accessible and search-friendly websites and web apps, with performance, security and analytics built in from day one.',
 'mobile-development': 'Mobile app development for iOS and Android from a single codebase, with backend, integrations and release handled by one senior team.',
 'custom-software': 'Custom software development for internal tools, customer portals and process platforms that replace spreadsheets and disconnected apps.',
 'api-integrations': 'API integration services that connect your CRM, billing, support and internal tools, with reliable syncs, error handling and monitoring.',
 'seo': 'Technical SEO, content strategy and AI search visibility for B2B companies, focused on qualified traffic and enquiries, not vanity rankings.',
 'conversion-optimization': 'Research-led conversion rate optimization: analytics, user research and tested changes that turn more of your existing traffic into leads.',
 'analytics': 'Analytics and reporting setup: event tracking, dashboards and attribution, so you can see which channels and pages bring real business results.',
 'marketing-automation': 'Marketing automation for lifecycle email, lead nurturing and scoring, connected to your CRM so each lead gets the right message at the right time.',
}

TEXT = [  # (old, new) applied to every page, visible copy and JSON-LD alike
 ('in the US, UK, Canada and Australia', 'in the US, UK, Canada, Australia and the Middle East'),
 ('TechGen Labs is a United States digital product studio', 'TechGen Labs is a digital product studio'),
 ('TechGen Labs is a US digital product studio', 'TechGen Labs is a digital product studio'),
 ('growth systems — built for US companies scaling without adding headcount.', 'growth systems — built for companies scaling without adding headcount.'),
 ('AI automation &amp; growth systems for US companies', 'AI automation &amp; growth systems for companies in the US, UK, Canada, Australia and the Middle East'),
 ('growth systems for US companies (50–500 employees)', 'growth systems for companies with 50–500 employees'),
 ('US companies of roughly 50–500 employees', 'Companies of roughly 50–500 employees in the US, UK, Canada, Australia and the Middle East'),
 ('at US SMB and mid-market companies', 'at SMB and mid-market companies in the US, UK, Canada, Australia and the Middle East'),
 ('AI, Software, Design & Growth Services for US Companies | TechGen Labs', 'AI, Software, Design & Growth Services | TechGen Labs'),
 # 7. GA4 lead events, fired only after FormSubmit confirms the send
 (".then(success)\n .catch(", ".then(function(){if(window.gtag)gtag('event','generate_lead',{form_id:'contact_brief'});success();})\n .catch("),
 ("_captcha:'false'})}).then(done).catch(done);", "_captcha:'false'})}).then(function(r){if(r.ok&&window.gtag)gtag('event','generate_lead',{form_id:'readiness_checklist'});done();}).catch(done);"),
 ('<span class="r"><span>proven <span class="serif">by metrics.</span></span></span></h1>', '<span class="r"><span>and how <span class="serif">we measure them.</span></span></span></h1>'),
]

def set_meta(s, attr, key, val):
    v = H.escape(val, quote=True)
    pat = re.compile(r'(<meta\s+' + attr + r'="' + re.escape(key) + r'"\s+content=")[^"]*(")')
    return pat.sub(lambda m: m.group(1) + v + m.group(2), s, count=1)

def fix_ld(s):
    def one(m):
        raw = m.group(2)
        try: o = json.loads(raw)
        except Exception: return m.group(0)
        def walk(x):
            if isinstance(x, dict):
                t = x.get('@type')
                if t == 'Organization' and x.get('@id', '').endswith('#org') or (t == 'Organization' and 'sameAs' in x):
                    x['logo'] = LOGO
                    x['areaServed'] = [{'@type': 'Country', 'name': n} for n in MARKETS] + [{'@type': 'Place', 'name': 'Middle East'}]
                    if x.get('sameAs') == []: x.pop('sameAs')
                if t == 'ContactPoint': x['areaServed'] = ['US', 'GB', 'CA', 'AU', 'Middle East']
                if t == 'Organization' and isinstance(x.get('logo'), dict) and x['logo'].get('url', '').endswith('og-cover.png'):
                    x['logo']['url'] = LOGO
                for v in x.values(): walk(v)
            elif isinstance(x, list):
                for v in x: walk(v)
        walk(o)
        return m.group(1) + json.dumps(o, ensure_ascii=False, separators=(',', ':')) + m.group(3)
    return re.sub(r'(?s)(<script type="application/ld\+json">\s*)(.*?)(\s*</script>)', one, s)

changed = []
for p in sorted(glob.glob(os.path.join(ROOT, '*.html'))):
    name = os.path.basename(p)
    s0 = s = open(p, encoding='utf-8').read()
    # 1. GA4 + Consent Mode, right after the viewport meta
    s = re.sub(r'\n?<!--tg-ga-start-->.*?<!--tg-ga-end-->', '', s, flags=re.S)
    m = re.search(r'<meta name="viewport"[^>]*>', s)
    s = s[:m.end()] + '\n' + GA + s[m.end():]
    # 2. copy and entity wording
    for a, b in TEXT: s = s.replace(a, b)
    # 3. structured data
    s = fix_ld(s)
    # 4. service meta descriptions
    if name.startswith('service-'):
        d = SERVICE_DESC[name[8:-5]]
        s = re.sub(r'(<meta name="description" content=")[^"]*(")', lambda m: m.group(1) + H.escape(d, quote=True) + m.group(2), s, count=1)
        s = set_meta(s, 'property', 'og:description', d); s = set_meta(s, 'name', 'twitter:description', d)
    if name == 'blog.html':
        t = 'AI Agent & Automation Guides for Businesses | TechGen Labs'
        d = 'Practical guides on AI agents, workflow automation, costs, security and build-vs-buy decisions, with sources, for teams planning their first AI project.'
        s = re.sub(r'<title>[^<]*</title>', '<title>' + H.escape(t, quote=False) + '</title>', s, count=1)
        s = re.sub(r'(<meta name="description" content=")[^"]*(")', lambda m: m.group(1) + H.escape(d, quote=True) + m.group(2), s, count=1)
        for a, k, v in (('property','og:title',t),('name','twitter:title',t),('property','og:description',d),('name','twitter:description',d)): s = set_meta(s, a, k, v)
    # 5. empty CMS template stays out of the index
    if name == 'post.html':
        s = s.replace('<meta name="robots" content="index, follow, max-image-preview:large">', '<meta name="robots" content="noindex, follow">')
    # 8. round 2: service H1s, FAQ schema from visible FAQ, more structured data
    s = round2.apply(name, s)
    # 6. link the homepage by its canonical URL
    s = s.replace('href="index.html"', 'href="/"')
    if s != s0:
        open(p, 'w', encoding='utf-8').write(s); changed.append(name)
print('pages changed:', len(changed))
