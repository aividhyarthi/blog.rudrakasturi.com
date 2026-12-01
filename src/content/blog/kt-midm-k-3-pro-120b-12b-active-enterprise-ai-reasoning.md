---
title: "KT's Mi:dm K 3.0 Pro Activates Just 12B of Its 120B Parameters. Why Enterprise AI Efficiency Matters"
date: 2026-12-01T08:00:00+05:30
description: "KT has released Mi:dm K 3.0 Pro, a 120B parameter mixture of experts model that activates 12B parameters during inference and is designed for reasoning, coding and enterprise automation."
draft: true
tag: "LLM Releases"
tldr: "South Korea's KT has unveiled Mi:dm K 3.0 Pro, a 120B parameter model that activates about 12B parameters during inference and can run on a single NVIDIA B200 GPU, according to the company. KT positions it for complex reasoning, coding, tool use and multi step enterprise automation. Its benchmark and efficiency claims are vendor reported and need independent testing."
categories: ["LLMs", "Enterprise AI", "Model Releases", "AI Agents"]
tags: ["KT", "Mi:dm K 3.0 Pro", "Mixture of Experts", "Enterprise AI", "Reasoning Models"]
type: "article"
sources:
  - title: "KT Releases Full Version of AI Model Mi:dm K 3.0 Pro"
    url: "https://www.thelec.net/news/articleView.html?idxno=16006"
    publisher: "The Elec"
    reviewed: "2026-12-01"
  - title: "KT, 고난도 추론 강화한 AI 모델 '믿:음 K 3.0 프로' 공개"
    url: "https://www.yna.co.kr/view/AKR20261130042600017"
    publisher: "Yonhap News Agency"
    reviewed: "2026-12-01"
---

Enterprise AI teams are discovering that model size alone does not decide whether an AI system is affordable. The cost of running a model repeatedly, connecting it to business tools and keeping it reliable under real workloads can matter more than a headline parameter count.

South Korean telecommunications company KT has introduced Mi:dm K 3.0 Pro with that problem in mind. The model has 120 billion parameters in total, but KT says it activates around 12 billion during inference. The company says this design allows the model to run on a single NVIDIA B200 GPU.

The release is notable because KT is selling a practical enterprise proposition: reasoning, coding, tool use and multi step automation without requiring every parameter to be active for every token.

## What is Mi:dm K 3.0 Pro?

KT describes Mi:dm K 3.0 Pro as an upgraded model focused on complex reasoning, coding, external tool use and agentic workflows. These capabilities matter when a model has to do more than answer a single question.

An enterprise agent may need to interpret a request, retrieve information from internal systems, call an API, check the result and complete a workflow. Each additional step creates more opportunities for delay, errors and compute costs.

KT says the model builds on the Korean language processing and reliability work of earlier Mi:dm versions while improving its ability to use external tools and handle complex tasks.

## Why 120B total and 12B active matters

The model uses a mixture of experts approach. In this design, different parts of the model are available for different kinds of computation, but only a selected portion is activated for a given inference step.

KT reports 120B total parameters and approximately 12B active parameters. It says this allows the model to run on one NVIDIA B200 GPU.

KT also claims computing resource requirements can be reduced by up to 80% compared with competing models. That figure is a company claim, not an independently verified cost benchmark. Actual savings will depend on workload, batch size, precision, serving software, context length and latency requirements.

The useful question for buyers is not simply how many parameters are active. It is how much a completed business task costs, including retries, tool calls, human review and infrastructure.

## What KT says about benchmark performance

KT says Mi:dm K 3.0 Pro outperformed comparable NVIDIA models in three categories of Artificial Analysis Intelligence Index v5: advanced knowledge and reasoning, coding and tool use, and complex task automation.

Yonhap also reported KT's claim that the model performed at a similar level to DeepSeek 4.1 Flash on mathematics, science and instruction following.

These results should be treated as reported benchmark claims until the technical report and reproducible evaluation details are available. A benchmark result does not automatically predict performance on a company's own documents, workflows or languages.

## Why enterprise buyers should pay attention

The model points to a broader change in enterprise AI purchasing. Organisations are moving from asking which chatbot gives the best answer to asking which system can complete a workflow at an acceptable cost and risk.

A useful evaluation should measure:

1. **Cost per completed task:** Include model tokens, tool calls, retries and infrastructure.
2. **Task completion rate:** Measure how often the system finishes without human intervention.
3. **Correction rate:** Record how often a human must repair the output or workflow.
4. **Latency:** Measure the time from request to completed action, not only model response speed.
5. **Failure recovery:** Test whether the agent can recognise a failed tool call and recover safely.
6. **Language quality:** Evaluate Korean, English and any other languages used by the organisation.

This gives a more meaningful comparison than parameter count or a single benchmark score.

## Availability and what remains to be seen

KT has linked Mi:dm K 3.0 Pro to its Agentic On enterprise agent platform and Token Factory multi model platform. Preview versions have been made available through Token Factory and OpenRouter. The Elec reports that KT plans to publish a technical report and make the full version commercially available by the end of 2026.

The technical report will be important. It should help clarify model architecture, evaluation methods, hardware requirements and the conditions behind the efficiency claims.

## What this means for the AI model market

The release is another sign that competition is not only about building the largest frontier model. Specialist and regional providers are trying to win enterprise workloads through efficient architectures, language strengths, deployment options and integration.

For India, the lesson is relevant to organisations building AI systems for banking, telecom, manufacturing, customer support and public services. A model that performs well in a benchmark but cannot be deployed economically is not an enterprise solution.

The strongest model for a business may not be the one with the largest parameter count. It may be the one that completes the required work accurately, securely and at a predictable cost.

## Frequently asked questions

### What is KT Mi:dm K 3.0 Pro?
It is an enterprise focused AI model from South Korea's KT, designed for reasoning, coding, tool use and multi step task automation.

### How large is Mi:dm K 3.0 Pro?
KT reports 120 billion total parameters, with approximately 12 billion activated during inference.

### Can it run on one GPU?
KT says the model can run on a single NVIDIA B200 GPU. Actual deployment requirements should be checked against the technical report and serving configuration.

### Is the 80% compute saving independently verified?
No. It is a claim made by KT. Independent tests using comparable workloads are needed to establish real world savings.

### Is Mi:dm K 3.0 Pro an open model?
The available reporting describes previews through KT's Token Factory and OpenRouter. The full model's commercial availability and access terms should be checked when KT publishes them.

### Why does active parameter count matter?
In a mixture of experts model, only selected parts of the network are used for a particular inference step. This can reduce computation compared with activating the full parameter set, although actual cost depends on the implementation.

## Conclusion

Mi:dm K 3.0 Pro is worth watching because it connects model architecture to a practical enterprise question: how much intelligence can an organisation deploy for each unit of compute? KT's claims are promising, but the technical report and independent workload testing will determine whether the efficiency advantage holds beyond the announcement.
