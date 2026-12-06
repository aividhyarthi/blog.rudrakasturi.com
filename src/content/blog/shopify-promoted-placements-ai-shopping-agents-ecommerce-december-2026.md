---
title: "Shopify Is Bringing Paid Placements to AI Shopping Agents. What Ecommerce Brands Need to Know"
date: 2026-12-06T08:00:00+05:30
description: "Shopify's invite-only Promoted Placements preview adds paid product visibility to its Global Catalog for AI agents, with a 0.3% base commission and merchant-funded campaign rates."
categories: ["Ecommerce", "SEO", "AI Search", "AI Advertising"]
tags: ["Shopify", "AI shopping agents", "Promoted Placements", "GEO", "product discovery"]
tldr: "Shopify has introduced Promoted Placements in a limited, invite-led developer preview for its Global Catalog. Eligible AI agent developers can earn a 0.3% base commission on attributed purchases, with higher rates possible when merchants fund eligible Shop Campaigns. This creates a paid layer inside product discovery for participating AI agent experiences, but it is not a general advertising launch for every Shopify merchant."
image: "/images/shopify-ai-shopping-promoted-placements/ai-shopping-flow.svg"
draft: true
playbook: false
sources:
  - title: "Earn with promoted placements"
    url: "https://shopify.dev/docs/agents/catalog/promoted-placement"
    publisher: "Shopify Developers"
    reviewed: "2026-12-06"
  - title: "Shopify Adds Paid Placements to the Catalog AI Agents Search"
    url: "https://www.thekeyword.co/news/shopify-catalog-promoted-placements"
    publisher: "The Keyword"
    reviewed: "2026-12-06"
---

AI shopping is beginning to look less like a neutral product search and more like a commercial discovery channel. Shopify's new Promoted Placements programme gives that shift a concrete shape: eligible developers can earn commission when shoppers buy products surfaced through participating AI agent experiences.

The programme is currently in an invite-led Developer Preview. It is not a public advertising switch that every Shopify merchant can turn on today. But the direction matters for ecommerce brands, product feed teams and people working on generative engine optimisation (GEO).

## What has Shopify announced?

Shopify's developer documentation describes Promoted Placements as an optional paid-placement flow built on its existing Global Catalog integration. Developers accepted into the preview can enable commission on a saved catalog. When an AI agent searches that enabled catalog, promoted product variants can appear alongside organic variants.

The programme has three important parts:

- **A product discovery surface:** promoted products can appear in catalog results returned to participating AI agents and shopping experiences.
- **A commission model:** developers earn a base commission of 0.3% on eligible attributed purchases during the preview.
- **Merchant-funded uplift:** eligible merchants running Shop Campaigns can fund a higher rate for products in active campaigns in the United States. The additional rate applies when the customer completes the purchase in the Shop app or on shop.com.

Shopify says preview rates and API behaviour may change before general availability. Access is limited and invite-led.

## How the paid placement works

A participating developer uses an existing Global Catalog integration and enables commission on a saved catalog. The agent sends a catalog search request. Shopify can return product variants with a placement marker identifying promoted variants and the applicable commission.

The developer must preserve the attributed product URL or variant identifier through the shopping journey. Eligible purchases are measured using last non-direct click attribution over a seven-day window.

The base rate and merchant-funded rate are not interchangeable. The base 0.3% applies to eligible attributed purchases. The additional Shop Campaigns commission is tied to eligible US campaigns and requires checkout inside Shop. Purchases completed through Shopify's Cart MCP or Checkout MCP APIs earn the base rate, not the Shop Campaigns uplift.

![How Shopify's AI shopping promoted placements connect a merchant campaign, an AI agent catalogue result and an attributed purchase](/images/shopify-ai-shopping-promoted-placements/ai-shopping-flow.svg)

## Why this matters for ecommerce SEO and GEO

Traditional ecommerce optimisation has focused on getting products discovered through search engines, marketplaces, shopping feeds and category pages. AI agents introduce another layer. A shopper can describe a need in natural language, ask an agent to compare products and receive a shortlist without browsing several retailer websites.

In that environment, product data has to be usable by systems that interpret attributes, variants, availability, price and suitability. Paid placements add a second question: which products are eligible to be promoted, and how clearly can a shopper distinguish a paid result from an organic recommendation?

This does not mean organic product relevance is disappearing. Shopify's documentation distinguishes promoted variants from organic variants. Nor does the announcement prove that merchants can buy the top recommendation in every AI assistant. The programme applies to participating catalog integrations and developers.

## What Indian ecommerce brands should do now

The preview is not evidence of a current India-wide advertising opportunity. Shopify's documentation says the merchant-funded Shop Campaigns uplift applies to active campaigns in the US and in US dollars. Indian merchants should treat this as a market signal and prepare their product information rather than assume immediate access.

A practical readiness checklist:

1. **Clean the product catalogue.** Standardise product titles, brand, identifiers where applicable, variant names, sizes, colours and availability.
2. **Keep commercial data current.** Ensure price, stock, shipping, returns and product URLs agree across the website and connected feeds.
3. **Write attributes for comparison.** An agent needs measurable specifications and clear use cases, not only promotional adjectives.
4. **Separate paid from organic measurement.** Track product visibility, agent referrals, attributed orders, commission and contribution margin separately.
5. **Review disclosure.** Shopify requires participating developers to disclose that they may earn commission and distinguish promoted products from organic ones.
6. **Ask platform partners about eligibility.** An existing Shopify store does not automatically have access to the Developer Preview.

## The business question is bigger than a new ad format

The important question is not whether AI agents will replace Google Shopping tomorrow. It is whether product discovery will become distributed across search engines, marketplaces, retailer sites and AI agents, each with its own ranking and monetisation rules.

For ecommerce leaders, the product catalogue is becoming a discovery asset. Accurate product data, clear differentiation and strong fulfilment information can support organic discovery. Paid placements may create another route to shoppers, but brands will need to understand the cost and incremental value of each placement.

Shopify's announcement is an early commercial signal, not proof that every AI shopping result is now an advertisement. The next stage to watch is how widely the preview expands, which agent developers participate, how merchants fund placements and whether reporting gives retailers enough information to judge incremental sales.

**The takeaway:** AI shopping is acquiring an advertising layer. Ecommerce brands should prepare their product data and measurement now, while treating Shopify's current programme as a limited preview rather than a fully available advertising channel.

## Sources

- [Shopify: Earn with promoted placements](https://shopify.dev/docs/agents/catalog/promoted-placement)
- [The Keyword: Shopify Adds Paid Placements to the Catalog AI Agents Search](https://www.thekeyword.co/news/shopify-catalog-promoted-placements)
