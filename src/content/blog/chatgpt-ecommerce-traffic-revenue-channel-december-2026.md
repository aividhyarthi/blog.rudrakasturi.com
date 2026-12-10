---
title: "How Ecommerce Sites Are Turning ChatGPT Into a Real Traffic and Revenue Channel"
date: 2026-12-10T15:50:00+05:30
description: "ChatGPT shoppers spend 83% more per visit than average traffic, but 56% of 'Shop at' button clicks still go to big-box retailers instead of the brand. A detailed walk-through of the actual numbers behind this channel, and the two concrete places a merchant can intervene."
tag: "AI Commerce"
tldr: "Adobe data shows AI-referred shoppers delivered 83% more revenue per visit and converted at a 90% higher rate than average traffic in September 2026, with AI referral traffic up 71% year on year. But WISLR's four-brand test found 56% of ChatGPT's 'Shop at' buttons went to big-box retailers and only 5% to the brand's own store — unless the brand's own product page was already one of ChatGPT's cited sources, in which case that jumped to 34%. Shopify has now built a commission layer (0.3% base, higher with merchant-funded campaigns) directly into this discovery flow, and OpenAI's ChatGPT Wallet is moving toward letting the agent complete the purchase, not just recommend it. This explainer walks through each data point and what a merchant should actually do about it."
categories: ["Ecommerce", "AI Commerce", "AEO"]
tags: ["ChatGPT Shopping", "Shop at Buttons", "ChatGPT Wallet", "Shopify", "AI Referral Traffic"]
image: "/images/chatgpt-commerce-channel/shopper-funnel.svg"
draft: true
sources:
  - title: "AI traffic drives 83% more revenue per visit for retailers: Adobe"
    url: "https://searchengineland.com/ai-traffic-drives-more-revenue-per-visit-adobe-499713"
    publisher: "Search Engine Land"
  - title: "ChatGPT Now Puts a 'Shop at' Button in Its Shopping Answers, and Most of Them Point to Big-Box Stores"
    url: "https://www.wislr.com/articles/chatgpt-shop-at-buttons-big-box/"
    publisher: "WISLR"
  - title: "Earn with promoted placements"
    url: "https://shopify.dev/docs/agents/catalog/promoted-placement"
    publisher: "Shopify Developers"
  - title: "Introducing ChatGPT Wallet"
    url: "https://openai.com/index/introducing-chatgpt-wallet/"
    publisher: "OpenAI"
---

Every ecommerce owner has heard some version of "AI search is the new SEO" by now. What is harder to find is a straight answer, with real numbers, to the question that actually matters: is this traffic making anyone money, and who is actually capturing it? Four separate data sets we've covered over the past six weeks — from Adobe, an independent tracking firm called WISLR, Shopify's own developer documentation, and OpenAI's Wallet rollout — give a far more complete and more uncomfortable answer than any single headline.

