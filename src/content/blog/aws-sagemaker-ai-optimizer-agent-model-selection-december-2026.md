---
title: "AWS Adds an AI Agent to Select, Test and Optimise Models in SageMaker"
description: "SageMaker AI optimizer uses an agent-guided workflow to evaluate foundation models and experiment with prompting, fine-tuning and hosting choices."
date: 2026-12-18T04:43:00+05:30
author: "Rudra Kasturi"
draft: true
categories: ["Artificial Intelligence","Technology"]
tags: ["AWS","Amazon SageMaker","AI Agents","Foundation Models","Cloud AI","Machine Learning"]
---

Amazon Web Services has introduced SageMaker AI optimizer, an agent-guided workflow designed to help machine learning engineers and data scientists select, evaluate, customise and host foundation models.

The announcement, published by AWS on December 17, targets a common enterprise problem: choosing a model is only the first step. Teams must also define quality measures, prepare evaluation data, compare approaches, tune models and decide how to host them within cost and latency limits.

## How the optimizer works

AWS says users describe the task and the quality bar they need. The agent then proposes a plan, evaluates available models from Amazon Bedrock and SageMaker JumpStart, and can run experiments ranging from prompt optimisation to fine-tuning.

The aim is to reduce the manual effort involved in testing multiple approaches. Instead of selecting a model based only on a public benchmark, a team can evaluate candidate models against its own task and requirements.

## Why model selection is difficult

A model that performs well on a general benchmark may not be the best choice for a company's specific workflow.

A customer support task may require accurate policy retrieval. A document extraction task may prioritise structured output. A coding task may need strong reasoning and tool use. Each has different quality, speed, security and cost requirements.

A useful evaluation should therefore include a representative test set, measurable success criteria and checks for failure cases. Without these, automated optimisation can simply make a system better at a weak test.

## The cost and quality trade-off

AWS positions the optimizer as a way to explore trade-offs between model quality, latency and cost. A smaller model may be sufficient for a repetitive task, while a more capable model may be needed for complex reasoning.

The agent-guided process can help teams compare options, but the recommendations still need validation. The result depends on the quality of the evaluation dataset, the metrics chosen and the constraints supplied by the team.

## What enterprises should check

Before using an automated model optimisation workflow in production, teams should:

1. Build an evaluation dataset that reflects real user requests.
2. Include difficult and unusual examples, not only common cases.
3. Measure accuracy, latency and cost together.
4. Check data residency and security requirements.
5. Compare the optimised model against a human-reviewed baseline.
6. Re-test when prompts, models or source data change.

## Why this matters for cloud AI

Cloud providers are moving beyond offering access to foundation models. They are building workflows that help customers choose, customise, deploy and monitor models.

That creates a new competitive layer around the model itself. The provider that makes model evaluation and deployment easier may become deeply embedded in an enterprise's AI development process.

AWS's announcement is a product capability update, not proof that an agent can automatically choose the best model for every business. The quality of the result still depends on the organisation's data, metrics and human review.

## Source

- [AWS Machine Learning Blog: From baseline to best model with SageMaker AI optimizer, December 17, 2026](https://aws.amazon.com/blogs/machine-learning/from-baseline-to-best-model-customizing-and-hosting-models-with-sagemaker-ai-optimizer/)
