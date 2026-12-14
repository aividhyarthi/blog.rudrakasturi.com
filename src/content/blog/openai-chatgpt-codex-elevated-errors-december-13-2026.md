---
title: "OpenAI Reports Elevated Errors Affecting ChatGPT and Codex"
date: 2026-12-14T08:10:00+05:30
description: "OpenAI applied a mitigation after elevated errors affected ChatGPT, ChatGPT Work, Dots and Codex services on December 13. What users and businesses should verify."
categories: ["OpenAI", "AI", "Technology"]
tags: ["OpenAI Status", "ChatGPT", "Codex", "AI Reliability", "Service Incident"]
tldr: "OpenAI reported elevated error rates on December 13, 2026, affecting ChatGPT, ChatGPT Work, Dots and Codex Web, API, CLI and VS Code extension. The company applied a mitigation and moved the incident to monitoring at 21:56 UTC. The status record described degraded performance while recovery was being confirmed."
sources:
  - title: "Elevated error rates in ChatGPT, Codex"
    url: "https://status.openai.com/incidents/01M9RNR3B60NGC52DM88NQ673R"
    publisher: "OpenAI Status"
    reviewed: "2026-12-14"
  - title: "OpenAI Status History"
    url: "https://status.openai.com/history"
    publisher: "OpenAI"
    reviewed: "2026-12-14"
playbook: false
draft: true
---

OpenAI reported elevated error rates affecting ChatGPT and Codex on December 13, 2026. The incident also affected ChatGPT Work, Dots, Codex on the web, Codex API, the command-line interface and the VS Code extension.

OpenAI said it had applied a mitigation and was monitoring the affected services to confirm recovery. The incident record moved to monitoring at 21:56 UTC, while its status label still described degraded performance.

For teams using AI in daily operations, the practical question is not only whether a service is online. It is whether conversations, code tasks, API calls and agent workflows have completed successfully.

## Which services were affected

OpenAI's incident page lists ChatGPT and the following related components:

- ChatGPT Work
- Dots

The Codex components listed as affected were:

- Codex on Web
- Codex API
- Codex CLI
- Codex VS Code extension

OpenAI said users were experiencing elevated errors and that it was working on a mitigation. It later reported that a mitigation had been applied and that it was monitoring recovery.

The status page notes that availability metrics are reported in aggregate across tiers, models and error types. Individual customer experience may vary according to subscription tier and the specific feature being used.

## Why this matters beyond a temporary ChatGPT error

AI services are increasingly embedded in business processes. A developer may use Codex to create or review code. A support team may use ChatGPT to prepare responses. An operations team may rely on an agent to complete a sequence of tasks.

An elevated error rate can interrupt these workflows in different ways. A request may fail before it starts, a task may stop midway, or a user may receive an incomplete result. A retry may solve the issue, but it can also create duplicate work if the original action actually completed.

This is particularly important for agentic workflows that can send messages, update records, run code or interact with external systems.

## What businesses should check after an AI service incident

1. Review failed and incomplete API requests using the provider's status updates and internal logs.
2. Check whether any agent task was interrupted after making a partial change.
3. Use idempotency controls for actions that may be retried, where the API or application supports them.
4. Reconcile external actions such as ticket updates, code changes and messages before rerunning a workflow.
5. Record the provider incident window alongside internal task failure rates.
6. Keep a manual fallback for business-critical work.
7. Avoid treating a successful HTTP response as proof that the full business workflow completed correctly.

## A better way to measure AI reliability

A model benchmark measures the quality of an answer under test conditions. It does not measure whether a business workflow remains available during a provider incident.

Teams should track at least four operational measures:

- Service availability: the share of attempted requests that complete successfully.
- Task completion rate: the share of end-to-end workflows completed without manual intervention.
- Recovery time: the time needed to restore normal workflow performance.
- Reconciliation rate: the share of interrupted tasks that can be safely verified and resumed.

These measures distinguish a model that gives good answers from a service that can be trusted in production.

## Frequently asked questions

### When did OpenAI report the incident?

OpenAI's status history records the incident on December 13, 2026. The mitigation update was posted at 21:56 UTC.

### Which products were affected?

The incident page lists ChatGPT, ChatGPT Work, Dots and several Codex components, including its API and developer tools.

### Did OpenAI say the incident was resolved?

The incident update said a mitigation had been applied and recovery was being monitored. The record at the time described degraded performance, so it should not be represented as fully resolved without checking the live status page.

### Should developers retry failed Codex or API tasks?

They should first determine whether the original operation completed. For actions that can change external state, use idempotency and reconciliation rather than blindly repeating a request.

## Editorial note

This story is based on OpenAI's incident record. Keep the distinction between mitigation, monitoring and resolution. Refresh the status before publication because the incident state may have changed.
