---
title: "Google Explains How Structured Data Reaches AI Mode. JSON-LD Is Not Read at Query Time"
date: 2026-12-05T09:45:00+05:30
description: "A Search Central Live Zurich slide shows Schema.org markup moving through Google's processing and entity indexing pipeline before supporting AI Overviews and AI Mode."
categories: ["Google", "SEO", "AEO", "Structured Data"]
tags: ["Schema.org", "JSON-LD", "Google AI Mode", "AI Overviews", "indexed entities", "structured data"]
tldr: "A slide shown at Search Central Live Zurich on December 4 illustrates a pipeline in which Schema.org markup is processed, cleaned and filtered into indexed entities. AI Overviews and AI Mode can use those entities. The slide rejects the idea that AI Mode reads raw page JSON-LD directly at query time. Structured data is not mandatory for generative AI search, but it remains useful for supported Search features and for describing entities clearly."
sources:
  - title: "Google: Schema.org Feeds Indexing Pipelines, Not AI Mode Directly"
    url: "https://www.searchenginejournal.com/google-shows-how-structured-data-reaches-ai-mode-answers/600308/"
    publisher: "Search Engine Journal"
    reviewed: "2026-12-05"
  - title: "Introduction to structured data markup in Google Search"
    url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data"
    publisher: "Google Search Central"
    reviewed: "2026-12-05"
  - title: "AI features and your website"
    url: "https://developers.google.com/search/docs/appearance/ai-features"
    publisher: "Google Search Central"
    reviewed: "2026-12-05"
image: "/images/google-structured-data-ai-mode-pipeline.svg"
draft: true
playbook: false
---

Google has clarified an important technical detail about structured data and AI Search. AI Mode does not simply open a webpage and read its raw JSON-LD at the moment a user asks a question. A slide shown at Search Central Live Zurich on December 4 illustrates a longer process: website markup is discovered and processed, cleaned and filtered into indexed entities, and those entities can then support Search features including AI Overviews and AI Mode.

That distinction matters for SEO and AEO teams. It explains why adding a Schema.org block to a page is not the same as handing a live instruction directly to an AI model. Structured data enters Google's broader crawling, processing and indexing systems first.

## The technical workflow Google showed

The slide reported by Search Engine Journal presents the following sequence.

![Workflow showing how Schema.org markup is processed into indexed entities before it can support AI Overviews and AI Mode](/images/google-structured-data-ai-mode-pipeline.svg)

1. **The website publishes Schema.org markup.** The markup may be expressed as JSON-LD or another supported format.
2. **Google discovers and processes the page.** The crawler must be able to access the page and its structured data.
3. **Google cleans and filters the information.** The reported slide describes processing that turns markup into structured information Google can use.
4. **The information becomes indexed entities.** The resulting entity information can support Search features.
5. **Search features use the indexed information.** The slide connects indexed entities with rich results, panels, AI Overviews and AI Mode.

The central point is the separation between markup on a website and information available in Google's index. The diagram is a simplified recreation of the slide reported at the event, not a complete description of Google's internal systems.

## Does AI Mode read raw JSON-LD directly?

According to the reported slide, no. It labels the idea that AI Mode reads raw page JSON-LD directly at query time as a myth.

This is a useful correction to a common assumption. Some discussions about AEO make it sound as if an AI system reads every schema property on a page whenever a user asks a question. The workflow shown at Zurich points to a different model. Markup is processed into indexed entities before it is used by Search features.

This does not mean that AI Mode ignores structured data. It means the route from markup to an AI answer passes through Google's processing and indexing systems.

## Does this make Schema.org obsolete?

No. The opposite conclusion would be just as misleading.

Google's public guidance says structured data is not required to appear in generative AI search features. It also explains that supported structured data can help pages qualify for rich results and helps Google understand the information on a page.

The event slide also appears to challenge two extreme positions: that structured data has become obsolete, and that structured data alone is the native language of the web. The more practical interpretation is that structured data is one reliable way to describe facts, but it does not replace useful content, crawling, indexing or quality systems.

A product page still needs accurate product details. An article still needs a clear headline, author, dates and substantive reporting. Organization markup still needs to describe the real organization. Markup cannot make an unsupported claim true.

## What SEO and AEO teams should do

| Task | What to implement | How to verify |
|---|---|---|
| Choose relevant types | Use only Schema.org types that accurately describe the page | Compare markup with visible page content |
| Keep entities consistent | Use stable names, URLs and identifiers for the same entity | Check Organization, Product and author references |
| Match visible facts | Keep prices, availability, dates and ratings consistent with the page | Compare structured data with rendered content |
| Validate syntax | Check required properties and data types | Use Google's Rich Results Test where applicable |
| Monitor indexing | Confirm important pages can be crawled and indexed | Use URL Inspection and Search Console |
| Review changes | Record when markup or page content changes | Maintain a release log |

The goal is not to add as many properties as possible. It is to describe the page accurately and consistently.

## A simple example

Imagine an Indian ecommerce website selling a laptop.

The visible page says the product is a 14 inch laptop, costs ₹74,999, is sold by a named merchant and is currently in stock. Its structured data should describe the same product, price, currency, availability and seller.

If the price changes on the page but the structured data still reports the old price, the markup is no longer a trustworthy description. If the page does not visibly support a claim, adding that claim to JSON-LD does not make it reliable.

For an editorial page, the same principle applies to headline, author, publication date and modification date. Structured data should represent the page, not an idealised version of it.

## What this means for AEO and GEO

The development should change how teams explain the role of schema in AI visibility.

Structured data can help search systems identify entities and facts. It does not guarantee that a page will be retrieved, selected as a source or cited in an AI response. Those outcomes depend on additional systems and the relevance and quality of the information.

A useful measurement model separates three stages:

- **Markup quality:** Is the structured data valid and consistent with the page?
- **Search understanding:** Is the page crawled, indexed and represented correctly?
- **AI visibility:** Does the page appear or get cited for relevant questions?

Do not use a rise in schema coverage as proof that AI citations will increase. Measure each stage separately.

## What is still unknown

The event slide does not reveal every internal processing step, how frequently entity information is refreshed or how Google resolves conflicting facts from different sources. It also does not provide a ranking formula for AI Mode.

The public documentation remains the operational reference for supported structured data and Search eligibility. The event material adds a useful explanation of the pipeline, but it should not be treated as a new schema requirement.

## Related reading

- [Does schema markup help your website get cited by AI search engines?](https://blog.rudrakasturi.com/does-schema-markup-help-ai-search-engines-cite-your-website/)
- [Is schema useful for LLMs?](https://blog.rudrakasturi.com/is-schema-useful-for-llms-the-impact-of-schema-on-search-and-content-visibility/)

## Sources

- [Google: Schema.org Feeds Indexing Pipelines, Not AI Mode Directly](https://www.searchenginejournal.com/google-shows-how-structured-data-reaches-ai-mode-answers/600308/) — Search Engine Journal, reporting on the December 4 event slide.
- [Introduction to structured data markup in Google Search](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) — Google Search Central.
- [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) — Google Search Central.
