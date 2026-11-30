---
title: "China Telecom's Xing4.1 Was Trained on 8,192 Huawei Chips. The Bigger Story Is China's AI Stack"
date: 2026-11-30T10:40:00+05:30
description: "China Telecom's Xing4.1-Preview combines a 285-billion-parameter MoE model, Huawei Ascend 910C accelerators and MindSpore. What the release says about China's domestic AI infrastructure."
tag: "AI Models"
tldr: "China Telecom's Xing4.1-Preview model card and technical report describe training with 8,192 Huawei Ascend 910C accelerators and the MindSpore framework. The model has 285 billion total parameters, 17 billion activated per token and a native one-million-token context. Its significance is not just model size: it is an example of a Chinese organisation building a model around domestic accelerators and software. The preview release's claims should not be treated as independently verified proof that China has eliminated its dependence on foreign AI hardware."
categories: ["LLMs", "China AI", "AI Infrastructure", "Open Models"]
tags: ["Xing4.1", "China Telecom", "Huawei Ascend", "MindSpore", "Open Weights"]
draft: true
sources:
  - title: "Xing4.1-Preview model card"
    url: "https://huggingface.co/XingChen-AGI/Xing4.1-Preview"
    publisher: "China Telecom AI / Hugging Face"
    reviewed: "2026-11-30"
  - title: "Xing4.1-Preview technical report"
    url: "https://arxiv.org/abs/2611.22115"
    publisher: "XingChen-AGI"
    reviewed: "2026-11-30"
  - title: "China Builds AI Ecosystem Without Nvidia, Launches Huawei 8192-Node Cluster"
    url: "https://www.ajupress.com/view/20261130095270085"
    publisher: "Aju Press"
    reviewed: "2026-11-30"
---

China Telecom's Xing4.1-Preview is attracting attention for a reason that goes beyond another large language model release. Its model card describes a system trained using 8,192 Huawei Ascend 910C accelerators and the MindSpore framework.

The model is listed with 285 billion total parameters, 17 billion active parameters per token and a native one-million-token context window. It is designed for agentic coding, long-context reasoning and complex workflows.

The larger story is the attempt to build a complete AI development stack around domestic hardware and software. That is strategically important for China as access to advanced foreign accelerators remains a major geopolitical and commercial issue.

But one model release does not prove that the country has become independent of Nvidia or that every part of the training and inference stack is domestically sourced.

## What is Xing4.1-Preview?

Xing4.1-Preview is developed by China Telecom's AI organisation and belongs to the Xing model series, previously known as TeleChat.

Its model card describes a sparse mixture-of-experts architecture. The system has 285 billion total parameters, but activates 17 billion parameters per token. In an MoE model, only selected expert components are activated for a given token, which can reduce the computation required compared with activating every parameter.

The model card also describes a native one-million-token context window, targeting long documents, coding and agent workflows.

The weights are available through Hugging Face in a converted PyTorch format. The model card lists an Apache 2.0 licence, while noting that the original native weights use MindSpore format.

## The 8,192-chip training claim

The most significant infrastructure detail is the reported training setup:

- 8,192 Huawei Ascend 910C accelerators.
- MindSpore as the training framework.
- A 285-billion-parameter MoE model.
- 17 billion activated parameters per token.
- Native one-million-token context.

The model card and associated technical report describe hardware-aware architecture and training optimisations designed around the Ascend platform.

This matters because training a large model is not simply a matter of purchasing accelerators. The hardware, interconnect, memory, distributed training software, compilers, kernels and model architecture all need to work together.

A domestic chip is strategically useful only if the software ecosystem can use it efficiently at scale.

## Why the software stack matters as much as the chip

The model card describes MindSpore and a set of distributed training techniques. It also describes an architecture combining Multi-head Latent Attention and DeepSeek Sparse Attention.

These choices are intended to support long-context processing and efficient execution across a large accelerator cluster.

The wider lesson is that AI infrastructure independence requires several layers:

1. **Accelerators:** Chips capable of training and running large models.
2. **Interconnect:** Fast communication between thousands of processors.
3. **Frameworks:** Software that distributes training and manages memory.
4. **Kernels and compilers:** Optimised operations that make hardware useful.
5. **Model architecture:** Designs that fit the strengths and limitations of the available hardware.
6. **Inference ecosystem:** Tools that allow developers to deploy models at acceptable cost and speed.

A country can manufacture a chip and still depend on external software, tooling or components. The full stack is what matters.

## What does the model offer developers?

The Xing4.1-Preview model card positions it for agentic coding and long-horizon tasks. It lists evaluation through several agent harnesses, including Codex, OpenCode, Pi, Claude Code and WorkBuddy.

The model weights and supporting resources make it possible for developers to inspect and experiment with the release. However, the model is a preview, and claims about its competitive performance should be assessed against the technical report and independently reproducible evaluations.

A one-million-token context window is a capability claim, not proof that the model can reliably reason over one million tokens. Long-context systems still need to be tested for retrieval accuracy, instruction following, consistency and the ability to use information from different parts of a document.

## Does this mean China no longer needs Nvidia?

No. That conclusion would go beyond the available evidence.

The reported training run demonstrates that China Telecom has described training this model on a large Huawei Ascend cluster. It does not establish that all Chinese AI developers can access equivalent infrastructure, that the cluster matches every leading Nvidia system in performance or cost, or that the wider ecosystem no longer uses foreign components.

It is better understood as evidence of progress in building a domestic alternative stack.

The strategic question is whether this approach can be repeated across more organisations, model families and commercial deployments.

## What should AI developers and enterprises watch?

For developers, the important questions are practical:

- Can the released weights be deployed reliably with supported inference frameworks?
- What hardware is required for inference at different quantisation levels?
- How does performance compare on independent coding and agent benchmarks?
- Does the one-million-token context remain useful on long, real-world tasks?
- What are the actual throughput, latency and operating costs?

For policymakers and infrastructure investors, the questions are different:

- Can domestic accelerator production scale?
- Can the software ecosystem keep pace with hardware development?
- Can large clusters be operated efficiently?
- Can developers build commercially viable products on the stack?

## Frequently asked questions

### What is Xing4.1-Preview?

It is a large language model developed by China Telecom's AI organisation, designed for long-context reasoning, coding and agentic workflows.

### How many parameters does Xing4.1 have?

The model card lists 285 billion total parameters and 17 billion active parameters per token.

### Was Xing4.1 trained on Huawei chips?

Its model card and technical report describe training using 8,192 Huawei Ascend 910C accelerators and the MindSpore framework.

### What is its context window?

The model card lists a native one-million-token context window. That does not by itself establish reliable performance across every task at that length.

### Is Xing4.1 open source?

The model weights are published for access, and the model card lists an Apache 2.0 licence. Developers should review the model card and associated files for the precise release and licence terms.

### Does the model prove China is independent of Nvidia?

No. It demonstrates a reported training run using domestic accelerators and software. It does not prove complete independence across the semiconductor, software and infrastructure supply chain.

## The AI competition is becoming a full-stack competition

Xing4.1-Preview is important because it connects model development with the hardware and software used to train it. The next phase of AI competition will not be decided by parameter counts alone.

It will depend on whether countries and companies can build reliable, affordable and repeatable systems across chips, networking, frameworks, models and applications. China's domestic AI stack is an important development to watch, but its long-term competitiveness will need to be judged by independent performance and commercial adoption.
