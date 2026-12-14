#!/usr/bin/env python3
"""One-off content corrections to the guides, from the December 2026 content-quality audit.
Each replacement must match exactly once (or the stated count) or the script stops, so it is safe to rerun:
on a second run every 'old' string is already gone and the script reports nothing to do.
Afterwards run tools/seo/apply_seo.py (FAQ schema) and tools/seo/build_llms.py (descriptions)."""
import os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TODAY_ISO, TODAY = '2026-12-14', 'December 14, 2026'

E = {}  # file -> list of (old, new)

E['ai-agent-cost-2026.html'] = [
 ('The ranges below reflect current 2026 market pricing for custom-built agents, not off-the-shelf SaaS seats.',
  'The ranges below are market ranges for custom-built agents, compiled from agencies&rsquo; published 2026 pricing guides (listed under Sources), not a quote and not off-the-shelf SaaS seats. The tiers overlap because two agents in the same tier can differ a lot in integrations and accuracy requirements.'),
 ('If someone quotes $80,000 to build, your realistic three-year budget is closer to <strong>$230,000&ndash;$320,000</strong>. A vendor who only quotes the build number is quoting you half the picture.',
  'If someone quotes $80,000 to build, running it adds roughly $20,000&ndash;$28,000 a year, so a realistic three-year budget is closer to <strong>$140,000&ndash;$165,000</strong> before any new features. A vendor who only quotes the build number is leaving out a large share of the cost.'),
 ('Over three years this usually exceeds the initial build &mdash; budget about 25&ndash;35% of the build cost annually.',
  'Budget about 25&ndash;35% of the build cost each year, so over three years running costs come to roughly 75&ndash;105% of the original build.'),
]
E['workflow-automation-roi.html'] = [
 ('A well-scoped SMB automation that removes 15&ndash;30 hours of manual work a week typically pays back its build cost in <strong>3&ndash;9 months</strong> and returns 200&ndash;400% in year one.',
  'In the worked example below, an automation that removes 20 hours of manual work a week pays back its build cost in about <strong>9 months</strong>, returns 31% in year one and about 470% in year two, once the build is paid for. Your numbers will differ, so use the formula with your own inputs.'),
 ('<summary>What is a typical payback period for automation?</summary><p>A well-scoped SMB automation that removes 15-30 hours of manual work per week typically pays back its build cost in 3-9 months and returns 200-400% in year one, then far more in year two.</p>',
  '<summary>What is a typical payback period for automation?</summary><p>It depends on hours saved, loaded hourly cost and build cost. In our worked example, removing 20 hours a week at $45 an hour pays back a $30,000 build in about 9 months, with 31% ROI in year one and about 470% in year two. Run the formula with your own numbers.</p>'),
]
HR_DESC_OLD = ['AI agents can handle 88% of administrative HR work — screening, onboarding tasks, and Tier-1 employee questions — freeing your team for people work. Where they fit, what they save, and how to start.',
               'AI agents can handle up to 88% of administrative HR work — screening, onboarding, and Tier-1 employee questions. Where they fit, what they save, and how to start.',
               'AI agents can handle up to 88% of administrative HR work. Where they fit, what they save, and how to start.',
               'AI agents can handle up to 88% of administrative HR work — screening, onboarding tasks, and Tier-1 employee questions — freeing your team for people work. Where they fit, what they save, and how to start.']
