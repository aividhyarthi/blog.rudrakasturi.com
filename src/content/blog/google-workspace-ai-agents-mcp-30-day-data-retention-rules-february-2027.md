---
title: "Google Is Putting New Restrictions on How Claude, ChatGPT and Other AI Agents Access Gmail and Google Drive From February 2027"
description: "Google's Workspace AI Tools Addendum takes effect on February 1, 2027. It requires covered external AI agents to use Google's MCP access layer and limits how Workspace-derived technical information can be retained."
date: 2026-12-16T10:30:00+05:30
author: Rudra Kasturi
image: /images/google-workspace-ai-rollout-roadmap.svg
categories:
  - Artificial Intelligence
  - Google
  - AI Agents
  - Technology
tags:
  - Google Workspace
  - MCP
  - AI agents
  - Gmail
  - Google Drive
  - Google Calendar
  - data retention
  - AI infrastructure
draft: true
---

# Google Is Putting New Restrictions on How Claude, ChatGPT and Other AI Agents Access Gmail and Google Drive From February 2027

![Google Workspace rollout roadmap and key dates, based on the screenshot supplied for this article](/images/google-workspace-ai-rollout-roadmap.svg)


Google is changing the rules for third-party AI tools that access data from Gmail, Google Drive, Google Calendar and other Google Workspace services.

The changes are set out in Google's **Workspace AI Tools Addendum**, last modified on November 24, 2026, alongside a new usage-tier and pricing model for Workspace APIs and Model Context Protocol (MCP) servers.

Two dates matter.

- **February 1, 2027:** The new addendum and the requirement for covered external AI agents to use Google's access layer take effect.
- **April 1, 2027:** Google begins enforcing the standard usage limits across projects and starts Scaled Tier billing.

The change has triggered a bigger debate about whether Google is forcing AI assistants such as Claude and ChatGPT to forget what they learn from a user's emails and documents.

That description is not quite accurate. Google's terms do introduce a 30-day retention limit, but it applies to a defined category of information derived from Workspace access. It is not a blanket instruction for AI assistants to erase all their memories or general knowledge.

## What exactly is Google changing?

The Workspace AI Tools Addendum supplements Google's API Terms of Service. It applies when a user uses or authorises a Google Workspace access tool to access or interact with a Workspace access point.

Google defines a broad category called a **GWS Access Tool**. It can include an AI agent, an AI harness, software, an application, an AI model, a service employing an AI model or another tool that can obtain Workspace user data through an access point.

The addendum makes two important changes.

First, where the access tool is, or is driven by, an AI agent, an AI harness or an AI model or service employing an AI model, it must use a Google MCP.

Second, it sets restrictions on how Workspace user data and information derived from access to Workspace can be processed, retained and reused.

Google's developer documentation also describes the Google Workspace command-line interface, known as `gwscli`, as an approved route for external agents. Developers should read the addendum and the implementation documentation together when deciding how to migrate an integration.

## The 30-day rule: what has to be deleted?

This is the part that has attracted the most attention.

Google defines **Google Technical Information** as information related to Google Workspace services that is obtained or derived from access to, or interaction with, Workspace access points.

The definition specifically includes:

- Vector embeddings
- Memory indexes
- User profiles
- Organisational graphs
- Findings derived from Workspace access
- Failure patterns established from calls to Workspace access points

The addendum says this Google Technical Information cannot be stored for more than 30 days.

There is an important qualification in Google's own definition: **Google Technical Information does not include user data.**

That distinction matters.

The 30-day limit is not written as a universal expiry date for every email, document, calendar event or memory held by an AI product. It applies to the defined technical information derived from Workspace access.

However, the addendum places separate restrictions on user data. A tool cannot store Workspace user data in a way prohibited by Google's API policies, or process it for purposes other than fulfilling active, user-authorised tasks.

It also cannot retain user data obtained through the access tool, or Google Technical Information, after the access tool is disconnected or its access is revoked.

In practical terms, developers building long-running assistants will need to examine how they create and store embeddings, memory indexes, user profiles and other derived information from Workspace data.

## What happens to Claude, ChatGPT and other AI agents?

The addendum does not name Claude, ChatGPT, Grok or any other commercial AI product individually.

It defines the access tools and the conditions under which they can obtain Workspace data. Therefore, the relevant question is not simply which AI model a user has chosen. It is how the product or integration accesses Google Workspace.

For example, consider a company that builds an assistant using an external AI model. The assistant searches Gmail, retrieves documents from Drive and checks Calendar events.

