---
title: "A 3,505-Case Study Tested ChatGPT on Medical Images and Text. What Did It Find?"
description: "A 2026 Nature npj Health Systems study evaluated GPT-5.4 on 3,505 multimodal clinical challenge cases. Its 85.2% average accuracy is meaningful within the benchmark, not a measure of real-world clinical readiness."
date: 2026-12-16T07:15:00+05:30
author: Rudra Kasturi
categories: ["Artificial Intelligence", "AI Research", "Healthcare Technology"]
tags: ["ChatGPT research", "GPT-5.4", "multimodal AI", "medical AI benchmark", "LLM evaluation"]
draft: true
---

# A 3,505-Case Study Tested ChatGPT on Medical Images and Text. What Did It Find?

A large language model that can read text and interpret images is being tested against increasingly complex tasks. In healthcare, that capability matters because clinical decisions often depend on both written patient information and visual evidence.

A study published in *npj Health Systems* in 2026 evaluated ChatGPT-5.4 on 3,505 multimodal clinical challenge cases drawn from The Lancet, the New England Journal of Medicine (NEJM) and JAMA. Across 10 independent runs, the model achieved mean accuracy of 85.2%.

That is a substantial benchmark result. It is not proof that ChatGPT can safely diagnose patients or replace a doctor.

## How the researchers tested the model

The researchers assembled 3,505 cases from three medical journal challenge collections: 499 from The Lancet, 1,076 from NEJM and 1,930 from JAMA.

Each case included a clinical description, one or more medical images, a multiple-choice question and a validated answer. The researchers ran GPT-5.4 independently 10 times and examined how performance varied with the type of task and the information supplied.

The overall mean accuracy was 85.2%, with a reported 95% confidence interval of 84.1% to 86.3%.

Accuracy differed by source: 86.1% for The Lancet cases, 82.6% for NEJM and 86.4% for JAMA.

## Images added value in this benchmark

The study reports that combining text and images produced a 6.8% relative increase over text-only input. Accuracy was also associated with factors such as the number of images, image-type diversity, vignette length and whether the task was diagnostic or non-diagnostic.

This matters because multimodal AI should not be evaluated as if it were only a text chatbot. A model may perform differently when it receives a photograph, scan or other visual input alongside a written case.

However, the result belongs to this particular dataset and test design. It does not establish that every medical image task will benefit by the same amount.

## Why 85.2% is not a clinical safety score

The cases were structured challenge questions with known answers. Real clinical care involves incomplete records, changing symptoms, patient history, physical examination, uncertainty and consequences when a decision is wrong.

A multiple-choice benchmark also differs from a clinician's full responsibility to decide what to test, explain risks, communicate with a patient and follow up.

The researchers' analysis is useful for measuring model performance under controlled conditions. It does not demonstrate that the model is ready for unsupervised clinical use.

## What the study says about human and AI collaboration

The paper also examined a simulated voting ensemble using historical online responses from NEJM participants. Adding a model prediction improved accuracy in the study's design, with the largest reported increase in harder cases.

This is an interesting research direction: AI may contribute another perspective rather than act as the final decision-maker. But a simulated ensemble is not the same as a prospective clinical trial in which doctors use the system during patient care.

## A better way to read AI benchmark claims

When a company or research paper reports that an AI model achieved a particular accuracy, ask five questions:

1. What exact task was tested?
2. How many examples were included?
3. Were the answers independently validated?
4. Was the model tested once or across repeated runs?
5. Does the benchmark resemble the real-world setting where the model may be used?

A high score on a narrow benchmark can be useful evidence without being a guarantee of broad capability.

## Implications beyond healthcare

The same evaluation discipline applies to finance, law, education, journalism and customer service. A model that performs well on a structured test may still fail when information is incomplete, the question is ambiguous or the user needs an action rather than an answer.

Businesses should test AI on representative tasks from their own environment, measure errors as well as successes and keep human oversight for high-impact decisions.

## The takeaway

The 3,505-case study provides a useful example of how multimodal AI can be evaluated at scale. Its 85.2% mean accuracy and reported benefit from combining text and images are findings worth following.

But benchmark performance is one part of the evidence. Clinical reliability, safety and real-world usefulness require additional evaluation.

**Source:** Li et al., "Evaluating ChatGPT for decision-making in multimodal clinical cases: accuracy, influencing factors, and human-AI voting ensemble", *npj Health Systems*, volume 3, 2026. The study reports 3,505 cases and 10 independent GPT-5.4 runs.

**Limitations:** This article summarises one model on a structured journal-based benchmark. It does not compare every current model, establish clinical readiness or provide medical advice.
