---
title: "Perplexity's Agent API Can Now Browse and Interact With Websites"
date: 2026-12-13T07:27:00+05:30
description: "Perplexity has added a Chromium browser to its Agent API, allowing agents to navigate pages, interact with forms and read dynamic website content."
categories: ["Perplexity", "AI Agents", "AEO", "Technology"]
tags: ["Perplexity Agent API", "Browser Agents", "Chromium", "Accessibility Tree", "Website Automation"]
tldr: "Perplexity announced a Chromium browser tool for its Agent API on December 10, 2026. Agents can navigate pages, interact with controls and read structured page information through an accessibility tree. The capability helps agents handle information hidden behind ordinary website interactions, but it does not mean agents can access private or restricted content without permission."
sources:
  - title: "Introducing the browser in the Agent API"
    url: "https://www.perplexity.ai/hub/blog/introducing-the-browser-in-the-agent-api"
    publisher: "Perplexity"
    reviewed: "2026-12-13"
  - title: "Perplexity Agent API"
    url: "https://docs.perplexity.ai/"
    publisher: "Perplexity"
    reviewed: "2026-12-13"
draft: true
playbook: false
---

![An AI agent moving from search results into a live website and interacting with page controls](/images/editorial/perplexity-agent-api-browser.svg)

Search can find a page without revealing everything on it. A product price may appear only after a visitor selects a size. A directory may show matching records only after a form is submitted. A dashboard may load useful details after a user opens a tab.

Perplexity is addressing this gap by adding a Chromium browser tool to its Agent API. The announcement was published on December 10, 2026.

The browser runs inside the agent's sandbox. The agent can navigate to a page, interact with controls and read the result. Instead of relying only on screenshots, the tool can expose a structured text representation of the page called an accessibility tree.

## What the browser tool changes

Perplexity says agents can use the browser to open pages, click links and buttons, fill forms, select dropdown options, inspect dynamically loaded information and work with files. The agent can request a screenshot when visual inspection is useful.

The accessibility tree is an important part of the design. It gives the agent a structured view of page elements and their roles. A script can locate a form, submit it and read the changed content without requiring a fresh model decision after every action.

This does not make every website accessible. The browser can only interact with pages and data that the agent is permitted and technically able to reach. Login requirements, bot protection, permissions and website terms still matter.

## Why this matters for SEO and AEO

For years, technical SEO focused on whether crawlers could discover a URL and read its content. Browser based agents introduce another question: can an authorised agent complete the interaction needed to reveal useful information?

Think about a travel site. A search result may show a hotel page, but a user needs to select dates, room type and number of guests to see a meaningful price. A browser agent can potentially perform those steps and compare the resulting options.

For ecommerce, the same issue appears with sizes, colours, delivery locations, stock status and shipping estimates. For B2B directories, it appears in filters and enquiry forms.

Perplexity's demonstration used a task involving 20 GitHub repositories. The company reported 106 browser actions and a total run time of 341 seconds, with a displayed cost of US$0.14. This is a vendor demonstration, not an independent benchmark or a promise that every task will have the same cost or speed.

## A website readiness test

1. Make primary product and service information visible in the initial page content where practical.
2. Use real buttons, labels and form controls with accessible names.
3. Ensure important controls work with keyboard interaction.
4. Keep prices, availability and product variants consistent after selection.
5. Avoid hiding essential information only inside inaccessible visual widgets.
6. Test key user journeys with a browser and assistive technology.
7. Check terms, authentication and rate limits before allowing automated access.

The goal is not to redesign every website for bots. Accessible interfaces help people too, including users who rely on assistive technology.

For related context, read our guide to [checking whether ChatGPT can reach your website](/can-chatgpt-reach-your-site-a-10-minute-test-for-gptbot-oai-searchbot-and-chatgpt-user/) and our analysis of [Perplexity Code Mode in the Agent API](/perplexity-code-mode-agent-api-parallel-tool-calls-december-2026/).

## Frequently asked questions

### Is Perplexity's browser a search crawler?

No. It is a browser tool used by agents to interact with websites during a task. It complements search and fetch capabilities rather than replacing ordinary web crawling.

### Can an agent read content that requires a login?

Only where the agent has authorised access and the workflow supports it. The announcement should not be read as permission to bypass authentication or access controls.

### Why does the accessibility tree matter?

It provides a structured text view of page elements, helping an agent identify controls and understand changes after interaction.

### Does this mean websites need a separate agent version?

Not necessarily. Accessible, well labelled interfaces and clear content benefit both people and automated systems. There is no universal agent markup requirement established by this announcement.

**Editorial note:** Browser capabilities and the GitHub demonstration are described by Perplexity. The SEO and accessibility implications in this article are analysis, not a ranking factor announced by a search engine.