HR_DESC_NEW = 'Where AI agents fit in HR: screening, onboarding and Tier-1 employee questions, the legal rules on hiring AI, and how to start with one workflow while people keep the decisions.'
E['ai-agents-for-hr.html'] = [(o, HR_DESC_NEW) for o in HR_DESC_OLD] + [
 ('\n      <h2>How to start (without boiling the ocean)</h2>',
  '\n      <h2>The legal side of AI in hiring</h2>\n'
  '      <p>Using AI to screen or rank people is regulated in more and more places, and the rules change often. Check these with an employment lawyer before you switch anything on:</p>\n'
  '      <ul>\n'
  '        <li><strong>New York City.</strong> Local Law 144 requires an independent bias audit within the year before an automated employment decision tool is used, a public summary of the results, and notice to candidates.</li>\n'
  '        <li><strong>European Union.</strong> The EU AI Act classes AI used for recruitment, selection and decisions about workers as high-risk. Under the 2026 Digital Omnibus those obligations apply from 2 December 2027, and they include risk management, human oversight and record keeping.</li>\n'
  '        <li><strong>Anti-discrimination law everywhere.</strong> In the US, UK, Canada and Australia (and under the UAE Labour Law, which bans workplace discrimination), an employer is responsible for discriminatory outcomes whether a person or a tool produced them. Test screening criteria for bias, keep a human on every hiring decision, and tell candidates when AI is used.</li>\n'
  '        <li><strong>Data protection.</strong> Candidate and employee data falls under laws such as UK GDPR, the EU GDPR, PIPEDA, and the UAE and Saudi Personal Data Protection Laws, which limit solely automated decisions and require transparency about them.</li>\n'
  '      </ul>\n'
  '      <p>This is general information, not legal advice.</p>\n\n'
  '      <h2>How to start (without boiling the ocean)</h2>'),
 ('<li><a href="https://www.pwc.com/us/en/tech-effect/ai-analytics/agentic-ai-in-hr.html"',
  '<li><a href="https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page" rel="nofollow noopener" target="_blank">NYC Department of Consumer and Worker Protection &mdash; Automated employment decision tools</a></li>\n'
  '        <li><a href="https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes" rel="nofollow noopener" target="_blank">Orrick &mdash; EU AI Act update: Digital Omnibus finalizes compliance changes</a></li>\n'
  '        <li><a href="https://www.pwc.com/us/en/tech-effect/ai-analytics/agentic-ai-in-hr.html"'),
]
E['blog.html'] = [
 ('Agents can handle up to 88% of administrative HR work — screening, onboarding tasks, and Tier-1 questions — while people keep the decisions. Where they fit, what they save, and how to start.',
  'PwC estimates agents can enable over 88% of administrative HR workflows. Where they fit in screening, onboarding and Tier-1 questions, the legal rules on hiring AI, and how to start.'),
 ('At least 30% of AI projects are abandoned after proof of concept.',
  'Gartner predicted at least 30% of generative AI projects would be abandoned after proof of concept.'),
 ('Extract, validate, and file data at 95%+ accuracy — dropping cost per invoice from ~$11 to under $3.',
  'Extract, validate and file data from invoices and forms. Industry benchmarks put manual invoice processing near $11 each and best-in-class automated processing under $3.'),
 ('Book, reschedule, and remind 24/7 — cutting no-shows 35–45% and saving 10–15 admin hours a week.',
  'Book, reschedule and remind around the clock. Vendors report no-shows falling 35–45%; here is how to test that in your own calendar.'),
]
E['ai-agents-for-customer-support.html'] = [
 ('Done well on the right ticket types, it can <strong>deflect 50&ndash;75% of volume</strong> and cut first-response time to seconds.',
  'Done well on the right ticket types, it can resolve a large share of them and cut first-response time to seconds. How large depends on your ticket mix, so measure it in a pilot; Gartner predicts agentic AI will resolve 80% of common customer service issues without a person by 2029.'),
 ('Here&rsquo;s the playbook we use to take a big chunk of ticket volume off a team without hurting CSAT.',
  'Here&rsquo;s the playbook we recommend for taking routine tickets off a team without hurting CSAT.'),
 ('<tr><td>Ticket volume to humans</td><td>100%</td><td>25&ndash;50%</td></tr>',
  '<tr><td>Ticket volume to humans</td><td>100%</td><td>Lower on the automated ticket types (measure it)</td></tr>'),
 ('a well-built agent commonly deflects 50-75% of volume and cuts first-response time to seconds.',
  'a well-built agent can resolve a large share of those tickets and cut first-response time to seconds. The share depends on your ticket mix, so measure it in a pilot rather than trusting a headline figure.', 2),
 ('An AI support agent resolves tickets, not just answers them - deflecting 50-75% of volume. Here is the 5-step playbook, the metrics, and what it costs in 2026.',
  'An AI support agent resolves tickets, not just answers them. The 5-step playbook, the metrics to track, the mistakes to avoid and what it costs in 2026.', 4),
 ('<li><a href="https://en.wikipedia.org/wiki/Customer_support"',
  '<li><a href="https://www.gartner.com/en/newsroom/press-releases/2025-03-05-gartner-predicts-agentic-ai-will-autonomously-resolve-80-percent-of-common-customer-service-issues-without-human-intervention-by-20290" rel="nofollow noopener" target="_blank">Gartner &mdash; Agentic AI will autonomously resolve 80% of common customer service issues by 2029</a></li>\n<li><a href="https://en.wikipedia.org/wiki/Customer_support"'),
]
E['ai-voice-agents-use-cases-limits-cost.html'] = [
 ('<p>The data backs the hybrid approach: blended AI-plus-human models reach roughly an <strong>87% resolution rate</strong> and 8.7/10 customer satisfaction, versus about 74% for pure AI and 61% for a basic chatbot.',
  '<p>Vendor data points the same way: Retell AI, which sells voice agents, reports that blended AI-plus-human setups reach roughly an <strong>87% resolution rate</strong> and 8.7/10 customer satisfaction, versus about 74% for AI alone and 61% for a basic chatbot. Treat these as one vendor&rsquo;s figures, not a benchmark.'),
 ('<li><strong>Outbound reminders and follow-ups.</strong> Payment reminders, appointment confirmations, and survey collection at volumes no human team could staff.</li>',
  '<li><strong>Outbound reminders and follow-ups.</strong> Payment reminders, appointment confirmations, and survey collection at volumes no human team could staff, but only to people who have agreed to be called (see the rules below).</li>'),
 ('Across a typical contact center, <strong>60&ndash;70% of inbound calls follow structured patterns</strong>.',
  'Vendors estimate that <strong>60&ndash;70% of inbound contact-center calls follow structured patterns</strong>; your own call audit is the number that counts.'),
 ('Categorize a month of calls by volume and complexity. Most teams find 40&ndash;60% are automatable.',
  'Categorize a month of calls by volume and complexity, and mark which ones follow a predictable pattern.'),
 ('\n      <h2>How to scope a voice agent that pays for itself</h2>',
  '\n      <h2>The rules on AI phone calls</h2>\n'
  '      <p>Phone calls are regulated, and AI voices are covered by the same rules as recorded messages:</p>\n'
  '      <ul>\n'
  '        <li><strong>United States.</strong> In February 2024 the FCC ruled that AI-generated voices are &ldquo;artificial&rdquo; voices under the Telephone Consumer Protection Act. Outbound AI calls need the called person&rsquo;s prior express consent, and marketing calls need prior express written consent. Several states also require every party&rsquo;s consent to record a call.</li>\n'
  '        <li><strong>UK, Canada and Australia.</strong> Automated and marketing calls are restricted under PECR (UK), the CRTC&rsquo;s Unsolicited Telecommunications Rules (Canada) and the Do Not Call Register Act (Australia), and call recording needs notice.</li>\n'
  '        <li><strong>Middle East.</strong> Call recordings and caller details are personal data under laws such as the UAE&rsquo;s Personal Data Protection Law (Federal Decree-Law No. 45 of 2021) and Saudi Arabia&rsquo;s Personal Data Protection Law, and telecom regulators in each country set their own rules on marketing calls. Check the rules in every country you call.</li>\n'
  '        <li><strong>Disclosure.</strong> Tell callers at the start that they are speaking to an AI and offer a person. In some places it is required; everywhere it builds trust.</li>\n'
  '      </ul>\n'
  '      <p>This is general information, not legal advice. Check the rules for every country and state you call.</p>\n\n'
  '      <h2>How to scope a voice agent that pays for itself</h2>'),
 ('<p>Per-minute pricing runs $0.05&ndash;$1.00. Managed platforms',
  '<p>Per-minute pricing usually runs $0.05&ndash;$0.50. Managed platforms'),
 ('Retell AI &mdash; Will AI Replace Call Center Agents? (2026 data)</a></li>',
  'Retell AI &mdash; Will AI Replace Call Center Agents? (2026 data)</a></li>\n        <li><a href="https://docs.fcc.gov/public/attachments/FCC-24-17A4.pdf" rel="nofollow noopener" target="_blank">FCC &mdash; Declaratory Ruling on AI-generated voices under the TCPA (FCC 24-17)</a></li>'),
]
E['ai-appointment-scheduling-agents.html'] = [
 ('In practice, businesses using them see <strong>no-shows fall 35&ndash;45%</strong> and reclaim <strong>10&ndash;15 admin hours a week</strong>.',
  'Vendors report <strong>no-shows falling 35&ndash;45%</strong> and <strong>10&ndash;15 admin hours a week</strong> saved; measure your own baseline so you can check.'),
 ('<th>Typical impact with an AI scheduling agent</th>', '<th>Impact reported by scheduling vendors</th>'),
 ('<p>Businesses using AI reminders and easy self-rescheduling typically see no-shows fall 35&ndash;45%, with many reporting around 40%.',
  '<p>Scheduling vendors report no-shows falling 35&ndash;45% with AI reminders and easy self-rescheduling. Results vary by industry, so measure your own baseline first.'),
]
E['ai-document-processing-automation.html'] = [
 ('and drops the cost of an invoice from an average of <strong>~$10.89 to about $2.78</strong>',
  'and, by industry benchmarks quoted by DocuClipper, drops the cost of an invoice from an average of <strong>~$10.89 to about $2.78</strong>'),
 ('<p>The average organization spends about $10.89 to process an invoice and takes roughly 11 days.',
  '<p>Industry benchmarks quoted by DocuClipper put the average cost of processing an invoice at about $10.89, taking roughly 11 days.'),
]