![ChatGPT's commerce funnel today, and the two points where a brand can win back the sale](/images/chatgpt-commerce-channel/shopper-funnel.svg)

## The traffic is real, and the numbers are bigger than most people assume

Adobe's dataset is large: over 1 trillion visits to U.S. retail sites, spanning 100 million products across 18 categories. [What it found for September 2026](/ai-referred-shoppers-delivered-83-percent-more-revenue-per-visit-in-september-adobe-data-shows/) is not a marginal improvement. AI-referred visitors generated 83% more revenue per visit than non-AI visitors, converted at a 90% higher rate, spent 73% more time on site, viewed 25% more pages, and added products to cart at a 53% higher rate. AI referral traffic itself grew 71% year on year in September — and is up 1,772% since Adobe started tracking it in October 2024. Adobe's holiday forecast at the time projected AI-referred traffic growing 159% year on year on Thanksgiving, 95% on Black Friday and 88% on Cyber Monday.

The context that makes this more striking: a year earlier, in August 2025, AI visitors actually converted at a 9% *lower* rate than non-AI visitors, and by September 2025 revenue per visit was roughly equal between the two groups. In the space of twelve months, the relationship flipped entirely. The honest caveat, which Search Engine Land itself raised in its reporting on the data: these are relative lifts across a broad dataset, not a guarantee for any single store, and a shopper who asks an AI tool a detailed question before clicking through may simply already be closer to buying — the data shows an association, not proof of what caused it.

## But the "Shop at" button mostly doesn't go to you

This is where the picture gets less comfortable. [WISLR, a firm that tracks AI search behaviour](/chatgpt-shop-at-buttons-most-go-to-big-box-stores/), ran a direct test: ask ChatGPT a shopping question like "which durable carry-on suitcase should I buy?" and see where the resulting "Shop at" buttons actually point. For three suitcases ChatGPT recommended — a Travelpro, a Briggs & Riley, and a Samsonite — the buttons pointed to Nordstrom, Macy's and Walmart respectively. None went to the suitcase maker's own site. The shopper reads about the brand; the sale goes to the retailer.

Across WISLR's broader four-brand sample, 56% of buttons went to big retailers (Best Buy, Walmart, Target, Amazon), 39% went to competitor brands and specialist shops, and only 5% went to the brand's own store. Put concretely: for every 20 "Shop at" buttons shown under your product, roughly one points to your own site, and eleven point to a big-box retailer instead.

Here's the detail that actually matters for what a brand can do about it. WISLR checked whether the brand's own product page happened to be one of the pages ChatGPT used as a source for that answer. When it was, the button went to the brand's own store 34% of the time (versus 42% to a big store, 24% to someone else). When the brand's page was *not* one of ChatGPT's cited sources, the brand's own store got the button only 6% of the time, and 61% went elsewhere entirely. WISLR is careful to say this shows correlation, not proof of causation, and the underlying sample is small — four brands, four days — but the direction is the clearest actionable signal in the whole dataset: being a cited source roughly **six times** more often sends the actual sale to you instead of away from you.

One more data point worth holding onto before panicking about a ChatGPT traffic drop: WISLR asked ChatGPT the same 250 shopping questions before and after the "Shop at" button rollout on October 10, 2026. Brand name-checks in answers actually went *up* slightly — 43% of answers after the rollout versus 40% before. If your brand still gets mentioned by name but your click-through revenue has fallen, the issue is more likely the button's destination than ChatGPT dropping you from its answers.

## Shopify just built a commission layer directly into this flow

[Shopify's Promoted Placements](/shopify-promoted-placements-ai-shopping-agents-ecommerce-december-2026/), currently in an invite-led developer preview, is the clearest proof yet that platforms see AI shopping discovery as monetisable infrastructure, not a novelty. The mechanics are specific: a participating developer enables commission on a saved Global Catalog, and when an AI agent searches that catalog, promoted product variants can appear alongside organic ones, marked with a placement identifier. The base commission is 0.3% on eligible attributed purchases, measured using last non-direct click attribution over a seven-day window. Merchants running active Shop Campaigns in the US can fund a higher rate — but only when checkout happens inside the Shop app or on shop.com; purchases completed through Shopify's Cart MCP or Checkout MCP APIs earn only the base rate, not the uplift.

The strategic point: if a platform is building commission infrastructure into AI-agent product discovery, it has already concluded merchants will pay to be seen there — which means treating AI shopping discovery like a glorified organic listing, rather than like paid search with its own economics, is already behind where the market is heading.

## The furthest-out shift: agents that complete the purchase

[ChatGPT Wallet](/chatgpt-wallet-agentic-commerce/), launched November 13, 2026 for eligible US ChatGPT Pro subscribers, moves one step past recommendation into actual checkout. The design is deliberately narrow: the AI agent (OpenAI calls it a "dot") never receives the user's actual card number — after approval, the payment network issues a tokenised credential that substitutes for the real card at checkout. The flow has five distinct steps: the user asks for help, the dot researches and prepares a purchase, the user reviews merchant/items/total/card on a dedicated screen, the user approves with a biometric check (Face ID or Touch ID), and only then does the token get used at the merchant's existing checkout. Saving a card and approving an individual purchase are deliberately separate steps — adding a card does not hand the agent standing permission to spend. The merchant still decides whether to accept and fulfil the order.

This is US-only for now, and built with American Express, Mastercard and Visa specifically. But the design detail that matters for the "Shop at" button problem above: once an agent can hold a tokenised credential and execute checkout directly, the agent's *default* retailer choice stops being a traffic-routing decision and becomes the actual point of sale, with no human re-reading the destination page in between. The stakes on fixing your own citation visibility go up, not down, once agentic checkout is live.

## What this means for a merchant right now, in order

1. **Audit your listings on Best Buy, Walmart, Target and Amazon first.** WISLR's data says this is where most "Shop at" clicks go today regardless of what you do on your own site — so the fastest fix is making sure your listing there has accurate price, stock status and complete product information.
2. **Get your own product page cited as a ChatGPT source.** This is the single highest-leverage fix in the whole dataset — it's the difference between a 6% and a 34% chance the button points to you. That means plain-text pricing, specifications, shipping and return details that an AI system can extract cleanly, and confirming your robots.txt actually allows ChatGPT's crawler in.
3. **Set up a clean AI-referral channel in analytics now**, separate from "Direct," so you can actually measure revenue per visit and conversion rate for this channel rather than guessing from visit counts alone.
4. **Watch Shopify's Promoted Placements and ChatGPT Wallet as they expand**, and budget for AI shopping discovery as a channel with its own economics — not as free organic traffic that happens to show up from a new source.

This is no longer a hypothetical "AI might send you traffic someday" story. The data says it already sends traffic that converts dramatically better than average. The open question the numbers answer clearly is who captures that traffic by default — and right now, the big-box retailers are winning that fight by default, not because they were chosen over you.
