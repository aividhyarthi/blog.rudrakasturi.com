---
title: "AI Search May Read Your Website in Passages, Not Just Pages. What SEOs Should Understand"
description: "DEJAN's research on 'grounding snippets' offers a useful model for thinking about passage-level retrieval in AI search — but it's a third-party technical analysis, not Google's confirmed production algorithm."
date: 2026-12-28T09:55:00+05:30
categories: ["SEO", "AEO", "GEO", "Google"]
tags: ["AI Search", "Grounding Snippets", "Passage Retrieval", "DEJAN"]
tldr: "DEJAN's analysis of 'grounding snippets' — the short extracts AI search tools pull from a page to ground an answer — estimates roughly 2,000 words of grounding per query across short, extractive chunks, with only about a third of an average page's content reaching that context. This is vendor-reported analysis, not an official Google disclosure, but it's a useful lens for how content teams should structure pages."
sources:
  - title: "Grounding snippets"
    url: "https://dejan.ai/posts/grounding-snippets"
    publisher: "DEJAN"
  - title: "SRO & Grounding Snippets"
    url: "https://dejan.ai/blog/sro-grounding-snippets/"
    publisher: "DEJAN"
draft: false
author: "rudra-kasturi"
featured: false
---

A common assumption in SEO is that a search engine evaluates a page and decides where it should rank. AI search makes the process more complicated: a system may need to retrieve only the sections that help answer a particular question, then combine information from several sources.

DEJAN — the SEO and AI-search research firm run by Dan Petrovic — has published detailed analysis on what it calls "grounding snippets": the short extracts an AI answer system pulls from a page to ground its response. It's an important distinction to be precise about: this is a third-party technical analysis informed by DEJAN's own tooling and testing, not Google's official confirmation of the exact retrieval pipeline used in live Search or AI Mode. Treat the specific figures below as DEJAN's own reported findings.

## Why passage-level retrieval matters

Imagine a 2,500-word guide about buying a washing machine. A person asks whether an inverter motor reduces electricity use. The most useful part of the page may be a short section explaining how the motor works, what affects power consumption and what the buyer should compare — the rest of the article may not be needed for that specific answer.

DEJAN's analysis, drawn from thousands of queries, reports roughly 2,000 words of grounding per query on average, built from short extractive chunks rather than long passages, and estimates that only around a third of a page's content typically reaches that grounding context — a share that falls further as pages get longer. DEJAN also notes the extraction is largely extractive rather than abstractive: the system tends to lift near-exact sentences rather than paraphrase them, and the snippets themselves are generally used for a single turn and then discarded. This is why content teams should make important information easy to find and understand, not just present somewhere on the page.

## How to make a section independently useful

A strong section should:
1. State the subject clearly.
2. Answer one identifiable question.
3. Explain the reason behind the answer.
4. Include relevant figures or evidence where available.
5. State limitations and exceptions.
6. Link to supporting information when useful.

This doesn't mean turning every page into a list of disconnected answers — context still matters. The goal is to make each section clear without making the whole article repetitive.

## What publishers should change

Start by reviewing pages that attract impressions but don't generate useful engagement. Check whether the page answers the main query early, whether facts are buried, and whether headings describe the actual subject.

For ecommerce, make product specifications, compatibility, ingredients, price context and usage instructions easy to locate. For news publishers, clearly identify the event, date, people involved and verified facts.

The opportunity isn't to write for a hypothetical AI extractor. It's to write content that's genuinely easier for both people and retrieval systems to understand — and DEJAN's own caution is worth repeating: a model's self-reported grounding citations can be wrong, so don't treat an AI tool's claimed sources as automatically reliable either.
