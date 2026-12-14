---
title: "What Drives AI Citations: Content, Retrieval or Brand Memory?"
date: 2026-12-14T09:20:00+05:30
description: "A study of 158,099 AI answers and 468,037 citations finds retrieval explains more citation variation than measured page properties within a website."
categories: ["AEO", "GEO", "SEO", "Research"]
tags: ["AI Citations", "Retrieval", "Brand Visibility", "Generative Search", "Research"]
tldr: "A study published on arXiv on October 10, 2026, analysed 158,099 answers and 468,037 citations across two commercial markets. It found that retrieval differences explained substantially more variation in which pages were cited than measured page properties within the same website. The paper also distinguishes a brand being named from a page being retrieved and cited."
sources:
  - title: "What Drives AI Citations? Content, Retrieval and Model Knowledge in Generative Engine Optimization"
    url: "https://arxiv.org/abs/2610.15033"
    publisher: "arXiv"
    reviewed: "2026-12-14"
playbook: false
draft: true
---

A brand can appear in an AI answer without its website being cited. A page can be well written and still never enter the set of sources an AI search system considers. These are two different visibility problems.

A research paper by Mahe Chen and Nick Koudas, published on arXiv on October 10, 2026, examines what drives AI citations. The study analyses two 90-day collections of commercial question answers across two contrasting markets, covering 158,099 answers and 468,037 citations.

Its central finding is that retrieval may matter more than many page-level optimisation changes.

## What the researchers measured

The study looks at generative search systems including ChatGPT, Gemini and Perplexity. It examines which pages are cited and compares page properties within the same website and across different websites.

The researchers find that pages whose titles and paragraphs match the questions people ask are more likely to be cited. Some properties, including FAQ blocks, structured data, summary boxes and page speed, appear more effective in comparisons across websites than when comparing pages within the same website.

However, measured page properties explain relatively little of the variation between pages on the same site.

## Retrieval explained more of the variation

The authors replayed questions through the engines' APIs to study the retrieval step.

They report that every page ChatGPT cites is among the pages its search process retrieved. The system rewrites user questions into sub-queries, and the pages retrieved for those sub-queries explain substantially more of the variation than measured page properties: 32% compared with 2.8% in the paper's analysis.

This is a useful distinction. A page cannot be cited if it is never retrieved. A page can be technically sound and contain relevant information, yet lose before the answer generation stage because it does not enter the candidate set.

## The role of brand memory

The paper also finds that the model's prior knowledge can shape its searches. It may include familiar brands in the queries it generates, prefer websites it already knows and name brands without citing a supporting page.

The authors report controlled experiments in which brand names changed product rankings even when the products had identical facts.

This suggests two separate outcomes:

- Brand recognition: the model knows or mentions a brand.
- Source visibility: the engine retrieves a particular page and cites it.

A company can improve one without necessarily improving the other.

## What this means for SEO and GEO

The findings suggest that publishers should not treat AI citation as a simple page formatting contest.

### Build pages around the questions users actually ask

Titles and main paragraphs should reflect the language and meaning of real questions. This is not an instruction to stuff exact-match keywords into every heading. It is a reminder to answer the underlying intent clearly.

### Make important information easy to retrieve

Product specifications, comparisons, definitions, pricing conditions, dates and supporting evidence should be expressed clearly. Avoid hiding essential information behind scripts or vague marketing copy.

### Build brand familiarity beyond the website

The paper's findings on brand memory suggest that brand recognition and third-party presence may influence which names appear in generated searches. This is not proof that any particular PR tactic will increase citations, but it reinforces the need for credible, consistent brand information across the wider web.

### Measure retrieval and citation separately

A brand mention report cannot tell a team whether its pages are being retrieved. A citation report cannot fully explain why the brand is or is not remembered.

Teams should monitor both outcomes, along with referral traffic and conversions.

## A practical diagnostic model

For each priority query, record four stages:

1. Was the brand mentioned?
2. Was the brand's website retrieved or cited?
3. Which specific page was cited?
4. Did the answer use the page's information accurately?

This helps separate awareness, retrieval, citation and information absorption.

## Frequently asked questions

### Does better content guarantee an AI citation?

No. The study finds that retrieval explains a larger share of citation variation than measured page properties within a website. Content relevance matters, but it does not guarantee that a page enters the candidate set.

### Can an AI model mention a brand without citing its website?

Yes. The researchers describe brand mentions that are not supported by a cited page.

### Does structured data guarantee visibility in AI search?

No. The study finds some structured page properties appear more useful in cross-website comparisons, but they explain little of the variation between pages within the same site.

### What should a publisher optimise first?

Start with technical accessibility, query relevance and the usefulness of the information. Then measure whether the page is retrieved and cited for a fixed set of questions.

## Research limitations

The paper studies particular markets, engines, time windows and datasets. Its findings should not be treated as universal laws for every industry or AI product. The authors release data and code, allowing further scrutiny and replication.

## The takeaway

A page has to be found before it can be cited. A brand has to be known before it may be named from model memory. These are connected but distinct challenges, and AEO reporting should stop combining them into one visibility number.
