---
title: "Can Claude see your website? ClaudeBot, Claude-SearchBot and Claude-User explained"
date: 2026-12-21T11:00:00+05:30
draft: true
description: "Anthropic runs three separate crawlers with different jobs. Here is what each does, what blocking it costs, and a five-minute check of your robots.txt."
tag: "AEO"
tldr: "Anthropic says ClaudeBot gathers content for training, Claude-SearchBot indexes pages for Claude's search results, and Claude-User fetches a page when a person asks about it. Blocking all three with one rule can remove you from Claude answers as well as from training. Decide per bot, then test."
sources:
  - title: "Anthropic's Claude bots make robots.txt decisions more granular"
    url: "https://www.searchenginejournal.com/anthropic-claude-bots-robots-txt-ai-decisions/568253/"
    publisher: "Search Engine Journal"
    reviewed: "2026-12-21 (via search summary; page not opened)"
  - title: "Anthropic Claude bots"
    url: "https://searchengineland.com/anthropic-claude-bots-470171"
    publisher: "Search Engine Land"
    reviewed: "2026-12-21 (via search summary; page not opened)"
  - title: "What is ClaudeBot?"
    url: "https://support.claude.com/en/articles/8896518-what-is-claude-bot"
    publisher: "Anthropic Help Center"
    reviewed: "2026-12-21 (page read)"
categories: ["AEO", "GEO", "AI Search", "Technical SEO"]
tags: ["Claude", "ClaudeBot", "Claude-SearchBot", "Claude-User", "robots.txt", "AI crawlers"]
---

People now ask Claude to research products, compare tools and summarise pages. Whether your site can appear in those answers starts with one file: robots.txt. Many sites block "Claude" in one line and later wonder why Claude never mentions them. The reason is that Anthropic does not run one bot. It runs three.

## What Anthropic says each bot does

From Anthropic's help page, also covered by Search Engine Journal and Search Engine Land:

- **ClaudeBot** collects public web content that may be used to train Anthropic's models. Blocking it signals that your future content should be excluded from training data.
- **Claude-SearchBot** crawls pages to improve the quality of Claude's search results. Anthropic says blocking it stops indexing for search and may reduce your visibility and accuracy in those results.
- **Claude-User** fetches a page when a Claude user asks a question that needs it. Anthropic says blocking it may reduce visibility in user-directed search responses.

Anthropic also says its bots honour robots.txt, support the non-standard Crawl-delay rule, and do not try to bypass CAPTCHAs. It warns that blocking IP addresses may not work reliably, because that can stop the bot reading your robots.txt, and it links a list of source addresses you can use to confirm a visit is genuinely from Anthropic. Rules apply per host, so repeat them for each subdomain.

New since 30 October 2026, per the same page: Anthropic says it will honour a machine-readable "no AI training" preference signal based on an IETF aipref working draft, and is rolling this out over time. The page describes the standard as still in draft, so treat it as an addition to robots.txt, not a replacement.

## Why this matters for visibility

Our view, not Anthropic's: if your goal is to be named or linked when someone asks Claude a question, the search and user bots matter more than the training bot. A blanket block treats all three alike. A site that wants no training use but still wants answers can block ClaudeBot only.

## A five-minute check

1. Open `yourdomain.com/robots.txt` and search for "Claude" and for `User-agent: *` followed by `Disallow: /`.
2. Write down, for each of the three bots, whether it is allowed, blocked or silent.
3. Decide per bot using the table below.
4. Confirm the pages return a normal 200 status without a login wall. A bot cannot read what a browser cannot reach.
5. Look in your server logs for the three names. If none appear, see our [server log method](/how-to-read-server-logs-for-search-and-ai-crawlers-a-ten-minute-method/).

| Your goal | ClaudeBot | Claude-SearchBot | Claude-User |
|---|---|---|---|
| Appear in answers, allow training | Allow | Allow | Allow |
| Appear in answers, no training | Block | Allow | Allow |
| Stay out of Claude entirely | Block | Block | Block |

## What to do

1. Pick a row from the table and write it into robots.txt with one group per bot.
2. Remove old blanket rules that match all AI bots by accident.
3. Retest after each change and note the date.
4. Run a monthly prompt test, as in our [20-prompt visibility test](/a-20-prompt-ai-visibility-test-template-scoring-rubric-and-monthly-routine/), and record whether Claude names your brand.
5. Compare with [ChatGPT's crawlers](/can-chatgpt-reach-your-site-a-10-minute-test-for-gptbot-oai-searchbot-and-chatgpt-user/) so your policy is consistent across tools.

Allowing a crawler does not guarantee a mention. It only removes one reason you might be missing. For the wider picture, see the [AEO and GEO playbook](/the-aeo-and-geo-playbook-technology-content-schema-writing-style-and-myths/).

![Anthropic's three crawlers and what each one does](/images/claude-crawlers/three-bots.svg)
