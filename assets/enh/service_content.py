"""Service-specific copy for the 23 service pages (used by build_service_content.py and build_services.py).

Rules this copy follows (from the December 2026 content-quality audit):
- No client names, results, statistics or testimonials. Nothing here claims past projects.
- Numbers are either the studio's own process (pilot length, weekly demos) or market ranges that a linked guide sources.
- Technology names are options we evaluate, not claims of partnerships or certifications.
- No paragraph is shared between pages.
Fields:
  get     four (title, text) pairs for "What you get" (also used as the hero labels)
  fits    one sentence above the use cases
  stats   three (figure, label) tiles; process facts, never results
  dh      heading of the detail section
  detail  (heading, text) pairs; text may contain simple HTML links
  faq     (question, answer) pairs; answers may contain simple HTML links
  ask     sentence in the "Next step" band
  close   closing call-to-action line
"""

C = {}

C['ai-agents'] = dict(
 get=[('Workflow selection', 'We look at the work your team repeats every week and pick the one task where an agent can act safely and the saving is easy to measure.'),
      ('A working agent', 'The agent, its prompts and tool connections, built in your accounts and connected to the systems it needs to read from and write to.'),
      ('An evaluation set', 'Real examples from your history with the correct outcome for each, so every change to the agent is tested before it reaches customers or staff.'),
      ('A runbook and handover', 'What the agent may do on its own, what needs approval, how to pause it, and how to read its logs.')],
 fits='An agent earns its cost where a person currently reads something, checks two or three systems and then takes a routine action.',
 stats=[('1', 'workflow in the first pilot'), ('3', 'autonomy levels: suggest, act with approval, act'), ('Your', 'accounts hold the code, prompts and logs')],
 dh='How an agent project works',
 detail=[
  ('Who it is for', 'Operations, support and revenue teams at companies of roughly 50 to 500 people where a repeatable task crosses several tools: a support inbox, an order system, a CRM, a shared drive. If the task is a fixed sequence with no judgement, plain workflow automation is usually cheaper, and we will say so.'),
  ('What an agent is made of', 'A language model, a set of tools it is allowed to call (your APIs, database queries, email), instructions, and guardrails around all three. The guardrails decide what it can do alone, what goes to a person for approval and when it must stop. Most of the build effort is in the tools and the guardrails, not the prompt.'),
  ('How we test it', 'Before launch we run the agent against an evaluation set taken from your own past cases and agree a pass mark with you. We also try to break it: misleading inputs, prompt-injection attempts in emails or documents, missing data. After launch every action is logged so a person can review it.'),
  ('Technology', 'We choose the model per task (for example models from Anthropic, OpenAI or Google) and keep the choice swappable. Agent code is TypeScript, data sits in Postgres or your existing store, and everything runs in your cloud accounts. We avoid frameworks that hide what the agent is doing.'),
  ('What to consider first', 'Agents make mistakes, so the first version should act only where an error is cheap to spot and reverse. Data access is the most common delay: someone has to grant API keys and decide what the agent may see. Running costs (model usage, hosting, monitoring) continue after launch. Our <a class="linku" href="ai-agent-security-privacy-smb.html">security guide</a> lists the questions to ask any vendor, including us.'),
  ('What we need from you', 'One owner who knows the workflow, access to the systems involved, and a few hundred past examples of the task with their outcomes. Without examples there is nothing to test against.')],
 faq=[('What does the AI agent development service include?', 'Choosing the workflow, building the agent in your accounts, an evaluation set from your own cases, guardrails and approvals, monitoring, and a handover runbook. You own all of it.'),
      ('How is an AI agent different from a chatbot?', 'A chatbot replies. An agent takes actions in your systems, such as updating a record or issuing a refund within policy. That is why agents need permissions, testing and approvals. See <a class="linku" href="ai-agent-vs-chatbot.html">AI agent vs chatbot</a>.'),
      ('How long does a first agent take?', 'We plan a single-workflow pilot at 4 to 6 weeks, with a working demo every Friday. Access to systems and data is usually what decides the real date. See the <a class="linku" href="ai-agent-implementation-timeline.html">implementation timeline guide</a>.'),
      ('What happens when the agent gets something wrong?', 'It is designed for that. Low-confidence cases go to a person, risky actions need approval, every action is logged, and the agent can be paused. Errors found in review are added to the evaluation set.'),
      ('Which AI model do you use?', 'Whichever passes your evaluation set at an acceptable cost. We keep the model behind one interface so it can be changed later without a rebuild.')],
 ask='Describe the task you want an agent to take over, which tools it touches and roughly how often it happens each week.',
 close='Pick the one task you would hand to an agent first.')

C['ai-chatbots'] = dict(
 get=[('Content audit', 'We review the help articles, policies and product data the bot will answer from and flag what is missing or out of date.'),
      ('A grounded chatbot', 'A bot that answers only from your approved content, with links to its sources, on your website or support channel.'),
      ('Handoff to people', 'A route to your team for anything the bot cannot answer, with the conversation attached so nobody repeats themselves.'),
      ('A review routine', 'A weekly report of unanswered and badly answered questions, and the content changes that fix them.')],
 fits='A chatbot is the right tool when most questions already have a written answer somewhere in your business.',
 stats=[('Your', 'content is the only source the bot answers from'), ('1', 'clear route to a person in every conversation'), ('Weekly', 'review of what it could not answer')],
 dh='What goes into a useful chatbot',
 detail=[
  ('Who it is for', 'Companies whose support or sales teams answer the same questions every day: pricing, order status, returns, opening hours, how a feature works. If visitors mainly need something done in another system, such as a refund, you need an <a class="linku" href="service-ai-agents.html">AI agent</a> rather than a chatbot.'),
  ('Platform or custom', 'Many businesses are well served by the bot built into their help desk (for example Intercom, Zendesk or HubSpot). We recommend a platform when it fits and build custom only when you need your own data, a specific workflow or control over the model. Our <a class="linku" href="ai-chatbot-for-website-cost-setup.html">website chatbot guide</a> compares the costs.'),
  ('Keeping answers correct', 'The bot retrieves passages from your approved content and answers from those, citing them. When nothing relevant is found it says so and offers a person. We test it with real questions from your inbox before launch, including ones it should refuse.'),
  ('What to consider first', 'A bot is only as good as the content behind it: outdated help pages become wrong answers. Decide who owns the content, and say clearly to visitors that they are talking to an AI. If you collect personal data in chat, your privacy notice needs to cover it.'),
  ('Cost and timeline', 'Help-desk platform bots are usually priced per month or per resolution. A custom bot is a fixed-price project agreed after a scoping call. Market ranges for both are in the guide linked above.')],
 faq=[('What does the AI chatbot service include?', 'A content audit, the bot itself on your chosen channels, grounding in your approved content, handoff to your team, and a weekly review of gaps.'),
      ('How do you stop the chatbot making things up?', 'It answers only from retrieved passages of your content and shows its source. If no passage matches, it says it does not know and offers a person. We test refusal cases before launch.'),
      ('Can it book meetings or check orders?', 'Yes, if those systems have an API. Once the bot starts taking actions it is closer to an agent, and we add the same permissions and logging we use for agents.'),
      ('Should we use our help desk\'s built-in bot instead?', 'Often, yes. If your content lives in that help desk and the questions are simple, a platform bot is cheaper to run. We will tell you if that is the better option.')],
 ask='Tell us where the bot would live, what people ask most, and where your answers are written down today.',
 close='Start with the questions your team answers most often.')

