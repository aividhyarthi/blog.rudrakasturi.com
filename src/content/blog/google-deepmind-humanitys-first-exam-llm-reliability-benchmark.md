---
title: "Google DeepMind's Humanity's First Exam Exposes the Reliability Gap in Frontier LLMs"
date: 2026-11-29T11:30:00+05:30
description: "Google DeepMind's 544-prompt benchmark tests whether language models can answer everyday questions consistently, not just solve difficult tasks once."
tag: "LLM Research"
tldr: "Google DeepMind launched Humanity's First Exam on November 24, 2026. The benchmark contains 544 text and image prompts across 20 foundational capabilities and measures whether models answer consistently across repeated attempts and closely related question variants. Its technical report finds that high single-attempt scores can hide a substantial reliability gap, with visual perception responsible for 73% of remaining wrong answers."
categories: ["Google DeepMind", "LLMs", "AI Research", "AI Benchmarks", "Reliability"]
tags: ["Humanity's First Exam", "LLM Reliability", "Google DeepMind", "AI Benchmark", "Visual Reasoning"]
type: "article"
sources:
  - title: "Humanity's First Exam: Testing LLM reliability"
    url: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/humanitys-first-exam/"
    publisher: "Google DeepMind"
    reviewed: "2026-11-29"
  - title: "Humanity's First Exam: Measuring the Reliability Floor of LLMs"
    url: "https://storage.googleapis.com/deepmind-media/papers/hfe_tech_paper.pdf"
    publisher: "Google DeepMind"
    reviewed: "2026-11-29"
---

A language model can solve a difficult mathematics problem, write code or explain a scientific concept, and still fail at a simple task that a person would find obvious. That inconsistency is becoming one of the more important problems in evaluating frontier AI.

Google DeepMind introduced Humanity's First Exam on November 24, 2026. The benchmark is designed to measure whether language models can answer straightforward, everyday questions reliably, including when the wording or visual details change slightly.

The central argument is that a model's best score does not tell us how dependable it is. A system that answers correctly once but fails on a near-identical version may not be reliable enough for a real workflow.

## What is Humanity's First Exam?

Humanity's First Exam, or HFE, contains 544 text and multimodal prompts across 20 foundational capability areas.

The prompts are grouped into families. Each family begins with a seed question and includes related variants designed around simplicity, relatability and the surprise created when a capable model makes an elementary mistake.

Instead of measuring only whether a model can solve a question in one attempt, HFE examines whether it can remain correct across repeated attempts and related versions of the same task.

Google DeepMind has released a public subset and leaderboard through Kaggle and invited researchers and the wider community to submit additional questions. The competition is scheduled to run through December 15, 2026.

## The difference between capability and reliability

The technical report makes an important distinction between a model's capability ceiling and its reliability floor.

A single successful answer demonstrates that a model can solve a task under a particular attempt. Repeated success across variations provides a stronger signal that the capability is dependable.

The report evaluates 18 frontier and fast-tier models. It finds that the top five models reached 96% to 98% single-attempt accuracy, while average family reliability was 85.8%.

The reported family reliability scores ranged from 80.5% to 92.4% for those top five models. Across the wider set of 18 models, the reliability gap varied substantially.

This is not a claim that the models are generally only 85.8% accurate. It is a measure tied to the benchmark's repeated and variant-based evaluation method.

## Why visual perception remains a weakness

One of the most striking findings is that visual perception accounted for 73% of the remaining wrong answers.

The paper suggests that additional test-time reasoning produces much smaller gains on these visual tasks than on text and symbolic tasks.

This matters because AI products increasingly combine language with screenshots, photographs, charts, diagrams and user interfaces. A model may reason well about text but still misread a small visual detail that changes the answer.

For businesses deploying multimodal assistants, visual reliability should be tested separately rather than assumed from a model's overall benchmark score.

## What this means for AI developers and enterprises

**For model developers:** Evaluation should include repeated attempts and controlled variations, not only one-shot benchmark scores.

**For enterprise teams:** Test models on the small details that cause real operational errors, such as dates, labels, quantities, visual states and similar-looking options.

**For AI product teams:** A confidence score or a strong benchmark result should not replace verification for consequential actions.

**For researchers:** Public benchmark submissions can help expand the range of everyday tasks used to test model reliability.

A useful deployment metric is *variant reliability*: the percentage of closely related versions of a task that a model completes correctly across repeated runs. Report this alongside first-attempt accuracy, cost and latency.

## What the benchmark does not prove

HFE is a benchmark, not a complete measure of intelligence or real-world usefulness. Its results depend on the task set, model versions, prompting and evaluation protocol.

The public subset is only part of the benchmark. The leaderboard and technical report should be consulted for model-specific results rather than relying on one headline number.

The benchmark also does not show that models cannot perform complex work. It highlights a different problem: systems that perform impressively on difficult tasks may still be inconsistent on elementary ones.

## Frequently asked questions

### What is Google's Humanity's First Exam?

It is a Google DeepMind benchmark launched on November 24, 2026, designed to measure the reliability of language models on everyday text and image questions.

### How many questions are in Humanity's First Exam?

The benchmark contains 544 prompts across 20 foundational capability areas. The prompts are arranged into related question families.

### Why does Google DeepMind test repeated answers?

A model may answer one version correctly and fail on a slightly changed version. Repeated and variant-based testing helps reveal whether a capability is dependable rather than occasional.

### What was the average reliability reported?

The technical report says the top five models achieved average family reliability of 85.8%, despite single-attempt accuracy of 96% to 98%.

### What causes most of the remaining errors?

The report says visual perception accounted for 73% of incorrect answers that remained in the evaluation.

### Does Humanity's First Exam rank the best AI model overall?

No. It measures a specific aspect of model reliability on a defined benchmark. It should be considered alongside other evaluations of reasoning, coding, safety, cost and real-world task performance.

## The next AI race is about dependable answers

The industry has spent years celebrating models that can solve increasingly difficult problems. Humanity's First Exam asks a more practical question: can they keep getting ordinary things right?

For businesses and users, that may be the more important measure. A model that is brilliant in a demonstration but unreliable in small details still needs supervision.
