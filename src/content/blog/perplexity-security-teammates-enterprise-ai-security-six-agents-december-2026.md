---
title: "Perplexity Launches Six Security Teammates: What Changes When AI Joins the Cybersecurity Team"
date: 2026-12-09T07:50:00+05:30
description: "Perplexity is making six specialist Security Teammates available to enterprise security teams. Here is what they do, how approvals work and what IT leaders should check."
categories: ["Artificial Intelligence","Cybersecurity","Enterprise AI"]
tags: ["Perplexity","Security Teammates","AI Agents","Cybersecurity","Enterprise AI","Security Operations","Agent Governance"]
tldr: "Perplexity announced Security Teammates on December 8, 2026, making six specialist agent roles and security plugins available to enterprise security teams. The roles cover security alert triage, bug bounty triage, dependency security, cloud security, compliance and customer security questionnaires. Perplexity says tasks run in isolated sandboxes, findings link to source evidence and administrators control connected tools and permissions. Consequential actions require team-member approval. These are company-reported product and security claims."
sources:
  - title: "Always-on defense with Perplexity Teammates"
    url: "https://www.perplexity.ai/nb/hub/blog/always-on-defense-with-perplexity-teammates"
    publisher: "Perplexity"
    reviewed: "2026-12-09"
  - title: "Perplexity blog: security and agent updates"
    url: "https://www.perplexity.ai/en-GB/hub/blog"
    publisher: "Perplexity"
    reviewed: "2026-12-09"
image: "/images/perplexity-security-teammates/six-agent-roles.svg"
draft: true
playbook: false
---

Security teams work across a crowded collection of tools. Alerts arrive from monitoring systems, vulnerabilities appear in repositories, cloud configurations drift and customer questionnaires pile up before a sales deadline. Much of the work involves collecting evidence, joining information and preparing a decision.

Perplexity is now trying to put AI agents directly into that workflow. On December 8, 2026, the company announced six specialist Security Teammates and security plugins for enterprise customers.

This is a product availability announcement, distinct from Perplexity's earlier account of how its own security team uses agents internally.

## Six specialist roles

Perplexity describes six pre-built roles:

1. **Security Triage Analyst:** investigates alerts, gathers evidence, reconstructs incident timelines and drafts containment plans.
2. **Bug Bounty Triage Engineer:** checks incoming reports against programme scope and duplicates, maps valid findings to code and prepares handoffs.
3. **Dependency Security Engineer:** checks new CVEs against connected repositories and dependencies, identifies reachable flaws and prepares fixes.
4. **Cloud Security Engineer:** reviews connected cloud accounts, traces exposures and drafts policy or infrastructure changes.
5. **Compliance Engineer:** tracks failing controls, explains the gaps and assembles evidence for audits.
6. **Security Questionnaire Assistant:** drafts answers to customer security questionnaires from approved sources and cites the evidence behind each answer.

The value is not that these agents can write a security summary. It is that they are designed around repeatable jobs and can work with systems that security teams already use.

## How the approval model works

Perplexity says administrators decide which security platforms can be connected and what actions the agents may take. The agents investigate and prepare recommended fixes. A team member must approve consequential actions such as locking down a device, merging a code change, updating a policy or communicating externally.

The company also says each task runs inside an isolated sandbox, findings link to source evidence and multiple frontier models can work in parallel to cross-check results. These are vendor statements about the product's design, not an independent security certification of every customer deployment.

The approval model is important, but approval alone is not enough. The underlying permissions still need to be narrow. An agent should not receive broad access to production systems just because a human is expected to click an approval button.

## What security leaders should test first

A sensible deployment starts with read-only access to one approved connector. Ask the agent to investigate a small set of known alerts and compare its evidence with the work completed by analysts.

Measure:
- Whether the agent identifies the correct asset and affected service.
- Whether every claim links to usable evidence.
- How often analysts accept, edit or reject its recommendations.
- Whether it misses high-severity issues.
- How much time it saves after review and rework.
- Whether it attempts actions outside its authorised scope.

Do not begin with automatic containment or production changes. Start with investigation, then supervised recommendations, then narrowly scoped actions only after testing.

## The bigger shift in security operations

The security function is a useful test case for enterprise agents because it has clear workflows, large amounts of structured evidence and high consequences when something goes wrong.

The same pattern could spread to IT service management, compliance, cloud operations and software maintenance. An agent can collect information and prepare work while a human remains accountable for the decision.

For Indian banks, IT service providers, ecommerce companies and large enterprises, the practical question is whether the tool integrates with the existing security stack and whether the organisation can govern the access it grants.

## What to watch

Perplexity's announcement does not provide a universal performance benchmark, pricing comparison or independent measurement of analyst time saved. Those details will matter when enterprises evaluate the product.

The important signal is that AI agents are being packaged as specialist operational roles rather than general chat assistants. The next enterprise AI competition will be about integrations, permissions, evidence quality and measurable workflow outcomes.

A security teammate should make an analyst faster, not make the security boundary harder to understand.

![Editorial illustration](/images/perplexity-security-teammates/six-agent-roles.svg)