C['voice-ai-agents'] = dict(
 get=[('Call analysis', 'We sort a sample of your recent calls by reason and choose the call types a voice agent can handle well.'),
      ('Call flows and script', 'What the agent says, what it asks, how it confirms details and exactly when it hands over to a person.'),
      ('Telephony and integrations', 'The agent connected to your phone numbers, calendar and CRM, with calls transcribed and logged.'),
      ('Monitoring', 'Call review, latency and transfer tracking, and tuning of the flows after launch.')],
 fits='Voice works for calls that follow a pattern: booking, rescheduling, status checks and after-hours messages.',
 stats=[('Under 800 ms', 'response latency target, measured on real calls'), ('1', 'call type in the first pilot'), ('Always', 'a route to a person on request')],
 dh='What a voice agent project involves',
 detail=[
  ('Who it is for', 'Clinics, home-services firms, property managers and support teams that miss calls out of hours or spend staff time on routine bookings. It is not a fit for emotional, complex or high-stakes calls; those should stay with people.'),
  ('How it works', 'Speech is transcribed, a language model decides what to say or do, tools look up or update your systems, and a synthetic voice replies. Each step adds delay, so the full turn has to stay fast enough to feel natural. Our <a class="linku" href="ai-voice-agents-use-cases-limits-cost.html">voice agents guide</a> explains latency and how to measure it.'),
  ('Technology', 'Options include managed voice-agent platforms and a self-assembled stack of telephony (for example Twilio or Telnyx), speech-to-text, a language model and text-to-speech. Managed platforms are faster to start; an own stack gives more control and can cost less at volume. We decide with you based on your call volume.'),
  ('Rules to plan for', 'Calls are regulated. In the US, the FCC ruled in 2024 that AI-generated voices count as "artificial" voices under the TCPA, so outbound AI calls need the caller\'s prior consent. Recording and AI disclosure rules differ by state and country, including the UK, Canada, Australia and the Middle East, where laws such as the UAE and Saudi Personal Data Protection Laws cover call recordings. We build disclosure and opt-out into the script, and you should confirm your obligations with a legal adviser.'),
  ('Cost', 'Voice is usually charged per minute plus setup and integration work. The guide above gives market ranges, and we give a fixed price for the pilot after a scoping call.')],
 faq=[('What does the voice AI agent service include?', 'Call analysis, call flows and script, telephony and calendar or CRM connections, live transfer to staff, and monitoring after launch.'),
      ('Will callers know they are talking to AI?', 'They should. We include a short disclosure at the start of the call, and in some places it is a legal requirement.'),
      ('Can a voice agent make outbound calls?', 'Yes, for reminders and confirmations, but only to people who have consented. US rules treat AI voices as artificial voices under the TCPA, and other countries have their own rules.'),
      ('What happens if the caller wants a person?', 'The agent transfers the call during your opening hours with a short summary, or takes a message out of hours. Callers can always ask for a person.')],
 ask='Tell us which calls you want answered, roughly how many you get each week and which phone system you use.',
 close='Choose the one call type that should never go to voicemail again.')

C['workflow-automation'] = dict(
 get=[('A process map', 'The workflow written down as it really runs today, including the exceptions people handle by hand.'),
      ('The automation', 'Built in Zapier, Make, n8n or custom code, whichever suits the volume, the logic and your budget, in your own accounts.'),
      ('Failure handling', 'Retries, alerts to a named person and a log of every run, so a broken step is noticed the same day.'),
      ('Documentation', 'What each automation does, what it depends on and how to change it, written for the person who will own it.')],
 fits='Automation pays off on work that happens often, follows rules and moves data between tools you already use.',
 stats=[('Your', 'accounts own every automation and credential'), ('Every run', 'logged, with alerts on failure'), ('1', 'process mapped before anything is built')],
 dh='Choosing and running the right automation',
 detail=[
  ('Who it is for', 'Teams that copy data between systems, chase approvals by email or rebuild the same report every week: finance, HR onboarding, order operations and reporting are the usual places.'),
  ('Which tool', 'Zapier is quickest to set up and easy for non-technical owners. Make handles branching and higher volumes at a lower price per task. n8n can be self-hosted when data must stay in your infrastructure. Custom code fits high volume, strict logic or systems without connectors. AI steps are added only where a rule cannot decide. The trade-offs are in <a class="linku" href="automation-tools-zapier-vs-make-vs-ai-agents.html">Zapier vs Make vs AI agents</a>.'),
  ('What to consider first', 'Automating a messy process makes the mess faster, so we fix the steps before we automate them. No-code tools charge per task, which can grow with volume. Someone on your side needs to own each automation after handover.'),
  ('Measuring the return', 'We record how long the work takes before we start and compare after launch. Our <a class="linku" href="workflow-automation-roi.html">ROI guide</a> shows the calculation with a worked example.'),
  ('Cost and timeline', 'Priced as a fixed-scope project after mapping the process. A single workflow is planned in weeks, not months, with a demo every Friday.')],
 faq=[('What does the workflow automation service include?', 'Mapping the process, choosing the tool, building the automation in your accounts, failure alerts and logging, and documentation for whoever owns it.'),
      ('Do you use Zapier, Make or custom code?', 'Whichever fits. We compare cost per run, the complexity of the logic, data rules and who will maintain it, and explain the choice.'),
      ('What happens when an automation breaks?', 'Failed runs retry where safe, then alert a named person with the error and the record affected. Every run is logged.'),
      ('When do you add AI to an automation?', 'Only where a fixed rule cannot decide, such as reading an unstructured email or classifying a document. Everything else stays rule-based because it is cheaper and predictable.')],
 ask='Describe the process step by step as it runs today and which tools it passes through.',
 close='Map one process with us and see where automation fits.')

