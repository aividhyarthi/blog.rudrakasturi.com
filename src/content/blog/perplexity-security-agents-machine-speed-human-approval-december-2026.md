---
title: "Perplexity Says AI Agents Now Handle Much of Its Security Operations. Humans Still Approve the Critical Actions"
date: 2026-12-08T08:20:00+05:30
description: "Perplexity's December 7 engineering account describes agents triaging alerts, reviewing code and preparing security fixes, while people retain approval over consequential actions."
categories: ["AI", "Cybersecurity", "Enterprise AI"]
tags: ["Perplexity", "AI Agents", "Cybersecurity", "Agentic AI", "Enterprise Automation", "Human Approval"]
tldr: "In a December 7 post, Perplexity described using AI agents across security operations, including alert triage, pull-request reviews, bug-bounty validation, continuous penetration testing and preparation of fixes or containment steps. It says consequential actions still require human approval. The post is a company account of its own workflow, not an independent audit. Its useful lesson for enterprises is to automate investigation and preparation first, while keeping permissions, containment and production changes under explicit human control."
sources:
  - title: "How Perplexity defends at machine speed"
    url: "https://www.perplexity.ai/en-GB/hub/blog/how-perplexity-defends-at-machine-speed"
    publisher: "Perplexity"
    reviewed: "2026-12-08"
  - title: "How we engineer safer agents"
    url: "https://www.perplexity.ai/en-GB/hub/blog/how-we-engineer-safer-agents"
    publisher: "Perplexity"
    reviewed: "2026-12-08"
image: "/images/perplexity-security-agents/security-operations-loop.svg"
draft: true
playbook: false
---

Security teams are expected to investigate more alerts, review more code and respond to threats faster, often without a matching increase in headcount. Perplexity says it is using AI agents to take on a large share of this operational work inside its own security function.

In a post published on December 7, the company described agents helping with alert triage, pull-request security reviews, bug-bounty validation, continuous penetration testing, preparation of fixes and approved containment. It says the aim is to move routine investigation from a human-speed queue to a system that can work continuously.

The important part is not that an agent can write a security report. It is how the company describes the boundary between work an agent can prepare and actions that still need human approval.

## What Perplexity says its agents do

The company's account describes a workflow that covers several stages of security operations.

- **Alert triage:** collect context, group related signals and prepare an initial assessment.
- **Code review:** inspect pull requests for security issues and identify changes that need attention.
- **Bug bounty validation:** help reproduce and assess reported vulnerabilities.
- **Continuous testing:** run checks for weaknesses and prepare findings for engineers.
- **Fix preparation:** suggest code changes or containment steps for review.
- **Response support:** organise evidence and help the security team decide what to do next.

Perplexity says agents can prepare actions, but consequential steps remain subject to human approval. The post also describes a staged approach: begin with read-only triage, add supervised recommendations, then consider limited autonomy only after the workflow has demonstrated reliability.

![A security operations loop where agents collect and analyse signals, prepare recommendations, and humans approve consequential changes](/images/perplexity-security-agents/security-operations-loop.svg)

## Why this is a more useful enterprise example than another chatbot demo

Most organisations do not need another chat window. They need work completed inside an existing process.

Security operations have a defined flow: an alert arrives, evidence is gathered, a risk is assessed, an owner is assigned, a response is chosen and the result is documented. An agent can help with many of the repetitive steps, provided it has access to the right evidence and is prevented from exceeding its authority.

The same pattern applies to finance operations, customer support, compliance checks, newsroom verification and IT service management. The agent is valuable when it can reduce the time between a signal and a well-prepared decision.

## The operating model: automate the investigation, control the authority

A practical enterprise design has four levels.

### Level 1: Read-only assistant

The agent can search logs, retrieve documents, summarise alerts and assemble evidence. It cannot modify systems, send external messages or change permissions.

This is the safest starting point because the agent can make mistakes without directly changing production systems.

### Level 2: Supervised recommendation

The agent can recommend a response, draft a patch or prepare a customer notification. A named employee reviews the recommendation and decides whether to proceed.

### Level 3: Limited, reversible action

After testing, the agent may perform tightly scoped tasks such as opening a ticket, adding a label or isolating a non-critical test environment. The action should be logged and reversible.

### Level 4: Bounded autonomy

Only low-risk, well-tested tasks should move into automatic execution. The system needs strict permissions, time limits, monitoring, a clear rollback path and an emergency stop.

A human approval button is not enough if the agent already has broad access. The permission model must enforce the boundary even when the model makes a bad recommendation.

## A practical agent security scorecard

Before giving an agent access to operational systems, score it against these controls.

| Control | Test question | Minimum evidence |
|---|---|---|
| Identity | Can every agent action be traced to an agent and accountable owner? | Unique identity and audit log |
| Least privilege | Does the agent have only the access needed for its task? | Role and permission review |
| Approval | Which actions require a human decision? | Written approval matrix |
| Isolation | Can one task access another user's data or secrets? | Sandbox and access tests |
| Monitoring | Can unusual behaviour be detected quickly? | Independent logs and alerts |
| Reversibility | Can an action be undone safely? | Tested rollback procedure |
| Evaluation | Has the workflow been tested against known failures? | Repeatable test set and incident review |

## Measure business value without hiding risk

Security leaders should not measure success only by the number of alerts processed. A system that closes alerts quickly but misses serious incidents is not an improvement.

Track:

- Mean time to triage, measured from alert creation to a reviewed assessment.
- Mean time to contain, separated by severity and action type.
- Percentage of agent recommendations accepted, changed or rejected by humans.
- False-positive and false-negative rates on a labelled test set.
- Number of unauthorised or out-of-scope actions, with a target of zero.
- Analyst hours saved after review and rework are included.
- Incidents caused or worsened by automation.

Perplexity has published its own description of the workflow. The figures and claims in that account should be treated as company-reported until independently validated.

## What Indian enterprises can learn

Indian banks, fintech companies, ecommerce platforms, telecom operators and large IT service providers have complex, high-volume security operations. The opportunity is not to hand an AI agent the keys to production. It is to give it a narrow job, reliable evidence and a controlled route to a human decision.

A bank could begin with read-only investigation of suspicious login alerts. A retailer could use an agent to group vulnerability findings across applications. An IT services company could let agents prepare patch recommendations across client environments while keeping client-specific access isolated.

The first pilot should run in shadow mode. Let the agent make recommendations without executing them. Compare its output with the security team's decisions for several weeks. Only expand its authority when the evidence supports it.

## The lesson: speed needs a boundary

Perplexity's example reflects a broader shift in enterprise AI. Agents are moving from answering questions to participating in operational systems. That can reduce repetitive work, but it also means mistakes can travel faster and affect more systems.

The strongest design is not maximum autonomy. It is the right level of autonomy for each task, with permissions enforced outside the model, independent monitoring and a human who remains accountable for consequential decisions.
