#!/usr/bin/env python3
"""Adds service-specific sections to each service page (idempotent).
Use cases, a practice-specific 'how it works' visual, further reading and a service-specific enquiry band.
Content is written from each page's own scope; no statistics, clients or results."""
import re, html, sys, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
A = {
 'what-is-an-ai-agent':'What is an AI agent? A plain-English guide',
 'ai-agent-cost-2026':'How much does an AI agent cost in 2026?',
 'build-vs-buy-ai-agent':'Build vs buy: custom AI agent vs off-the-shelf tools',
 'how-to-run-an-ai-agent-pilot':'How to run an AI agent pilot',
 'ai-chatbot-for-website-cost-setup':'AI chatbot for your website: cost and setup',
 'ai-agent-vs-chatbot':'AI agent vs chatbot: what’s the difference?',
 'ai-agents-for-customer-support':'AI agents for customer support',
 'ai-voice-agents-use-cases-limits-cost':'AI voice agents: use cases, limits and cost',
 'ai-appointment-scheduling-agents':'AI appointment scheduling agents',
 'workflow-automation-roi':'How to calculate workflow automation ROI',
 'automation-tools-zapier-vs-make-vs-ai-agents':'Zapier vs Make vs AI agents',
 'ai-document-processing-automation':'AI document processing: invoices, forms and data entry',
 'ai-agent-vs-rpa-vs-chatbot':'AI agent vs RPA vs chatbot',
 'crm-automation-with-ai':'CRM automation with AI: a practical guide',
 'ai-lead-qualification-agents':'AI lead-qualification agents for B2B',
 'ai-agent-security-privacy-smb':'AI agent security and data privacy for SMBs',
 'ai-agent-implementation-timeline':'How long does it take to implement an AI agent?',
 'ai-agents-for-ecommerce-operations':'AI agents for e-commerce operations',
 'ai-agents-for-hr':'AI agents for HR',
 'ai-automation-agency-how-to-choose':'How to choose an AI automation agency',
 'ai-automation-readiness-checklist':'AI Automation Readiness Checklist',
}
P = {'AI & Automation':('pipe','AI & Automation'),'Development':('stack','Development'),'Design':('frames','Design'),'Growth':('loop','Growth')}
S = {
'ai-agents':('AI agents',
 [('Customer support','Resolve routine tickets end to end and hand edge cases to your team with full context.'),('Operations','Reconcile orders, update records and chase exceptions across your tools.'),('Sales','Research accounts, enrich leads and draft tailored outreach for review.'),('Back office','Read documents, file data and trigger the next step without copy and paste.')],
 [('Trigger','A ticket, email, form or schedule starts the agent.'),('Understand','It reads the request and pulls context from your systems.'),('Decide','Rules and reasoning choose the next action within guardrails.'),('Act','It updates records, replies or hands off through your tools.'),('Review','Logs, evaluation and a person on anything sensitive.')],
 ['what-is-an-ai-agent','ai-agent-cost-2026','build-vs-buy-ai-agent','how-to-run-an-ai-agent-pilot']),
'ai-chatbots':('AI chatbots',
 [('Website visitors','Answer product and pricing questions and route buyers to the right next step.'),('Support deflection','Handle order status, returns and FAQs grounded in your own help content.'),('Booking','Qualify and schedule meetings directly from the conversation.'),('Internal help desk','Give staff instant answers from policies and documentation.')],
 [('Knowledge','We ground the bot in your docs, catalogue and policies.'),('Conversation design','Tone, flows and fallbacks written for your brand.'),('Integrations','CRM, calendar, helpdesk and order systems connected.'),('Handoff','Clean escalation to a person with the transcript attached.'),('Improve','Conversation review and tuning after launch.')],
 ['ai-chatbot-for-website-cost-setup','ai-agent-vs-chatbot','ai-agents-for-customer-support']),
'voice-ai-agents':('voice AI agents',
 [('Inbound calls','Answer every call, qualify the caller and route or resolve.'),('Appointments','Book, confirm and reschedule directly in your calendar.'),('After hours','Capture enquiries and urgent issues when the office is closed.'),('Outbound follow-up','Reminders and confirmations at scale, with opt-out handled.')],
 [('Call flows','We map what callers need and where a person must step in.'),('Voice and script','Natural voice, scripted guardrails and compliant disclosures.'),('Telephony','Connected to your numbers, calendar and CRM.'),('Live transfer','Warm handoff to staff with a summary of the call.'),('Monitor','Call review, transcripts and tuning.')],
 ['ai-voice-agents-use-cases-limits-cost','ai-appointment-scheduling-agents','what-is-an-ai-agent']),
'workflow-automation':('workflow automation',
 [('Finance','Invoices, approvals and reconciliations moving without manual hand-offs.'),('HR and onboarding','Accounts, documents and checklists created the moment someone is hired.'),('Order operations','Orders, stock and fulfilment updates kept in sync across tools.'),('Reporting','Data pulled, cleaned and delivered on schedule.')],
 [('Map','We document the process as it really runs today.'),('Prioritise','Pick the steps where automation pays back first.'),('Build','Zapier, Make or custom code, whichever fits the job.'),('Guard','Error handling, alerts and audit trail.'),('Hand over','Documentation and ownership in your accounts.')],
 ['workflow-automation-roi','automation-tools-zapier-vs-make-vs-ai-agents','ai-document-processing-automation','ai-agent-vs-rpa-vs-chatbot']),
'crm-automation':('CRM automation',
 [('Lead routing','Every new lead enriched, scored and assigned to the right owner.'),('Pipeline hygiene','Stages, tasks and next steps kept current automatically.'),('Follow-up','Timely sequences triggered by real buyer behaviour.'),('Reporting','Pipeline and forecast views your team trusts.')],
 [('Audit','We review your CRM data, fields and stages.'),('Design','A clean data model and the rules that run on it.'),('Connect','Forms, inbox, calendar and billing feeding the CRM.'),('Automate','Scoring, routing, tasks and AI-assisted notes.'),('Train','Your team shown how it works and how to change it.')],
 ['crm-automation-with-ai','ai-lead-qualification-agents']),
'lead-generation-systems':('lead generation systems',
 [('Inbound capture','Forms, chat and content offers that turn visits into contacts.'),('Qualification','Agents that ask the right questions and score fit.'),('Outbound research','Targeted account lists and personalised first drafts.'),('Nurture','Follow-up that keeps warm leads moving.')],
 [('Define','Ideal customer profile and what a qualified lead means for you.'),('Capture','Offers, forms and landing pages built to convert.'),('Qualify','AI scoring and routing into your CRM.'),('Nurture','Sequences matched to stage and intent.'),('Measure','Source-to-revenue reporting.')],
 ['ai-lead-qualification-agents','crm-automation-with-ai']),
'custom-software':('custom software',
 [('Internal tools','Admin panels and portals built around how your team works.'),('Customer portals','Self-service accounts, orders and documents.'),('Process platforms','Replace spreadsheets and disconnected tools with one system.'),('AI features','Search, summarisation and assistants inside your own software.')],
 [('Interface','What people see and touch, designed first.'),('Application','Business logic in TypeScript, tested and documented.'),('Data','Postgres with a clear model and access rules.'),('Integrations','APIs to the tools you already use.'),('Infrastructure','Serverless hosting in your own accounts.')],
 ['build-vs-buy-ai-agent','ai-agent-security-privacy-smb']),
'api-integrations':('API integrations',
 [('CRM and marketing','Contacts, deals and campaigns in sync.'),('Finance and billing','Payments, invoices and accounting talking to each other.'),('Operations','Inventory, orders and logistics data flowing in real time.'),('Partners','Secure connections to partner and supplier systems.')],
 [('Sources','Every system and the data it owns.'),('Contracts','Clear schemas and mappings between them.'),('Sync','Webhooks, queues and scheduled jobs.'),('Resilience','Retries, idempotency and alerting.'),('Visibility','Logs and dashboards for every flow.')],
 ['automation-tools-zapier-vs-make-vs-ai-agents','crm-automation-with-ai']),
'saas-development':('SaaS development',
 [('New products','From validated idea to first paying customers.'),('MVP to scale','Rebuild or harden an MVP that has found traction.'),('AI-native SaaS','Products with AI at the core, not bolted on.'),('Internal to external','Turn an internal tool into a product you can sell.')],
 [('Product','Positioning, scope and the first version that matters.'),('Frontend','React and Next.js interfaces people enjoy.'),('Backend','TypeScript services, auth, billing and roles.'),('Data','Postgres, multi-tenant and secure by default.'),('Operations','Serverless deploys, monitoring and analytics.')],
 ['build-vs-buy-ai-agent','ai-agent-implementation-timeline']),
'web-development':('web development',
 [('Marketing sites','Fast, SEO-ready sites your team can update.'),('Web applications','Logged-in products and dashboards.'),('E-commerce','Storefronts and checkout tuned for conversion.'),('Rebuilds','Move off slow or fragile platforms without losing rankings.')],
 [('Design','Components and layouts agreed before build.'),('Build','Next.js and TypeScript with performance budgets.'),('Content','CMS your team can actually use.'),('Quality','Accessibility, SEO and speed checked on every page.'),('Launch','Redirect maps, monitoring and handover.')],
 ['ai-chatbot-for-website-cost-setup']),
'mobile-development':('mobile development',
 [('Customer apps','Accounts, ordering and notifications on iOS and Android.'),('Field and staff apps','Offline-ready tools for teams on the move.'),('Companion apps','Mobile access to your existing platform.'),('AI on mobile','Assistants, capture and recognition built in.')],
 [('Experience','Native-quality flows designed for thumbs.'),('Codebase','One shared codebase for iOS and Android.'),('Backend','APIs, auth and push notifications.'),('Testing','Real-device testing before every release.'),('Release','Store submission and update pipeline.')],
 []),
'ui-ux-design':('UI/UX design',
 [('New products','Flows and interfaces before a line of code.'),('Redesigns','Fix friction in products people already use.'),('Dashboards','Complex data made clear.'),('Conversion paths','Sign-up, onboarding and checkout that people finish.')],
 [('Research','Interviews, analytics and task analysis.'),('Flows','User journeys and information architecture.'),('Wireframes','Structure tested before style.'),('Interface','High-fidelity design in your brand.'),('Prototype','Clickable, tested and ready for build.')],
 []),
'product-design':('product design',
 [('Zero to one','Shape a new product from problem to first release.'),('Feature design','New capabilities that fit what already exists.'),('Onboarding','First-run experiences that lead to value fast.'),('AI experiences','Interfaces that make AI trustworthy and useful.')],
 [('Problem','Who it is for and what job it does.'),('Concept','Directions explored and narrowed together.'),('Flows','Journeys mapped end to end.'),('Interface','Detailed design and states.'),('Validate','Usability testing and iteration.')],
 []),
'website-design':('website design',
 [('Company sites','A site that explains what you do in seconds.'),('Launches','Product and campaign pages built to convert.'),('Rebrands','Carry a new identity across every page.'),('Content hubs','Blogs and resources people want to read.')],
 [('Story','Message, structure and page hierarchy.'),('Wireframes','Layouts for every template.'),('Visual design','Typography, colour and imagery in your brand.'),('Motion','Interactions that guide, not distract.'),('Handover','Design system ready for development.')],
 []),
'mobile-app-design':('mobile app design',
 [('Consumer apps','Experiences people open every day.'),('Business apps','Fast, focused tools for work.'),('Redesigns','Modernise an app without losing your users.'),('Prototypes','Test an idea before you build it.')],
 [('Research','Who uses it, where and why.'),('Flows','Core journeys designed for one hand.'),('Interface','iOS and Android patterns, your brand.'),('Prototype','Clickable on a real phone.'),('Specs','Developer-ready handoff.')],
 []),
'branding':('branding',
 [('New companies','A name-ready identity from day one.'),('Repositioning','A brand that matches where you are going.'),('Product brands','Sub-brands that sit cleanly with the parent.'),('Brand systems','Guidelines your team can apply alone.')],
 [('Strategy','Audience, positioning and personality.'),('Voice','How you sound in every channel.'),('Identity','Logo, type, colour and imagery.'),('Applications','Website, decks, social and product.'),('Guidelines','A living brand book.')],
 []),
'logo-design':('logo design',
 [('New ventures','A mark that is simple, ownable and memorable.'),('Refresh','Modernise without losing recognition.'),('Product marks','Icons and symbols for apps and features.'),('Sub-brands','A family of marks that belong together.')],
 [('Brief','What the mark must say and where it lives.'),('Explore','Wide sketches and concepts.'),('Refine','Geometry, spacing and legibility at every size.'),('System','Lockups, colour and clear-space rules.'),('Deliver','Every file format you will need.')],
 []),
'motion-design':('motion design',
 [('Product motion','Micro-interactions that make interfaces feel alive.'),('Brand motion','Logo animation and motion language.'),('Explainers','Short films that make complex ideas clear.'),('Web motion','Scroll and 3D moments that guide attention.')],
 [('Principles','How things move in your brand.'),('Storyboard','Key frames agreed before animation.'),('Animate','Timing, easing and rhythm.'),('Optimise','Lightweight formats for web and app.'),('Library','Reusable motion tokens and assets.')],
 []),
'design-systems':('design systems',
 [('Scaling teams','One source of truth for designers and engineers.'),('Multiple products','Shared foundations across apps and sites.'),('Rebrands','Roll a new look out everywhere at once.'),('Accessibility','Accessible components by default.')],
 [('Audit','Inventory of what exists today.'),('Foundations','Tokens for colour, type, space and motion.'),('Components','Documented, accessible building blocks.'),('Code','Components built and published for engineers.'),('Governance','How the system grows without drifting.')],
 []),
'seo':('SEO',
 [('Technical health','Crawlability, speed and structured data fixed at the source.'),('Content','Pages that answer what your buyers search for.'),('AI search','Answer-ready content for AI overviews and assistants.'),('Local and service pages','Pages that win in the markets you serve.')],
 [('Audit','Technical, content and competitor baseline.'),('Plan','Topics and pages ranked by business value.'),('Publish','Content and fixes shipped every cycle.'),('Earn','Legitimate digital PR and links.'),('Measure','Rankings, traffic and leads reported.')],
 ['ai-automation-readiness-checklist']),
'conversion-optimization':('conversion optimization',
 [('Landing pages','Pages built and tested for one action.'),('Forms and checkout','Fewer drop-offs at the moments that matter.'),('Pricing pages','Clarity that helps people decide.'),('Onboarding','More sign-ups becoming active users.')],
 [('Measure','Analytics and funnels you can trust.'),('Research','Where and why people drop off.'),('Hypothesise','Ideas ranked by impact and effort.'),('Test','Experiments run to a clear result.'),('Learn','Winners shipped, learnings recorded.')],
 []),
'analytics':('analytics',
 [('Marketing attribution','Know which channels create pipeline.'),('Product analytics','See how people really use your product.'),('Operations dashboards','Live views of the numbers you run on.'),('AI reporting','Ask questions of your data in plain English.')],
 [('Questions','The decisions the data must support.'),('Tracking','Events and data captured cleanly.'),('Warehouse','Data modelled in one place.'),('Dashboards','Views for each team.'),('Review','A rhythm for acting on what you see.')],
 ['workflow-automation-roi']),
'marketing-automation':('marketing automation',
 [('Lead nurture','Sequences that move leads to sales-ready.'),('Onboarding','Welcome journeys that drive first value.'),('Retention','Win-back and renewal campaigns.'),('Personalisation','Messages shaped by behaviour and data.')],
 [('Lifecycle map','Stages from first touch to loyal customer.'),('Data','CRM and product data connected.'),('Journeys','Triggers, branches and content.'),('Launch','Testing, warm-up and deliverability.'),('Optimise','Results reviewed and journeys tuned.')],
 ['crm-automation-with-ai','ai-lead-qualification-agents']),
}