C['crm-automation'] = dict(
 get=[('A CRM data review', 'Fields, stages, duplicates and the gaps that make reports unreliable, with a clean-up plan.'),
      ('Routing and scoring rules', 'New leads enriched, scored and assigned to the right owner the moment they arrive.'),
      ('Follow-up automation', 'Tasks, reminders and sequences triggered by what buyers actually do, not by fixed dates.'),
      ('Team training', 'A short session and a written guide so your team knows what is automated and how to change it.')],
 fits='CRM automation helps most when the data is there but nobody has time to keep it current.',
 stats=[('1', 'data model agreed before automation'), ('Your', 'CRM stays the system of record'), ('Every', 'rule documented for your team')],
 dh='What CRM automation involves',
 detail=[
  ('Who it is for', 'Sales and revenue-operations teams in HubSpot, Salesforce, Pipedrive or similar, where leads wait for an owner, stages are out of date and forecasts are guesswork.'),
  ('Where AI helps', 'Summarising emails and call notes into the record, suggesting a next step, drafting follow-ups for a person to approve, and flagging deals that have gone quiet. Routing and stage changes stay rule-based so they are predictable. Our <a class="linku" href="crm-automation-with-ai.html">CRM automation guide</a> covers what to automate first.'),
  ('What to consider first', 'Automation spreads bad data faster. Duplicate contacts, unused fields and unclear stage definitions need fixing first. Check your CRM plan: some automation features need a higher tier. Emails sent automatically must follow consent and unsubscribe rules.'),
  ('What we need from you', 'Admin access to the CRM, the person who owns your sales process, and agreement on what a qualified lead means for you.'),
  ('Cost and timeline', 'A fixed-scope project after the data review. The review itself often shows quick fixes you can make without us.')],
 faq=[('What does the CRM automation service include?', 'A data review and clean-up plan, lead routing and scoring, follow-up automation, AI-assisted notes where useful, and training for your team.'),
      ('Which CRMs do you work with?', 'Any CRM with a usable API, most often HubSpot, Salesforce and Pipedrive. We work inside your CRM rather than adding another tool.'),
      ('Will AI send emails to our customers on its own?', 'Not by default. AI drafts and a person approves. Fully automatic emails are limited to simple, rule-based messages you have signed off.'),
      ('Do we need to clean our data first?', 'Usually some of it. The data review tells you what has to be fixed before automation and what can wait.')],
 ask='Tell us which CRM you use, how leads arrive and where things get stuck today.',
 close='Find out what your CRM could keep up to date on its own.')

C['lead-generation-systems'] = dict(
 get=[('A definition of a qualified lead', 'Your ideal customer profile and the signals that make an account worth a conversation, agreed with sales.'),
      ('Capture and qualification', 'Forms, chat and offers that collect the right details, with AI scoring that routes good fits straight to a rep.'),
      ('Research and outreach drafts', 'Account research and first-draft messages for a person to review and send, never bulk spam.'),
      ('Source-to-revenue reporting', 'Which channel and message produced each opportunity, so budget goes where it works.')],
 fits='A lead system is worth building once you know who your best customers are and need a steadier way to find more.',
 stats=[('1', 'agreed definition of a qualified lead'), ('Human', 'review before any outreach is sent'), ('Every', 'lead traced to its source')],
 dh='What a lead generation system involves',
 detail=[
  ('Who it is for', 'B2B companies selling to other businesses, with a sales team that has more capacity than qualified conversations.'),
  ('How qualification works', 'Each lead is checked against fit (company size, industry, role) and intent (what they did and asked). An AI agent can ask follow-up questions in chat or email and score the answers; clear fits go to a rep at once, others into nurture. Our <a class="linku" href="ai-lead-qualification-agents.html">lead-qualification guide</a> covers the design.'),
  ('Rules to plan for', 'Outreach is regulated: CAN-SPAM in the US, UK GDPR and PECR in the UK, CASL in Canada, the Spam Act in Australia, and data-protection laws such as the UAE and Saudi Personal Data Protection Laws in the Middle East. Consent, identification and unsubscribe rules differ, so the system is built country by country, and you should confirm your obligations.'),
  ('What to consider first', 'Data providers vary in accuracy, and email deliverability takes care: new domains need warming up and volumes need limits. We do not promise a number of leads per month, because that depends on your market and offer.'),
  ('Cost and timeline', 'A fixed-scope build after we agree the ideal customer profile, plus the running cost of any data or sending tools, which you hold in your own accounts.')],
 faq=[('What does the lead generation systems service include?', 'Defining a qualified lead, capture and AI qualification, account research and reviewed outreach drafts, CRM routing and source-to-revenue reporting.'),
      ('Do you guarantee a number of leads?', 'No. Lead volume depends on your market, offer and budget. We agree what we will build and measure, and report honestly on results.'),
      ('Is automated outreach legal?', 'It can be, if it follows the rules in each country you contact, such as CAN-SPAM, PECR, CASL and the Spam Act. We build consent and unsubscribe handling in and recommend legal review.'),
      ('Which tools does it use?', 'Your CRM, plus data and sending tools chosen for your market. They sit in your accounts so you keep the data if we part ways.')],
 ask='Tell us who your best customers are, how leads reach you today and how many your team can handle.',
 close='Define your qualified lead first. The system follows.')

C['custom-software'] = dict(
 get=[('A written scope', 'The problem, the users, the screens and the data, agreed before code, with what is deliberately left out.'),
      ('The application', 'A web application built in TypeScript with a Postgres database, tested and documented.'),
      ('Infrastructure in your accounts', 'Hosting, database and monitoring set up in cloud accounts you own.'),
      ('Handover', 'Source code in your repository, setup instructions and a walkthrough for whoever maintains it next.')],
 fits='Custom software makes sense when your process is your advantage and off-the-shelf tools force you to work around them.',
 stats=[('100%', 'of code and data in your accounts'), ('Weekly', 'working demos'), ('1', 'written scope before any code')],
 dh='When custom software is the right call',
 detail=[
  ('Who it is for', 'Companies running a core process on spreadsheets, email and several disconnected tools, or on an old internal system nobody wants to touch.'),
  ('Build or buy', 'If a product already does 80% of what you need, buying is usually cheaper. Custom wins when the process is unusual, when several tools must become one, or when licences cost more than building. Our <a class="linku" href="build-vs-buy-ai-agent.html">build vs buy guide</a> sets out the test.'),
  ('Technology', 'TypeScript across the stack, React and Next.js for the interface, Postgres for data, and serverless hosting. These are widely used, so other developers can maintain the code later.'),
  ('Quality and security', 'Automated tests on business logic, code review on every change, role-based access, and dependencies kept up to date. Accessibility is checked against WCAG 2.2 AA.'),
  ('What to consider first', 'Software needs looking after after launch: updates, hosting and small changes. Budget for it or agree a support plan. Keep the first release small and add to it.'),
  ('Cost and timeline', 'Fixed price for a defined first release, agreed after a scoping call. Later work is scoped the same way.')],
 faq=[('What does the custom software service include?', 'Scoping, interface design, the application and database, testing, hosting in your accounts, and a documented handover.'),
      ('Who owns the code?', 'You do, from the first commit. It lives in your repository and runs in your accounts.'),
      ('What happens after launch?', 'We can stay on for support and changes, or hand over to your own team with documentation. You are not locked in.'),
      ('Why TypeScript, React and Postgres?', 'They are mature, well documented and widely known, which keeps the software maintainable by people other than us.')],
 ask='Describe the process the software should run, who uses it and what you use today.',
 close='Scope the first release, then decide.')

