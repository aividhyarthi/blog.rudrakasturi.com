---
title: "Answer Bubbles: Research Finds AI Search Can Create Different Information Realities"
date: 2026-12-14T09:30:00+05:30
description: "An EMNLP 2026 study of 11,000 queries finds source-selection biases across AI search systems and raises questions about publisher visibility and answer reliability."
categories: ["AI Research", "AEO", "GEO", "Media"]
tags: ["Answer Bubbles", "EMNLP 2026", "AI Search", "Source Diversity", "Publisher Visibility"]
tldr: "The EMNLP 2026 paper Answer Bubbles: Information Exposure in AI-Mediated Search examines 11,000 queries across five search systems. It finds citation source-selection biases, disproportionate representation of Wikipedia and longer sources, and reduced uncertainty language in AI summaries. The authors warn that identical queries can produce structurally different information environments."
sources:
  - title: "Answer Bubbles: Information Exposure in AI-Mediated Search"
    url: "https://aclanthology.org/2026.findings-emnlp.8/"
    publisher: "Association for Computational Linguistics, Findings of EMNLP 2026"
    reviewed: "2026-12-14"
playbook: false
draft: true
---

When two people ask the same question to different AI search systems, they may not see the same sources, the same evidence or even the same level of uncertainty.

A research paper presented in the Findings of EMNLP 2026 calls this problem an "answer bubble". The study, *Answer Bubbles: Information Exposure in AI-Mediated Search*, examines responses to 11,000 real search queries across five systems.

The authors are Michelle Huang, Agam Goyal, Koustuv Saha and Eshwar Chandrasekharan.

## What the study examined

The researchers compared five search experiences: vanilla GPT, Search GPT, Perplexity Search with Grok, Google AI Overviews and traditional Google Search.

They analysed three areas:

- Source diversity: which publishers and websites appeared in citations.
- Language: how the generated summary expressed certainty and uncertainty.
- Source-summary fidelity: how closely the generated answer represented the cited material.

The study found that generative search systems exhibit significant source-selection biases.

## Which sources are more visible?

The authors report that Wikipedia and longer sources are disproportionately represented in AI search citations. Cited social media content and negatively framed sources are substantially underrepresented.

This matters because the source mix in an AI answer is not necessarily a balanced sample of everything available on the web. A system may favour certain kinds of sources, formats or publishers.

For a publisher, the practical implication is that producing useful reporting is only one part of visibility. The system's source-selection process also shapes whether that reporting appears in the answer.

## AI summaries can sound more certain than their sources

The paper reports that incorporating search selectively reduces epistemic markers, or language that signals uncertainty, by up to 60%, while preserving confidence language.

In everyday terms, a source may say that something is possible, uncertain or still under investigation. The generated summary may reduce those signals and sound more definite.

This creates a risk for users. A confident summary is not necessarily evidence of a confident underlying source.

It also creates a responsibility for publishers and AI product teams to check whether summaries preserve qualifications, caveats and the strength of evidence.

## Why this creates answer bubbles

Traditional search gives users a list of links and leaves more of the source selection to the user. AI search selects and summarises material before the user sees it.

If different systems favour different sources, users can receive different versions of the information landscape. The authors describe this as a risk of structurally different information realities emerging from identical queries.

This is not the same as proving that every AI search result is biased in the same direction. The study compares particular systems and a defined set of queries. Its findings identify patterns in that sample.

## What publishers should do

1. Make reporting easy to attribute, with clear authorship, dates and source references.
2. State what is known, what is alleged and what remains uncertain.
3. Publish original evidence, data and first-hand reporting rather than relying only on summaries of other sources.
4. Make corrections and updates visible.
5. Track which publishers and source types appear across multiple AI search systems.
6. Review whether AI summaries preserve the caveats and context in the original article.
7. Avoid assuming that a citation in one engine means equivalent visibility in another.

## What AI product teams should measure

The paper also suggests that answer quality should not be judged only by fluency or whether citations are present.

A more complete evaluation should examine source diversity, source-summary fidelity, representation of uncertainty and whether the cited material actually supports the answer.

A system that produces a polished summary but strips away important uncertainty can mislead users even when it includes links.

## Frequently asked questions

### What is an answer bubble?

The term describes an information environment in which an AI search system's source selection and summaries shape what a user sees, potentially producing a different information reality from another system.

### How many queries did the researchers study?

The paper examines 11,000 real search queries across five systems.

### Did the study find that AI search favours Wikipedia?

The authors report that Wikipedia and longer sources are disproportionately represented in the citations in their study.

### Does the research prove that AI summaries are always less reliable?

No. It identifies patterns in source selection and summary language across the systems and queries studied. It does not establish that every answer is unreliable.

## Why this matters to the media industry

Publishers have spent years optimising for rankings, clicks and referral traffic. AI search introduces another layer: whether a publisher's reporting is selected, represented faithfully and attributed in the generated answer.

For news organisations, the goal should not be simply to appear in more answers. It should be to ensure that original reporting is discoverable and that its evidence and uncertainty survive summarisation.

## Research source

The paper is published in the Findings of the Association for Computational Linguistics: EMNLP 2026. The abstract and bibliographic details are available through ACL Anthology.