def e(x): return html.escape(x, quote=True)

def block(slug, name, practice, variant, ucs, flow, arts):
    uc = ''.join(f'<li class="g-uc-i"><span class="g-uc-n">{i+1:02d}</span><h3>{e(t)}</h3><p>{e(d)}</p></li>' for i,(t,d) in enumerate(ucs))
    fl = ''.join(f'<li class="g-f-i" style="--i:{i}"><span class="g-f-n">{i+1:02d}</span><h3>{e(t)}</h3><p>{e(d)}</p></li>' for i,(t,d) in enumerate(flow))
    title = {'pipe':'How the system runs','stack':'How it is built','frames':'How the work takes shape','loop':'How we keep improving it'}[variant]
    out = f'''<!--g-svc-start-->
<section class="g-sec g-uc g-uc--{variant}" aria-labelledby="g-uc-h"><div class="wrap">
 <div class="g-head g-head-split"><div><span class="g-eyebrow">Where it fits</span><h2 id="g-uc-h" class="g-h2"><span class="g-ln"><span>Where we put</span></span> <span class="g-ln"><span><span class="serif">{e(name)}</span> to work.</span></span></h2></div><p class="g-lede">Typical places we put {e(name)} to work. Every engagement starts by checking which one pays back first for you.</p></div>
 <ol class="g-uc-list">{uc}</ol>
</div></section>
<section class="g-sec g-flow g-flow--{variant}" aria-labelledby="g-flow-h"><div class="wrap">
 <div class="g-head"><span class="g-eyebrow">{e(practice)}</span><h2 id="g-flow-h" class="g-h2"><span class="g-ln"><span>{title}</span></span></h2></div>
 <div class="g-flow-viz" aria-hidden="true"></div>
 <ol class="g-flow-list">{fl}</ol>
</div></section>'''
    if arts:
        lk = ''.join(f'<li><a href="{a}.html" data-cursor><span>{e(A[a])}</span><span class="g-arr" aria-hidden="true">&rarr;</span></a></li>' for a in arts)
        out += f'''
<section class="g-sec g-read" aria-labelledby="g-read-h"><div class="wrap"><div class="g-read-grid"><div><span class="g-eyebrow">Further reading</span><h2 id="g-read-h" class="g-h2 g-h2-s">Guides on {e(name)}</h2></div><ul class="g-read-list">{lk}</ul></div></div></section>'''
    q = f'contact.html?need={e(P_need(practice))}&amp;service={e(name)}'
    out += f'''
<section class="g-sec g-ask" aria-labelledby="g-ask-h"><div class="wrap g-ask-wrap"><div><span class="g-eyebrow">Next step</span><h2 id="g-ask-h" class="g-h2 g-h2-s">Tell us about your {e(name)} project.</h2><p class="g-lede">Share a few lines about what you need. A senior person replies, usually with questions before any proposal.</p></div><a class="g-ask-btn" href="{q}" data-cursor data-mag>Start your brief <span aria-hidden="true">&#8599;</span></a></div></section>
<!--g-svc-end-->'''
    return out