C['api-integrations'] = dict(
 get=[('A data-flow map', 'Every system involved, what data each owns, and which direction each field moves.'),
      ('Integration code', 'Connections using each system\'s API and webhooks, with field mappings written down.'),
      ('Resilience', 'Retries, duplicate protection and queues so a slow or failing system does not lose data.'),
      ('Monitoring', 'Logs and alerts for every flow, so you know when a sync fails and which record it affected.')],
 fits='Integrations are worth building when people re-type the same data into two systems or reports disagree.',
 stats=[('1', 'system of record agreed per data type'), ('Every', 'failed sync alerted and logged'), ('100%', 'of integration code in your repository')],
 dh='What a reliable integration needs',
 detail=[
  ('Who it is for', 'Teams whose CRM, billing, accounting, inventory or partner systems do not talk to each other, or are joined by fragile scripts nobody owns.'),
  ('Off-the-shelf or custom', 'If a native connector or a tool like Zapier or Make does the job, use it. Custom integrations are worth it for high volumes, complex mappings, two-way sync or systems with no connector. See <a class="linku" href="automation-tools-zapier-vs-make-vs-ai-agents.html">Zapier vs Make vs AI agents</a>.'),
  ('How we build them', 'Webhooks for real-time events, scheduled jobs for systems without them, queues between the two, and idempotent writes so a retried message is not applied twice. API keys are stored in a secrets manager, not in code.'),
  ('What to consider first', 'Two-way sync needs a rule for conflicts: which system wins when both change. API rate limits and vendor changes can break integrations, so someone must watch the alerts.'),
  ('Cost and timeline', 'Fixed price per integration, agreed after the data-flow map.')],
 faq=[('What does the API integration service include?', 'A data-flow map, the integration code, retries and duplicate protection, monitoring and alerts, and documentation.'),
      ('Can you integrate a system without an API?', 'Sometimes, through file exports, a database connection or email parsing. These are less reliable, and we will explain the risks first.'),
      ('What happens when one system is down?', 'Messages wait in a queue and retry. If they keep failing, a named person gets an alert with the affected records.'),
      ('Who maintains the integration?', 'Your team with our documentation, or us on a support plan. The code is yours either way.')],
 ask='List the systems that need to share data and what goes wrong today.',
 close='Map your data flows before you connect anything.')

C['saas-development'] = dict(
 get=[('A first-release scope', 'The smallest product a paying customer would use, with everything else listed for later.'),
      ('The product', 'Web application, multi-tenant backend, sign-in, roles and subscription billing.'),
      ('Operations', 'Hosting, monitoring, error tracking and product analytics, set up in your accounts.'),
      ('Launch readiness', 'Security checks, backups, a status of known limits and a plan for the next releases.')],
 fits='SaaS development fits founders and companies turning a validated idea or an internal tool into a product others pay for.',
 stats=[('1', 'first-release scope agreed up front'), ('Weekly', 'working demos you can try'), ('100%', 'of code and accounts owned by you')],
 dh='What building a SaaS product involves',
 detail=[
  ('Who it is for', 'Founders with a validated problem and early customers, teams rebuilding an MVP that has outgrown its first version, and companies selling an internal tool to others.'),
  ('The parts every SaaS needs', 'Accounts and sign-in, organisations with roles, data kept separate per customer, subscription billing (usually Stripe), email, an admin view, and analytics on how people use the product. These take longer than founders expect, so we plan them in.'),
  ('Technology', 'TypeScript, React and Next.js, Postgres with per-tenant access rules, and serverless hosting. AI features are added where they help users, with costs tracked per customer.'),
  ('What to consider first', 'Enterprise buyers may ask for security reviews, SSO and data-processing agreements, so plan for them early if you sell to larger companies. Keep the first release small and learn from real users.'),
  ('Cost and timeline', 'A fixed price for the first release, agreed after a scoping call, then each next release scoped the same way. Our <a class="linku" href="ai-agent-implementation-timeline.html">timeline guide</a> explains what usually adds weeks.')],
 faq=[('What does the SaaS development service include?', 'Product scoping, design, the application and multi-tenant backend, billing, hosting and monitoring in your accounts, and launch preparation.'),
      ('How do you keep customer data separate?', 'Every record carries its organisation, and database access rules stop one customer seeing another\'s data. We test this specifically.'),
      ('Can you add AI features?', 'Yes, where they help users. We track model costs per customer so AI features do not quietly eat your margin.'),
      ('Do we own the product?', 'Yes. Code, accounts, domains and data are yours from day one.')],
 ask='Tell us what the product does, who pays for it and what exists today.',
 close='Scope a first release you could charge for.')

C['web-development'] = dict(
 get=[('Technical plan', 'Templates, content model, integrations and the redirect plan if you are moving from an old site.'),
      ('The website', 'Built in Next.js and TypeScript, with a content system your team can edit without a developer.'),
      ('Quality checks', 'Accessibility, page speed, structured data and SEO basics checked on every template before launch.'),
      ('Launch and handover', 'Redirects, analytics, monitoring and a short guide for your editors.')],
 fits='Web development fits companies whose site is slow, hard to edit or held together by plugins.',
 stats=[('90+', 'Lighthouse target per template, with the report shared'), ('1', 'redirect map before any URL changes'), ('Your', 'team edits content without a developer')],
 dh='What a website build involves',
 detail=[
  ('Who it is for', 'Marketing teams that need a fast site they can update, product teams that need logged-in areas or dashboards, and anyone moving off an old platform.'),
  ('Technology', 'Next.js and TypeScript, a headless CMS chosen for how your team works, and hosting on a platform such as Vercel. For simple sites with few changes a lighter setup can be better, and we will say so.'),
  ('Moving without losing traffic', 'Every old URL gets a redirect to its closest new page, metadata and structured data are carried over, and we check the move in Search Console after launch.'),
  ('Performance and accessibility', 'We set performance budgets per template and test with Lighthouse and real devices, aiming for 90+ and sharing the reports. Accessibility is checked against WCAG 2.2 AA.'),
  ('Cost and timeline', 'Fixed price per site, based on the number of templates, integrations and content to move, agreed after a scoping call.')],
 faq=[('What does the web development service include?', 'A technical plan, the build, a content system, accessibility and performance checks, redirects, analytics and handover.'),
      ('Can our team edit the site?', 'Yes. We set up a content system and train your editors, so routine changes need no developer.'),
      ('Will we lose search rankings when we move?', 'A move always carries some risk. A complete redirect map, preserved metadata and post-launch checks keep it low.'),
      ('Do you guarantee a Lighthouse score?', 'We set a 90+ target per template and share the reports. Third-party scripts you add later, such as chat widgets, can lower it.')],
 ask='Share your current site, what is wrong with it and who will edit the new one.',
 close='Start with the pages your buyers read most.')

