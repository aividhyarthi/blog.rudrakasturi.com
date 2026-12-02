---
title: "Nvidia's GTC Washington announcements show how the AI race is moving beyond GPUs"
date: 2026-12-01
description: "Nvidia used GTC Washington to announce open models, agent security tools, a Cerebras inference partnership and an orbital computing platform."
tag: "ai"
categories: ["AI", "Technology", "Enterprise AI", "Chips"]
tags: ["Nvidia", "GTC", "AI agents", "Cerebras", "Nemotron"]
draft: true
tldr: "Nvidia's December 1 announcements cover models, agent security, inference infrastructure and space computing. The larger strategy is to become a full-stack supplier for AI systems, not only a GPU vendor."
sources:
  - title: "NVIDIA Open Models Advance Frontier for Enterprises and Industries"
    url: "https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries"
    publisher: "NVIDIA"
  - title: "Cerebras and NVIDIA Collaborate to Accelerate Agentic Inference"
    url: "https://nvidianews.nvidia.com/news/cerebras-and-nvidia-collaborate-to-accelerate-agentic-inference"
    publisher: "NVIDIA"
  - title: "NVIDIA and US Technology Leaders Make Agents Faster and Safer"
    url: "https://nvidianews.nvidia.com/news/nvidia-and-us-technology-leaders-make-agents-faster-and-safer"
    publisher: "NVIDIA"
  - title: "NVIDIA Launches Vera Rubin NVL72 Space Computing Platform in Partnership With SpaceX"
    url: "https://nvidianews.nvidia.com/news/nvidia-launches-vera-rubin-nvl72-space-computing-platform-in-partnership-with-spacex"
    publisher: "NVIDIA"
  - title: "Nvidia collaborates with longtime chip rival Cerebras"
    url: "https://www.theinformation.com/briefings/nvidia-collaborates-longtime-chip-rival-cerebras"
    publisher: "The Information"
---
# Nvidia's GTC Washington announcements show how the AI race is moving beyond GPUs

Nvidia used its GTC Washington event on December 1 to make a point about where it sees the next phase of artificial intelligence heading. The company announced new open models, tools for managing AI agents, a partnership with chipmaker Cerebras and a computing platform designed for use in orbit.

Taken together, these announcements show Nvidia trying to become more than the supplier of the processors used to train large models. It wants to provide the software, networking, security and infrastructure that companies need to run AI agents at scale.

## New Nemotron models target enterprise agents

Nvidia introduced the Nemotron 4 family, with Nemotron 4 Super expected to arrive in early 2027. The company says the model is designed for coding and enterprise knowledge work, with an architecture intended to improve token-generation efficiency while maintaining strong task performance.

Nvidia claims Nemotron 4 Super can generate tokens up to five times faster in its target class of agentic tasks. This is a vendor claim. The company has not yet provided enough independent, task-by-task evidence to treat that figure as a general performance guarantee.

Nvidia also announced Nemotron 3.5 Decision, an 8-billion-parameter model intended to make quick decisions inside larger agent systems. A smaller decision model can classify a request, choose a tool or route a task without sending every step to a much larger model. Nvidia says this can reduce compute use and improve response times.

The broader model portfolio also includes specialised systems for healthcare, robotics, autonomous vehicles and tabular data. The direction is clear: general-purpose models remain important, but enterprises also need models tuned for specific work.

## Nvidia and Cerebras split the work of AI inference

One of the most strategically interesting announcements was a multiyear engineering partnership with Cerebras.

The initial design pairs Nvidia GB300 NVL72 systems for prompt processing with Cerebras CS-3 systems for token generation. Nvidia's Dynamo software coordinates the two stages.

This is known as disaggregated inference. The prompt-processing stage, often called prefill, handles the input and context. The decode stage generates the answer one token at a time. Different processors can be better suited to each stage.

The companies say the combined design can deliver faster generation and greater throughput per megawatt. The initial system is being implemented in Cerebras Cloud, and customer data-centre deployments have begun. A later roadmap includes Nvidia Vera Rubin systems and Cerebras CS-4 and CS-5.

The announcement matters because it challenges the idea that one chip architecture must handle every part of an AI workload. It also shows Nvidia using its software and networking position to connect systems built by another accelerator company.

## Agent security becomes part of the infrastructure stack

Nvidia also expanded its agent security work. Its OpenShell runtime is designed to give organisations more control over what an agent can access and execute. The company says OpenShell is being developed with contributions from organisations including Anthropic, CrowdStrike, ServiceNow and Palantir.

Nvidia also introduced Model Risk Bench, an evaluation framework intended to help enterprises assess risks across model behaviour, privacy and cybersecurity.

These announcements address a practical problem. An agent that can use company tools, files and systems can also make mistakes or take actions beyond its intended role. Organisations need permission controls, monitoring and ways to stop or review those actions.

Nvidia says its verified CUDA-X agent skills improve task accuracy by up to 60% in its tests. It also claims its Vera RTX PRO Server can deliver up to 200 times the performance of an x86 CPU-only server for selected CUDA-X workloads. These are Nvidia benchmarks and should be assessed against the workload and hardware configuration before being used for purchasing decisions.

## Computing moves beyond terrestrial data centres

Nvidia and SpaceX also announced Kyber Galaxy, a space-qualified computing platform based on Vera Rubin technology. The proposed configuration includes 72 Rubin GPUs and 36 Vera CPUs, with solar power and radiative cooling.

The stated applications include processing satellite data for disaster response, climate monitoring and geospatial research. The announcement describes a planned platform, not an operational orbital data centre. Deployment, thermal management, radiation tolerance, launch economics and maintenance remain major engineering questions.

## What enterprises should take from this

Nvidia's announcements point to four layers of the emerging AI infrastructure market:

1. Models that can perform specialised work.
2. Inference systems that reduce the cost and delay of running those models.
3. Security and governance tools that keep agents within approved boundaries.
4. Data-centre and specialised infrastructure that supplies the required computing capacity.

For buyers, the useful comparison is not a headline benchmark alone. Measure cost per completed task, latency, failure rate, human intervention and energy use on your own workloads.

Nvidia is trying to own more of that stack. The Cerebras partnership shows that it may do so by connecting different hardware architectures, not only by selling more GPUs.

*This article distinguishes company announcements and vendor performance claims from independently verified results. Availability dates and deployment plans may change.*