def P_need(practice):
    return {'AI & Automation':'AI & Automation','Development':'Development','Design':'Design','Growth':'Growth'}[practice].replace('&','%26').replace(' ','%20')

n=0
for slug,(name,ucs,flow,arts) in S.items():
    f=os.path.join(ROOT,f'service-{slug}.html'); s=open(f,encoding='utf-8').read()
    practice=re.search(r'class="eyebrow rv"[^>]*>([^<]+)',s).group(1).replace('&amp;','&')
    variant=P[practice][0]
    s=re.sub(r'\n?<!--g-svc-start-->.*?<!--g-svc-end-->','',s,flags=re.S)
    b=block(slug,name,practice,variant,ucs,flow,arts)
    # insert after the first section (What you get)
    i=s.find('</header>'); j=s.find('</section>',i)+len('</section>')
    s=s[:j]+'\n'+b+s[j:]
    if 'assets/enh/genesis.css' not in s:
        s=s.replace('</head>','<link rel="stylesheet" href="assets/enh/genesis.css"><link rel="stylesheet" href="assets/enh/services.css">\n</head>',1)
    if 'assets/enh/genesis.js' not in s:
        k=s.rfind('</body>'); s=s[:k]+'<script src="assets/enh/genesis.js"></script><script src="assets/enh/services.js"></script>\n'+s[k:]
    open(f,'w',encoding='utf-8').write(s); n+=1
print('pages',n)