If that application qualifies as an AI-driven GWS Access Tool, its Workspace access must follow the Google MCP requirement. The developer must also comply with the data processing, retention and reuse restrictions.

This does not mean that every conversation a user has with Claude or ChatGPT will be erased after 30 days. It does mean that a developer cannot assume it can indefinitely retain Workspace-derived technical information simply because the information was generated inside its own agent or database.

The actual impact on a particular product will depend on its integration design, the access route it uses and how it handles Workspace data.

## Seven restrictions developers need to understand

The addendum contains more than a 30-day retention rule. Its restrictions cover several parts of an AI agent's data lifecycle.

| Area | What Google's addendum says |
|---|---|
| User data processing | User data obtained through Workspace access tools must not be processed for purposes other than active, user-authorised tasks. |
| Derived technical information | Google Technical Information cannot be stored for more than 30 days. |
| Purpose limitation | Google Technical Information must only be processed to fulfil active, user-authorised tasks. |
| Disconnection | User data and Google Technical Information cannot be retained after the tool is disconnected or access is revoked. |
| Scraping | Scraping or systematic probing of Workspace access points, MCP servers, skills, documentation or outputs beyond what a user-authorised task requires is prohibited. |
| Model training | Workspace user data and Google Technical Information cannot be used for model training, fine-tuning, evaluation dataset building or model distillation. |
| Competing services | The information cannot be used to develop a product or service similar to a Google Workspace service. |

Google also says it may restrict or remove a tool's access, or suspend or terminate access to the relevant Workspace access points and services, if it reasonably believes the tool has engaged in prohibited activity.

These are contractual restrictions in the addendum. They should not be reduced to the single headline that AI agents have to forget everything after 30 days.

## Google's new MCP access requirement

MCP, or Model Context Protocol, is a standard way for AI applications to connect to external tools and services.

Google has made Workspace MCP servers available for services including Gmail, Calendar and Drive, with additional Workspace services covered by its wider rollout.

The new requirement changes the route used by covered external AI agents to access Workspace data.

Google's developer guidance says external AI agents or similar access tools must use Google Workspace MCP servers or the Workspace command-line interface, rather than calling Workspace REST APIs directly. Internal agentic use cases are treated differently: eligible internal projects can continue to choose REST APIs, MCP servers or the CLI.

From February 1, 2027, external AI agents calling Workspace REST APIs directly are limited to Standard Tier quotas, regardless of the tier selected.

For developers, this is not just a change in API documentation. It can require changes to authentication, tool integration, request handling, quota monitoring and data-retention architecture.

## The pricing change: is Google making every AI agent paid?

No. Google's pricing model has two tiers.

### Standard Tier

- Available at no cost.
- Enabled by default for new and existing projects unless they opt into the Scaled Tier.
- No Google Cloud billing account or credit card is required to use it.
- Generally available Workspace MCP servers have a limit of 5,000 requests per day, per project, per product.
- Standard Tier usage does not generate a Google Cloud bill.

The 5,000-request limit is not one shared daily allowance for every AI application or every user. It is applied per Cloud project and per product. Some MCP tools make multiple underlying API calls, so one tool call can consume more than one request.

### Scaled Tier

The Scaled Tier is designed for applications that need higher quotas and larger volumes of access.

- It requires a linked Google Cloud billing account.
- Developers can request higher quotas after enrolling.
- For Gmail, Calendar and Drive MCP servers, there is no daily free MCP allowance in the Scaled Tier.
- From April 1, 2027, successful requests to those billed MCP servers are charged from the first request.

REST API billing works differently. On the Scaled Tier, daily no-charge allowances apply to REST API requests. Charges begin only after the relevant daily allowance is exceeded.

So the claim that every external AI agent will automatically become paid from April 2027 is incorrect. Standard Tier remains free within its published limits. The billing change applies to projects that choose the Scaled Tier, while projects that exceed their existing limits without taking the required action may be moved to Standard Tier limits and throttled.

## Google's rollout timeline

| Date | Milestone | What changes |
|---|---|---|
| May 1, 2026 | Initial announcement and baseline quotas | Documented baseline quotas for Gmail, Calendar and Drive APIs applied to new Cloud projects. |
| November 24, 2026 | Tiering model and dashboard rollout | Standard and Scaled Tiers launched, alongside usage dashboards and Google Workspace MCP availability. |
| February 1, 2027 | Workspace AI Tools Addendum | New data-use and security terms take effect. |
| February 1, 2027 | MCP requirement enforcement | Covered external AI agents must use Google Workspace MCP servers or the Workspace CLI to access Workspace data. |
| April 1, 2027 | Billing and quota enforcement | Standard limits are enforced. Scaled Tier billing begins under the applicable API and MCP pricing rules. |
| Until at least December 2027 | Google Cloud Support fee exclusion | Workspace APIs remain excluded from the support variable-fee calculation for eligible Google Cloud Support customers. |

