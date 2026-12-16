---
title: "Anthropic Expands Claude API Tracing for Advisor Calls and Managed Agent Compactions"
description: "Anthropic's December 16 developer update adds OpenTelemetry visibility into advisor model calls and Managed Agents compactions, helping teams inspect model and token usage."
date: 2026-12-16T08:55:00+05:30
author: "rudra-kasturi"
draft: false
categories: ["Artificial Intelligence","Anthropic","Developer Tools"]
tags: ["Anthropic","Claude API","OpenTelemetry","Managed Agents","AI Agents","Observability"]
---

Anthropic has expanded tracing in its Claude Platform to expose more detail about what happens inside agent workflows. The December 16, 2026 release notes say API tracing now covers calls made by the advisor tool to its model and compactions in Managed Agents sessions.

For developers building production agents, the value is observability: understanding which model was called, how many tokens were used and where work was performed during a multi step session.

## What changed on December 16

### Advisor tool model calls

Anthropic says each advisor tool call now has an anthropic.model_request span containing the advisor's model and token usage. This gives developers a clearer view of model activity behind an advisor call, rather than treating the entire workflow as one opaque operation.

### Managed Agents compactions

Tracing now also covers compactions in Managed Agents sessions. Anthropic says the model and token usage for a compaction are now recorded on the spans for its model requests.

Developers who read these values from the compaction span should update their queries to use the model request spans instead.

## Why tracing matters for AI agents

An agent can make several model requests, call tools, delegate work, compact its context and continue. Without detailed tracing, it can be difficult to explain why a workflow became slow or expensive.

Better tracing can help teams investigate which model handled a step, how much token usage was associated with it, where compaction happened, which stage contributed to latency and whether a workflow is repeating unnecessary work.

These are operational benefits of better telemetry. The update itself does not promise automatic cost reduction or improved model accuracy.

## What engineering teams should do

1. Review existing OpenTelemetry queries and dashboards.
2. Update queries that read compaction model and token details from the compaction span.
3. Check advisor model request spans in representative workflows.
4. Compare token usage and latency across repeated tasks.
5. Keep traces free of sensitive customer data unless the organisation has approved its handling.
6. Set alerts for unusual token usage, repeated tool calls and workflow failures.

## Why this is important beyond Claude

As AI products move from single prompts to long running agents, observability becomes part of production readiness. Teams need to know not only whether an agent returned an answer, but what happened across the steps that produced it.

Model quality remains important. So do traceability, predictable costs, permissions and the ability to investigate failures.

## Source

- [Anthropic Claude Platform release notes, December 16, 2026](https://platform.claude.com/docs/en/release-notes/overview)
