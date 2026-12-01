---
title: "Liquid AI's d1.3-ultra Ranks First on a Decision Model Index. Why AI Does Not Always Need to Generate Text"
date: 2026-12-01T08:05:00+05:30
description: "Liquid AI's d1.3-ultra scores 76 on the Artificial Analysis Decision Index. The model highlights a different path for AI systems that classify, score and choose rather than generate long answers."
draft: true
tag: "AI Research"
tldr: "Liquid AI's d1.3-ultra is a decision model designed to process text and images and return structured probabilities rather than generate a long natural language response. Artificial Analysis lists it first among 27 decision models with a score of 76, a reported median task time of 191 milliseconds and input pricing of $0.042 per million tokens. The ranking is a benchmark result, not proof that it is best for every business workflow."
categories: ["AI Models", "AI Research", "Enterprise AI", "Multimodal AI"]
tags: ["Liquid AI", "d1.3-ultra", "Decision Models", "Artificial Analysis", "AI Agents"]
type: "article"
sources:
  - title: "d1.3-ultra: Release, Decision Index Score, Performance & Price"
    url: "https://artificialanalysis.ai/decision-models/d1-3-ultra"
    publisher: "Artificial Analysis"
    reviewed: "2026-12-01"
  - title: "Decision-making AI d1.3-ultra emerges"
    url: "https://gigazine.net/gsc_news/en/20261130-liquid-ai-d1-3-ultra/"
    publisher: "GIGAZINE"
    reviewed: "2026-12-01"
  - title: "d1-ultra: Introducing the World's Best Decision Model"
    url: "https://www.liquid.ai/blog/d1-ultra"
    publisher: "Liquid AI"
    reviewed: "2026-12-01"
---

Most AI products are built around a familiar interaction. A person asks a question and the model generates an answer. But many business problems do not need a paragraph. They need a decision.

A manufacturing system needs to decide whether a component is defective. An insurance workflow needs to assess whether a claim matches the available evidence. A support platform may need to route a ticket to the right team. In these situations, a probability, classification or score can be more useful than a fluent explanation.

Liquid AI's d1.3-ultra is part of this different approach to artificial intelligence.

## What is d1.3-ultra?

d1.3-ultra is a multimodal decision model from Liquid AI. It accepts text and image inputs and returns structured decisions. Rather than generating a long sequence of tokens, a decision model can return probabilities for predefined choices or scores.

Artificial Analysis lists d1.3-ultra as number one among 27 models on its Decision Index, with a score of 76. The same listing reports a median task time of 191 milliseconds, a 66K context window and an input price of $0.042 per million tokens.

These are benchmark and provider listing figures. They should not be read as a guarantee of latency or cost for every application.

## How a decision model differs from a language model

A generative language model predicts and produces a sequence of tokens. That makes it useful for drafting, summarising, coding and open ended conversations.

A decision model is designed around a more constrained output. It may be asked whether an image contains a defect, which category a document belongs to, or how strongly a piece of evidence supports one of several outcomes.

Liquid's earlier explanation of its d1-ultra family describes three types of decision output:

**Yes or no:** Return a probability for a binary question.

**Choice:** Select from a defined set of labels and provide a probability for each.

**Score:** Place the input on a scale.

The advantage is that the output can be easier to integrate into software. The trade off is that the problem and possible answers need to be defined clearly.

## Why the benchmark result matters

Artificial Analysis evaluates decision models on more than simple accuracy. Its index includes decision quality and probability calibration, including whether the model's confidence is justified and whether its decision changes when a question is reworded.

That distinction is important. A system that is correct 90% of the time but expresses unjustified certainty in the remaining cases can create serious operational risk.

The index places d1.3-ultra first among the 27 models listed at the time of review. Its score is 76. The benchmark is useful for comparing models under a common test, but a company should still test its own data and error costs.

## Where decision models could be useful

Potential applications include:

1. **Manufacturing quality control:** Assess whether a product image shows a defect that needs human inspection.
2. **Insurance:** Compare claim documents and images against predefined evidence requirements.
3. **Customer support:** Classify incoming requests and route them to the right workflow.
4. **Retail operations:** Categorise product images or check whether a product matches a defined visual requirement.
5. **Document processing:** Score whether a form appears complete or requires further review.

These examples are possible use cases, not evidence that the model has been independently validated for regulated decisions.

## The important question is the cost of a correct decision

A useful enterprise test should compare decision models with general purpose language models on the same task.

Measure:

- Accuracy by category, not only the overall average.
- Calibration, especially when the model expresses high confidence.
- False positive and false negative rates.
- Human review time per 1,000 cases.
- End to end latency.
- Cost per correctly processed case.
- Performance when images are poor, incomplete or outside the training distribution.

The most useful metric is cost per accepted decision. It includes the model cost and the cost of human review, rework and mistakes.

## Why this matters for AI agents

Agents often need to decide what to do next. They may need to choose a tool, determine whether an action is safe, classify a result or decide whether a human should intervene.

A specialised decision model could potentially handle these bounded choices while a generative model handles conversation and complex reasoning. This suggests a hybrid architecture rather than one large model doing everything.

For example, an enterprise agent could use a language model to understand a customer's request, a decision model to classify the case and a rules engine to authorise the next action.

Such an architecture still needs clear audit trails and human approval for high impact decisions.

## What remains uncertain

A first place ranking on one index does not mean d1.3-ultra is the best choice for all tasks. Benchmark composition, model access, price, latency and application requirements all matter.

The model's performance on Indian languages, local documents, noisy images and domain specific workflows also needs separate evaluation before an organisation adopts it.

## Frequently asked questions

### What is a decision model?
A decision model returns structured outputs such as probabilities, classifications or scores rather than generating a long open ended response.

### What is Liquid AI d1.3-ultra?
It is a multimodal decision model from Liquid AI that accepts text and image inputs.

### What is its Artificial Analysis Decision Index score?
Artificial Analysis lists a score of 76 and ranks it first among 27 decision models at the time of review.

### Is d1.3-ultra faster than a language model?
The Artificial Analysis listing reports 191 milliseconds per task on its evaluation. This is not a universal comparison with every language model or deployment.

### Can decision models replace LLMs?
Not generally. They are better suited to bounded decisions, while language models remain useful for open ended language tasks. A combined system may be more practical.

### What should businesses test before deployment?
They should test accuracy, calibration, false decisions, latency, human review requirements and total cost per correctly completed task.

## Conclusion

d1.3-ultra is a reminder that the future of AI may not be built entirely around chatbots. Some of the most valuable systems will quietly classify, score and route information inside business workflows. The opportunity is real, but so is the need to measure decision quality rather than celebrate a leaderboard position alone.
