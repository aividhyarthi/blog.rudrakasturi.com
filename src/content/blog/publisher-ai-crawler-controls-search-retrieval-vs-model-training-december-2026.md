---
title: "AI Search Crawlers Are Not the Same as AI Training Bots. What Publishers Should Allow or Block"
date: 2026-12-08T10:30:00+05:30
description: "USA Today and Business Insider illustrate how publishers can make separate robots.txt decisions for search retrieval, AI training and social previews. Here is the crawler-by-crawler guide."
categories: ["SEO", "AEO", "Publishing"]
tags: ["AI Crawlers", "robots.txt", "Applebot", "Google-Extended", "GPTBot", "OAI-SearchBot", "Meta Crawlers", "Publisher Strategy"]
tldr: "Recent publisher crawler changes show why a blanket allow or block decision is too crude. Apple's Applebot and Applebot-Extended serve different purposes; OpenAI separates OAI-SearchBot from GPTBot and ChatGPT-User; Google's Google-Extended is not a separate crawler and does not affect Google Search inclusion or AI Overviews. Publishers should map each user-agent to its purpose, commercial value and policy before changing robots.txt. USA Today's Applebot change and Business Insider's Meta crawler rules are observed examples, not proof of a universal publisher strategy."
sources:
  - title: "Overview of OpenAI Crawlers"
    url: "https://developers.openai.com/api/docs/bots"
    publisher: "OpenAI"
    reviewed: "2026-12-08"
  - title: "How the Google-Extended Product Token Works"
    url: "https://developers.google.com/crawling/docs/google-extended"
    publisher: "Google"
    reviewed: "2026-12-08"
  - title: "About Applebot"
    url: "https://support.apple.com/en-gb/119829"
    publisher: "Apple"
    reviewed: "2026-12-08"
  - title: "USA Today lets Apple's search crawler in and keeps Apple's AI training out"
    url: "https://anythingengineoptimization.com/item/2026-12-07-usa-today-lets-apple-s-search-crawler-in-and-keeps-apple-s-ai/"
    publisher: "AEO Wire"
    reviewed: "2026-12-08"
  - title: "Business Insider's robots.txt now blocks Meta's AI crawler, but not Facebook link previews"
    url: "https://anythingengineoptimization.com/item/2026-12-07-business-insider-s-robots-txt-now-blocks-meta-s-ai-crawler-but-not/"
    publisher: "AEO Wire"
    reviewed: "2026-12-08"
image: "/images/publisher-ai-crawler-controls/crawler-control-matrix.svg"
draft: true
playbook: false
---

A publisher can allow an AI search crawler to discover its reporting while blocking a separate crawler used for model training. It can also allow social link previews while refusing an AI company's other automated agents.

That distinction is becoming more important as AI companies split crawling into different jobs. Recent observations of USA Today and Business Insider robots.txt files show publishers making more granular choices instead of treating every bot from one company as identical.

For SEO and AEO teams, the first task is to understand what each user-agent actually does.

## One company can operate several different crawlers

| Platform | User-agent or token | Main purpose |
|---|---|---|
| Apple | Applebot | Search and discovery experiences including Siri and Spotlight |
| Apple | Applebot-Extended | Controls whether crawled content may be used to train Apple's foundation models |
| OpenAI | OAI-SearchBot | Finds pages for ChatGPT search results |
| OpenAI | GPTBot | Crawls content that may be used to train foundation models |
| OpenAI | ChatGPT-User | Fetches pages in response to certain user actions |
| Google | Googlebot | Crawls for Google Search, including Search AI features |
| Google | Google-Extended | A robots.txt product token for training and non-Search grounding controls; it is not a separate crawler |
| Meta | meta-externalagent and related agents | AI-related crawling and product improvement |
| Meta | facebookexternalhit | Fetches pages to create social link previews |

The labels are not interchangeable. Blocking one does not automatically block every other service from the same company.

## What the publisher examples show

A crawler access panel reported that USA Today's robots.txt began allowing Applebot between its November 22 and November 29 captures, while continuing to disallow Applebot-Extended. Apple named USA TODAY Co. among publishers whose reporting would appear in Siri AI answers on November 30.

The timing is notable, but neither company has said that the robots.txt change was caused by the partnership. The observed change is evidence of a more specific access policy, not proof of a commercial exchange.

A separate observation found that Business Insider disallowed several Meta agents, including meta-externalagent and FacebookBot, while allowing facebookexternalhit for link previews. That is another example of separating AI-related crawling from a social sharing function.

## The Google-Extended confusion to avoid

Google's own documentation is especially important here. Google-Extended is not a separate crawler. It is a product token used to manage certain training and non-Search grounding uses of content fetched by Google's existing crawlers.

Google explicitly says Google-Extended does not affect a site's inclusion in Google Search and is not a Search ranking signal. It also says that to manage use in AI Overviews and AI Mode, publishers should use the Search generative AI control in Search Console.

Do not block Googlebot because you intend only to limit non-Search AI training. Those are different controls.

## A practical publisher decision framework

Before changing robots.txt, answer four questions for every crawler:

**What is the purpose?** Search retrieval, model training, user-triggered fetching, advertising validation, social preview or something else.

**What is the business value?** Does the crawler help readers discover reporting, drive referrals, enable a commercial agreement or serve no measurable purpose?

**What is the policy position?** Does the publisher allow access, restrict training, restrict snippets, or block indexing entirely?

**How will the decision be measured?** Monitor verified crawler requests, referral traffic, citation visibility, crawl load and commercial outcomes.

Keep a version-controlled crawler register. Record the user-agent, official purpose, robots.txt rule, source documentation, owner, date changed and reason for the decision.

## The next step for publishers

Do not copy another publisher's robots.txt file without understanding its commercial and legal context. A publisher with a direct licensing agreement, a litigation strategy or a different distribution model may make a different decision.

The practical opportunity is to move from a single yes-or-no AI crawler policy to a documented access policy by purpose. Search discovery, model training and social sharing are different activities. Publishers should make those decisions separately wherever the platform provides separate controls.

![Publisher crawler control matrix separating search retrieval, model training, user-triggered fetches and social previews](/images/publisher-ai-crawler-controls/crawler-control-matrix.svg)