C['mobile-development'] = dict(
 get=[('App plan', 'Core journeys, the data each screen needs, offline needs and the backend the app talks to.'),
      ('iOS and Android apps', 'One shared codebase for both platforms, with native modules where a feature needs them.'),
      ('Backend and notifications', 'The APIs, sign-in and push notifications the app relies on.'),
      ('Store release', 'Testing on real devices, App Store and Google Play submission, and an update pipeline.')],
 fits='Mobile development fits when customers or staff need your product in their pocket, not just in a browser.',
 stats=[('1', 'shared codebase for iOS and Android'), ('Real', 'devices tested before every release'), ('Your', 'developer accounts on both stores')],
 dh='What building a mobile app involves',
 detail=[
  ('Who it is for', 'Companies building a customer app (accounts, ordering, notifications), a field or staff app that must work offline, or a mobile companion to an existing platform.'),
  ('Cross-platform or native', 'We usually build with React Native and TypeScript, which shares one codebase across iOS and Android and the language of your web stack. Fully native apps make sense for heavy graphics or deep hardware use; we will recommend them when that applies.'),
  ('App store realities', 'Apple and Google review every release, have their own rules on payments and privacy, and require privacy labels. Reviews can take days, so release plans allow for it.'),
  ('What to consider first', 'An app needs a backend and ongoing updates for new operating system versions. If a mobile-friendly website would do the job, it is cheaper, and we will tell you.'),
  ('Cost and timeline', 'Fixed price for the first release after a scoping call, including store submission.')],
 faq=[('What does the mobile development service include?', 'Planning, the iOS and Android app from one codebase, backend and push notifications, real-device testing and store submission.'),
      ('Do you build native or cross-platform apps?', 'Usually cross-platform with React Native. We recommend fully native when performance or hardware access demands it.'),
      ('Can the app work offline?', 'Yes. We store what the user needs on the device and sync when the connection returns, with clear rules for conflicts.'),
      ('Who publishes the app?', 'You do, under your own developer accounts. We handle the submission work.')],
 ask='Tell us who will use the app, what they need to do and whether a web version exists today.',
 close='Decide whether you need an app or a better mobile site.')

C['ui-ux-design'] = dict(
 get=[('Research findings', 'Interviews, analytics review and task analysis, summarised as the problems worth solving.'),
      ('Flows and wireframes', 'User journeys and screen structure, tested before visual design starts.'),
      ('Interface design', 'High-fidelity screens and states in your brand, including errors, empty states and loading.'),
      ('A tested prototype', 'A clickable prototype tested with real users, with the changes the tests led to.')],
 fits='UI/UX design is worth it when people struggle to use your product or drop out before finishing a task.',
 stats=[('5', 'users per test round, following Nielsen Norman Group guidance'), ('Every', 'state designed, not just the happy path'), ('Tested', 'with users before it is built')],
 dh='How the design work runs',
 detail=[
  ('Who it is for', 'Product teams with a web app, dashboard or SaaS product that people find confusing, and teams about to build something new who want to test it first.'),
  ('Research before screens', 'We talk to users, look at analytics and watch people attempt real tasks. Small rounds of testing with around five people often reveal the biggest problems, which is cheaper than finding them after launch.'),
  ('Accessibility', 'Designs meet WCAG 2.2 AA for contrast, focus, target size and text alternatives, so they work for more people and avoid rework later.'),
  ('What you need to provide', 'Access to a few users or customers, any analytics you have, and a product owner who can make decisions quickly.'),
  ('Cost and timeline', 'Fixed price per scope after a short discovery call. Research-heavy projects take longer than visual refreshes.')],
 faq=[('What does the UI/UX design service include?', 'User research, flows and wireframes, interface design for every state, and a prototype tested with users.'),
      ('Do you test with real users?', 'Yes, ideally your own customers. If you cannot provide them, we recruit people who match your users.'),
      ('Can you also build what you design?', 'Yes. Design and development sit in one team, so the build follows the tested design closely.'),
      ('What tools do you design in?', 'Figma, shared with your team throughout.')],
 ask='Tell us what product needs work, where users get stuck and what you know from data so far.',
 close='Watch five users try your product. Then decide.')

C['product-design'] = dict(
 get=[('Problem framing', 'Who the product is for, what job it does for them and what success looks like.'),
      ('Concepts', 'Two or three directions explored quickly and narrowed with you and with users.'),
      ('End-to-end flows', 'Every journey mapped from first visit to repeat use, including edge cases.'),
      ('Build-ready design', 'Detailed screens, states and specifications your engineers can build from.')],
 fits='Product design covers the whole product, from deciding what to build to the screens that ship.',
 stats=[('2–3', 'concept directions before choosing one'), ('Tested', 'with users before engineering starts'), ('1', 'product owner deciding with us')],
 dh='What product design involves',
 detail=[
  ('Who it is for', 'Founders shaping a new product, teams adding a significant feature, and products adding AI that users need to understand and trust.'),
  ('Designing AI features', 'AI output can be wrong, so interfaces need to show where answers come from, let people correct them and make clear what the system did on their behalf. We design those moments explicitly.'),
  ('How it differs from UI/UX design', 'Product design starts earlier: it questions what should be built and in what order. <a class="linku" href="service-ui-ux-design.html">UI/UX design</a> focuses on making a defined product easy to use.'),
  ('Cost and timeline', 'Fixed price per phase, starting with problem framing and concepts, so you can stop or change course after each one.')],
 faq=[('What does the product design service include?', 'Problem framing, concept directions, end-to-end flows, user testing and build-ready designs.'),
      ('Can you help decide what to build first?', 'Yes. That is the first phase: we agree the problem, the users and the smallest version worth building.'),
      ('Do you design AI features?', 'Yes, including how the product shows sources, handles uncertain answers and lets people correct the AI.'),
      ('Can we stop after concepts?', 'Yes. Each phase is priced separately, and you keep everything produced.')],
 ask='Tell us what you want to build, for whom, and what you already know about their needs.',
 close='Frame the problem before you design the product.')

