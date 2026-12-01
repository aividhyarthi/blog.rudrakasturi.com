---
title: "KRAFTON's Raon-1 Mini Packs a 256K Context Into a Compact Open Model. The Local AI Angle"
date: 2026-12-01T08:10:00+05:30
description: "KRAFTON AI has released Raon-1 mini, an open weight mixture of experts model with 28.8B total parameters, 4.3B active parameters and a 262K context window."
draft: true
tag: "Open Models"
tldr: "KRAFTON AI's Raon-1 mini is an open weight 28.8B parameter mixture of experts model that activates 4.3B parameters per token and supports a 262,144 token context window. Its model repository documents NVFP4 deployment with a full 256K context in 24 GB of VRAM. The model is especially focused on Korean, while also supporting English and agent tool calling."
categories: ["Open Source AI", "LLMs", "AI Infrastructure", "AI Agents"]
tags: ["KRAFTON", "Raon-1 mini", "Open Weights", "Mixture of Experts", "Local AI"]
type: "article"
sources:
  - title: "Raon-1 mini model repository"
    url: "https://github.com/krafton-ai/Raon-1-mini"
    publisher: "KRAFTON AI"
    reviewed: "2026-12-01"
  - title: "Daily LLM news, Monday, 30 November 2026"
    url: "https://toolsift.ai/llm-news/2026-11-30/"
    publisher: "ToolSift"
    reviewed: "2026-12-01"
---

The open model race is increasingly about what developers can run on hardware they can actually access. A model may have impressive benchmark scores, but if it requires an expensive multi GPU server, many teams cannot experiment with it locally.

KRAFTON AI's Raon-1 mini takes a different route. Its model repository describes a compact mixture of experts model with 28.8 billion total parameters, 4.3 billion active parameters and a context window of 262,144 tokens.

KRAFTON is known internationally as the company behind PUBG. Its AI release is notable because it brings a Korean focused model into the growing market for open weight systems that developers can inspect, adapt and run themselves.

## What are the model specifications?

According to the KRAFTON AI repository, Raon-1 mini has:

- 28.8B total parameters.
- 4.3B active parameters per token.
- 262,144 token context length.
- 25 layers using a hybrid attention design.
- Support for tool calling and agent workflows.
- MXFP8 and NVFP4 formats.

The repository describes the architecture as a mixture of experts model with 18 linear attention layers and seven full attention layers. Six routed experts and one shared expert are active for each token.

## The 24 GB memory claim

One of the most interesting claims in the repository concerns local hardware. KRAFTON documents an NVFP4 configuration that can fit a full 256K context request within 24 GB of VRAM, with a BF16 key value cache.

This is a model specific configuration, not a promise that every computer with a 24 GB graphics card will run it smoothly. Actual performance depends on the GPU, runtime, memory reserved by other processes, batch size and serving setup.

Still, the ability to experiment with a long context model on a single consumer class GPU could make local evaluation more accessible to developers and smaller research teams.

## Why the context window matters

A 256K context window can allow a model to process a large amount of text in one request. That may help with long documents, code repositories, research material and multi step tasks.

But context length is not the same as reliable recall. Developers should test whether the model can find information accurately when it is buried in a long prompt, and whether quality falls as the context grows.

A useful test is to place known facts at different positions in a long document and measure retrieval accuracy, contradiction handling and answer consistency.

## A model built with Korean in mind

KRAFTON describes Raon-1 mini as demonstrating strong Korean performance and solid English capabilities. This focus matters because open models often vary widely in their performance across languages.

For Indian developers, the wider lesson is important. A model's global benchmark score does not establish its ability to understand Telugu, Hindi, Tamil, Kannada or other Indian languages. Local language quality needs its own evaluation using real user prompts, code switching, spelling variation and regional vocabulary.

## Agent and developer support

The repository documents tool calling support for agentic workflows and mentions compatibility with tools such as Hermes Agent, Pi and OpenCode. It also provides a DFlash2 draft model for speculative decoding.

That makes the release relevant beyond chat applications. Developers can investigate whether the model can act as one component in a coding assistant or local agent workflow.

Tool calling should still be tested carefully. A model producing valid structured output is not the same as an agent completing a task safely.

## What developers should test

Before choosing Raon-1 mini, evaluate it on a repeatable workload:

1. **Language quality:** Test Korean and English, plus the languages relevant to your users.
2. **Long context retrieval:** Place key facts throughout a 256K document and measure accuracy.
3. **Tool reliability:** Test malformed arguments, unavailable tools and recovery from failed calls.
4. **Memory use:** Measure actual VRAM use at different context lengths.
5. **Speed:** Record time to first token and total generation time.
6. **Task quality:** Compare it with similar open models on your own tasks.

The most useful measure is cost per successful task on the hardware you already own.

## What remains uncertain

The model repository provides architecture and deployment information, but independent evaluations across languages and real world workloads are still needed. The memory table is useful technical guidance, but developers should reproduce the setup before planning production deployment.

## Frequently asked questions

### What is KRAFTON Raon-1 mini?
It is an open weight language model from KRAFTON AI, designed with strong Korean performance and support for English and agent workflows.

### How many parameters does it have?
The repository lists 28.8 billion total parameters and 4.3 billion active parameters per token.

### What is its context window?
It supports up to 262,144 tokens, or approximately 256K tokens.

### Can it run on a 24 GB GPU?
KRAFTON documents an NVFP4 setup that supports a full 256K context within 24 GB of VRAM. Actual performance depends on the hardware and software configuration.

### Is Raon-1 mini open source?
KRAFTON publishes the model repository and weights as an open weight release. Developers should check the repository's licence and usage terms before commercial deployment.

### Is it useful for Indian language applications?
It may be worth testing as an efficient open model, but its Korean and English strengths do not establish performance in Indian languages. Separate language benchmarks are necessary.

## Conclusion

Raon-1 mini is interesting because it combines a long context window, sparse activation and a documented local deployment path. The real test is not the specification sheet. It is whether developers can reproduce the memory claims and achieve reliable results on their own languages and workloads.
