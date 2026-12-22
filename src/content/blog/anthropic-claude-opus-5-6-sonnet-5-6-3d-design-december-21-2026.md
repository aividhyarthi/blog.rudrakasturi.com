---
title: "Claude Can Now Build 3D Models and Work With Visual Designs. Anthropic Launches Opus 5.6 and Sonnet 5.6"
description: "Anthropic's December 21 model release expands Claude's coding, visual reasoning, chart reading and 3D design capabilities. What changed, who can use the models, and what teams should test."
date: 2026-12-22T11:25:00+05:30
categories: ["Artificial Intelligence", "Anthropic", "Developer Tools"]
tags: ["Anthropic", "Claude Opus", "Claude Sonnet", "AI Models", "3D Design"]
tldr: "Anthropic released Claude Opus 5.6 and Claude Sonnet 5.6 on December 21, adding stronger chart reading, front-end development, simulation and 3D design capabilities. Sonnet 5.6 is now the default model for free Claude accounts."
draft: false
---

Anthropic has released Claude Opus 5.6 and Claude Sonnet 5.6, two models aimed at coding, analysis and professional work. The announcement matters for a reason beyond another model score. Anthropic is positioning Claude as a system that can work across code, charts, diagrams, visual interfaces and 3D designs, not just produce text.

The company says Opus 5.6 is better at reading sources carefully, checking its work, understanding dense charts and documents, building simulations and visualisations, supporting front end development, and producing 3D models, images and videos. These are company claims and should be tested against independent evaluations and real workflows.

Sonnet 5.6 is designed for everyday coding and high volume professional tasks. Anthropic says it is more dependable for activities such as fixing bugs, drafting reports and filling forms. It has also made Sonnet 5.6 the default model for free Claude accounts.

## Availability and pricing

Anthropic says both models are available across its platforms, including its own Claude apps, AWS, Google Cloud and Microsoft Foundry. Opus 5.6 is available to paid Claude users. Sonnet 5.6 is available to free users as the default model.

On the Claude Platform, Anthropic lists Opus 5.6 at $4 per million input tokens and $20 per million output tokens. Sonnet 5.6 is listed at $2 per million input tokens and $10 per million output tokens. These are API token prices, not subscription prices.

Anthropic says thinking is always on for both models. Developers should check the release notes before changing existing applications because the company also documents changes to structured outputs and thinking summaries.

## Why visual and spatial reasoning matters

A model that can interpret a chart is useful. A model that can interpret a chart, inspect a design, modify code and verify the result can become part of a production workflow.

Consider a product team designing a new consumer device. A traditional workflow may involve separate tools for reading the product brief, analysing engineering drawings, writing interface code, generating a 3D mock-up and preparing documentation. A stronger multimodal model could assist across several of these stages.

That does not mean it can replace engineering review. A plausible looking 3D model is not proof that a component can be manufactured safely, and a visual explanation is not a substitute for testing.

## What businesses should test

Teams should evaluate the models against their own work rather than rely only on launch benchmarks.

1. Give the model a long technical document and ask it to identify assumptions, contradictions and missing evidence.
2. Test whether it can read charts and diagrams accurately, including small labels and unusual scales.
3. Ask it to modify a real front end component and run the available tests.
4. Compare a generated 3D concept with engineering constraints and manufacturing requirements.
5. Measure correction time, human review time, error rate and cost per completed task.

A useful metric is verified task completion, not the number of tokens generated. Track the share of tasks that pass human review without material correction.

## The bigger competition

The frontier model race is increasingly about how much useful work a system can complete across different formats. Coding remains important, but visual reasoning, tool use and sustained professional tasks are becoming part of the same competition.

Anthropic's release is a product announcement, not independent proof that every capability works reliably. Businesses should test it on representative workloads, compare it with existing models and keep human approval for consequential decisions.

## The safeguards behind Opus 5.6 and Sonnet 5.6

The model launch also includes a significant change to how Anthropic controls access to certain capabilities. In its December 22 update and model safety materials, Anthropic says the new models may redirect some requests to earlier versions when its safeguards are triggered.

The company identifies several restricted areas:

1. Cybersecurity research, including much malware analysis, red teaming, reverse engineering and penetration testing. Anthropic says ordinary secure software development should continue to work.
2. Selected advanced biological research, including some work in virology, toxicology and molecular design.
3. Much research in cryptography, number theory, complexity theory and quantum algorithms, along with selected adjacent mathematical fields.
4. LLM pretraining research involving data, tokenizers, architectures, optimizers and scaling. Anthropic says this additional pretraining classifier applies to Opus 5.6, not Sonnet 5.6.

Anthropic estimates that fewer than 0.5% of sessions are affected by the cybersecurity and biology safeguards, and fewer than 0.1% by the cryptography and pretraining restrictions. These are the company's own estimates, measured across its products. Anthropic acknowledges that legitimate work may be flagged and says affected requests can be routed to earlier models.

The company says it delayed Opus 5.6's public deployment while improving safeguards. It also says it has delayed its own next major pretraining run by at least six weeks and piloted an internal deployment delay for more capable models.

This creates a difficult policy question. If an AI model can materially accelerate the development of future models or identify weaknesses in widely used encryption, should access be restricted for external users while the developer continues related internal research? Anthropic says internal research is also subject to limits and that it supports policies applying to all frontier developers. That position, and the practical effect of the restrictions, deserve independent scrutiny.

These controls are not a blanket ban on cybersecurity, biology, mathematics or AI research. They are targeted restrictions described by Anthropic, and their false positive rates and effectiveness need external evaluation.

**Sources and evidence**

- Anthropic, Claude Opus 5.6 and Claude Sonnet 5.6 announcement, December 21, 2026: https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
- Claude product changelog and availability details: https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6

The capabilities, pricing and availability described above are attributed to Anthropic. Independent validation is still required.
