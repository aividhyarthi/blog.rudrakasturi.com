---
title: "Claude Sonnet 4.5 Retired From the API: What Developers Need to Change"
date: 2026-12-01T07:45:00+05:30
description: "Anthropic's model deprecation documentation lists Claude Sonnet 4.5 as retired on November 30, 2026. Developers should check model IDs, fallbacks and evaluation results."
tag: "AI Models"
tldr: "Anthropic's official model deprecation documentation lists Claude Sonnet 4.5 as retired on November 30, 2026. Teams using the model through the Claude API should verify the replacement model, update model IDs and rerun application evaluations before relying on a migration."
categories: ["AI", "LLMs", "AI Models", "Developer Tools"]
tags: ["Anthropic", "Claude Sonnet 4.5", "Model Deprecation", "API"]
type: "article"
draft: true
sources:
  - title: "Model deprecations"
    url: "https://platform.claude.com/docs/en/about-claude/model-deprecations"
    publisher: "Anthropic"
    reviewed: "2026-12-01"
---
Anthropic's model deprecation documentation lists Claude Sonnet 4.5 as retired on November 30, 2026. For developers, this is not simply a product announcement. It is an operational change that can affect applications, agents, scheduled jobs and internal tools that still send requests using the retired model identifier.

The first task is to identify where the model is used and confirm the replacement path in Anthropic's current documentation.

## What has changed?

Anthropic maintains a model deprecation page that records model lifecycle changes, including retirement dates and recommended replacements. The relevant entry should be treated as the source of truth because model availability and migration guidance can change.

A model retirement can affect direct API calls, orchestration frameworks, evaluation pipelines and environment variables. A project may continue to run in development while a production service fails because it still references an old model ID.

## What developers should check now

**1. Search every codebase for the model ID**

Search application repositories, serverless functions, workflow definitions, notebooks and deployment configuration. Do not limit the check to the main application.

**2. Confirm the official replacement**

Use Anthropic's deprecation table to verify the recommended replacement model and its exact identifier. Do not assume that the newest model is automatically a drop-in replacement.

**3. Run task-specific evaluations**

Compare the replacement on the prompts and workflows that matter to the application. Check structured output, tool calls, JSON validity, refusal behaviour, latency and cost.

**4. Update fallbacks and routing**

If the application uses a model router, update the fallback configuration as well as the primary model. Check that retry logic does not repeatedly call a retired identifier.

**5. Monitor production after migration**

Track API errors, latency, token use, output quality and user-visible failures after the change.

## A simple model-deprecation checklist

| Area | What to verify |
|---|---|
| Application code | Old model ID removed or intentionally retained for testing |
| API configuration | Current model identifier and supported endpoint |
| Prompt behaviour | Outputs remain acceptable on key tasks |
| Tool use | Function and tool calls still work |
| Cost | Input and output pricing checked |
| Monitoring | Error alerts and fallback routing updated |
| Documentation | Internal model inventory and runbooks refreshed |

## Why model lifecycle management matters

AI models are not permanent infrastructure. Providers update, replace and retire models as capabilities, costs and product strategies change.

Businesses that depend on a single model identifier without a migration process create avoidable operational risk. A model inventory, regular evaluation suite and tested fallback make these transitions easier.

**Source note:** The retirement status and replacement guidance must be checked against Anthropic's live deprecation documentation at publication time. This article focuses on API users; availability in Claude's consumer products may follow separate product rules.
