---
title: "Gemini Considers More Brands Than It Recommends. A DEJAN Study Finds a 64.7% Omission Rate"
date: 2026-11-30T10:10:00+05:30
description: "DEJAN compared 65,816 Gemini 4 Hydrogen API calls and found that answers often omit brands named in post-hoc thought summaries. Why being considered is not the same as being recommended."
tag: "AEO Research"
tldr: "DEJAN analysed 65,816 Gemini 4 Hydrogen API calls across 301 tracked brands between November 13 and 28, 2026. In 64.7% of calls, the final answer omitted at least one brand named in the API's post-hoc thought summary. The reported rate was 48.3% for memory-only calls and 83.4% when Google Search was enabled. These figures describe calls with at least one omission, not the share of every brand mention discarded. The study suggests that candidate visibility and final recommendation visibility should be measured separately."
categories: ["AEO", "GEO", "LLMs", "AI Search", "Research"]
tags: ["Gemini", "Brand Visibility", "DEJAN", "Recommendation Rate", "AI Search Research"]
draft: true
sources:
  - title: "Inside Gemini's Thinking: Brands Considered but Not Recommended"
    url: "https://dejan.ai/blog/"
    publisher: "DEJAN"
    reviewed: "2026-11-30"
  - title: "Gemini Brand Omissions Rise With Search Grounding"
    url: "https://aeosherpa.com/news/gemini-brand-omissions-rise-with-search-grounding"
    publisher: "AEO Sherpa"
    reviewed: "2026-11-30"
---

A brand can enter an AI system's shortlist and still disappear before the answer reaches the user. That gap is the subject of a new DEJAN analysis of Gemini 4 Hydrogen.

The study examined 65,816 API calls collected between November 13 and 28, 2026, covering 301 tracked brands. DEJAN compared brands named in the API's post-hoc thought summaries with the brands that appeared in the final answers.

Its headline finding: in 64.7% of calls, the final answer omitted at least one brand named in the thought summary. The reported rate was 48.3% for memory-only calls and 83.4% for calls with Google Search enabled.

The result is interesting for AEO and GEO teams, but the denominator matters. The 64.7% figure is the share of calls with at least one omission. It does not mean Gemini discarded 64.7% of all individual brand mentions.

## What did DEJAN measure?

DEJAN says it collected 65,816 calls through its AI visibility tracking platform. The calls covered 301 tracked brands and used two conditions:

- 35,088 calls answered from model memory without Google Search.
- 30,728 calls with Google Search enabled.

The researchers compared brand names in the thought summary returned by the API with brand names in the final answer.

The thought summary is a post-hoc written account returned by the API. It is not a direct transcript of a model's private internal reasoning. It should be treated as an observable API output, not as a complete window into the model's hidden thought process.

This distinction is important. The study measures differences between two outputs that the API exposes. It does not prove exactly what happened inside the model.

## The headline numbers

| Measure | All calls | Memory only | Google Search enabled |
|---|---:|---:|---:|
| Calls with at least one named brand omitted | 64.7% | 48.3% | 83.4% |
| Average brands named in thought summaries | 8.7 | 6.7 | 10.8 |
| Average brands omitted per call | 2.2 | 1.4 | 3.2 |
| Mean billed thinking tokens | 965 | 755 | 1,205 |

DEJAN also reports a narrower measure for its tracked brands. In 15,811 calls where a tracked brand appeared in the thought summary, the final answer omitted that tracked brand in 1,591 calls, or 10.1%. The corresponding figures were 7.3% for memory-only calls and 12.3% with Google Search.

These measures answer different questions. The 64.7% figure asks whether a call contained at least one omission among all brands detected in the summary. The 10.1% figure looks specifically at tracked-brand instances under the study's definition.

## Why did the omission rate rise when Search was enabled?

DEJAN reports that Google Search expanded the average candidate list from 6.7 brands per summary to 10.8. It also increased the average number of omitted brands per call from 1.4 to 3.2.

One possible interpretation is that search introduces more candidate brands into the answer-building process. A larger candidate set gives the system more options to evaluate, and not every candidate will fit the final response.

The study's position analysis also suggests that the order in which a brand appears matters. In memory-only calls, brands named later in the summary were more likely to be omitted. In search-enabled calls, the pattern changed: some earlier memory recalls were dropped while brands introduced through search survived later in the list.

