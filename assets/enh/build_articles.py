#!/usr/bin/env python3
"""Articles: add the Genesis reading layer and a 'put this into practice' block linking to the matching services (idempotent)."""
import os, re
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SV = {'ai-agents':'AI agents','ai-chatbots':'AI chatbots','voice-ai-agents':'Voice AI agents','workflow-automation':'Workflow automation','crm-automation':'CRM automation','lead-generation-systems':'Lead generation systems','custom-software':'Custom software','api-integrations':'API integrations','marketing-automation':'Marketing automation'}
M = {
 'what-is-an-ai-agent':['ai-agents','workflow-automation'],'ai-agent-cost-2026':['ai-agents','custom-software'],'build-vs-buy-ai-agent':['ai-agents','custom-software'],
 'how-to-run-an-ai-agent-pilot':['ai-agents','workflow-automation'],'ai-chatbot-for-website-cost-setup':['ai-chatbots','ai-agents'],'ai-agent-vs-chatbot':['ai-agents','ai-chatbots'],
 'ai-agents-for-customer-support':['ai-agents','ai-chatbots'],'ai-voice-agents-use-cases-limits-cost':['voice-ai-agents','ai-agents'],'ai-appointment-scheduling-agents':['voice-ai-agents','ai-chatbots'],
 'workflow-automation-roi':['workflow-automation','ai-agents'],'automation-tools-zapier-vs-make-vs-ai-agents':['workflow-automation','api-integrations'],'ai-document-processing-automation':['workflow-automation','ai-agents'],
 'ai-agent-vs-rpa-vs-chatbot':['ai-agents','workflow-automation'],'crm-automation-with-ai':['crm-automation','marketing-automation'],'ai-lead-qualification-agents':['lead-generation-systems','crm-automation'],
 'ai-agent-security-privacy-smb':['ai-agents','custom-software'],'ai-agent-implementation-timeline':['ai-agents','workflow-automation'],'ai-agents-for-ecommerce-operations':['ai-agents','workflow-automation'],
 'ai-agents-for-hr':['workflow-automation','ai-agents'],'ai-automation-agency-how-to-choose':['ai-agents','workflow-automation'],'ai-automation-readiness-checklist':['ai-agents','workflow-automation'],
}
CSS = '''<style>.g-practice{margin-top:3.5rem;padding:2rem;border:1px solid var(--line-2);border-radius:1.2rem;background:radial-gradient(120% 120% at 100% 0%,color-mix(in srgb,var(--accent) 14%,transparent),var(--surface) 60%)}.g-practice .g-tag{font-family:var(--mono);font-size:.64rem;letter-spacing:.2em;text-transform:uppercase;color:var(--accent)}.g-practice h2{font-family:var(--display);font-weight:500;font-size:clamp(1.5rem,2.6vw,2rem);margin:.7rem 0 .6rem;letter-spacing:-.02em}.g-practice h2::before{display:none!important}.g-practice p{color:var(--mist);margin:0 0 1.4rem;line-height:1.6}.g-practice ul{list-style:none;margin:0 0 1.4rem;padding:0;display:flex;flex-wrap:wrap;gap:.5rem}.g-practice li a{display:inline-block;padding:.5rem .95rem;border:1px solid var(--line-2);border-radius:999px;color:var(--ink);text-decoration:none;font-size:.88rem}.g-practice li a:hover{border-color:var(--accent)}.g-practice .g-cta{display:inline-flex;gap:.5rem;padding:.9rem 1.4rem;border-radius:999px;background:var(--accent);color:var(--on-accent);text-decoration:none;font-family:var(--display);font-weight:500}</style>'''
n=0
for slug, svs in M.items():
    p=os.path.join(ROOT,slug+'.html'); s=open(p,encoding='utf-8').read()
    s=re.sub(r'\n?<!--g-art-start-->.*?<!--g-art-end-->','',s,flags=re.S)
    if slug!='ai-automation-readiness-checklist':
        links=''.join(f'<li><a href="service-{k}.html">{SV[k]}</a></li>' for k in svs)
        blk=f'''<!--g-art-start-->
    <aside class="g-practice" aria-labelledby="g-practice-h"><span class="g-tag">Put this into practice</span><h2 id="g-practice-h">Want this working in your business?</h2><p>We design and build these systems end to end. Start with the service closest to your need, or send us a short brief.</p><ul>{links}<li><a href="ai-automation-readiness-checklist.html">Readiness checklist</a></li></ul><a class="g-cta" href="contact.html?need=AI%20%26%20Automation&amp;service={SV[svs[0]]}">Send a brief &#8599;</a></aside>
<!--g-art-end-->'''
        i=s.rfind('</article>'); s=s[:i]+blk+'\n  '+s[i:]
    if 'assets/enh/genesis.css' not in s:
        s=s.replace('</head>','<link rel="stylesheet" href="assets/enh/genesis.css">'+CSS+'\n</head>',1)
    if 'assets/enh/genesis.js' not in s:
        k=s.rfind('</body>'); s=s[:k]+'<script src="assets/enh/genesis.js"></script>\n'+s[k:]
    open(p,'w',encoding='utf-8').write(s); n+=1
print('articles',n)
