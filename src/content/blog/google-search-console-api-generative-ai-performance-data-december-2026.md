---
title: "Google Adds AI Search Performance Data to Search Console API: What SEOs Can Measure Now"
date: 2026-12-10T06:00:00+05:30
description: "Google's Search Console API now exposes generative AI clicks, impressions and CTR, and supports verified social platform properties. Here is what the update enables and what it still cannot measure."
categories: ["SEO","AEO","Google Search","Analytics"]
tags: ["Google Search Console","Search Analytics API","AI Overviews","AI Mode","AEO Measurement","Generative AI","BigQuery","Social Search"]
tldr: "On December 9, 2026, Google added generative AI performance data and platform properties to the Search Console APIs. A new scope parameter can return clicks, impressions and CTR for generative AI features, with historical data from May 18, 2026. Query-level breakdowns and average position are not included in this API data. Platform properties for YouTube, Instagram, TikTok and X can also be queried and exported to BigQuery. This makes automated AI visibility reporting more practical, but it does not provide a complete measure of every AI assistant citation or mention."
sources:
  - title: "Generative AI performance data and platform properties in the Search Console API"
    url: "https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms"
    publisher: "Google Search Central"
    reviewed: "2026-12-10"
  - title: "Search Console API documentation"
    url: "https://developers.google.com/webmaster-tools/v1/searchanalytics/query"
    publisher: "Google for Developers"
    reviewed: "2026-12-10"
  - title: "Search Console platform properties"
    url: "https://support.google.com/webmasters/answer/16308546"
    publisher: "Google Search Console Help"
    reviewed: "2026-12-10"
image: "/images/search-console-ai-api/measurement-pipeline.svg"
draft: true
playbook: false
---

# Google Adds AI Search Performance Data to Search Console API: What SEOs Can Measure Now

For a long time, SEO teams have had a measurement problem with AI Search. They could see some AI feature performance in Search Console, but moving that information into their own dashboards and reporting systems was difficult.

Google has now taken an important step towards solving part of that problem.

On December 9, 2026, Google announced that generative AI performance data and platform properties are available through the Search Console APIs. Developers, publishers and SEO teams can now automate reporting instead of relying only on manual exports.

This is not a complete AI visibility measurement system. But it makes a useful part of the data more accessible.

## What has Google added?

Google's Search Analytics API now supports an optional `scope` parameter. When a request uses `scope: generativeAi`, the API can return clicks, impressions and click-through rate for generative AI features.

Google says the data covers features such as AI Overviews and AI Mode in Search, as well as generative AI features in Discover. It is available for Web text-based, Web multimodal and Discover search types.

Historical data goes back to May 18, 2026.

The important limitation is that the API does not include average position or query-level breakdowns for this generative AI scope. Supported dimensions and filters align with the relevant Search Console generative AI reports.

## Why does API access matter?

A dashboard is useful when someone can see it. An API becomes valuable when a team can connect the data to the systems it already uses.

With the new capability, an organisation can schedule daily or weekly reports, combine AI feature performance with its content calendar, compare countries and website sections, and set alerts when clicks or impressions change.

For example, a publisher managing several thousand pages could build a report that groups AI feature impressions and clicks by content category. The team could compare technology, finance, health and lifestyle pages without manually exporting multiple reports.

A marketing team could also join Search Console data with campaign, conversion and revenue information in its own warehouse.

## A simple example of the API request

Google's announcement provides an example request using the new scope:

```json
{
  "startDate": "2026-11-01",
  "endDate": "2026-11-30",
  "type": "web",
  "scope": "generativeAi",
  "dimensions": ["page"],
  "rowLimit": 10
}
```

The response can include page-level clicks, impressions and CTR. The figures in Google's published example are illustrative, not actual performance benchmarks.

The API also supports dimensions such as page, country, device and date, subject to the report's supported combinations.

## The other important addition: social platform properties

Google has also extended Search Console API support for platform properties. These properties allow eligible creators and site owners to measure how their YouTube, Instagram, TikTok and X content performs on Google Search.

The API can identify a platform property and its account handle through the Sites API. Platform properties can also be included in bulk data exports to BigQuery.

This is useful because brand discovery no longer happens only on a company's website. A video, creator profile or social post can appear in Google Search and become part of the discovery journey.

A business with a website and several social accounts can begin bringing more of that Google Search footprint into a single reporting environment.

## What this does not measure

This is where teams need to be careful.

The new API scope is for Google's own generative AI features. It does not provide a universal report of citations or mentions in ChatGPT, Claude, Perplexity or every other AI assistant.

It also does not tell an SEO team exactly which question caused an AI feature impression when query-level reporting is unavailable. And it does not provide a direct measure of whether a brand was recommended in an answer but never clicked.

That means AEO measurement still needs more than one data source.

## A practical measurement framework

We recommend separating AI search measurement into four layers.

| Layer | What to track | Where it comes from |
|---|---|---|
| Google AI feature performance | Clicks, impressions, CTR | Search Console API |
| Social discovery on Google | Search, Discover and News performance by platform property | Search Console API |
| Wider AI answer visibility | Brand and URL citations for a fixed set of questions | Controlled prompt testing |
| Business impact | Leads, subscriptions, sales and assisted conversions | Analytics and CRM |

Keep the questions, geography, device assumptions and testing schedule consistent when comparing AI answer visibility. AI responses can vary, so a one-off prompt test should not be treated as a stable market share number.

## What SEO teams should do now

First, ask the technical team to check whether the Search Console API integration can support the new generative AI scope. Next, map verified social platform properties and confirm which accounts can be included in reporting.

Then create a baseline. Track AI clicks, impressions and CTR by page, country and content category. Compare the trend with ordinary web performance, but do not combine the two into one unexplained metric.

Finally, connect the data to business outcomes. A page with high AI impressions but low clicks may still be valuable for brand discovery, but that assumption should be tested against branded search, direct traffic, assisted conversions and actual revenue.

## The real significance of this update

Google is making AI Search measurement more operational. That matters because SEO and AEO teams cannot manage what they cannot observe.

But the new API is one part of the measurement puzzle, not the entire puzzle. The strongest reporting model will combine Google's first-party performance data, controlled visibility testing across other answer engines and business outcomes.

The next stage of SEO reporting will not be about replacing rankings with one new AI score. It will be about understanding how people discover a brand across search, social and AI experiences, and whether that discovery leads to meaningful action.
