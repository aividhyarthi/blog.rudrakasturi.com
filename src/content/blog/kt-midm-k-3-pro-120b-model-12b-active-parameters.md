---
title: "KT Launches Mi:dm K 3.0 Pro: A 120B AI Model That Activates 12B Parameters"
date: 2026-12-16T11:15:00+05:30
description: "KT says its Mi:dm K 3.0 Pro model uses 12 billion active parameters from a 120 billion parameter architecture, targeting reasoning and enterprise agents."
tag: "AI Models"
tldr: "KT unveiled Mi:dm K 3.0 Pro on November 30, 2026. The company says the 120B-parameter model activates 12B parameters during inference and can run on one Nvidia B200 GPU. Performance and efficiency figures in this article are attributed to KT or its reporting."
categories: ["AI", "LLMs", "AI Models", "Enterprise AI"]
tags: ["KT", "Mi:dm K 3.0 Pro", "Mixture of Experts", "AI Reasoning"]
type: "article"
draft: false
sources:
  - title: "KT Releases Full Version of AI Model Mi:dm K 3.0 Pro"
    url: "https://www.thelec.net/news/articleView.html?idxno=16006"
    publisher: "The Elec"
    reviewed: "2026-12-01"
---
KT has unveiled the full version of Mi:dm K 3.0 Pro, a model designed for complex reasoning, coding, tool use and multi-step task automation. The announcement is notable for its architecture: KT says the model has 120 billion parameters in total but activates 12 billion during inference.

That distinction matters because a model's total parameter count does not tell the whole story about the computing needed to run it.

## What KT announced

According to The Elec's report on KT's November 30 announcement, Mi:dm K 3.0 Pro improves on its predecessor in reasoning, coding and external tool use. KT is positioning it for agentic AI systems that connect services and execute multi-step tasks.

The company says the model performed better than comparable Nvidia models in several categories of the AAII v5 evaluation, including advanced knowledge and reasoning, coding, tool use and multi-step automation. KT also said its results in mathematics, science and instruction following were comparable to DeepSeek 4.1 Flash.

These are company-reported benchmark claims. The technical report is expected later, so readers should treat the comparisons as preliminary until the full evaluation details are available.

## Why 120B total and 12B active matters

The model has 120 billion parameters, but only 12 billion are activated for a given inference pass, according to KT. This is a sparse activation approach commonly associated with Mixture-of-Experts architectures.

A useful analogy is a large organisation where only the teams needed for a particular task are called into a meeting. The organisation may be large, but every task does not require every person.

KT says this design reduces computing resource requirements by up to 80% compared with competing models and allows the model to run on a single Nvidia B200 GPU. Those efficiency figures are KT's claims, not an independently verified hardware benchmark in the announcement.

## Where KT plans to use it

KT plans to integrate Mi:dm K 3.0 Pro into Agentic On, its enterprise agent platform, and Token Factory, its multi-model platform. Preview versions have been deployed on Token Factory and OpenRouter. The company said it plans to publish a technical report and make the full version commercially available by the end of 2026.

## What enterprise buyers should evaluate

Before choosing a model for production, teams should compare more than parameter counts.

1. **Task accuracy:** Test the model on the workflows employees actually perform.
2. **Tool reliability:** Measure whether it calls the right tools and recovers from failed actions.
3. **Total inference cost:** Include hardware, tokens, latency and orchestration.
4. **Security and governance:** Check data handling, access controls and auditability.
5. **Independent benchmarks:** Wait for the technical report and reproduce important tests.

The important question is not whether a 120B model sounds larger than a 70B model. It is whether its active compute, accuracy and operating cost make it useful for a specific workload.

**Source note:** KT's performance and efficiency statements are attributed to the company through The Elec's reporting. The technical report and commercial release were still pending at the time of writing.
