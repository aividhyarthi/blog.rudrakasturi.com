---
title: "Perplexity Adds Code Mode to Its Agent API. Why Parallel Tool Use Matters for AI Developers"
date: 2026-12-08T10:35:00+05:30
description: "Perplexity's Code Mode lets an agent write a script to call multiple tools, process the results and return a concise answer. The company reports lower task cost on its WANDR benchmark."
categories: ["Artificial Intelligence", "AI Agents", "Developer Tools"]
tags: ["Perplexity", "Agent API", "Code Mode", "MCP", "Tool Calling", "AI Development"]
tldr: "Perplexity introduced Code Mode for its Agent API on December 3, 2026. Instead of asking the model to call tools one by one and inspect every intermediate result, the model can write a JavaScript program that runs enabled tools together, processes the outputs and returns the useful result. Perplexity reports a 31% reduction in task cost at xhigh effort on its WANDR test, alongside a score increase from 78.7% to 80.5%. These are vendor-reported benchmark results, not an independent guarantee for every workload."
sources:
  - title: "Introducing Code Mode in the Agent API"
    url: "https://www.perplexity.ai/en-GB/hub/blog/introducing-code-mode-in-the-agent-api"
    publisher: "Perplexity"
    reviewed: "2026-12-08"
  - title: "Perplexity Developers"
    url: "https://www.perplexity.ai/en-GB/hub/blog/category/developers"
    publisher: "Perplexity"
    reviewed: "2026-12-08"
image: "/images/perplexity-code-mode/parallel-tool-workflow.svg"
draft: true
playbook: false
---

An AI agent that needs ten pieces of information may spend much of its time calling tools, waiting for each result and sending those results back to the model. Perplexity is trying to reduce that overhead with Code Mode in its Agent API, announced on December 3, 2026.

Instead of calling tools one at a time, the model can write a short JavaScript program that calls enabled tools together, processes the results and returns only the information needed for the next reasoning step.

This is an infrastructure change for developers building agents, not a new consumer chatbot or foundation model launch.

## What Code Mode changes

In a traditional tool-calling workflow, an agent may search the web, inspect the result, fetch a page, call another tool, and repeat the cycle. Each round trip can add latency and expose more intermediate data to the model.

With Code Mode, the model writes a program that can run multiple enabled tools in one execution. The program can combine search, page fetching, finance data, people search, MCP servers and sandbox files, depending on which tools the developer has enabled.

The agent then receives the processed result rather than having to reason over every intermediate tool response.

## What Perplexity reports

Perplexity says Code Mode improved its WANDR benchmark score at xhigh effort from 78.7% to 80.5% while reducing task cost by 31%.

At ultra effort, the company reports a score of 89.4% at $10.30 per task, compared with 88.5% at $12.12 without Code Mode.

These are results published by Perplexity using its own benchmark and should be labelled as company-reported. Real performance will depend on tool design, task complexity, data volume, sandbox usage and the amount of code required.

## Why this matters to agent builders

The broader lesson is that agent quality is not only about choosing a stronger model. It is also about how efficiently the model uses tools.

A well-designed program can run independent lookups in parallel, filter noisy results, calculate values and return a smaller summary. That can reduce repeated model calls and make multi-step workflows more economical.

But Code Mode also introduces engineering responsibilities. Developers need to validate tool permissions, constrain what scripts can access, handle partial failures, log execution and test whether parallel calls produce consistent results.

## What developers should test

Start with a task that naturally requires several independent lookups, such as comparing product prices across sources or checking a list of company filings.

Run the same workload with and without Code Mode. Measure total completion time, tool-call count, token usage, sandbox cost, final answer quality and failure rate.

Do not assume a lower number of model round trips always means a cheaper run. Sandbox execution and the amount of data processed can affect the final bill.

## The bigger direction

Agent platforms are moving from a model that repeatedly asks for tools to a model that can program the workflow around those tools.

That is a meaningful step for research, analytics and operations agents. The differentiator may increasingly be the quality of the orchestration layer, not just the name of the model underneath it.

![Sequential tool calls compared with a single program coordinating parallel tool calls and returning a concise result](/images/perplexity-code-mode/parallel-tool-workflow.svg)
