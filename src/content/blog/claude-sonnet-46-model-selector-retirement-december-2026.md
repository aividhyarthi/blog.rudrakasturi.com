---
title: "Claude Sonnet 4.6 Leaves the Model Selector Today. What Teams and Developers Need to Check"
date: 2026-12-08T10:25:00+05:30
description: "Anthropic is removing Sonnet 4.6 from individual Claude model selectors on December 8, with a separate Claude Code change on December 17. API and Team or Enterprise access are not part of this change."
categories: ["Artificial Intelligence", "LLMs", "Developer Tools"]
tags: ["Anthropic", "Claude Sonnet 4.6", "Claude Sonnet 5.5", "Model Retirement", "Claude Code", "LLM Operations"]
tldr: "Anthropic says Claude Sonnet 4.6 leaves the model selector in Claude chat and Cowork for Free, Pro, Max and Ultra plans on December 8, 2026. Sonnet 4.6 leaves the Claude Code model list for Pro, Max and Ultra on December 17. Team and Enterprise plans and the Claude API are not affected by this particular change. Existing chats remain, but some chats, tasks and scheduled tasks may not switch automatically. Teams should check pinned models, prompts and automation settings rather than assuming every workflow migrates."
sources:
  - title: "Claude Sonnet 4.6 is leaving the model selector and model list"
    url: "https://support.claude.com/en/articles/18537562-claude-sonnet-4-6-is-leaving-the-model-selector-and-model-list"
    publisher: "Anthropic Help Center"
    reviewed: "2026-12-08"
  - title: "Claude Sonnet 4.6 leaves the model selector December 8"
    url: "https://claude.com/changelog/claude-sonnet-4-6-leaves-the-model-selector"
    publisher: "Anthropic"
    reviewed: "2026-12-08"
image: "/images/claude-sonnet-retirement/model-lifecycle.svg"
draft: true
playbook: false
---

A model retirement can break a workflow even when the replacement model is already available. Anthropic's scheduled removal of Claude Sonnet 4.6 is a useful reminder that AI teams need to manage model changes like software dependencies.

From December 8, 2026, Sonnet 4.6 no longer appears in the model selector in Claude chat and Cowork for individual Free, Pro, Max and Ultra plans. Anthropic recommends Sonnet 5.5 as the replacement.

There is a separate date for Claude Code: Sonnet 4.6 leaves the model list on December 17 for Pro, Max and Ultra plans.

## Who is affected

The December 8 change covers the model selector in Claude chat and Cowork, including Claude Desktop and Claude Mobile, for Free, Pro, Max and Ultra users.

The December 17 change applies to the Claude Code model list for Pro, Max and Ultra plans.

Anthropic says this particular change does not affect Team and Enterprise plans, including Claude Code, or the Claude Platform API. Do not confuse a user-interface retirement with an API retirement.

## What happens to existing conversations

Anthropic says existing Sonnet 4.6 chats are not deleted. From December 8, those chats begin moving to Sonnet 5.5 or the user's default model as they continue.

However, not every chat, task or scheduled task will switch automatically. Anthropic recommends selecting Sonnet 5.5 in each one before the change. In Claude Code, sessions already running on Sonnet 4.6 may also need a manual switch using `/model`.

The distinction matters for people who have saved long-running tasks, repeatable prompts or working sessions that depend on a specific model.

## A practical checklist for AI teams

**1. Inventory model dependencies.** List the models used in saved chats, Cowork tasks, Claude Code sessions, internal playbooks and API applications.

**2. Separate consumer and API workflows.** The dates and affected plans differ. Check the actual product surface rather than assuming one retirement notice applies everywhere.

**3. Test the replacement.** Run important prompts and tasks on Sonnet 5.5. Compare output quality, latency, tool use, cost and failure rates.

**4. Review scheduled work.** Do not assume every recurring task or saved workflow changes model automatically.

**5. Keep a fallback.** Record the model identifier, prompt version, evaluation set and rollback option for important production workflows.

## Why this matters beyond Claude

AI platforms are changing models more frequently. Teams that build business processes around a model name without monitoring its lifecycle create avoidable operational risk.

A simple model register should record the provider, model identifier, where it is used, owner, last evaluation date, retirement notice and replacement test result.

The lesson is not to avoid model-specific features. It is to make model changes visible and testable, just as a software team does with a library or API version.

![Model lifecycle from active use through retirement notice, replacement testing and migration](/images/claude-sonnet-retirement/model-lifecycle.svg)
