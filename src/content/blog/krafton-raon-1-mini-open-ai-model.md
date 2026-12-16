---
title: "KRAFTON Releases Raon-1 Mini, a 30B Open AI Model Built for Reasoning and Agent Tasks"
date: 2026-12-16T09:55:00+05:30
description: "KRAFTON AI has released Raon-1 mini, an Apache 2.0 model with a 30B-A4B mixture-of-experts design, long context and Korean-language strengths."
tag: "AI Models"
tldr: "KRAFTON AI's Raon-1 mini is a 30B-A4B mixture-of-experts model released under Apache 2.0. Its model card lists 262,144-token context, six reasoning levels and benchmark results across reasoning, coding and agent tasks."
categories: ["AI", "LLMs", "AI Models", "Open Source AI"]
tags: ["KRAFTON", "Raon-1 mini", "Open Models", "Mixture of Experts"]
type: "article"
draft: false
sources:
  - title: "Raon-1 mini model card and benchmark results"
    url: "https://github.com/krafton-ai/Raon-1-mini"
    publisher: "KRAFTON AI"
    reviewed: "2026-12-01"
  - title: "Krafton's AI scores 401 on college entrance exam with Raon-1 Mini"
    url: "https://www.mt.co.kr/en/tech/2026/11/25/2026112515184181223"
    publisher: "MT"
    reviewed: "2026-12-01"
---
KRAFTON AI has released Raon-1 mini, an open-weight language model designed for Korean conversation, reasoning and agentic tasks. The model is described as a 30B-A4B mixture-of-experts system and is distributed under the Apache 2.0 licence, according to its official model repository.

The release is notable because KRAFTON is better known internationally as the company behind PUBG and other games. Its AI work shows how game publishers are also investing in foundation models and developer infrastructure.

## What is Raon-1 mini?

The official model card lists 28.8 billion total parameters, with 4.3 billion active parameters per token. It uses a mixture-of-experts architecture, activating six routed experts and one shared expert for each token.

The model supports a context window of up to 262,144 tokens. It also includes six reasoning-effort settings, from none through max, allowing developers to trade response depth against speed and compute.

## What can it do?

KRAFTON highlights several areas:

- Korean and multilingual conversation
- Mathematical and scientific reasoning
- Coding
- Multi-turn conversations
- Web search and browsing benchmarks
- Tool calling for agent workflows

The model card publishes results for benchmarks including AIME 2026, GPQA Diamond, LiveCodeBench, SWE-Verified, MultiChallenge and BrowseComp Plus.

A benchmark should be read task by task. Raon-1 mini performs strongly on some of the listed tests, but the same table shows other models ahead on several coding, reasoning and agent benchmarks. There is no single score that establishes an overall winner.

## Why the architecture matters

The model's hybrid attention design combines Raon Delta Attention with gated multi-head latent attention. KRAFTON says this is intended to improve long-context handling while controlling memory use.

The repository also provides quantised formats and a DFlash2 draft model for speculative decoding. These options matter to developers who want to run models on their own infrastructure rather than relying entirely on a hosted API.

## What developers should check before deployment

1. **Language fit:** Test Korean, English and the languages your users actually speak.
2. **Reasoning settings:** Compare quality and latency at different reasoning-effort levels.
3. **Hardware needs:** Validate memory and throughput with the exact quantisation format.
4. **Agent reliability:** Test tool calls, search and recovery from errors.
5. **Licence and model terms:** Review the repository's Apache 2.0 licence and any accompanying model-specific notices.

Raon-1 mini is another sign that the open-model market is broadening beyond the largest US and Chinese AI labs. Its practical value will depend on how well its benchmark performance transfers to real applications, especially Korean-language and agent workflows.

**Source note:** Architecture, licence, model specifications and benchmark figures in this article are taken from KRAFTON AI's official model card. Benchmark comparisons are reported as published by the model developer and are not independent evaluations by this blog.
