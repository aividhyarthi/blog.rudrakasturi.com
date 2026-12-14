---
title: "AgentGEO Research: Diagnose Why AI Search Does Not Cite Your Page"
date: 2026-12-14T09:00:00+05:30
description: "A Virginia Tech and Zhejiang University research paper proposes diagnosing citation failures before rewriting pages. Here is what AgentGEO tests and what publishers can learn."
categories: ["AEO", "GEO", "SEO", "Research"]
tags: ["AgentGEO", "AI Citations", "Generative Engine Optimization", "Research", "Content Strategy"]
tldr: "The AgentGEO paper, first posted to arXiv in March 2026 and revised in November, proposes diagnosing why a page is not cited before changing it. Its authors report more than 40% relative improvement in citation rates while modifying about 5% of content, compared with 25% for baseline approaches. The results come from the paper's benchmark and experiments, not a guarantee of gains on every live search engine."
sources:
  - title: "Diagnosing and Repairing Citation Failures in Generative Engine Optimization"
    url: "https://arxiv.org/abs/2603.09296"
    publisher: "arXiv"
    reviewed: "2026-12-14"
  - title: "Original GEO tactics deliver smaller AI visibility gains in new study"
    url: "https://searchengineland.com/original-geo-tactics-smaller-ai-visibility-gains-new-study-503843"
    publisher: "Search Engine Land"
    reviewed: "2026-12-14"
playbook: false
draft: true
---

A page can be useful, accurate and well written and still fail to appear in an AI-generated answer. The usual response is to rewrite the page, add more statistics, insert FAQs or increase the word count.

A research paper called *Diagnosing and Repairing Citation Failures in Generative Engine Optimization* argues for a more targeted approach. Instead of applying the same checklist to every page, it asks why a particular page is not being cited and then selects a repair that matches the failure.

The paper was first posted to arXiv on March 10, 2026 and later revised. Its authors are Zhihua Tian, Yuhan Chen, Yao Tang, Jian Liu and Ruoxi Jia.

## What is AgentGEO?

AgentGEO is an agentic system designed to diagnose citation failures and apply targeted repairs. The paper organises failure modes across stages of a citation pipeline and connects those failure types to a library of possible interventions.

The system compares a page with the content that was selected or cited, identifies why the page may have lost, and chooses a relevant change. It then evaluates whether the change improves citation performance.

This is different from a generic content optimisation tool. The system is designed to identify the reason for failure before recommending an edit.

## What the researchers reported

The authors report that AgentGEO achieved more than 40% relative improvement in citation rates while modifying approximately 5% of page content. They compare this with baseline approaches that modified around 25% of the content.

The researchers also report that generic optimisation can harm some long-tail content and that some pages face problems that content editing alone cannot solve.

These results are promising, but they need context. They come from the authors' benchmark and experimental setup. A relative improvement in a controlled test is not the same as a guaranteed increase in traffic or citations across Google AI Overviews, ChatGPT, Gemini and Perplexity.

## The practical idea: diagnose before rewriting

For an SEO or content team, the most useful lesson is to separate different reasons a page may not be cited.

### 1. Technical access failure

The page may not be accessible to a crawler or retrieval system. JavaScript rendering, blocked resources, access restrictions, broken canonical signals or excessive boilerplate can interfere with discovery and extraction.

### 2. Intent mismatch

The page may discuss the right broad subject but fail to answer the specific question. A page about a product category may not answer a comparison question, a compatibility question or a buyer's use case.

### 3. Missing evidence

The page may make claims without enough verifiable detail. It may lack original data, named sources, concrete examples, clear definitions or the information needed to support a comparison.

### 4. Weak structure

The answer may be buried under introductions, repeated marketing language or unrelated sections. A retrieval system may not identify the most useful passage.

### 5. Competitive gap

A competing page may answer the query more directly, contain more useful evidence or have clearer information. Rewriting the page without understanding that difference can waste effort.

## A practical diagnostic workflow for publishers

1. Select a fixed set of questions that matter to the page.
2. Run those questions across the target AI search engines and save the answers and citations.
3. Check whether the page is technically accessible and whether its main content can be extracted.
4. Compare the cited page with your page for intent, evidence, specificity, freshness and structure.
5. Classify the failure before editing.
6. Make the smallest change that addresses the diagnosed issue.
7. Repeat the same query tests and record the result.
8. Keep a control group of pages that are not edited, so ordinary engine variation is not mistaken for an optimisation gain.

## How this changes large-scale SEO

For a site with tens of thousands of category, product or editorial pages, rewriting everything is expensive and difficult to measure.

A diagnosis-led system can prioritise pages where the problem is clear and the business value is high. It can also prevent teams from applying the same generic template to pages with very different problems.

For ecommerce, a product page may need clearer compatibility information or a more complete specification. A category page may need a better explanation of how products differ. A news article may need stronger attribution and original reporting. The repair should follow the problem.

## Frequently asked questions

### Does AgentGEO prove that a page can force an AI engine to cite it?

No. The paper proposes a diagnostic and repair approach and reports improvements in its experimental settings. It does not guarantee citation by every commercial AI engine.

### Does the research say to change only 5% of every page?

No. The 5% figure describes the average amount of content modified in the reported AgentGEO experiments. It is not a universal editing target.

### Is AgentGEO the same as traditional SEO?

No. It focuses on diagnosing why pages fail to receive citations in generative search workflows. Technical accessibility and relevance remain important, but the evaluation target is different.

### Should teams stop adding statistics and FAQs?

No. They should use them when they solve a real information gap. The research argues against applying generic edits without diagnosing the page's actual problem.

## What to take away

The most useful GEO question is not "How do we make this page more AI friendly?" It is "At which stage does this page fail, and what is the smallest repair that addresses that failure?"

That question turns GEO from a writing exercise into a measurable diagnostic process.

## Research limitations

The reported results depend on the benchmark, candidate documents, models and evaluation method used by the authors. Publishers should reproduce the tests on their own query sets and live platforms before assuming that the reported lift will transfer.
