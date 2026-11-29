---
title: "AI Agents Still Struggle to Work Across Devices. OS-Omni Benchmark Finds a Human Performance Gap"
date: 2026-11-29T16:45:00+05:30
description: "The OS-Omni benchmark tests computer-use agents across Windows, macOS, Linux, iOS, Android and web workflows. Its results expose weaknesses in long-running, cross-platform tasks."
tag: "AI Agents"
tldr: "OS-Omni is a cross-platform benchmark for computer-using agents. In its first release, the strongest evaluated agent, Claude Opus 5.5, achieved 68.5% average task success compared with a 77.3% human reference. The gap was much larger on iOS and macOS than on Linux. The benchmark tests completed final states across real workflows, not just whether an agent can perform an isolated click."
categories: ["AI Agents", "LLMs", "Research", "Automation", "Technology"]
tags: ["OS-Omni", "Computer Use Agents", "AI Agents", "Claude Opus 5.5", "Benchmark"]
type: "article"
sources:
  - title: "OS-Omni: Benchmarking Generalist Computer-Using Agents on Long-Horizon Workflows Across Platforms"
    url: "https://arxiv.org/abs/2611.34232"
    publisher: "arXiv"
    reviewed: "2026-11-29"
  - title: "OS-Omni leaderboard"
    url: "https://os-copilot.github.io/OS-Omni-Home/"
    publisher: "OS-Omni project"
    reviewed: "2026-11-29"
---

An AI agent can click a button, fill a form or open a browser tab and still fail to complete the task a person asked it to do. The real test is whether it can keep track of what is happening across applications, devices and multiple steps, then leave the system in the correct final state.

A research team has introduced OS-Omni, a benchmark designed to test general-purpose computer-using agents across Windows, Ubuntu, macOS, iOS, Android and web environments. Its first release shows that leading agents are making progress, but still struggle with long-running workflows and platform changes.

The paper, posted to arXiv on November 25, 2026, reports that Claude Opus 5.5 achieved the highest average success rate among the evaluated agents at 68.5%. The human reference was 77.3%.

## What is OS-Omni?

OS-Omni is a live benchmark and execution environment for computer-use agents. It evaluates whether an agent can complete realistic tasks across different operating systems and applications.

The first release includes 48 tasks for each of six platforms and 12 cross-platform workflows pairing a desktop with an Android phone.

The benchmark records the agent's actions and checks the final state of the application. This is important because a screenshot that looks plausible does not necessarily prove that the task was completed correctly.

For example, an agent may appear to have filled in a form but fail to save it. It may add an item to a cart but not complete the requested checkout step. OS-Omni attempts to measure whether the intended state change actually happened.

## How did AI agents perform?

The OS-Omni leaderboard reports these average success rates for the leading models:

| System | Average task success |
|---|---:|
| Human reference | 77.3% |
| Claude Opus 5.5 | 68.5% |
| GPT-6 Astra | 66.1% |
| Gemini 4 | 58.6% |

These figures are benchmark results, not a universal ranking of all AI assistants. They apply to the benchmark's task set, evaluation protocol and tested configurations.

The strongest agent was 8.8 percentage points behind the human reference on the overall average.

## The platform gap is more revealing than the overall score

The results vary substantially by operating system.

Claude Opus 5.5 achieved 85.4% on Linux, but 54.2% on macOS and 41.7% on iOS. The human reference was 74.6% on Linux, 79.8% on macOS and 75.2% on iOS.

This suggests that an agent's ability to work in one environment does not guarantee that it can transfer the same reliability to another.

The paper reports that frontier models exceeded the human reference on Linux, while trailing humans by more than 25 percentage points on iOS and macOS.

The benchmark does not prove that operating systems alone cause the difference. Task design, applications, interfaces and evaluation conditions can also influence performance.

## Why long-running workflows are difficult

Real computer work involves more than a sequence of isolated actions.

An agent may need to remember an earlier choice, interpret a changing screen, recover from an unexpected dialog, move information between applications and verify that a final change has been saved.

OS-Omni tasks required an average of 67.54 interaction steps in the human study. This indicates that the benchmark focuses on extended workflows rather than simple one-click tasks.

The authors also compare this with a 15-step reference from OSWorld. These figures come from different benchmark contexts, so they should not be interpreted as a direct controlled comparison of task difficulty.

## What this means for AI agents and enterprise automation

**For software companies:** Agent performance should be evaluated by completed outcomes, not the number of actions executed.

**For enterprises:** A workflow that works in a browser may fail when it needs to continue on a desktop or mobile device. Pilots should include real cross-application tasks.

**For developers:** Agents need better state tracking, recovery strategies and verification. The benchmark provides a way to test these capabilities.

**For users:** A convincing demonstration is not the same as dependable automation. Human review remains important for payments, account changes, messages and other consequential actions.

A useful deployment metric is *verified workflow completion rate*: the share of assigned tasks that reach the intended final state without human intervention, measured separately by operating system and task type.

## What OS-Omni does not establish

The benchmark is an evaluation of selected models and configurations, not every agent available in the market.

Its first release contains a limited number of tasks, including 12 cross-device workflows. The results should be treated as a snapshot of current capabilities, not a permanent ranking.

It also does not establish that AI agents cannot perform useful work. The scores show that they can complete many tasks, while also exposing where reliability breaks down.

## Frequently asked questions

### What is the OS-Omni benchmark?

OS-Omni is a benchmark for evaluating computer-using AI agents on long-running workflows across Windows, Ubuntu, macOS, iOS, Android and web environments.

### Which AI agent scored highest?

Claude Opus 5.5 recorded the highest average success rate in the first OS-Omni release at 68.5%, compared with a 77.3% human reference.

### How did GPT-6 Astra perform?

The OS-Omni leaderboard lists GPT-6 Astra at 66.1% average success in the tested configuration.

### Why did agents perform differently across operating systems?

The benchmark shows large differences between platforms, but it does not isolate one cause. Interface complexity, application behaviour, task design and platform-specific interaction patterns may all contribute.

### Does OS-Omni prove AI agents are not ready for business?

No. It shows that agents can complete many tasks but are not yet consistently reliable across long, cross-platform workflows. Businesses should test agents on their own processes and measure final-state accuracy.

### How is OS-Omni different from a chatbot benchmark?

A chatbot benchmark usually evaluates responses. OS-Omni evaluates whether an agent can interact with software and leave applications in the correct final state.

## The next agent benchmark should measure work completed

The OS-Omni results highlight a gap between performing actions and completing work. That distinction matters as companies move from chat assistants to agents that operate software.

The next stage of agent development will depend not only on better reasoning, but on reliable state tracking, recovery and verification across the systems people actually use.