## What AI developers and businesses should do before February

Companies using AI agents with Google Workspace access should start with an audit of their integrations.

**1. Identify every Workspace connection**

List every application, agent, workflow and internal tool that reads or writes Gmail, Drive, Calendar or other Workspace data.

**2. Identify the access route**

Check whether the integration uses direct REST API calls, a Google Workspace MCP server, the Workspace CLI or another connector.

**3. Map what the agent stores**

Identify emails, files, summaries, embeddings, memory indexes, user profiles, organisational graphs and other derived information. Do not assume that all these categories have the same retention treatment.

**4. Review deletion behaviour**

Test what happens when a user disconnects an integration or revokes access. The addendum requires the relevant user data and Google Technical Information to be deleted from retention after disconnection or revocation.

**5. Separate active task data from long-term memory**

Review whether Workspace data is being retained or processed beyond active, user-authorised tasks. Check logs, caches, vector databases, evaluation datasets and model-training pipelines.

**6. Estimate API and MCP usage**

Use Google's Workspace API usage dashboard and cost estimator. Check daily request volumes, per-project limits and the impact of enrolling in the Scaled Tier.

**7. Review contracts and vendor responsibilities**

Ask AI vendors how they access Workspace, how they handle derived information, how deletion works and whether they use Workspace data for training or evaluation.

## The bigger change: Google is becoming the gatekeeper for agent access

For years, developers built applications on top of Gmail, Drive and Calendar using APIs. AI agents are now making those integrations more complex because they can search, interpret, summarise and act on information across multiple services.

Google's new framework gives it a more direct role in controlling this access.

It defines the approved access route for covered external agents, places limits on the retention and use of derived information, and introduces a usage model for applications that need higher request volumes.

This creates a new design constraint for AI products that depend on persistent context from Workspace.

It does not mean that Claude, ChatGPT or every other AI product will lose all memory of a user. It means that developers must distinguish between the user's underlying data and the technical information they derive from accessing Google's services, and build their systems around Google's new conditions.

The important dates are February 1, 2027 for the new access and data-use rules, and April 1, 2027 for quota enforcement and Scaled Tier billing.

## Frequently asked questions

### Will ChatGPT forget my Gmail and Google Drive data after 30 days?

The addendum does not say that ChatGPT must erase all user memories after 30 days. It limits storage of Google Technical Information derived from Workspace access. The definition includes embeddings, memory indexes and user profiles, but explicitly excludes user data itself. Separate restrictions apply to processing and retaining user data.

### Does Google require Claude and ChatGPT to use its MCP servers?

The requirement applies to covered external access tools that are or are driven by an AI agent, AI harness or AI model or service employing an AI model. Google's developer guidance identifies Workspace MCP servers or the Workspace CLI as the access routes for external agents.

### Will Google charge for every Gmail or Drive API request from April 2027?

No. Standard Tier remains free within its published limits. Scaled Tier billing applies to enrolled projects under the relevant pricing rules. Scaled Tier Gmail, Calendar and Drive MCP usage is billed from the first successful request, while REST API billing has daily no-charge allowances.

### What happens when a user disconnects an AI agent?

The addendum says the access tool cannot retain user data obtained through Workspace access or Google Technical Information after the tool is disconnected or access is revoked.

### Can an AI company use Workspace data to train its models?

The addendum prohibits using Workspace user data or Google Technical Information for model training, fine-tuning, evaluation dataset building or model distillation.

## Sources

1. [Google Workspace AI Tools Addendum](https://workspace.google.com/terms/ai-tools/) — primary source for the definitions, 30-day retention restriction, disconnection rule, training prohibition and other contractual terms.
2. [Google Workspace API and MCP usage tiers](https://developers.google.com/workspace/guides/quota-usage-tiers) — Google's rollout dates, access requirements and quota guidance.
3. [Google Workspace API and MCP pricing and billing tiers](https://developers.google.com/workspace/guides/quota-pricing) — Standard and Scaled Tier limits, billing rules and unit pricing.
4. [Google Workspace announcement: MCP servers, CLI and standardized usage tiers](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html) — Google's product and rollout announcement.

*This article explains Google's published developer terms and documentation. It is not legal advice. Developers should review the current terms and their own integration architecture before making compliance decisions.*
