---
title: "Liquid AI Releases d1.3-ultra Decision Model With New Ranking and Extraction Skills"
date: 2026-12-01T07:35:00+05:30
description: "Liquid AI says d1.3-ultra improves decision tasks and ranks first on Artificial Analysis Decision Index 2.1, adding ranking, extraction and audio timestamp capabilities."
tag: "AI Models"
tldr: "Liquid AI announced d1.3-ultra on November 27. The company says it improves on d1.2-ultra across an internal benchmark suite and scores 76.4 on Artificial Analysis Decision Index 2.1. The release adds ranking, richer extraction and audio span outputs."
categories: ["AI", "LLMs", "AI Models", "Enterprise AI"]
tags: ["Liquid AI", "d1.3-ultra", "Decision Models", "Artificial Analysis"]
type: "article"
draft: true
sources:
  - title: "Liquid AI releases d1.3-ultra with rankings and audio timestamps"
    url: "https://ai.info/news/liquid-ai-d1-3-ultra-decision-model"
    publisher: "AI.info"
    reviewed: "2026-12-01"
  - title: "Liquid AI"
    url: "https://x.com/LiquidAI"
    publisher: "Liquid AI"
    reviewed: "2026-12-01"
  - title: "Artificial Analysis"
    url: "https://artificialanalysis.ai/"
    publisher: "Artificial Analysis"
    reviewed: "2026-12-01"
---
Liquid AI has released d1.3-ultra, the latest version of its decision-focused model family. The company describes it as its most capable decision model so far, with improvements in ranking options, extracting information from documents and audio, and following policies or instructions contained in supplied material.

The release is interesting because it focuses on structured decisions rather than the usual chatbot experience of generating long answers.

## What is a decision model?

A generative language model is usually asked to produce text, code or another output. A decision model is designed to return structured judgements, such as choosing an option, ranking alternatives or extracting specific facts.

That can be useful in workflows where a system needs a consistent output that another application can act on.

Examples include ranking supplier bids, extracting dates from receipts, checking documents against a policy or identifying where a statement appears in an audio recording.

## What Liquid says is new in d1.3-ultra

Liquid says d1.3-ultra was recursively improved from d1-ultra and performs better than d1.2-ultra across its internal suite of more than 100 benchmarks.

The announced capabilities include:

- **Rankings:** Order a set of options or return the top results.
- **Extraction:** Read numbers and dates from images and audio, including receipt totals or dates spoken in a recording.
- **Audio spans:** Return start and end timestamps for where a statement occurs in an audio clip.
- **Policy-aware decisions:** Make decisions using a supplied policy, guide or contract.
- **Uncertainty handling:** Refuse questions when the model does not have enough knowledge, according to the company.

Liquid also says the model was trained on a wider range of inputs, including scanned documents, receipts, tables, long reports, local date formats and more languages.

## The benchmark claim needs context

Liquid's announcement says d1.3-ultra reached 76.4 on Artificial Analysis Decision Index 2.1 and ranked first on that index at the time of the release.

This is a benchmark result, not proof that the model is best for every decision workflow. Teams should inspect the benchmark tasks, scoring method, competing model versions and test conditions before using a leaderboard position as a procurement decision.

## Availability

The model was announced as available through Liquid Console. The company said OpenRouter and Vercel availability would follow.

## What developers should test

A practical evaluation should use the same examples across candidate models.

1. Give each model the same policy document and decision cases.
2. Measure whether its output follows the policy, not just whether it sounds convincing.
3. Test scanned documents, tables and noisy audio separately.
4. Record accuracy, refusal behaviour, latency and cost.
5. Include adversarial instructions embedded inside documents to check whether the model treats them as data rather than commands.

The commercial opportunity for decision models is straightforward: they may help automate narrow, repeatable decisions that are currently handled through manual review or brittle rules. The real test is whether they do so reliably enough for the cost and risk of the workflow.

**Source note:** Product capabilities and internal benchmark improvements are attributed to Liquid AI. The Decision Index score is a third-party benchmark result and should be checked against the live leaderboard before publication.