C['website-design'] = dict(
 get=[('Message and structure', 'What each page must say, in what order, for which visitor, agreed before design.'),
      ('Wireframes', 'Layouts for every template, reviewed with the real copy rather than placeholder text.'),
      ('Visual design', 'Typography, colour, imagery and motion in your brand, for desktop and mobile.'),
      ('Developer handover', 'A component set and specifications ready for build, by us or your developers.')],
 fits='Website design fits companies whose site no longer explains what they do or looks out of step with the business.',
 stats=[('Real', 'copy in wireframes, not placeholder text'), ('Every', 'template designed for mobile and desktop'), ('1', 'component set handed to developers')],
 dh='What a website design project involves',
 detail=[
  ('Who it is for', 'B2B and technology companies that need a site which explains the offer quickly, supports sales conversations and can grow without a redesign each year.'),
  ('Content first', 'Most websites fail on message, not looks. We start from what your buyers need to know and write or edit the key pages with you before visual design.'),
  ('Accessible and fast by design', 'Contrast, type size, focus states and motion settings are part of the design, and we keep heavy effects to places where they help. Build is covered by <a class="linku" href="service-web-development.html">web development</a>.'),
  ('Cost and timeline', 'Fixed price based on the number of templates and how much copy is needed, agreed after a scoping call.')],
 faq=[('What does the website design service include?', 'Message and page structure, wireframes with real copy, visual design for every template and a developer-ready handover.'),
      ('Do you write the copy?', 'We write or edit the key pages with you. You provide the facts about your business; we shape how they read.'),
      ('Can our own developers build it?', 'Yes. The handover includes components and specifications for any team.'),
      ('Will the new design work on mobile?', 'Every template is designed for mobile and desktop, and tested on both.')],
 ask='Share your current site, who it is for and what it needs to do better.',
 close='Fix the message first. The design follows it.')

C['mobile-app-design'] = dict(
 get=[('User research', 'Who uses the app, where, how often and with what in their hands.'),
      ('Core flows', 'The main journeys designed for one-handed use and short sessions.'),
      ('Interface for iOS and Android', 'Screens that respect each platform\'s conventions while looking like your brand.'),
      ('A prototype on a phone', 'A clickable prototype tested on real devices, plus a developer-ready handover.')],
 fits='Mobile app design fits new apps, redesigns of apps users find awkward, and ideas you want to test before building.',
 stats=[('Real', 'phones used for every prototype test'), ('2', 'platforms with their own conventions respected'), ('1', 'design language across iOS and Android')],
 dh='What designing a mobile app involves',
 detail=[
  ('Who it is for', 'Teams planning a customer or staff app, and teams whose existing app has poor reviews or low repeat use.'),
  ('Platform conventions', 'iOS and Android users expect different navigation, gestures and controls. We follow Apple\'s Human Interface Guidelines and Google\'s Material Design where it matters and keep your brand consistent.'),
  ('Designing for real conditions', 'Small screens, one hand, poor signal and interruptions. We design offline states, loading and errors, and check text size and contrast for accessibility.'),
  ('Cost and timeline', 'Fixed price per scope after a discovery call. Building the app is covered by <a class="linku" href="service-mobile-development.html">mobile development</a>.')],
 faq=[('What does the mobile app design service include?', 'User research, core flows, interface design for iOS and Android, a prototype tested on real phones and a developer handover.'),
      ('Do iOS and Android get different designs?', 'The same design language, adapted where each platform\'s conventions differ, such as navigation and system controls.'),
      ('Can we test the idea before building?', 'Yes. A clickable prototype on a phone is the cheapest way to learn whether people understand and want it.'),
      ('Can you redesign an existing app?', 'Yes. We start with reviews, analytics and user sessions to find what to fix.')],
 ask='Tell us who the app is for, what they need to do in it and whether it exists today.',
 close='Put a prototype in someone\'s hand before you build.')

C['branding'] = dict(
 get=[('Positioning', 'Who you serve, what you offer that others do not, and the personality that should come through.'),
      ('Verbal identity', 'Name review if needed, tagline, tone of voice and key messages.'),
      ('Visual identity', 'Logo, typography, colour, imagery and graphic elements.'),
      ('Guidelines and templates', 'A brand book and templates for the documents you use most.')],
 fits='Branding helps new companies start consistent and established ones close the gap between who they are and how they look.',
 stats=[('1', 'positioning agreed before any visual work'), ('Voice', 'and visuals delivered together'), ('Ready', 'templates for the documents you use most')],
 dh='What a branding project involves',
 detail=[
  ('Who it is for', 'New companies that need an identity from day one, companies repositioning, and businesses launching a product brand that must sit with the parent.'),
  ('Strategy before style', 'We interview founders, staff and a few customers, review competitors and agree a positioning statement before designing anything. Visual choices are then checked against it.'),
  ('Checking the name and mark', 'We do a basic search for conflicting names and marks, but trademark clearance needs a specialist. We recommend you register the final mark in the countries you trade in.'),
  ('Cost and timeline', 'Fixed price per scope: strategy only, identity only, or both, agreed after a discovery call.')],
 faq=[('What does the branding service include?', 'Positioning, tone of voice and messaging, visual identity, guidelines and templates.'),
      ('Do you check trademarks?', 'We run basic searches for obvious conflicts. Formal clearance and registration should be done by a trademark attorney.'),
      ('Can you refresh our brand without starting again?', 'Yes. We keep what people recognise and fix what no longer fits.'),
      ('What files do we get?', 'Logo files in every format you need, fonts and colour values, guidelines and editable templates.')],
 ask='Tell us what is changing in your business and why the current brand no longer fits.',
 close='Agree who you are before deciding how you look.')

