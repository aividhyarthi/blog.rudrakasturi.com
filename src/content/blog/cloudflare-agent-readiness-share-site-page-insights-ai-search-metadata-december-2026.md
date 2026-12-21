---
title: "Cloudflare Has a New AI Discovery Signal for Websites. What Its Agent Readiness Setting Actually Shares"
description: "Cloudflare's Agent Readiness controls can share domain and page metadata with participating AI and search services. The setting does not share page content or visitor data, and discovery does not guarantee citations."
date: 2026-12-21T09:00:00+05:30
author: "Rudra Kasturi"
categories: ["SEO","AI Search","Cloudflare"]
tags: ["Cloudflare","Agent Readiness","AI Crawlers","AEO","Website Metadata"]
draft: true
---

# Cloudflare Has a New AI Discovery Signal for Websites. What Its Agent Readiness Setting Actually Shares

Website owners are trying to understand how AI systems discover pages, decide what a page is about and select sources for answers. Cloudflare's Agent Readiness tools add another layer to that conversation by allowing participating AI and search services to receive selected website and page metadata.

The important point is what is shared and what is not. Cloudflare's documentation says the feature shares metadata about the domain and its pages, not the page content itself. The documentation describes network observations, page addresses, reachability, change signals and other insights used to help participating services discover pages and decide when to revisit them.

The setting is also not a promise of indexing, ranking, traffic or citations.

## What does the setting do?

Cloudflare's Agent Readiness overview includes a setting to share site and page insights with participating search and AI services.

According to Cloudflare's documentation, the setting is enabled by default for a domain unless the site owner turns it off. The documentation describes insights derived from Cloudflare's network observations, its verifier and its processing of page content. It does not promise that every page or request is represented.

The shared information is metadata about the domain and pages. Cloudflare says the feature does not send the full page content or visitor data.

## Why would an AI service need page metadata?

A website may contain thousands or millions of URLs. Metadata can help systems understand the structure of a site, identify page types and discover relevant URLs.

For example, an ecommerce website may have product pages, category pages, help articles and store location pages. Metadata that helps distinguish these page types can make discovery more organised.

But discovery is only an early step. A platform still decides whether to crawl, retrieve, index, rank, cite or use a page in a generated answer.

## What it does not guarantee

Cloudflare's documentation makes an important distinction: sharing insights does not guarantee that a participating service will crawl a page, index it, rank it, send traffic or cite it in an AI response.

This is similar to submitting a sitemap. It can help a search engine discover URLs, but it does not force the search engine to include them in results.

Website owners should not report the setting as an AI visibility improvement unless they can measure a real change in crawling, citations or qualified referral traffic.

## Should website owners leave it on?

There is no universal answer. A publisher may value wider discovery. A business with confidential or commercially sensitive URL structures may want a more cautious review.

Before changing the setting, website owners should ask:

1. What metadata is shared?
2. Which participating services can receive it?
3. Is the domain public or does it expose sensitive URL patterns?
4. Does the organisation have a policy for third party metadata sharing?
5. Can the team measure whether discovery leads to useful outcomes?

For most public websites, the decision should be made by the technical SEO or web platform owner with input from security and legal teams where necessary.

## How to evaluate the impact

Track the change over time using a simple measurement framework.

| Measure | What it tells you |
|---|---|
| Eligible URLs discovered | Whether more pages are being identified |
| Verified AI crawler visits | Whether participating services are visiting |
| Pages retrieved or indexed | Whether discovery leads to actual processing |
| AI citations | Whether pages appear as sources |
| Qualified referral sessions | Whether visibility creates measurable visits |

Do not combine these into one visibility score without explaining the difference between each stage.

## The larger point

AI discovery is developing into a technical layer of website management. Site owners are being asked to think about metadata, crawler access, page level permissions and how different systems use information.

Cloudflare's feature is one piece of that infrastructure. It can help share selected metadata, but it cannot guarantee what an AI service will do with it.

**Being discoverable to an AI system is not the same as being selected, cited or trusted by it.**

## Source

1. [Cloudflare: Share site and page insights in Agent Readiness](https://developers.cloudflare.com/agent-readiness/features/page-insights/)\n2. [Cloudflare: Making sites using Cloudflare easier to find, December 8, 2026](https://blog.cloudflare.com/ai-discovery)

*Editorial note: The setting and its defaults should be checked in the current Cloudflare dashboard and documentation before publication. The article does not claim that metadata sharing improves rankings or citations.*
