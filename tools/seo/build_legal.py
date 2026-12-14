#!/usr/bin/env python3
"""Builds privacy.html and terms.html from the article template (what-is-an-ai-agent.html), so they share the
site's nav, styles and footer. Re-run after editing the text below. Then run tools/seo/apply_seo.py."""
import os, re, json

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TPL = os.path.join(ROOT, 'what-is-an-ai-agent.html')
UPDATED_ISO, UPDATED = '2026-12-14', 'December 14, 2026'

PRIVACY = '''
<p>This policy explains what personal information TechGen Labs (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects through techgenlabs.com, why, and the choices you have. If you have a question, email <a href="mailto:info@techgenlabs.com">info@techgenlabs.com</a>.</p>

<h2>What we collect</h2>
<ul>
<li><strong>Project briefs.</strong> When you use the <a href="contact.html">contact form</a>, we receive your name, email address, company (optional), the services you selected and your message.</li>
<li><strong>Checklist requests.</strong> When you request the <a href="ai-automation-readiness-checklist.html">readiness checklist</a>, we receive your email address. We use it to send the checklist and occasional field notes, our newsletter on AI and automation.</li>
<li><strong>Emails you send us.</strong> Anything you include in an email to info@techgenlabs.com.</li>
<li><strong>Analytics.</strong> With your consent where the law requires it, Google Analytics records the pages you view, how you arrived, your device and browser type and your approximate location (country and city). Google Analytics 4 does not store your full IP address.</li>
<li><strong>Server logs.</strong> Our hosting provider records technical data such as IP address, browser and time of request to deliver the site and protect it from abuse.</li>
</ul>

<h2>How we use it</h2>
<ul>
<li>To reply to your enquiry, discuss your project and prepare a proposal. This is in our legitimate interest and, where relevant, a step you asked us to take before entering a contract.</li>
<li>To send the checklist you requested and, because you signed up for them on that form, occasional field notes by email. This is based on your consent. Every email includes an unsubscribe link, or you can email info@techgenlabs.com to stop them at any time. We don&rsquo;t send any other marketing email.</li>
<li>To understand which pages are useful and improve the site, using analytics. In the UK, the EEA, Switzerland and Quebec this happens only after you accept analytics cookies. Elsewhere it is in our legitimate interest, and you can decline at any time.</li>
<li>To keep the site secure and working.</li>
</ul>
<p>We do not sell your personal information, we do not use advertising cookies, and we do not share your information for targeted advertising.</p>

<h2>Who processes it for us</h2>
<ul>
<li><strong>Vercel</strong> hosts the website.</li>
<li><strong>FormSubmit</strong> delivers form submissions, including checklist sign-ups, to our inbox.</li>
<li><strong>Google</strong> provides Google Analytics and the Google Fonts used on the site.</li>
<li><strong>Cloudflare (cdnjs) and jsDelivr</strong> deliver some of the site&rsquo;s scripts. Like any web server, they receive your IP address when your browser requests a file.</li>
</ul>
<p>Some of these providers process data in the United States and other countries. Where the law requires it, transfers rely on recognised safeguards such as standard contractual clauses.</p>

<h2 id="cookies">Cookies and similar storage</h2>
<ul>
<li><strong>_ga and _ga_&lt;ID&gt;</strong>: Google Analytics cookies that distinguish visitors and sessions. They last up to two years and are set only when analytics is allowed.</li>
<li><strong>tg-consent</strong>: stored in your browser to remember whether you accepted or declined analytics.</li>
</ul>
<p>You can change your choice at any time with the <a href="#cookie-settings" data-consent-open>cookie settings</a> link, which is also in the footer of every page, or by clearing your browser&rsquo;s storage.</p>

<h2>How long we keep it</h2>
<p>We keep enquiries and related emails for as long as we need them to respond and follow up, and we delete them within 24 months if we do not start working together. We keep newsletter subscribers&rsquo; email addresses until they unsubscribe, and then remove them from our mailing list. Analytics data is kept for up to 14 months.</p>

<h2>Your rights</h2>
<p>Depending on where you live, you can ask to access, correct or delete your personal information, object to or restrict how we use it, receive a copy of it, or withdraw your consent, including unsubscribing from field notes. Email <a href="mailto:info@techgenlabs.com">info@techgenlabs.com</a> and we will respond within one month. You can also complain to your data protection authority: the ICO in the UK, your local authority in the EEA, the Office of the Privacy Commissioner in Canada, or the OAIC in Australia. If you live in California, you have the right to know what we collect and to request deletion. We do not sell or share personal information as defined by California law.</p>

<h2>Children</h2>
<p>This site is for businesses and is not directed at children under 16. We do not knowingly collect their information.</p>

<h2>Changes to this policy</h2>
<p>If we change this policy, we will update it on this page and change the date at the top.</p>
'''

