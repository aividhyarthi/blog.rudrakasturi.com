---
title: "AWS Upgrades the Networking Behind AI Data Centres. Why EFAv5 Could Matter as Much as New GPUs"
description: "AWS EFAv5 brings higher message rates, throughput and lower latency to supported EC2 instances. The update highlights why networking and KV cache movement matter in large AI clusters."
date: 2026-12-22T20:20:00+05:30
categories: ["Artificial Intelligence"]
tags: ["AWS", "EFAv5", "AI Infrastructure", "Data Centres", "NVIDIA", "Inference"]
tldr: "AWS introduced EFAv5, its fifth-generation Elastic Fabric Adapter, bringing higher message rates, more throughput and lower latency to supported EC2 instances. As inference workloads grow more distributed, the networking layer moving data between accelerators is becoming as important as the chips themselves."
draft: false
---

AWS has introduced the fifth generation of Elastic Fabric Adapter, or EFAv5, a networking technology designed to connect compute instances inside large cloud clusters. The announcement may sound like a routine infrastructure upgrade. It is not. As AI models grow and inference becomes more distributed, the speed at which accelerators exchange data can become as important as the accelerators themselves.

AWS says EFAv5 delivers up to ten times the message rate and four times the throughput of EFAv4 in the specified configurations. It also reports a 73 per cent latency reduction compared with its original design. These are AWS measurements and should be treated as vendor claims until independently tested on comparable workloads.

## What is EFA and why does AI need it

A large AI workload rarely runs on one GPU. Training and serving large models can involve hundreds or thousands of accelerators working together. They must exchange gradients, activations, model weights, context and other data.

If the network is slow, expensive accelerators spend time waiting for information. That creates a bottleneck. High speed networking helps keep the cluster working as one system.

EFA is AWS's network interface technology for low latency, high throughput communication between EC2 instances. It uses the AWS Nitro system and supports remote direct memory access capabilities and other communication patterns used by high performance computing and AI workloads.

## What changed with EFAv5

AWS says EFAv5 is available on EC2 P7n UltraServers powered by NVIDIA Vera Rubin NVL72, as well as Trn3SR, Trn4 and C9gn instances.

For the Vera Rubin configuration, AWS says the network card uses two systems on a chip and can provide up to ten times the message rate of EFAv4. It reports 1.6 terabits per second of EFA bandwidth per GPU and 115.2 terabits per second per P7n UltraServer.

The technology is also designed for workloads that move data between separate accelerator pools.

## Why disaggregated inference changes the networking equation

Inference is increasingly being split into two stages. Prefill processes the input prompt and creates the initial context. Decode generates the response token by token. A cloud operator may run these stages on separate accelerator pools because each has different compute and memory requirements.

The system must move the key value cache, often called KV cache, between those pools. It may also move model weights, context and intermediate data between accelerators and general purpose compute.

AWS says EFAv5 supports these point to point transfers and is integrated with software such as vLLM, SGLang, TensorRT LLM, NVIDIA Dynamo and NIXL, and Mooncake.

This matters for agentic systems too. An agent may call tools, retrieve information, run code and return to a model for another reasoning step. Each stage can generate additional data movement.

## What it could mean for cloud costs

Faster networking does not automatically make every AI request cheaper. The outcome depends on model architecture, cluster utilisation, communication patterns, software support and the price of the underlying instances.

A useful evaluation should measure:
1. Tokens generated per second at a fixed quality level.
2. Time spent waiting for network transfers.
3. Accelerator utilisation during inference.
4. Cost per million completed tokens.
5. Tail latency under concurrent user demand.
6. Performance when prefill and decode are placed on separate pools.

The key is to compare complete workloads, not a headline bandwidth number in isolation.

## The infrastructure race is becoming a systems race

The AI infrastructure competition is no longer only about who has the newest GPU. It is about how chips, memory, networking, storage, software and power operate together.

EFAv5 is one example of cloud providers improving the fabric that connects accelerators. For India, where data centre investment and AI compute access are strategic priorities, this is a reminder that a competitive AI cluster needs more than imported accelerators. It needs high speed networking, efficient cooling, reliable electricity and software that can use the hardware.

**Sources and evidence**

- AWS, Introducing EFAv5, December 21, 2026: https://aws.amazon.com/blogs/machine-learning/introducing-efav5-nearly-a-decade-of-engineering-in-the-making/

All performance figures and supported instance details are attributed to AWS. Independent workload testing is required before making cost or performance comparisons.
