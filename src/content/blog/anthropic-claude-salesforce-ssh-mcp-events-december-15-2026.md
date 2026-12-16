---
title: "Claude Adds Salesforce Workflows, Remote SSH Sessions and MCP Events"
description: "Anthropic's December 15 updates bring Salesforce skills, remote Claude Code sessions and event driven MCP workflows to Claude."
date: 2026-12-16T07:35:00+05:30
author: "rudra-kasturi"
draft: false
categories: ["Artificial Intelligence","Anthropic","AI Agents"]
tags: ["Claude","Anthropic","Salesforce","MCP","Claude Code","AI Agents","Enterprise AI"]
---

Anthropic added three capabilities to Claude on December 15, 2026. Salesforce integration became generally available for Team and Enterprise customers, SSH sessions arrived in Claude Desktop's Code tab, and MCP events entered beta in Claude Code.

The updates connect Claude more closely to business systems, remote development environments and software that can send events while work is in progress.

## 1. Salesforce integration is generally available

Anthropic says Salesforce in Claude is now generally available on Team and Enterprise plans. It also introduced new skills for Marketing, Revenue Cloud and B2B Commerce.

The practical value is bringing business workflows and Salesforce context closer to the Claude interface. Teams should still review permissions, connected data and proposed record changes before using the integration for sensitive customer operations.

## 2. SSH sessions in Claude Desktop

SSH sessions in Claude Desktop's Code tab are now generally available. Users can run Claude Code on a remote machine they manage.

This matters to developers who work across laptops, cloud servers, test environments and production infrastructure. Remote access also makes access control important. Teams should use least privilege, secure credentials and review commands before allowing changes to important systems.

## 3. MCP events enter beta

Anthropic is testing a way for Claude Code to react to events from MCP servers. MCP, or Model Context Protocol, provides a standard way for applications and tools to expose context and actions to AI systems.

Event support adds a more active pattern. Instead of waiting only for a user prompt, an agent can respond when a connected system reports that something has happened. Development workflows could eventually react to test results, monitoring alerts or project changes. These are illustrative use cases, not a claim that Anthropic has announced each as a built in feature.

## Why this matters for AI agents

| Update | Capability | Business implication |
|---|---|---|
| Salesforce skills | Enterprise workflow context | AI can work closer to CRM and revenue operations |
| SSH sessions | Remote machine access | Coding work can extend beyond a local laptop |
| MCP events | Event triggered interaction | Agents can respond to changes, not only prompts |

The shift is from a chatbot that answers a request to an assistant that can work inside connected systems and respond to events.

That does not mean every agent should receive unrestricted access. Enterprise teams need clear permissions, audit logs, approval points and rollback plans.

## What developers and IT teams should check

1. Identify which Salesforce objects and workflows the integration can access.
2. Test SSH sessions in a non production environment.
3. Use separate credentials and minimum required permissions.
4. Treat MCP event payloads as untrusted input and validate them before an agent acts.
5. Log tool calls, proposed changes and completed actions.
6. Require human approval for customer facing, financial or destructive operations.

## What this announcement does not establish

The updates do not establish that Claude can autonomously operate every Salesforce workflow or administer production servers without supervision. MCP event support is in beta, and availability differs by feature and plan.

The important development is the direction of travel: enterprise integrations, remote execution and event driven agent behaviour are becoming part of mainstream AI product design.

## Sources

- [Anthropic Claude changelog, December 15, 2026](https://claude.com/changelog)
- [Model Context Protocol documentation](https://modelcontextprotocol.io/)
