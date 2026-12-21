---
title: "WhatsApp shares are hiding in your Direct traffic: how to tag and measure them"
date: 2026-12-21T09:30:00+05:30
draft: true
description: "People share articles in WhatsApp chats and groups, but analytics often cannot tell where those visits came from. A tagging method and a monthly comparison with your AI visibility."
tag: "AEO"
tldr: "Visits that start in private chats often appear as Direct traffic, so a page that is widely shared can look like it has no audience. Adding utm_source, utm_medium and utm_campaign to links you share, and comparing shared pages with the pages AI tools cite, shows which content earns attention in both places. The Direct-traffic behaviour is our observation, not a documented guarantee."
sources:
  - title: "URL builders: Collect campaign data with custom URLs"
    url: "https://support.google.com/analytics/answer/10917952"
    publisher: "Google Analytics Help"
    reviewed: "2026-12-21"
  - title: "Meta Launches Muse AI Agent in India With Shopping, Travel and Email Tasks"
    url: "https://blog.rudrakasturi.com/meta-muse-ai-agent-india-launch-whatsapp-december-2026/"
    publisher: "Rudra Kasturi blog"
categories: ["AEO", "Measurement", "Social Media"]
tags: ["WhatsApp", "UTM", "Dark social", "Analytics", "AI visibility"]
---

In India, WhatsApp is where many articles travel. A guide is forwarded to a team group, a family chat or a customer list, and nobody leaves a public trace. Meta is also putting AI assistance into WhatsApp, as we covered in [Meta's Muse launch in India](/meta-muse-ai-agent-india-launch-whatsapp-december-2026/). Both facts point to the same measurement problem: you cannot plan around a channel you cannot see.

## The problem

When someone taps a link inside a private chat, the visit often has no clear referrer. In our experience, such visits show up as Direct in analytics. We have not found a Google or Meta document that guarantees this, so treat it as an observation to test on your own site.

The risk is a wrong conclusion: a page with high Direct traffic looks "unpromoted", when it may be widely shared.

## What Google documents

Google Analytics Help says campaign URLs should always include `utm_source`, `utm_medium` and `utm_campaign`, and gives the example of a link with `utm_source=summer-mailer`, `utm_medium=email` and `utm_campaign=summer-sale`. The same method works for links you place in chats and broadcast lists.

## A tagging convention that stays clean

Use the same lowercase values every time, because different spellings split your reports:

- `utm_source=whatsapp`
- `utm_medium=share` for personal sends, `utm_medium=broadcast` for lists, `utm_medium=group` for groups
- `utm_campaign=` a short name such as `aeo-guide-dec`

Example: `https://blog.rudrakasturi.com/your-article/?utm_source=whatsapp&utm_medium=group&utm_campaign=aeo-guide-dec`

Tag only links you control. Readers who forward your tagged link keep the tag, which is useful, but a plain link copied from the address bar will not carry it. Keep canonical tags on the clean URL so tagged versions do not compete in search.

## Why this belongs in an AEO plan

Our view: content people forward is content people find useful, and useful pages are the ones worth strengthening for AI answers. A monthly comparison shows which of your pages earn attention in each place:

| Page | WhatsApp visits | Cited by AI tools in your test |
|---|---|---|
| Guide A | High | No |
| Guide B | Low | Yes |

Guide A needs clearer answer-first structure. Guide B needs a share-friendly title and summary.

## What to do

1. Create a one-page sheet with the three tag values above and share it with your team.
2. Tag every link you send in WhatsApp for the next month.
3. In analytics, filter by source "whatsapp" and list the top ten pages.
4. Run your [monthly AI prompt test](/a-20-prompt-ai-visibility-test-template-scoring-rubric-and-monthly-routine/) and fill in the table.
5. Read our guide to [tracking AI referrals](/how-to-track-ai-referral-traffic-in-analytics-a-four-step-setup-and-its-limits/) so both channels sit in one report.

Tagging measures only the links you tag. It will not capture every share, so use the numbers for direction, not totals.

![Plain links land in Direct; tagged links show WhatsApp as the source](/images/whatsapp-ai-traffic/dark-social.svg)
