---
title: "From Citation Selection to Citation Absorption: A Better Way to Measure GEO"
date: 2026-12-14T09:40:00+05:30
description: "A 2026 research paper proposes measuring not only which pages AI search cites, but also how much their information is absorbed into generated answers."
categories: ["AEO", "GEO", "SEO", "Research"]
tags: ["Citation Absorption", "GEO Measurement", "AI Search", "Research", "Content Visibility"]
tldr: "An April 28, 2026 arXiv paper proposes a two-stage GEO measurement framework: citation selection and citation absorption. Using a controlled dataset of 602 prompts across ChatGPT, Google AI Overview/Gemini and Perplexity, it finds that citation breadth and the influence of cited pages can differ substantially."
sources:
  - title: "From Citation Selection to Citation Absorption: A Measurement Framework for Generative Engine Optimization Across AI Search Platforms"
    url: "https://arxiv.org/abs/2604.25707"
    publisher: "arXiv"
    reviewed: "2026-12-14"
playbook: false
draft: true
---

An AI search engine may cite ten pages in an answer, but that does not mean all ten pages influenced the answer equally. One source may provide the central explanation. Another may support a single fact. A third may appear in the citation list without contributing much visible information.

A research paper published on arXiv on April 28, 2026, proposes separating these outcomes. It calls them citation selection and citation absorption.

The paper, *From Citation Selection to Citation Absorption: A Measurement Framework for Generative Engine Optimization Across AI Search Platforms*, is by Zhang Kai, He Xinyue and Yao Jingang.

## Two stages of AI citation visibility

### Citation selection

This is the stage at which an AI search system triggers retrieval and selects sources to cite.

A page can only be cited if it enters the system's candidate set and is selected for the answer.

### Citation absorption

This is the next stage. It asks whether and how a cited page contributes to the final answer.

A page may supply a definition, a numerical fact, a comparison, a procedure or a piece of supporting evidence. The citation count alone does not reveal how much of that information is reflected in the answer.

The distinction is useful because citation quantity and information influence are not the same thing.

## What data did the researchers examine?

The paper analyses a public geo-citation-lab dataset covering:

- 602 controlled prompts.
- ChatGPT, Google AI Overview/Gemini and Perplexity.
- 21,143 valid search-layer citations.
- 23,745 citation-level feature records.
- 18,151 successfully fetched pages.
- 72 extracted page features.

The authors report that Perplexity and Google cite more sources on average, while ChatGPT cites fewer sources but shows higher average citation influence among fetched pages.

These are descriptive findings from the dataset and evaluation approach used in the paper. They should not be generalised to every query, geography or current product version.

## Why citation count is not enough

Imagine two websites.

Website A is cited in 40 AI answers, but its information is used only for a small supporting detail.

Website B is cited in 20 answers, but its pages provide the main comparison, key evidence or step-by-step explanation.

A dashboard that counts only citations may rank Website A higher. A measure of citation absorption could reveal that Website B has a stronger influence on the actual answer.

For publishers, that difference matters. Being visible as a source is valuable, but having original information used in the answer may be a different and more meaningful outcome.

## What kinds of pages show higher influence?

The paper reports that high-influence pages tend to be longer, more structured, semantically aligned and richer in extractable evidence.

Examples of useful evidence include:

- Clear definitions.
- Numerical facts.
- Comparisons.
- Procedures and step-by-step explanations.
- Information that directly addresses the prompt.

This does not mean every page should be made longer. Length is one observed characteristic in the study, not a standalone instruction to increase word count. A short page with the exact answer and strong evidence may be more useful than a long page filled with repetition.

## How SEO and AEO teams can apply this framework

A more useful reporting system should track at least two separate outcomes.

**Selection metrics**
- Number of answers that cite the page.
- Citation rate across a fixed query set.
- Share of citations against relevant competitors.
- Stability across repeated tests.

**Absorption metrics**
- Whether the answer uses the page's key facts.
- Whether the page supplies the main explanation or only a minor detail.
- Whether the answer preserves the page's qualifications and context.
- Whether the cited page is represented accurately.

A human review process can classify the role of a citation as primary evidence, supporting evidence, background context or incidental reference.

## A practical test for publishers

For each important query:

1. Save the full AI answer and all visible citations.
2. Open the cited pages and identify the facts or explanations they contain.
3. Check which of those facts appear in the generated answer.
4. Record whether the page supplies the central answer or only a supporting detail.
5. Repeat the test across engines and measurement occasions.
6. Compare the result with business outcomes such as referral sessions, leads or sales.

This process is more demanding than counting citations, but it gives content teams a clearer view of how their information is being used.

## Frequently asked questions

### What is citation absorption?

It is a measure of how much a cited page contributes to the content of an AI-generated answer.

### Is citation absorption the same as a citation rate?

No. Citation rate measures how often a page is cited. Citation absorption examines the page's influence on the generated answer.

### Does a higher citation count always mean greater GEO success?

Not necessarily. A page can be cited frequently but contribute little to the final answer. The two outcomes should be measured separately.

### Does this research prove that longer pages perform better?

No. The paper reports that high-influence pages in its dataset tended to be longer and more structured, but this is not proof that increasing page length will improve citation absorption.

## The takeaway

GEO measurement needs to move beyond the question "Did the AI cite us?" The next question is "What did the AI actually use from our page?"

Citation selection measures whether a source enters the answer. Citation absorption measures whether its information shapes the answer. Together, they offer a more useful view of AI search visibility.
