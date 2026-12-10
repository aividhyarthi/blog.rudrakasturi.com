---
title: "The Enterprise AI Agent Stack: What Anthropic, Google, Cursor and Red Hat Each Just Shipped"
date: 2026-12-10T15:00:00+05:30
description: "Four separate vendor announcements in the same two weeks turn out to be four layers of one stack: knowledge sharing, task coordination, team workflow and governance. A detailed walk-through of what each one actually does, and a buyer's framework for deciding what to adopt first."
tag: "Enterprise AI"
tldr: "Between December 7 and December 9, 2026, Anthropic, Google, Cursor and Red Hat each shipped an enterprise AI agent feature. Read separately, they look like four unrelated product launches. Read together, they describe one stack: a knowledge layer for reusing AI work (Claude Explore), a coordination layer for multi-step tasks (Gemini agent and minis), a teamwork layer for shared agent access (Cursor Cloud Agents), and a control layer for governing all of it (Red Hat AI 3.6). This explainer goes through the actual mechanics of each announcement, not just the headline, and gives enterprise buyers a four-question framework for deciding which layer their organisation is missing."
categories: ["Enterprise AI", "AI Agents", "AI Strategy"]
tags: ["Claude Explore", "Gemini Agent", "Cursor Cloud Agents", "Red Hat AI", "Agentic AI", "Enterprise Software"]
image: "/images/enterprise-agent-stack/stack-comparison.svg"
draft: true
sources:
  - title: "Find and build on artifacts your coworkers share"
    url: "https://claude.com/resources/articles/explore-artifacts"
    publisher: "Anthropic"
    reviewed: "2026-12-10"
  - title: "Welcome to the agentic workspace: introducing the Gemini agent and minis in Google Workspace"
    url: "https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace"
    publisher: "Google Workspace"
    reviewed: "2026-12-10"
  - title: "Multiplayer Agents Everywhere you Work"
    url: "https://cursor.com/changelog/multiplayer-slack"
    publisher: "Cursor"
    reviewed: "2026-12-08"
  - title: "Red Hat AI 3.6 brings autonomous agents under enterprise control"
    url: "https://www.redhat.com/en/about/press-releases/red-hat-brings-autonomous-ai-agents-under-enterprise-control-red-hat-ai-36"
    publisher: "Red Hat"
    reviewed: "2026-12-09"
---

Between December 7 and December 9, 2026, four very different companies each announced an enterprise AI agent feature within 48 hours of each other. Taken one at a time, they read like unrelated product news: a Claude feature, a Workspace feature, a coding-tool changelog entry, an infrastructure release. Taken together, and read past the headlines into what each one actually does, a pattern shows up. Each company shipped a different layer of the same stack — and the layer it chose says something about what that company thinks enterprises are still missing.

![Four vendors, four layers of the same agent stack, from knowledge sharing through coordination and teamwork to governance](/images/enterprise-agent-stack/stack-comparison.svg)

## The knowledge layer: Claude Explore

Anthropic's problem statement, announced December 9, is almost mundane: an employee spends an afternoon building a useful pricing calculator with AI. Another team builds a near-identical campaign dashboard three weeks later. A third builds a shift planner. None of them know the others exist, so the same afternoon of work gets repeated three times across the organisation.

[Claude Explore](/anthropic-claude-explore-shared-artifacts-enterprise-december-2026/) is Anthropic's answer: a beta page where Team and Enterprise users can browse artifacts — dashboards, calculators, trackers, planners — that colleagues have built and chosen to share to an organisation-level collection. A colleague shares an artifact and opts in to showing it on the org's Explore page; anyone eligible can open it, use it, or ask Claude to create their own adapted version — for example, copying a marketing team's campaign budget calculator and changing the assumptions for a different brand or region. Team plans get this on by default; Enterprise admins have to turn it on. There's also a public Explore collection, though it's restricted in some regions including the EU and UK.

