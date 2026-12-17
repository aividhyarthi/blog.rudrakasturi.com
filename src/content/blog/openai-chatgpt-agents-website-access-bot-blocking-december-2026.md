---
title: "More Websites Are Letting ChatGPT Agents In. What Has Changed?"
description: "OpenAI says bot blocking across the top 1,000 websites fell by more than half over a short period in November. The shift highlights the growing tension between user-authorised agents, site security and content control."
date: 2026-12-17T06:30:00+05:30
author: Rudra Kasturi
categories:
  - Artificial Intelligence
  - Technology
tags:
  - AI
  - AI agents
  - OpenAI
draft: true
---

# More Websites Are Letting ChatGPT Agents In. What Has Changed?

Websites have spent years deciding which automated visitors to allow and which to block. That decision is becoming more complicated as AI agents move from answering questions to browsing websites, comparing products, filling forms and completing tasks on a user's behalf.

A December 16 report by Bloomberg, republished by Quartz, says OpenAI reduced the rate at which the top 1,000 websites blocked its agents by more than half over a period of roughly two weeks in November. The figure was attributed to Glen Coates, OpenAI's head of app platform.

The report does not publish the full starting rate, the exact number of sites that changed their rules or a detailed measurement methodology. The percentage should therefore be treated as a company-reported measure, not a complete census of the web.

## Why websites block AI agents

A website may block automated traffic for several reasons.

- To prevent large-scale scraping of copyrighted or commercially valuable material.
- To protect customer accounts and personal information.
- To reduce fraud, spam and abusive traffic.
- To control how competitors access product listings, prices and other business information.
- To protect infrastructure from excessive automated requests.

These concerns do not disappear simply because an automated visitor is powered by an AI model.

## What is OpenAI changing?

The reported effort is aimed at making it easier for websites to distinguish legitimate, user-authorised agent activity from unauthorised automated traffic.

OpenAI has published guidance for website operators on recognising its agent traffic and verifying signed requests. Infrastructure providers can support verification so that a site can make a more informed access decision.

This is different from asking every website to allow every bot. A website can still decide what an agent is permitted to read or do.

## The difference between a crawler and an agent

A search crawler generally discovers and indexes pages. An AI agent may interact with a site in a way that resembles a human user: it can navigate, select options, submit forms or carry out a transaction.

That distinction changes the risk profile. An agent that reads a public product page is different from one that can access an account, change a booking or submit payment details.

Websites will need controls that distinguish public information access from actions that require authentication, explicit user approval or additional security checks.

## What website owners should review

Businesses should start by reviewing their bot and access policies.

**1. Separate discovery from action.** Decide which pages can be read by automated agents and which actions require stronger controls.

**2. Verify agent identity.** Use supported request-verification methods rather than relying only on user-agent strings, which can be copied.

**3. Protect account data.** Require normal authentication and authorisation for private or customer-specific information.

**4. Set transaction boundaries.** Require user confirmation before purchases, cancellations, financial actions or other consequential changes.

**5. Monitor behaviour.** Log agent activity, rate-limit abusive requests and create a process to revoke access when necessary.

## What this means for SEO and the agentic web

Allowing an agent to access a page does not guarantee that the page will be cited in an AI answer, ranked in search or selected during a purchase.

Access, crawling, indexing, citation and transaction completion are different stages. Website owners should measure them separately.

The larger change is that websites may increasingly need to serve two kinds of visitors: people using browsers and agents acting under people's instructions. The security and commercial rules for those visitors will overlap, but they will not be identical.

## Sources

- [Quartz: OpenAI cuts AI agent website blocks by more than half](https://qz.com/openai-ai-agent-website-blocks-cut-half-121626)
- [OpenAI Help Center](https://help.openai.com/)
- [OpenAI platform documentation](https://platform.openai.com/docs/)

*The reported reduction is attributed to OpenAI's executive in Bloomberg reporting. The available report does not disclose a complete measurement methodology.*
