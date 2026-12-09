---
title: "Why AI Search Engines Cite Some Pages and Ignore Others: Understanding the AgentGEO Research"
date: 2026-12-09T08:10:00+05:30
description: "AgentGEO research from Virginia Tech and Zhejiang University argues that diagnosing citation failures works better than applying generic GEO edits. What publishers should learn."
categories: ["SEO","AEO","GEO","AI Research"]
tags: ["AgentGEO","GEO","AEO","AI Search","AI Citations","Content Strategy","NeurIPS 2026"]
tldr: "The AgentGEO paper by researchers from Virginia Tech and Zhejiang University was first posted to arXiv on March 10, 2026, revised on November 23 and accepted at NeurIPS 2026. It proposes diagnosing why a page is not cited by an AI answer engine and applying targeted repairs rather than rewriting every page with generic GEO tactics. The authors report 15% to 40% relative citation-rate improvements across tested engines and methods while modifying about 5% of content. These are research benchmark results, not guaranteed improvements in live search traffic."
sources:
  - title: "Diagnosing and Repairing Citation Failures in Generative Engine Optimization"
    url: "https://arxiv.org/abs/2603.09296"
    publisher: "arXiv"
    reviewed: "2026-12-09"
  - title: "AgentGEO code repository"
    url: "https://github.com/zhihuat/AgentGEO_Code"
    publisher: "GitHub"
    reviewed: "2026-12-09"
  - title: "Research coverage and experiment details"
    url: "https://anythingengineoptimization.com/item/2026-12-07-geo-study-finds-adding-statistics-or-quotes-barely-changes-ai/"
    publisher: "AEO Wire"
    reviewed: "2026-12-09"
image: "/images/agentgeo/citation-diagnosis.svg"
draft: true
playbook: false
---

A website can be crawled, indexed and even retrieved by an AI search system, yet still fail to appear as a cited source in the final answer. That gap is becoming one of the central problems in Answer Engine Optimisation.

A research paper from Zhihua Tian, Yuhan Chen, Yao Tang, Jian Liu and Ruoxi Jia, affiliated with Virginia Tech and Zhejiang University, proposes a more specific way to address the problem. It introduces AgentGEO, a system designed to diagnose why a page was not cited and then make a targeted repair.

The paper was first posted to arXiv on March 10, 2026, revised on November 23 and accepted at NeurIPS 2026. The research has received fresh attention in the December 7 and 8 SEO news cycle, but it is not a paper first published in the last 24 hours. That date distinction matters.

## The problem with generic GEO advice

A lot of GEO advice follows a familiar checklist: add statistics, include expert quotes, cite authoritative sources, create short answers and use structured headings.

These practices can improve the usefulness of a page. But the paper asks a more precise question: why did an AI answer engine cite one page and ignore another page that was also relevant?

The authors argue that existing approaches often measure how much a document influences an answer rather than whether the document receives a citation. They also challenge generic rewriting methods that apply the same edits to every page.

A page may be ignored because it answers the wrong version of the question, lacks a key entity, uses outdated information or does not match the user's location. Adding three statistics will not fix those problems.

## What AgentGEO does

The system uses a taxonomy of citation failure modes. It compares an uncited document with material that was cited, identifies a likely reason for the failure and selects a targeted repair from a set of tools.

The process is iterative. The system diagnoses a problem, applies a limited change and tests whether the page becomes more likely to receive a citation. The goal is to improve the page without rewriting everything.

The authors report relative citation-rate improvements of 15% to 40% across tested engines and citation methods while modifying about 5% of the content. Their baselines changed a larger share of the text.

These results should be read as research findings under the paper's experimental conditions. They do not mean that editing 5% of any website will automatically increase its ChatGPT or Gemini citations by 40%.

## What publishers should learn

The practical lesson is to investigate the failure before editing the page.

A useful diagnostic process asks:

1. **Did the page answer the exact question?** A broad explainer may not answer a specific comparison or eligibility question.
2. **Are the important entities present?** Missing product names, locations, organisations or technical terms can make the page less useful.
3. **Is the information current?** Old prices, outdated rules and stale product details can weaken relevance.
4. **Does the page match the geography?** A global answer may not satisfy a question about India, a state or a local market.
5. **Can the answer engine identify the evidence?** Important claims should be clear, supported and easy to attribute.

## A practical AEO workflow

For a publisher, the process can be turned into a repeatable audit.

Start with a list of important user questions. Test those questions across a consistent set of AI answer engines. Record which sources are cited and which relevant pages are not. Compare the cited and uncited pages, identify the likely reason for the difference and make the smallest useful change.

Then repeat the same test. Keep the prompt, geography, engine, date and measurement rules consistent. Otherwise, a change in citations may be caused by a different question or a different model response.

A useful scorecard should track:
- Citation presence by query.
- Correctness of the cited passage.
- Page freshness.
- Entity and location coverage.
- Whether the page directly answers the question.
- The amount of content changed to achieve the improvement.

## What this means for RudraKasturi.com and publishers

For a personal knowledge website, a generic article about AI may not be enough to answer a specific question about an Indian publisher, a Google Search update or an enterprise implementation.

The page needs to contain the exact information that makes it a useful source: dates, named systems, context, practical implications and clear evidence.

That does not mean writing every article for a single chatbot. It means making the content genuinely answerable, specific and attributable.

## Diagnose before you optimise

AgentGEO offers a useful correction to the idea that AEO is mainly about adding more FAQs, statistics or keywords. Those elements can help when they solve a real content gap. They are not a universal formula.

The better approach is to identify why a page is not being cited, fix that reason and test the result. In AI search, the goal is not to make every page longer. It is to make the right page the clearest and most useful source for the question being asked.

![Editorial illustration](/images/agentgeo/citation-diagnosis.svg)
