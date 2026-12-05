---
title: "Alibaba's Qwen4 35B A3B Opens Up a New Model With a One Million Token Context Window"
date: 2026-12-05T18:00:00+05:30
description: "Qwen4 35B A3B is an open weight multimodal Mixture of Experts model with about 3.8 billion active parameters, a one million token context window and an Apache 2.0 licence."
categories: ["AI", "LLMs", "Open Source AI", "Alibaba"]
tags: ["Qwen4", "Qwen4 35B A3B", "open weight models", "Mixture of Experts", "long context", "Apache 2.0"]
tldr: "Qwen4-35B-A3B was published on December 4, 2026, with open weights under Apache 2.0. It has about 35 billion main parameters, about 3.8 billion active parameters per token and about 20.5 billion per layer embedding parameters, bringing the reported total to roughly 56 billion. It accepts text, images and video and supports a one million token context window. Model size, active parameters and total parameter accounting should not be confused."
sources:
  - title: "Welcome Qwen 4: Cutting-edge intelligence on-device"
    url: "https://huggingface.co/blog/qwen4"
    publisher: "Hugging Face, with the Qwen Team"
    reviewed: "2026-12-05"
  - title: "Qwen4 official repository"
    url: "https://github.com/QwenLM/qwen4"
    publisher: "Qwen Team"
    reviewed: "2026-12-05"
  - title: "Qwen4-35B-A3B model information"
    url: "https://help.aliyun.com/en/model-studio/qwen4-35b-a3b"
    publisher: "Alibaba Cloud"
    reviewed: "2026-12-05"
draft: true
playbook: false
---

Alibaba's Qwen team has released Qwen4-35B-A3B as an open weight model under the Apache 2.0 licence. Published on December 4, 2026, the model combines a Mixture of Experts architecture with a one million token context window and native support for text, image and video inputs.

The headline numbers need a little explanation. The model has around 35 billion main parameters and activates about 3.8 billion parameters per token. It also includes roughly 20.5 billion per layer n gram embedding parameters, taking the reported total parameter count to around 56 billion.

That distinction matters. A model with 3.8 billion active parameters is not the same thing as a model with only 3.8 billion parameters in total.

## What is Qwen4-35B-A3B?

Qwen4-35B-A3B is the first open weight checkpoint in the Qwen4 series described in the release. It is a multimodal Mixture of Experts model. Instead of activating every expert for every token, the model routes each token through a selected group of experts.

The architecture described by Hugging Face and the Qwen team includes 256 routed experts. The model uses a hybrid design that combines Gated DeltaNet with Qwen Sparse Attention.

The release includes weights under Apache 2.0 and support across tools such as Transformers, llama.cpp, vLLM, SGLang and MLX. Developers can use the weights and adapt the model within the terms of the licence.

## What do the parameter numbers mean?

| Specification | Reported figure |
|---|---:|
| Main model parameters | About 35 billion |
| Active parameters per token | About 3.8 billion |
| Per layer n gram embedding parameters | About 20.5 billion |
| Approximate total including those embeddings | About 56 billion |
| Context window | 1 million tokens |
| Input types | Text, image and video |
| Licence | Apache 2.0 |

The active parameter figure is useful for understanding the model's routing and computation. It should not be used as a shortcut for estimating memory requirements or the total size of the model weights.

## Why does a one million token context window matter?

A context window is the amount of information a model can consider within a single interaction. A one million token window can be useful when a task involves long documents, large codebases or a collection of related files.

For example, a research team could provide several long reports and ask the model to compare claims across them. A software team could work with a large codebase. A business could explore a large internal knowledge collection.

A large context window does not guarantee that every detail will be understood correctly. Long inputs still need good retrieval, clear instructions and careful verification. A model can overlook details, misinterpret conflicting information or produce a confident but incorrect answer.

## Why use a Mixture of Experts design?

A dense model typically uses the same broad set of parameters for each token. A Mixture of Experts model routes information through a subset of specialised components.

This can reduce the amount of model computation activated for each token compared with activating the entire parameter set. It can also make it possible to build a model with a larger total capacity.

However, active parameter count is only one part of the cost. Hardware, memory, quantisation, sequence length, attention implementation and serving software all influence real deployment requirements.

Teams should benchmark the model on their own workloads rather than assume that a 3.8 billion active parameter model will run like a conventional 4 billion parameter model.

## What can developers build with Qwen4?

The model's text, image and video input support makes it relevant to several types of applications.

**Document analysis.** Teams can process long reports, contracts and research material, subject to privacy and accuracy checks.

**Visual understanding.** A multimodal model can accept image inputs for tasks such as describing visual material or interpreting screenshots.

**Video understanding.** Native video input can support workflows that need to reason about sampled visual frames.

**Coding and agents.** The model can be evaluated for coding tasks and longer workflows that require a model to maintain context across several steps.

These are possible application areas, not guarantees that the model will outperform every competing system in each category.

## What does Apache 2.0 change?

The Apache 2.0 licence gives developers broad permission to use, modify and distribute the released software and model weights, subject to the licence terms and any applicable laws.

Open weights are important because teams can inspect and run a model in their own infrastructure rather than relying only on a hosted API. But open weights do not automatically make a deployment private, secure or inexpensive. Organisations still need to review hardware, access controls, data handling, model evaluation and operational costs.

## How should Indian businesses evaluate it?

Indian businesses should begin with a specific use case rather than choosing a model because its parameter count or context window looks impressive.

A sensible evaluation process is:

1. Select a real task, such as long document review, customer support or code assistance.
2. Create a test set using representative business data.
3. Compare output accuracy with the current model.
4. Measure latency, memory use and cost per completed task.
5. Test the model in relevant Indian languages if multilingual performance matters.
6. Review data privacy, licensing and security before deployment.

The useful metric is **cost per verified task**, not cost per token alone. A cheaper response that requires repeated human correction may be more expensive than a slightly costlier model that produces more reliable work.

## What should readers not assume?

Qwen4-35B-A3B is an open weight model, not proof that every organisation can run it efficiently on a laptop. A one million token context window does not guarantee perfect recall. A 3.8 billion active parameter figure does not mean the complete model contains only 3.8 billion parameters.

Benchmark comparisons should also be read with care. The release includes results from the model team and supporting ecosystem. Independent evaluation on the workloads that matter to a business is still necessary.

## Sources

- [Welcome Qwen 4: Cutting-edge intelligence on-device](https://huggingface.co/blog/qwen4) — Hugging Face and the Qwen Team, December 4, 2026.
- [Qwen4 official repository](https://github.com/QwenLM/qwen4) — Qwen Team.
- [Qwen4-35B-A3B model information](https://help.aliyun.com/en/model-studio/qwen4-35b-a3b) — Alibaba Cloud.
