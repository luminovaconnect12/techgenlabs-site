#!/usr/bin/env python3
"""Adds page-specific sections to the services hub, About, Work and Contact (idempotent)."""
import os, re
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

FINDER = '''<!--g-pg-start-->
<section class="g-sec g-finder" id="finder" aria-labelledby="finder-h"><div class="wrap">
 <div class="g-head g-head-split"><div><span class="g-eyebrow">Service finder</span><h2 id="finder-h" class="g-h2"><span class="g-ln"><span>Start from the outcome,</span></span> <span class="g-ln"><span><span class="serif">not the service.</span></span></span></h2></div><p class="g-lede">Pick what you want to change. We&rsquo;ll show the services that usually get you there.</p></div>
 <div class="g-finder-ui">
  <div class="g-goals" role="group" aria-label="Your goal">
   <button type="button" aria-pressed="true" data-g="time">Win back hours from manual work</button>
   <button type="button" aria-pressed="false" data-g="leads">Get more qualified leads</button>
   <button type="button" aria-pressed="false" data-g="support">Answer customers instantly</button>
   <button type="button" aria-pressed="false" data-g="product">Launch a product or platform</button>
   <button type="button" aria-pressed="false" data-g="brand">Refresh how the brand looks</button>
   <button type="button" aria-pressed="false" data-g="convert">Turn traffic into revenue</button>
  </div>
  <div class="g-picks" aria-live="polite"></div>
 </div>
</div></section>
<!--g-pg-end-->'''

AI_DECIDE = '''<!--g-pg-start-->
<section class="g-sec g-decide" id="where-ai-belongs" aria-labelledby="decide-h"><div class="wrap">
 <div class="g-head g-head-split"><div><span class="g-eyebrow">How we think about AI</span><h2 id="decide-h" class="g-h2"><span class="g-ln"><span>AI where it helps.</span></span> <span class="g-ln"><span><span class="serif">People where it matters.</span></span></span></h2></div><p class="g-lede">Before we automate anything, we ask three questions. Try them on a task from your business.</p></div>
 <div class="g-dq">
  <ol class="g-dq-list">
   <li><p>Does the task happen often, in a similar way each time?</p><div class="g-yn"><button type="button" data-a="1">Yes</button><button type="button" data-a="0">No</button></div></li>
   <li><p>Is the information it needs available in your systems?</p><div class="g-yn"><button type="button" data-a="1">Yes</button><button type="button" data-a="0">No</button></div></li>
   <li><p>If it goes wrong, is the mistake easy to spot and fix?</p><div class="g-yn"><button type="button" data-a="1">Yes</button><button type="button" data-a="0">No</button></div></li>
  </ol>
  <div class="g-dq-out" aria-live="polite"><span class="g-tag">Our recommendation</span><h3>Answer the three questions</h3><p>We&rsquo;ll show whether we would automate it, assist a person, or leave it alone.</p></div>
 </div>
</div></section>
<!--g-pg-end-->'''

MEASURE = '''<!--g-pg-start-->
<section class="g-sec g-measure" id="how-we-measure" aria-labelledby="measure-h"><div class="wrap">
 <div class="g-head"><span class="g-eyebrow">How we measure</span><h2 id="measure-h" class="g-h2"><span class="g-ln"><span>Every number starts</span></span> <span class="g-ln"><span>with a <span class="serif">baseline.</span></span></span></h2></div>
 <ol class="g-mlist">
  <li><span class="g-mn">01</span><h3>Baseline</h3><p>We record how the process performs today, before anything changes.</p></li>
  <li><span class="g-mn">02</span><h3>Target</h3><p>One success metric is agreed in design, along with how it will be measured.</p></li>
  <li><span class="g-mn">03</span><h3>Instrument</h3><p>Tracking is built into the system, so results come from data, not estimates.</p></li>
  <li><span class="g-mn">04</span><h3>Report</h3><p>You see the same numbers we do, after launch and as the system is tuned.</p></li>
 </ol>
</div></section>
<!--g-pg-end-->'''

NEXT = '''<!--g-pg-start-->
<section class="g-sec g-next" id="what-happens-next" aria-labelledby="next-h"><div class="wrap">
 <div class="g-head"><span class="g-eyebrow">What happens next</span><h2 id="next-h" class="g-h2"><span class="g-ln"><span>From brief to plan,</span></span> <span class="g-ln"><span><span class="serif">without the runaround.</span></span></span></h2></div>
 <ol class="g-mlist">
  <li><span class="g-mn">01</span><h3>We read your brief</h3><p>A senior person replies within one business day, usually with a few questions.</p></li>
  <li><span class="g-mn">02</span><h3>A scoping call</h3><p>We map your workflows, data and goals, and where AI and software create the most leverage.</p></li>
  <li><span class="g-mn">03</span><h3>A clear plan</h3><p>Architecture, scope and success metrics agreed before any code. You see exactly what will be built.</p></li>
 </ol>
 <p class="g-direct">Prefer email? Write to <a href="mailto:info@techgenlabs.com">info@techgenlabs.com</a>.</p>
</div></section>
<!--g-pg-end-->'''

def first_after_header(s):
    i = s.find('</header>'); return i + len('</header>')

def after_section(s, cls):
    i = s.find(f'<section class="{cls}"'); assert i > 0, cls
    return s.find('</section>', i) + len('</section>')

def before_section(s, cls):
    i = s.find(f'<section class="{cls}"'); assert i > 0, cls
    return i

PLAN = {
 'services.html': [(first_after_header, None, FINDER)],
 'about.html': [(after_section, 'pad manifesto', AI_DECIDE)],
 'work.html': [(before_section, 'pad cta', MEASURE)],
 'contact.html': [(lambda s: s.find('</section>', s.find('<form class="form" id="form"')) + len('</section>'), None, NEXT)],
}
for f, ops in PLAN.items():
    p = os.path.join(ROOT, f); s = open(p, encoding='utf-8').read()
    s = re.sub(r'\n?<!--g-pg-start-->.*?<!--g-pg-end-->', '', s, flags=re.S)
    for fn, arg, html in ops:
        k = fn(s) if arg is None else fn(s, arg)
        s = s[:k] + '\n' + html + s[k:]
    if 'assets/enh/genesis.css' not in s:
        s = s.replace('</head>', '<link rel="stylesheet" href="assets/enh/genesis.css"><link rel="stylesheet" href="assets/enh/pages.css">\n</head>', 1)
    if 'assets/enh/genesis.js' not in s:
        k = s.rfind('</body>'); s = s[:k] + '<script src="assets/enh/genesis.js"></script><script src="assets/enh/pages.js"></script>\n' + s[k:]
    open(p, 'w', encoding='utf-8').write(s)
    print('ok', f)