The part of this announcement that matters more than the feature itself is Anthropic's own warning: a shared artifact is not vetted software just because it shows up in an internal library. Anthropic explicitly says it has not verified everything an artifact does, and a copied artifact can carry over files or saved data the new user technically shouldn't see. The underlying post proposes a five-step review before anything gets promoted to "approved": identify who built and maintains it, check what data it reads or sends, test its calculations against known examples, confirm connected accounts have only the access they need, and decide whether it's fit for internal use versus anything customer-facing. A pretty-looking dashboard can still contain a broken formula; a helpful tracker can still leak information if its permissions are set loosely. For a mid-size organisation — say a 50-person agency with account managers each building their own reporting templates — the actual payoff isn't counting how many artifacts get uploaded. It's tracking reuse rate: how many teams use an *approved* artifact more than once, and how many duplicate tools get retired as a result.

## The coordination layer: Gemini agent and minis in Workspace

Google's December 9 announcement is a bigger leap than Anthropic's. For two years, workplace AI has mostly meant copilots: an employee asks an assistant to draft an email or summarise a document, then manually moves that output between applications themselves. Google's Gemini agent is explicitly built to remove that manual stitching. It can pull context from Gmail, Drive, Docs, Sheets, Slides and Chat directly, and — through integrations and the Model Context Protocol — coordinate work across external systems including Jira, Microsoft 365, Salesforce, ServiceNow and Slack.

[Google's own example](/google-gemini-agent-minis-agentic-workspace-business-december-2026/) is concrete: a customer email arrives before a sales review. A basic assistant can draft a reply if someone hands it the email and background manually. The Gemini agent can instead find the relevant customer thread itself, pull the latest project timeline out of Drive, draft the response, assemble supporting material, and then wait for a human to approve before it actually sends anything. Google also says tasks can keep running in the cloud after someone closes their laptop — recurring or scheduled work doesn't need a human to manually restart it each time.

Alongside the agent, Google introduced **minis** — narrower, role-specific agents. **Personal minis** work for one individual using only data that person explicitly grants, acting as a focused specialist (a brand-voice assistant grounded only in approved style guides, for instance). **Team minis** are built for groups, and here the identity model is unusually specific: each team mini gets its own verified Workspace identity — its own email address, Drive storage, and calendar — and starts with zero access to private employee data. The team has to deliberately share each folder, conversation or space it needs. That default-to-nothing design is deliberate: an agent shouldn't automatically inherit every permission the employee who created it happens to hold.

Google's suggested pilot structure has five controls worth naming explicitly: one named, accountable owner per workflow; access limited to only the folders and systems the task needs; approval gates on anything external-facing, contractual, or financial; a full audit trail of what the agent touched and sent; and outcome measurement against the old manual process — specifically **cost per accepted outcome**, not number of tasks attempted. Ten AI-generated reports that each need substantial correction haven't delivered the value the raw task count implies.

## The teamwork layer: Cursor's Cloud Agents go multiplayer

Cursor's December 7 changelog solves a problem neither of the first two layers touches: what happens once more than one person needs to work with the *same* agent session, not their own separate copy of it?

Historically, an AI coding agent has behaved like a single developer's personal assistant — one person assigns a task, the agent edits code, that same person reviews it. [Cursor's update](/cursor-cloud-agents-multiplayer-teamwork-slack-github-december-2026/) makes Cloud Agents "multiplayer" across Slack, Microsoft Teams, Linear, GitHub and Jira. A teammate can mention @Build inside a shared channel, thread, epic or pull request and join an agent conversation already in progress — adding context, redirecting it, or answering a clarifying question the agent asks mid-task. Concretely, this means: a developer asks the agent to investigate a bug; a product manager adds acceptance criteria in the same thread without starting a separate session; a security engineer flags a risk the agent should account for — and the agent continues with all of that shared context rather than forcing each person to re-explain themselves in isolated chats.