C['logo-design'] = dict(
 get=[('A design brief', 'What the mark must say, where it will appear and the sizes it must work at.'),
      ('Concepts', 'A range of sketched and digital directions, narrowed with you to one.'),
      ('Refined mark', 'Geometry, spacing and legibility tuned from app icon to signage, in colour and one colour.'),
      ('File set and usage rules', 'Every format you need, with lockups, clear space and minimum sizes.')],
 fits='A new logo makes sense for a new venture, a name change or a mark that no longer reproduces well.',
 stats=[('16 px', 'smallest size the mark is tested at'), ('1-colour', 'version included for every use'), ('Every', 'file format you will need')],
 dh='What goes into a logo that lasts',
 detail=[
  ('Who it is for', 'New companies and products, and businesses whose mark is hard to read small, on dark backgrounds or in one colour.'),
  ('Tested at real sizes', 'A logo has to work as a browser icon, in an email signature and on a building. We test every concept at those sizes before refining.'),
  ('2D and 3D versions', 'If you need the mark animated or rendered in 3D for product or web use, we design those versions from the same geometry. See <a class="linku" href="service-motion-design.html">motion design</a>.'),
  ('Trademark note', 'We check for obvious conflicts, but registering the mark should be done with a trademark attorney.'),
  ('Cost and timeline', 'Fixed price after a short brief. A logo on its own is smaller than a full <a class="linku" href="service-branding.html">brand identity</a> project.')],
 faq=[('What does the logo design service include?', 'A brief, concept directions, one refined mark, colour and one-colour versions, lockups, usage rules and a complete file set.'),
      ('How many concepts will we see?', 'A range of early directions, then two or three developed ones, then one refined mark.'),
      ('Do we own the logo?', 'Yes. Full rights transfer to you on final payment.'),
      ('Can you also animate it?', 'Yes, as part of motion design, using the same geometry.')],
 ask='Tell us the name, what the business does and where the logo will be used most.',
 close='Start with a brief that says where the mark must work.')

C['motion-design'] = dict(
 get=[('Motion principles', 'How things move in your brand: speed, easing and when motion is used at all.'),
      ('Storyboards', 'Key frames agreed before any animation is produced.'),
      ('Animation', 'Interface transitions, logo animation, explainers or scroll moments, as scoped.'),
      ('Optimised files', 'Lightweight formats for web and apps, with reduced-motion alternatives.')],
 fits='Motion helps where it explains a change, guides attention or makes a brand recognisable, and hurts where it only decorates.',
 stats=[('Every', 'animation with a reduced-motion alternative'), ('1', 'storyboard agreed before production'), ('Light', 'formats checked for page weight')],
 dh='What motion design involves',
 detail=[
  ('Who it is for', 'Product teams adding interface animation, brands that need a logo animation or motion language, and companies explaining a complex product in a short film.'),
  ('Motion with a job', 'Each animation should show where something came from, confirm an action or direct attention. We remove motion that does none of these.'),
  ('Performance and accessibility', 'Animations respect the operating system\'s reduced-motion setting, avoid flashing, and are exported in formats such as Lottie, video or CSS that do not slow pages.'),
  ('Cost and timeline', 'Fixed price per piece or per motion system, agreed after a brief.')],
 faq=[('What does the motion design service include?', 'Motion principles, storyboards, the animations themselves and optimised files for web and apps.'),
      ('Will animation slow down our site?', 'It should not. We choose lightweight formats and test page weight before handover.'),
      ('What about people who are sensitive to motion?', 'Every animation honours the reduced-motion setting and avoids flashing content.'),
      ('Can you make an explainer video?', 'Yes, from script and storyboard to final animation.')],
 ask='Tell us where motion would appear and what it should help people understand.',
 close='Give every animation a job, or remove it.')

C['design-systems'] = dict(
 get=[('Interface audit', 'An inventory of the colours, type, components and patterns your products use today.'),
      ('Tokens', 'Named values for colour, type, spacing and motion, shared by design and code.'),
      ('Components', 'Accessible, documented building blocks in Figma and in code.'),
      ('Governance', 'How new components are proposed, reviewed and released, so the system does not drift.')],
 fits='A design system pays off when several people or products build interfaces and consistency keeps slipping.',
 stats=[('1', 'source of truth for design and code'), ('WCAG 2.2 AA', 'checked on every component'), ('Every', 'component documented with usage rules')],
 dh='What building a design system involves',
 detail=[
  ('Who it is for', 'Companies with more than one product or a growing team, where screens look slightly different everywhere and engineers rebuild the same components.'),
  ('Design and code together', 'A system only in Figma drifts from what ships. We build the components in code too (usually React with your styling approach) and publish them as a package your teams install.'),
  ('Start small', 'Begin with tokens and the twenty or so components used most, then grow. A large system nobody adopts is worse than a small one everyone uses.'),
  ('Cost and timeline', 'Fixed price per phase: audit and tokens, core components, then documentation and governance.')],
 faq=[('What does the design systems service include?', 'An interface audit, design tokens, accessible components in Figma and code, documentation and a governance process.'),
      ('Do you build the components in code?', 'Yes, usually in React, published as a package your teams can install.'),
      ('Can it support more than one brand?', 'Yes. Tokens make it possible to theme the same components for different brands or products.'),
      ('How do we keep it up to date?', 'With an agreed process for proposing and releasing changes, and an owner on your side.')],
 ask='Tell us how many products and designers you have and where inconsistency hurts most.',
 close='Audit what you have before adding anything new.')

C['seo'] = dict(
 get=[('Technical audit', 'Crawling, indexing, speed and structured data checked, with fixes ranked by impact.'),
      ('Search and content plan', 'The questions your buyers search for, mapped to pages you have or need.'),
      ('Content and fixes', 'Pages written or improved and technical fixes shipped, reviewed by you before publishing.'),
      ('Reporting', 'Search Console and analytics reports on visibility, traffic and enquiries, monthly.')],
 fits='SEO is worth investing in when buyers search for what you sell and your pages do not answer them well.',
 stats=[('Search Console', 'and analytics as the source of every report'), ('You', 'approve every page before it goes live'), ('No', 'paid links or ranking guarantees')],
 dh='What SEO work involves',
 detail=[
  ('Who it is for', 'B2B and technology companies whose buyers research online before contacting a supplier.'),
  ('How we approach it', 'We follow Google\'s published guidance: fix what stops pages being crawled and understood, then publish content that genuinely answers buyers\' questions better than what already ranks. Links are earned through useful content and legitimate PR, never bought.'),
  ('AI search', 'Clear answers, accurate structured data and consistent company information also help assistants such as ChatGPT and Google\'s AI features describe you correctly. No one can guarantee inclusion.'),
  ('What to consider first', 'SEO takes months, and nobody can guarantee rankings. If you need leads this quarter, paid search or outbound may be better while SEO builds.'),
  ('Cost and timeline', 'A fixed-price audit first, then a monthly scope agreed against the plan.')],
 faq=[('What does the SEO service include?', 'A technical audit, a search and content plan, content and technical fixes, and monthly reporting from Search Console and analytics.'),
      ('Do you guarantee rankings?', 'No. Google does not allow anyone to guarantee rankings, and anyone who promises them should be avoided.'),
      ('How long does SEO take?', 'Technical fixes can show within weeks; content usually takes months to rank. We report progress monthly.'),
      ('Do you buy links?', 'No. Buying links breaks Google\'s spam policies and can harm your site.')],
 ask='Tell us which searches matter to your business and what you see in Search Console today.',
 close='Start with an audit of what stops your pages being found.')