This is an observation from DEJAN's test design. It should not be converted into a universal rule that search always reduces a brand's chance of recommendation.

## Four reasons a brand may disappear

DEJAN's examples point to four recurring explanations:

**1. Product exits.** A brand may be remembered but no longer offer the product or service being requested.

**2. Rebrands and uncertainty.** The model may recall an older name or be unsure whether a product line still exists.

**3. Category fit.** A brand may operate in an adjacent category but not be the best match for the user's exact requirement.

**4. Verification gaps.** If the model cannot find enough reliable information about a brand, it may choose a better-documented alternative.

The fourth point has direct implications for GEO. Accurate product details, current availability, clear service descriptions and credible supporting sources help users and retrieval systems verify what a brand actually offers.

## Why this matters for AI visibility reporting

Most AI visibility tools measure the final answer. That is useful because the final answer is what the user sees. But it does not reveal every candidate that was considered and later omitted.

DEJAN's study suggests a useful distinction between:

- **Candidate presence:** a brand appears in the API thought summary.
- **Final answer presence:** a brand appears in the response.
- **Recommendation:** the response actively suggests the brand for the user's need.
- **Citation:** the answer links to a source supporting its claims.

These should not be collapsed into one visibility score.

A proposed metric is *Recommendation Survival Rate*:

Recommendation Survival Rate = tracked brand appearances in final answers ÷ tracked brand appearances in the corresponding thought summaries × 100.

This is an operational metric proposed for controlled API experiments. It is not an official Gemini metric, and it should only be calculated when the API output and test design make the two stages comparable.

For ordinary prompt monitoring, record the final answer, whether the brand is recommended, the cited URL, the model version, whether grounding was enabled and the date of the test.

## What brands should do

**Keep product facts current.** Update discontinued products, pricing, service availability, geographic coverage and ownership details.

**Make category fit explicit.** Explain exactly who the product serves, what problem it solves and where it is not suitable.

**Publish verifiable evidence.** Use product documentation, case studies, specifications, customer support pages and independent references.

**Test memory and search separately.** A model's stored associations and its live retrieval behaviour are different conditions.

**Measure recommendations, not just mentions.** A brand appearing in an answer is not automatically a brand being recommended.

## What the study does not prove

The research is an industry study conducted by DEJAN, a company operating in AI visibility. It is not a peer-reviewed academic benchmark. Its results depend on the selected model, API output, prompt design, brand set, date range and detection method.

The data concerns Gemini 4 Hydrogen API calls. It should not be generalised to every Gemini product, every consumer conversation or other LLMs.

Most importantly, the study does not establish that 64.7% of individual brand mentions disappear. It reports the proportion of calls containing at least one omission.

## Frequently asked questions

### What does the 64.7% Gemini brand omission figure mean?

It means that 64.7% of the 65,816 calls contained at least one brand named in the API thought summary that did not appear in the final answer. It is not the percentage of all brand mentions discarded.

### How many brands and calls did DEJAN study?

The study covered 65,816 Gemini 4 Hydrogen API calls and 301 tracked brands, collected between November 13 and 28, 2026.

### Did Google Search increase omissions?

In this dataset, calls with Google Search enabled had a higher share of calls with at least one omission: 83.4%, compared with 48.3% for memory-only calls. Search also expanded the candidate list, so the result should be interpreted within this study's design.

### Is a Gemini thought summary the model's full reasoning?

No. It is a post-hoc summary returned by the API. It should not be described as a complete transcript of private internal reasoning.

### What is Recommendation Survival Rate?

It is a proposed measure comparing tracked brand appearances in final answers with appearances in comparable thought summaries. It is useful for controlled experiments, not an official Google metric.

### Does being omitted mean a brand is invisible to Gemini?

No. It means the brand did not appear in the final answer under that particular prompt and test condition. The brand may still be retrieved, mentioned in another answer or cited from another source.

## From being considered to being chosen

The study highlights a distinction that matters to brands investing in AEO and GEO. A system can encounter a brand without recommending it. A brand can be mentioned without being cited. And a cited page can support an answer without making the brand the preferred option.

The useful objective is not to appear in every candidate list. It is to be a relevant, current and verifiable choice for the user's actual need.
