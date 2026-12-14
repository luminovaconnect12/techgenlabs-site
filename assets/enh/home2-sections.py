#!/usr/bin/env python3
"""Homepage sections v2: replace the six Genesis sections with art-directed versions (idempotent by id)."""
import os, re
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
S = {}
S['pillars'] = '''<section class="h2-worlds" id="pillars" aria-labelledby="pillars-h">
 <div class="h2-worlds-pin">
  <canvas class="h2-worlds-gl" aria-hidden="true"></canvas>
  <div class="h2-worlds-hud wrap">
   <div class="h2-worlds-top"><span class="g-eyebrow">What we build</span><h2 id="pillars-h" class="h2-worlds-h">Three practices. <span class="serif">One system.</span></h2></div>
   <div class="h2-worlds-panels">
    <article class="h2-world on" data-i="0"><span class="h2-wn">01 / 03</span><h3>AI agents and automation</h3><p>A coordinated team of agents: each one reads, decides and acts inside your tools, and hands off to the next, with a person on anything that matters.</p><ul><li><a href="service-ai-agents.html">AI agents</a></li><li><a href="service-ai-chatbots.html">AI chatbots</a></li><li><a href="service-voice-ai-agents.html">Voice AI agents</a></li><li><a href="service-workflow-automation.html">Workflow automation</a></li><li><a href="service-crm-automation.html">CRM automation</a></li><li><a href="service-lead-generation-systems.html">Lead generation</a></li></ul></article>
    <article class="h2-world" data-i="1"><span class="h2-wn">02 / 03</span><h3>Custom AI systems and infrastructure</h3><p>Scattered tools and data pulled into one flowing system: integrations, pipelines and analytics that make AI dependable in production.</p><ul><li><a href="service-custom-software.html">Custom software</a></li><li><a href="service-api-integrations.html">API integrations</a></li><li><a href="service-analytics.html">Analytics</a></li><li><a href="service-marketing-automation.html">Marketing automation</a></li><li><a href="service-conversion-optimization.html">Conversion optimization</a></li><li><a href="service-seo.html">SEO</a></li></ul></article>
    <article class="h2-world" data-i="2"><span class="h2-wn">03 / 03</span><h3>Software, SaaS and product engineering</h3><p>Products built layer by layer, from interface to data to infrastructure, designed and engineered by one senior team.</p><ul><li><a href="service-saas-development.html">SaaS development</a></li><li><a href="service-web-development.html">Web development</a></li><li><a href="service-mobile-development.html">Mobile development</a></li><li><a href="service-product-design.html">Product design</a></li><li><a href="service-ui-ux-design.html">UI/UX design</a></li><li><a href="service-design-systems.html">Design systems</a></li></ul></article>
   </div>
   <div class="h2-worlds-rail" aria-hidden="true"><i></i><span>Agents</span><span>Systems</span><span>Software</span></div>
  </div>
 </div>
</section>'''
S['demo'] = '''<section class="h2-chaos" id="demo" aria-labelledby="demo-h">
 <div class="wrap">
  <div class="h2-chaos-head"><span class="g-eyebrow">Interactive demo</span><h2 id="demo-h" class="h2-chaos-h"><span class="h2-strike">Disconnected tools.</span><br><span class="serif">One intelligent workflow.</span></h2><p class="g-lede">Flip the switch to see scattered operations become one workflow, then watch an agent run a real task through it. <em class="g-note">Illustrative example, not a client result.</em></p></div>
  <div class="h2-chaos-stage">
   <svg class="h2-chaos-wires" aria-hidden="true"></svg>
   <div class="h2-node" data-n="0"><b>Inbox</b><small>Email and forms</small></div>
   <div class="h2-node" data-n="1"><b>CRM</b><small>Contacts and deals</small></div>
   <div class="h2-node" data-n="2"><b>Spreadsheets</b><small>Orders and stock</small></div>
   <div class="h2-node" data-n="3"><b>Calendar</b><small>Bookings</small></div>
   <div class="h2-node" data-n="4"><b>Documents</b><small>PDFs and invoices</small></div>
   <div class="h2-node" data-n="5"><b>Team chat</b><small>Alerts and approvals</small></div>
   <div class="h2-core" aria-hidden="true"><span>Agent</span></div>
   <button class="h2-switch" type="button" aria-pressed="false"><span class="h2-knob"></span><span class="h2-sw-off">Automate it</span><span class="h2-sw-on">Automated</span></button>
  </div>
  <div class="h2-run">
   <div class="g-tabs" role="tablist" aria-label="Demo scenarios"><button role="tab" aria-selected="true" data-s="0">Support ticket</button><button role="tab" aria-selected="false" data-s="1">Inbound lead</button><button role="tab" aria-selected="false" data-s="2">Supplier invoice</button></div>
   <div class="h2-run-grid">
    <div class="g-in-card"><span class="g-tag">Incoming</span><p class="g-in-from"></p><p class="g-in-text"></p></div>
    <ol class="g-steps" aria-label="Agent steps"><li><span class="g-dot"></span><b>Read</b><span class="g-sl"></span></li><li><span class="g-dot"></span><b>Check systems</b><span class="g-sl"></span></li><li><span class="g-dot"></span><b>Decide</b><span class="g-sl"></span></li><li><span class="g-dot"></span><b>Act</b><span class="g-sl"></span></li><li><span class="g-dot"></span><b>Human check</b><span class="g-sl"></span></li></ol>
    <div class="g-out-card"><span class="g-tag">Result</span><p class="g-out-text"></p><button class="g-replay" type="button">Replay <span aria-hidden="true">&#8635;</span></button></div>
   </div>
  </div>
 </div>
</section>'''
S['process'] = '''<section class="h2-journey" id="process" aria-labelledby="process-h">
 <div class="h2-journey-pin">
  <div class="wrap h2-journey-grid">
   <div class="h2-journey-left">
    <span class="g-eyebrow">How ideas become working technology</span>
    <h2 id="process-h" class="h2-journey-h">From first call to running system <span class="serif">in weeks.</span></h2>
    <div class="h2-dial" aria-hidden="true"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="86" class="h2-dial-bg"/><circle cx="100" cy="100" r="86" class="h2-dial-fg"/></svg><span class="h2-dial-n">01</span><span class="h2-dial-l">Discovery</span></div>
   </div>
   <ol class="h2-steps">
    <li data-l="Discovery"><span>01</span><h3>Discovery</h3><p>We map workflows, data and goals, then scope where AI and software create the most measurable leverage.</p><div class="h2-art h2-art-0" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div></li>
    <li data-l="Design"><span>02</span><h3>Design</h3><p>Architecture, interface and success metrics defined before code. You see exactly what will be built.</p><div class="h2-art h2-art-1" aria-hidden="true"><i></i><i></i><i></i></div></li>
    <li data-l="Build"><span>03</span><h3>Build</h3><p>Senior engineers ship in weekly cycles with working demos every Friday.</p><div class="h2-art h2-art-2" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div></li>
    <li data-l="Scale"><span>04</span><h3>Scale</h3><p>Launch, measure, tune, accountable to the metrics defined in design.</p><div class="h2-art h2-art-3" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></li>
   </ol>
  </div>
 </div>
</section>'''
S['capabilities'] = '''<section class="h2-orbit" id="capabilities" aria-labelledby="stack-h">
 <div class="wrap h2-orbit-grid">
  <div class="h2-orbit-copy"><span class="g-eyebrow">Technology and capabilities</span><h2 id="stack-h" class="h2-orbit-h">Modern where it matters. <span class="serif">Boring</span> where it counts.</h2><p class="g-lede">Proven foundations such as TypeScript, React and Next.js, serverless and Postgres, with AI layered in only where it earns its place. Drag the sphere, or pick a group.</p>
   <div class="h2-orbit-keys" role="group" aria-label="Capability groups"><button type="button" aria-pressed="true" data-g="-1">All</button><button type="button" aria-pressed="false" data-g="0">Agents</button><button type="button" aria-pressed="false" data-g="1">Automation</button><button type="button" aria-pressed="false" data-g="2">Product</button></div>
   <p class="h2-orbit-read" aria-live="polite"></p>
  </div>
  <div class="h2-orbit-stage"><canvas class="h2-orbit-cv" role="img" aria-label="Interactive sphere of TechGen Labs capabilities"></canvas>
   <ul class="h2-orbit-list"><li data-g="0">Tool use and actions</li><li data-g="0">Retrieval on your data</li><li data-g="0">Guardrails and fallbacks</li><li data-g="0">Human in the loop</li><li data-g="0">Evaluation and testing</li><li data-g="0">Voice and chat agents</li><li data-g="1">APIs and webhooks</li><li data-g="1">CRM and pipeline sync</li><li data-g="1">Zapier and Make</li><li data-g="1">Custom integrations</li><li data-g="1">Monitoring and alerts</li><li data-g="1">Document processing</li><li data-g="2">TypeScript</li><li data-g="2">React and Next.js</li><li data-g="2">Serverless</li><li data-g="2">Postgres</li><li data-g="2">Web and mobile apps</li><li data-g="2">Design systems</li></ul>
  </div>
 </div>
</section>'''
S['principles'] = '''<section class="h2-manifest" id="principles" aria-labelledby="trust-h">
 <div class="wrap">
  <span class="g-eyebrow">What you can count on</span><h2 id="trust-h" class="g-vh">Principles we don&rsquo;t compromise</h2>
  <ol class="h2-lines">
   <li><span class="h2-ln-n">01</span><span class="h2-ln-t" data-t="Results, not deliverables.">Results, not deliverables.</span><span class="h2-ln-d">Every engagement is scoped to a metric we hold ourselves to.</span></li>
   <li><span class="h2-ln-n">02</span><span class="h2-ln-t" data-t="No black-box teams.">No black-box teams.</span><span class="h2-ln-d">The people who scope your work build it, with demos every Friday.</span></li>
   <li><span class="h2-ln-n">03</span><span class="h2-ln-t" data-t="You own everything.">You own everything.</span><span class="h2-ln-d">Code, data and infrastructure ship to your accounts and repositories.</span></li>
   <li><span class="h2-ln-n">04</span><span class="h2-ln-t" data-t="Humans stay in charge.">Humans stay in charge.</span><span class="h2-ln-d">Agents get guardrails, fallbacks and a person to approve what matters.</span></li>
  </ol>
 </div>
</section>'''
S['start'] = '''<section class="h2-portals" id="start" aria-labelledby="start-h">
 <div class="wrap">
  <div class="h2-portals-head"><span class="g-eyebrow">Start here</span><h2 id="start-h" class="h2-portals-h">Where do you want to <span class="serif">start?</span></h2></div>
  <div class="h2-doors">
   <a class="h2-door" href="contact.html?need=AI%20%26%20Automation" style="--h:0"><span class="h2-door-glow" aria-hidden="true"></span><span class="g-tag">Automate</span><h3>Put an AI agent to work</h3><p>Support, leads, scheduling or back-office tasks.</p><span class="h2-door-go">Start an AI brief <span aria-hidden="true">&rarr;</span></span></a>
   <a class="h2-door" href="contact.html?need=Development" style="--h:1"><span class="h2-door-glow" aria-hidden="true"></span><span class="g-tag">Build</span><h3>Build a product or platform</h3><p>SaaS, web or mobile, designed and engineered end to end.</p><span class="h2-door-go">Start a product brief <span aria-hidden="true">&rarr;</span></span></a>
   <a class="h2-door" href="ai-automation-readiness-checklist.html" style="--h:2"><span class="h2-door-glow" aria-hidden="true"></span><span class="g-tag">Explore</span><h3>Not sure yet?</h3><p>Take the free AI automation readiness checklist first.</p><span class="h2-door-go">Open the checklist <span aria-hidden="true">&rarr;</span></span></a>
  </div>
 </div>
</section>'''
p = os.path.join(ROOT, 'index.html'); s = open(p, encoding='utf-8').read()
for sid, html in S.items():
    m = re.search(r'<section[^>]*\bid="%s"' % sid, s); assert m, sid
    i = m.start(); depth = 0
    for t in re.finditer(r'<section\b|</section>', s[i:]):
        depth += 1 if t.group(0) == '<section' else -1
        if depth == 0: j = i + t.end(); break
    s = s[:i] + html + s[j:]
s = s.replace('<script src="assets/enh/home.js"></script>', '<script src="assets/enh/home2.js"></script>')
if 'assets/enh/home2.css' not in s:
    s = s.replace('<link rel="stylesheet" href="assets/enh/genesis.css">', '<link rel="stylesheet" href="assets/enh/genesis.css"><link rel="stylesheet" href="assets/enh/home2.css">', 1)
open(p, 'w', encoding='utf-8').write(s); print('ok')