The governance detail that makes this safe rather than reckless is the **service-account model**: a shared agent runs under a team-owned service account, not the personal credentials and private files of whoever happened to create it. But Cursor's own documentation is clear that "team-owned" doesn't automatically mean "safely scoped" — if that service account has broad repository or deployment permissions, team ownership alone doesn't fix that. The source article lays out three access questions that have to be audited separately: who can merely *see* the conversation (channel membership), who can *steer* the agent (authorised to redirect the task), and what the agent's service account can actually *do* (its real permissions). Cursor also recommends a concrete 30-day pilot structure for engineering teams: week one, pick a low-risk workflow like issue investigation rather than production deployment; week two, explicitly define who can create, steer, and approve; week three, run the pilot while measuring time-to-first-useful-result and review time; week four, compare against the old process and only expand if quality held and the audit trail is clean.

## The control layer underneath all three: Red Hat AI 3.6

Red Hat's December 8 release doesn't ship a new model at all — it ships the infrastructure question none of the first three fully answer on their own: when software can take real actions (call an API, open a ticket, change a config), how do you let it act without giving it uncontrolled access to the systems that actually run the business?

[Red Hat AI 3.6](/red-hat-ai-3-6-enterprise-agent-governance-openshell-december-2026/) addresses this with three specific capabilities. **OpenShell** provides isolated execution environments so an agent runs tasks without unrestricted access to the wider enterprise network. An expanded **AI Gateway** standardises and governs access to multiple model providers and the tools/external models agents are allowed to call. **Multi-cluster Models-as-a-Service** delivers inference across distributed infrastructure, managed as a governed service shared across teams. Red Hat's own framing names five functions a controlled agent platform needs to separate: traceable identity for every agent and workflow, bounded execution isolation, permission scoping per tool, model routing with usage policy, and full observability of actions, cost, and errors. The underlying point, stated almost bluntly in Red Hat's own materials: a prompt that says "do not touch production" is an instruction, not a control — the infrastructure has to enforce that boundary, not just ask the model to respect it.

## Why this matters as a stack, not four separate tools

No vendor is selling "the enterprise agent stack" as a single labelled product, and these four companies aren't coordinating with each other. But a buyer evaluating any one of these announcements is really answering a question that belongs to all four at once:

1. **Do we have a reuse problem?** — people rebuilding the same AI tool because nobody can find what already exists. (Knowledge layer — Claude Explore.)
2. **Do we have a manual-coordination problem?** — employees manually ferrying information between five applications that an agent with proper context access could do directly. (Coordination layer — Gemini agent and minis.)
3. **Do we have a single-user bottleneck problem?** — agent work trapped in one person's chat window when a whole team needs visibility and input. (Teamwork layer — Cursor Cloud Agents.)
4. **Do we have a governance and audit problem?** — no clear answer to who is allowed to let an agent do what, and no way to prove it after the fact. (Control layer — Red Hat AI 3.6.)

Most organisations carry some version of all four problems simultaneously, which is a plausible reason these four announcements landed within 48 hours of each other — the market is converging on the same stack from four different entry points rather than coordinating. For a buyer, the practical takeaway isn't "pick a vendor." It's identifying which of the four layers is currently the organisation's weakest link, and buying that layer first. A company that adopts a coordination-layer agent without a control layer underneath it is the one that ends up in next year's "the agent did something it shouldn't have" headline. A company that builds governance first but never gives employees a real reason to use agents just has expensive, well-governed infrastructure sitting idle.

This is also exactly why [RBI's warning to Indian banks](/rbi-agentic-ai-banking-supervision-customer-permissions-december-2026/) — that banking supervision has to adapt as AI moves "from advising customers to taking action" — lands at precisely this moment. Regulators are starting to ask the control-layer question in a regulated sector before most enterprises elsewhere have even finished rolling out the coordination layer. The order these four companies shipped in (knowledge, coordination, teamwork, control) is roughly the order most organisations will discover they need them — but regulators in sectors like banking are going to demand the control layer be in place first, not last.
