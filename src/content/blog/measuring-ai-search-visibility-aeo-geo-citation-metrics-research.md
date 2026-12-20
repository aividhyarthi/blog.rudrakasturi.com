---
title: "AI Search Visibility Scores Can Mislead: A Research Guide to Measuring Citations"
date: 2026-12-14T10:20:00+05:30
description: "A November 2026 arXiv paper explains why AI citation rates are difficult to compare and why AEO and GEO reporting needs repeated measurements."
categories: ["AEO", "GEO", "SEO", "Research"]
tags: ["AI Search Measurement", "Citation Rate", "AEO Metrics", "GEO Metrics", "Research"]
tldr: "A November 26, 2026 arXiv paper models AI search visibility as the probability that a source appears for a particular query, engine, capture path and measurement occasion. It explains why two citation rates are rarely comparable and recommends at least two observations per query per occasion to separate random variation from real change."
sources:
  - title: "Measuring AI Search Visibility for AEO and GEO: What Citation Metrics from ChatGPT, Google AI Overviews and Perplexity Measure"
    url: "https://arxiv.org/abs/2611.36697"
    publisher: "arXiv"
    reviewed: "2026-12-14"
playbook: false
---

A brand's AI visibility score may rise from 20% to 35% in a monthly report. It is tempting to conclude that the brand has become more visible across AI search. But what if the second report used different questions, a different capture method or a different mix of engines?

A research paper published on arXiv on November 26, 2026, explains why AI search visibility measurements are more complicated than a simple percentage suggests.

The paper, *Measuring AI Search Visibility for AEO and GEO: What Citation Metrics from ChatGPT, Google AI Overviews and Perplexity Measure*, is by Soroush Mehri, Mehrdad Mehrbod, Mojtaba Ebadi and Maziar Gomrokchi.

## What does an AI visibility score actually measure?

The researchers argue that a citation rate or visibility score is an average of a more specific probability: the chance that a source is shown for a particular query, through a particular capture path, on a particular engine and measurement occasion.

That means a score is tied to the way it was collected.

Two reports may both call a metric "AI visibility" while measuring different things. One may test a fixed set of non-brand queries on ChatGPT. Another may test branded prompts across several engines. Their percentages should not be compared as if they were the same measurement.

## Why the numbers change

The paper describes several layers of variation.

### Query selection

A brand may perform well on questions that name it directly but poorly on discovery questions where the user describes a problem without naming a brand.

### Engine and platform

ChatGPT, Google AI Overviews and Perplexity do not necessarily use the same retrieval process, source selection or citation presentation.

### Query expansion

An engine may turn one user question into several internal sub-queries. An outside measurement tool usually cannot observe or control every one of these steps.

### Capture method

A report based on a browser session may not be directly comparable with one based on an API or another collection method.

### Measurement occasion

The same question can produce different answers at different times. A single observation can therefore overstate or understate a source's typical visibility.

## The paper's recommendation: repeat each query

The authors explain that separating random variation from genuine change requires at least two draws of each query per measurement occasion.

This does not mean two observations are always enough for a precise business decision. It means a single answer is not a sound basis for declaring a visibility gain or loss.

The paper also warns that confidence intervals calculated only by resampling queries can miss variation between measurement occasions. Adding more queries does not automatically solve every measurement problem.

## The citation list is not the entire retrieval process

Another important point is that the citations displayed beside an AI answer are not necessarily a complete record of every source that influenced the answer.

The visible citation list can be shaped by both the sources used to generate the answer and other features of the answer or interface. Treating the visible citations as a perfect log of retrieval can lead to biased conclusions.

For AEO teams, this means citation tracking should be reported as citation visibility, not as a complete reconstruction of the engine's internal source selection.

## A better AEO and GEO reporting template

A credible report should disclose:

1. The exact query set and whether prompts are branded or non-branded.
2. The AI engines and interfaces tested.
3. The date and time of each observation.
4. The capture method used.
5. The number of repeated observations per query.
6. Whether the metric counts brand mentions, linked citations or both.
7. Whether the source is the brand's own website or a third-party publisher.
8. The variation between observations, not just the average score.

A useful dashboard should keep separate measures for brand mention rate, citation rate, source share, citation stability and AI referral traffic.

## What this means for agencies and marketing teams

An agency should not claim that a brand has gained 15 percentage points of AI visibility unless the two measurement periods used comparable queries, engines, capture methods and sampling procedures.

For an enterprise, the same discipline matters when comparing brands or agencies. A vendor's score may be useful for tracking its own fixed methodology, but it should not automatically be compared with another vendor's score.

## Frequently asked questions

### Is AI visibility the same as AI citation rate?

Not necessarily. Some tools count brand mentions, some count linked citations and others combine several signals. The metric definition must be checked.

### How many times should each query be tested?

The paper recommends at least two draws per query per measurement occasion to help separate random variation from real change. More repetitions may be appropriate when decisions require greater confidence.

### Can AI citation scores from different vendors be compared?

Only if the query sets, engines, capture methods, timing and metric definitions are sufficiently aligned. Otherwise, the scores may represent different quantities.

### Does the paper prove that GEO tactics improve visibility?

No. The authors explicitly focus on what citation metrics measure and how they should be interpreted. They do not claim that particular optimisation actions improve visibility.

## The takeaway

AI visibility is not a single fixed property of a website. It is an observed outcome that depends on the question, engine, measurement method and time.

The next stage of AEO reporting should be less about publishing a bigger visibility percentage and more about showing how that percentage was measured.


## December 18, 2026: Three platforms, three different AI visibility metrics

A further industry comparison published by Search Engine Journal on December 18 highlights a practical reporting problem: Google, Microsoft and OpenAI do not expose the same type of AI visibility data.

The distinction is important when teams build a combined AEO or GEO dashboard.

| Platform and report | What the reported metric captures | What it does not establish |
|---|---|---|
| Google Search Console AI data | Impressions, clicks and CTR for links shown in AI Overviews and AI Mode | Every time a brand influenced an answer without a click |
| Bing Webmaster Tools AI Performance | Citations from a website in AI answers | The full set of user prompts or all brand exposure |
| ChatGPT Business Hub | Mentions that directly reference a website | Every unlinked brand mention or the full prompt journey |

These descriptions reflect the platform reporting discussed in the December 18 industry analysis. Product definitions can change, so check each platform's current documentation before building a client report.

The key point is that a click, a citation and a website mention are not interchangeable. A click records a visit. A citation indicates that a source was linked or referenced in an answer. A website mention is a different kind of visibility signal.

None of these reports, as described in the analysis, provides the exact prompts users entered. That makes it difficult to connect a visibility change to the precise question or stage of the customer journey.

### A practical reporting mechanism

Do not combine these platform numbers into one total or label them all as AI visibility.

Keep three separate measurement columns:

1. **AI referral activity:** clicks, sessions, conversions and revenue where the platform can identify them.
2. **Source citation visibility:** how often the website is cited for a fixed set of prompts or in the platform's own citation report.
3. **Brand presence:** direct website mentions and broader brand mentions, clearly separated.

For every number, record the platform, metric definition, query set if available, date range, capture method and whether the data is a platform report or an external sample.

The missing prompt data is not a small reporting inconvenience. It limits the ability to explain why a brand appeared, which user need triggered the answer and whether the mention influenced a later visit.

This is a reason to maintain a controlled prompt panel alongside first-party analytics, not a reason to treat third-party visibility scores as revenue.

Source: [Search Engine Journal, 3 AI Visibility Reports Measure 3 Different Things, December 18, 2026](https://www.searchenginejournal.com/google-bing-chatgpt-count-ai-visibility-3-different-ways-none-show-the-prompt/600603/).