C['conversion-optimization'] = dict(
 get=[('Funnel measurement', 'Analytics checked and fixed so every step from visit to enquiry is counted correctly.'),
      ('Research', 'Session recordings, form analytics and user interviews showing where and why people leave.'),
      ('Test plan', 'Changes ranked by expected impact and effort, each with a hypothesis.'),
      ('Experiments and learnings', 'Changes shipped and tested to a clear result, with every learning recorded.')],
 fits='Conversion work helps when you already have traffic but too few visitors become leads or customers.',
 stats=[('1', 'hypothesis behind every test'), ('Every', 'result recorded, including losers'), ('Fixed', 'stopping rules agreed before a test starts')],
 dh='What conversion optimisation involves',
 detail=[
  ('Who it is for', 'Sites and products with steady traffic where sign-up, enquiry or checkout rates are lower than they should be.'),
  ('Research first', 'Most gains come from fixing what research shows is broken: unclear pricing, long forms, missing answers, slow pages. We find those before testing button colours.'),
  ('When A/B testing works', 'A/B tests need enough traffic to reach a reliable result. With low traffic we make research-backed changes and measure before and after instead, and say which method we used.'),
  ('Cost and timeline', 'A fixed-price research phase, then a monthly testing scope.')],
 faq=[('What does the conversion optimization service include?', 'Analytics checks, research into where people drop off, a ranked test plan, experiments and a record of what was learned.'),
      ('Do we need a lot of traffic?', 'For A/B tests, yes. With less traffic we use research-backed changes and before-and-after measurement.'),
      ('How quickly will we see results?', 'Some fixes show within weeks. Tests run until they reach a reliable result, not until a date.'),
      ('Which tools do you use?', 'Your analytics plus a testing and session-recording tool chosen for your site and privacy rules.')],
 ask='Tell us which page or step loses the most people and how much traffic it gets.',
 close='Find out where people leave before changing anything.')

C['analytics'] = dict(
 get=[('Decision list', 'The questions your teams need answered and the numbers that answer them.'),
      ('Tracking plan', 'Events and properties defined, implemented and tested, with consent handled.'),
      ('Data model', 'Data from your tools combined and cleaned in one place, usually a warehouse.'),
      ('Dashboards', 'Views for each team, with definitions written down so everyone reads them the same way.')],
 fits='Analytics work is worth it when teams argue about numbers or make decisions without them.',
 stats=[('1', 'written definition per metric'), ('Consent', 'respected in every tracking setup'), ('Your', 'accounts hold the data and dashboards')],
 dh='What an analytics project involves',
 detail=[
  ('Who it is for', 'Marketing teams that cannot say which channels produce pipeline, product teams that do not know how features are used, and operations leaders who rebuild reports by hand.'),
  ('Technology', 'Google Analytics 4 or a product analytics tool for behaviour, a warehouse such as BigQuery or Postgres to combine sources, and a dashboard tool your team already likes. We choose based on your data volume and budget.'),
  ('Privacy', 'Tracking follows consent rules in each market you serve, including consent before analytics cookies in the UK and EU.'),
  ('Asking questions in plain English', 'AI tools can answer questions over a well-modelled warehouse. They give wrong answers on messy data, so modelling comes first.'),
  ('Cost and timeline', 'A fixed-price tracking plan and setup, then optional monthly support. The <a class="linku" href="workflow-automation-roi.html">ROI guide</a> shows how we measure automation value.')],
 faq=[('What does the analytics service include?', 'Defining the questions and metrics, a tracking plan, data modelling, dashboards and documentation.'),
      ('Do you work with GA4?', 'Yes, alongside product analytics tools and data warehouses when you need more than web analytics.'),
      ('How do you handle consent?', 'Tracking respects consent choices and the rules in each market, with analytics off until accepted where the law requires.'),
      ('Can we ask questions of our data with AI?', 'Yes, once the data is modelled cleanly. On messy data, AI answers are unreliable.')],
 ask='Tell us which decisions you are making without good numbers today.',
 close='Write down the questions before choosing the tools.')

C['marketing-automation'] = dict(
 get=[('Lifecycle map', 'The stages from first contact to loyal customer and what each person needs at each stage.'),
      ('Connected data', 'CRM, product and billing data joined so messages respond to what people actually do.'),
      ('Journeys', 'Nurture, onboarding and retention emails with triggers, branches and content.'),
      ('Deliverability and review', 'Domain authentication, warm-up, testing and a monthly review of results.')],
 fits='Marketing automation helps when leads and customers need regular, relevant follow-up that your team cannot send by hand.',
 stats=[('Consent', 'and unsubscribe handled in every journey'), ('SPF, DKIM, DMARC', 'set up before sending'), ('Monthly', 'review of journey results')],
 dh='What marketing automation involves',
 detail=[
  ('Who it is for', 'B2B companies with long sales cycles, SaaS products that need onboarding and retention emails, and teams whose follow-up depends on someone remembering.'),
  ('Technology', 'Your existing CRM or marketing platform where possible (for example HubSpot, Customer.io or similar), connected to product and billing data.'),
  ('Rules to plan for', 'Marketing email needs consent or a lawful basis, clear identification and a working unsubscribe, under CAN-SPAM, UK GDPR and PECR, CASL, the Spam Act and Middle East data-protection laws such as the UAE and Saudi PDPLs, depending on who you email.'),
  ('What to consider first', 'Automated email to a stale list damages deliverability. Clean the list and authenticate your domain before launching journeys. Related: <a class="linku" href="crm-automation-with-ai.html">CRM automation with AI</a>.'),
  ('Cost and timeline', 'A fixed-price setup of the first journeys, then optional monthly optimisation.')],
 faq=[('What does the marketing automation service include?', 'A lifecycle map, connected data, nurture, onboarding and retention journeys, deliverability setup and monthly reviews.'),
      ('Which platform do you use?', 'Usually the one you already have. We recommend a change only if it cannot do what the journeys need.'),
      ('Will this get our emails marked as spam?', 'Not if it is set up properly: authenticated domain, clean list, gradual volume and relevant content.'),
      ('Do we need consent to email leads?', 'It depends on the country and relationship. We build consent and unsubscribe handling in and recommend you confirm your obligations.')],
 ask='Tell us how leads and customers hear from you today and which platform you use.',
 close='Map your customer lifecycle before writing a single email.')