TERMS = '''
<p>These terms apply to your use of techgenlabs.com. By using the site you accept them. If you do not agree, please do not use the site.</p>

<h2>Using the site</h2>
<p>You may browse, read and share links to the site for your own business or personal use. Do not misuse the site, for example by trying to disrupt it, access it without authorisation, or send spam or harmful material through its forms.</p>

<h2>Our content</h2>
<p>The text, design, graphics and code on this site belong to TechGen Labs or its licensors. You may quote short passages with a link back to the source page. Please ask us before reusing anything more.</p>

<h2>Guides and information</h2>
<p>Our guides are general information to help you plan. They are not legal, financial, security or other professional advice for your situation. We cite sources where we can, but facts, prices and tools change, so check before you rely on them.</p>

<h2>Prices, timelines and proposals</h2>
<p>Prices, ranges and timelines on this site are indicative. They are not offers. A project starts only when both sides sign a written agreement, and that agreement sets the scope, price and terms of the work.</p>

<h2>Links to other websites</h2>
<p>We link to other websites for reference. We do not control them and are not responsible for their content or practices.</p>

<h2>Availability and liability</h2>
<p>We work to keep the site accurate and available, but we provide it &ldquo;as is&rdquo; and cannot promise it will always be error-free or uninterrupted. To the extent the law allows, we are not liable for any loss that arises from using the site or relying on its content. Nothing in these terms limits liability that cannot be limited by law.</p>

<h2>Privacy</h2>
<p>Our <a href="privacy.html">privacy policy</a> explains how we handle personal information.</p>

<h2>Changes to these terms</h2>
<p>We may update these terms. The date at the top shows when they last changed.</p>

<h2>Contact</h2>
<p>Questions about these terms: <a href="mailto:info@techgenlabs.com">info@techgenlabs.com</a>.</p>
'''

PAGES = [
 ('privacy.html', 'Privacy Policy | TechGen Labs', 'Privacy policy',
  'How TechGen Labs collects, uses and protects personal information from techgenlabs.com, including forms, analytics cookies and your rights.', PRIVACY),
 ('terms.html', 'Terms of Use | TechGen Labs', 'Terms of use',
  'The terms that apply when you use techgenlabs.com: use of the site and its content, guides, indicative prices, links and liability.', TERMS),
]

def esc(s): return s.replace('&', '&amp;').replace('"', '&quot;')

tpl = open(TPL, encoding='utf-8').read()
for fn, title, h1, desc, body in PAGES:
    url = 'https://techgenlabs.com/' + fn
    s = tpl
    s = re.sub(r'(?s)<script type="application/ld\+json">.*?</script>\s*', '', s)
    s = re.sub(r'<title>[^<]*</title>', '<title>' + title.replace('&', '&amp;') + '</title>', s, count=1)
    for pat, val in ((r'name="description" content="', desc), (r'property="og:description" content="', desc), (r'name="twitter:description" content="', desc),
                     (r'property="og:title" content="', title), (r'name="twitter:title" content="', title),
                     (r'property="og:url" content="', url), (r'rel="canonical" href="', url)):
        s = re.sub('(' + pat + ')[^"]*(")', lambda m: m.group(1) + esc(val) + m.group(2), s, count=1)
    s = s.replace('<meta property="og:type" content="article">', '<meta property="og:type" content="website">')
    ld = {'@context': 'https://schema.org', '@graph': [
        {'@type': 'WebPage', '@id': url + '#page', 'url': url, 'name': title, 'description': desc, 'dateModified': UPDATED_ISO,
         'isPartOf': {'@type': 'WebSite', 'url': 'https://techgenlabs.com/', 'name': 'TechGen Labs'},
         'publisher': {'@id': 'https://techgenlabs.com/#org'}},
        {'@type': 'BreadcrumbList', 'itemListElement': [
            {'@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://techgenlabs.com/'},
            {'@type': 'ListItem', 'position': 2, 'name': h1, 'item': url}]}]}
    s = s.replace('</head>', '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False, separators=(',', ':')) + '</script>\n</head>', 1)
    s = s.replace('<a href="blog.html" class="on">Blog</a>', '<a href="blog.html">Blog</a>')
    i = s.index('<article class="article">'); j = s.index('</article>') + len('</article>')
    art = ('<article class="article">\n    <div class="meta">Last updated ' + UPDATED + '</div>\n    <h1>' + h1 + '</h1>\n'
           '    <div class="blocks">' + body + '    </div>\n  </article>')
    s = s[:i] + art + s[j:]
    s = s.replace('<!--tg-uni-start--><footer class="site-footer tg-uni" id="universe" data-k="5">', '<!--tg-uni-start--><footer class="site-footer tg-uni" id="universe" data-k="5">', 1)
    open(os.path.join(ROOT, fn), 'w', encoding='utf-8').write(s)
    print('wrote', fn)