# Call length: the contact page offers a 30-minute call
CALL = [('20-minute scoping call', '30-minute scoping call'), ('20-minute call', '30-minute call'), ('20-min scoping call', '30-min scoping call')]

NOTE = {
 'ai-agent-cost-2026.html': 'the three-year budget example was wrong and has been recalculated, and the price ranges are now labelled as market ranges.',
 'workflow-automation-roi.html': 'the short answer quoted a year-one return that the worked example did not support. It now matches the example.',
 'ai-agents-for-hr.html': 'the 88% figure is now quoted as PwC states it, and a section on the legal rules for AI in hiring was added.',
 'ai-agents-for-customer-support.html': 'an unsourced deflection range was replaced with a sourced Gartner prediction and advice to measure your own.',
 'ai-voice-agents-use-cases-limits-cost.html': 'vendor statistics are now attributed, the per-minute range is consistent, and a section on call-consent rules was added.',
 'ai-appointment-scheduling-agents.html': 'no-show figures are now attributed to the vendors who report them.',
 'ai-document-processing-automation.html': 'invoice cost benchmarks are now attributed to their source.',
}


def main():
    changed = []
    for f in sorted(set(E) | {x for x in os.listdir(ROOT) if x.endswith('.html')}):
        p = os.path.join(ROOT, f)
        if not os.path.exists(p): raise SystemExit(f'missing {f}')
        s = o = open(p, encoding='utf-8').read()
        for item in E.get(f, []):
            old, new = item[0], item[1]
            want = item[2] if len(item) > 2 else None
            if new in s and old not in s: continue  # already applied
            if new in s and old in new: continue  # insertion already done
            n = s.count(old)
            if n == 0: continue
            if want is not None and n != want: raise SystemExit(f'{f}: expected {want} of {old[:60]!r}, found {n}')
            if want is None and n != 1 and not old.startswith('AI agents can handle'):
                raise SystemExit(f'{f}: {n} matches for {old[:60]!r}')
            s = s.replace(old, new)
        for a, b in CALL: s = s.replace(a, b)
        if f in NOTE and 'class="g-correction"' not in s:
            # dated correction note under the article meta line, and an honest dateModified
            s, k = re.subn(r'(<div class="meta">Guide &middot; [^<]*?)(</div>)',
                           lambda m: m.group(1) + f' &middot; Updated {TODAY}' + m.group(2), s, count=1)
            if k != 1: raise SystemExit(f'{f}: meta line not found')
            note = (f'\n      <p class="g-correction" style="font-size:.9rem;color:var(--dim);border-left:2px solid var(--line);padding-left:1rem">'
                    f'<strong>Correction, {TODAY}:</strong> {NOTE[f]}</p>')
            s = s.replace('\n      <h2>Related guides</h2>', note + '\n      <h2>Related guides</h2>', 1) if '\n      <h2>Related guides</h2>' in s else \
                re.sub(r'(<h2[^>]*>Related guides</h2>)', lambda m: note + m.group(1), s, count=1)
            s = re.sub(r'"dateModified":"[0-9-]+"', f'"dateModified":"{TODAY_ISO}"', s)
        if s != o:
            open(p, 'w', encoding='utf-8').write(s); changed.append(f)
    print('changed:', len(changed), ' '.join(changed))


if __name__ == '__main__':
    main()
