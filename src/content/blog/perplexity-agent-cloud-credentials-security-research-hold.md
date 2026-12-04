---
title: "Perplexity Says It Blocked an Autonomous AI Agent Attack on Its Cloud Infrastructure"
date: 2026-12-04T16:00:00+05:30
description: "Perplexity says an autonomous AI-driven campaign probed its systems for cloud credentials but was blocked. Its investigation also uncovered evidence of intrusions targeting two other companies."
categories: ["AI", "Cybersecurity", "LLMs"]
tags: ["Perplexity", "AI agents", "cloud security", "credentials", "cybersecurity"]
tldr: "Perplexity says an autonomous AI-driven attacker probed its infrastructure in late October and early November, attempting to obtain cloud credentials. The company says its controls blocked access to its internal services, customer data and platform secrets. Its investigation also uncovered evidence of separate intrusions at two unnamed companies."
sources:
  - title: "How Perplexity defended against an autonomous AI attacker"
    url: "https://www.perplexity.ai/en-GB/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker"
    publisher: "Perplexity"
    reviewed: "2026-12-04"
  - title: "Autonomous AI attack targeted Perplexity to steal cloud credentials"
    url: "https://www.bleepingcomputer.com/news/security/autonomous-ai-attack-targeted-perplexity-to-steal-cloud-credentials/"
    publisher: "BleepingComputer"
    reviewed: "2026-12-04"
draft: false
playbook: false
---

Perplexity says it blocked an autonomous AI-driven campaign that attempted to access cloud credentials and internal services. In a report published on December 2, the company described an attacker using an AI agent to probe its infrastructure, adapt its approach and search for credentials that could provide access to advanced AI models through Amazon Bedrock.

Perplexity says its security controls prevented the attacker from accessing internal services, private customer data or platform secrets. The company also says its investigation uncovered evidence of separate intrusions targeting two other unnamed organisations. Those claims about the other organisations are based partly on material recovered from the attacker's infrastructure and should be treated with that qualification.

## What happened

According to Perplexity, the activity began in late October and continued into early November 2026. Its systems detected probing on November 2, after an attacker used disposable accounts and proxy services to test application endpoints.

The company says the activity included attempts to exploit server-side request forgery, or SSRF. This is a type of vulnerability in which an attacker tries to make a server send requests to systems or addresses that should not be reachable from the public internet.

The attacker also attempted to inspect cloud storage, discover API endpoints and find credentials. Perplexity says its controls blocked those attempts from reaching protected internal services.

BleepingComputer reviewed the company's account and reported that the campaign generated a large volume of requests in a short period. Perplexity says its investigation identified an exposed server containing workspaces and scripts associated with attacks on other organisations.

## Why AI agents change the security problem

A traditional automated script usually follows a fixed sequence of instructions. An AI agent can be given a goal and use tools to decide what to try next. It may change its approach when a request fails, create additional tasks and continue operating with less direct supervision.

That does not make the agent independently intelligent in every sense, nor does it remove the human operator behind an attack. It does mean that defenders may face faster and more adaptive probing.

The same capabilities can be used defensively. Security teams can deploy authorised agents to inspect their own systems for exposed credentials, misconfigured services and weak access controls. The difference is authorisation, scope and oversight.

## What businesses should learn

The incident is a reminder that AI agents need the same basic security controls as other software, with particular attention to the credentials and permissions they receive.

Organisations should use least-privilege access, meaning an agent receives only the permissions needed for its assigned task. Credentials should be short-lived where possible, sensitive actions should require approval, and activity should be logged so that teams can reconstruct what happened.

Cloud metadata services, internal endpoints and customer data stores should not be exposed simply because an application needs to fetch external content. Testing and production environments should also be separated.

## What the report does and does not establish

Perplexity says its own systems were not breached and that its controls prevented access to protected data and secrets. The company says it notified two other organisations after finding evidence of campaigns against them. It also cautions that some details about those third-party intrusions came from the attacker's recorded activity and may not fully reflect what happened.

The report does not establish that an AI agent autonomously breached Perplexity. It describes an attacker using an AI-driven tool to conduct a campaign that the company says it blocked.

For organisations deploying agents, the central lesson is straightforward: an agent should never receive broad access merely because it can use tools. Its permissions, credentials and actions need to be limited, monitored and revocable.

## Sources

- [How Perplexity defended against an autonomous AI attacker](https://www.perplexity.ai/en-GB/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker) — Perplexity
- [Autonomous AI attack targeted Perplexity to steal cloud credentials](https://www.bleepingcomputer.com/news/security/autonomous-ai-attack-targeted-perplexity-to-steal-cloud-credentials/) — BleepingComputer