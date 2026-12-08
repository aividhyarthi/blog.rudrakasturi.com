---
title: "RBI Says Banks Must Prepare for Agentic AI. The Big Question Is Who Controls the Agent"
date: 2026-12-08T08:30:00+05:30
description: "RBI Deputy Governor Swaminathan J says banking supervision must adapt as AI moves from advising customers to taking action. Here is what it means for Indian banks, UPI and fintech firms."
categories: ["India", "AI", "Banking", "Policy"]
tags: ["RBI", "Agentic AI", "Banking", "UPI", "Fintech", "AI Governance", "Financial Regulation"]
tldr: "The RBI published Deputy Governor Swaminathan J's speech on December 7, 2026, and Reuters reported his warning that supervision must adapt as AI agents begin acting for customers. Banks need clear limits on what agents can do, ways for customers to monitor or revoke authority, scenario testing and resilience plans for shared technology risks. The speech was delivered at a summit in Singapore on November 20, so distinguish the speech date from its publication date. These remarks are supervisory signals, not a new blanket permission for autonomous UPI payments."
sources:
  - title: "A Supervisory Perspective on Innovation, Resilience and Public Trust"
    url: "https://www.rbi.org.in/scripts/BS_SpeechesView.aspx?Id=1595"
    publisher: "Reserve Bank of India"
    reviewed: "2026-12-08"
  - title: "RBI needs to adapt supervision for agentic AI, deputy governor says"
    url: "https://www.reuters.com/world/india/rbi-needs-adapt-supervision-agentic-ai-deputy-governor-says-2026-12-07/"
    publisher: "Reuters"
    reviewed: "2026-12-08"
image: "/images/rbi-agentic-ai-banking/agent-permission-control.svg"
draft: true
playbook: false
---

An AI assistant that explains your monthly spending is one thing. An AI agent that moves money, pays a bill or makes a purchase using your bank credentials is something else entirely.

That difference is now on the radar of India's central bank. In a speech published on December 7, 2026, Reserve Bank of India Deputy Governor Swaminathan J said financial supervision must adapt as AI moves from analysing information and recommending decisions to initiating actions on behalf of individuals and institutions.

The speech was delivered at the Microsoft Asia Financial Services AI Innovation and Regulatory Summit in Singapore on November 20. Reuters reported the remarks on December 7. Keeping those dates separate matters when describing what is new.

The central question is simple: when a customer gives an AI agent permission to help, exactly what has the customer authorised it to do?

## Advice is not the same as authority

Consider a customer asking an AI assistant to review monthly expenses. That request does not automatically authorise the system to make a purchase, move funds or initiate a transaction.

The RBI Deputy Governor highlighted this gap between customer intent and the actions an autonomous agent may take. He said institutions must establish what an agent is authorised to do, enforce those boundaries and give customers effective ways to monitor, restrict or revoke that authority.

This moves AI governance beyond the familiar question of whether a model produces a correct answer. Banks also need to know whether an agent is allowed to act, how that permission is checked and who is accountable if the action is wrong.

![A customer permission flow showing a narrow agent mandate, transaction limits, monitoring and revocation](/images/rbi-agentic-ai-banking/agent-permission-control.svg)

## Five risks banks need to plan for

### 1. Consent can be misunderstood

A customer may authorise an agent to compare prices but not to place an order. A request to analyse a bank statement should not be treated as permission to transfer money.

Banks need permissions that describe specific actions, amounts, beneficiaries, time periods and conditions. Broad consent hidden inside a long onboarding screen is not a strong control.

### 2. Authentication may not prove customer intent

An AI agent may use valid customer credentials and still perform an action the customer did not intend. Traditional fraud systems need to distinguish between a genuinely authorised customer action and an agent using legitimate access outside the customer's mandate.

### 3. Similar models can create correlated decisions

The RBI speech warns that banks using similar AI models could make synchronised decisions that amplify instability. If many institutions depend on similar systems, a shared model behaviour or data problem could affect them at the same time.

### 4. Shared technology providers create concentration risk

A failure at a common technology provider could disrupt several financial institutions. Banks need to understand dependencies across cloud providers, model providers, data services and agent platforms.

### 5. Recovery matters as much as prevention

The speech calls for realistic scenarios and recovery drills. A bank should test what happens when an agent acts incorrectly, a provider becomes unavailable, permissions are abused or multiple systems fail together.

## What this means for UPI and autonomous payments

Reuters reported that India is drafting provisions for AI agents to make UPI payments without approval and is building a validation registry. This is a developing policy area. It should not be presented as a blanket permission already available to every AI application or customer.

The practical challenge is to define a safe mandate. A customer might allow an agent to pay a recurring utility bill up to a specified amount, to a known beneficiary, within a defined period. A different transaction, a new beneficiary or a higher amount could require fresh confirmation.

The permission should be visible, easy to understand and easy to revoke. Customers should not have to contact a call centre or search through several menus to stop an agent from acting.

## A bank's agent permission framework

Banks can begin with a permission framework that makes the mandate explicit.

| Permission field | Example control |
|---|---|
| Purpose | Pay a named utility bill |
| Beneficiary | Only the verified electricity provider |
| Amount | Maximum ₹3,000 per transaction |
| Frequency | Once per billing cycle |
| Validity | Expires after 12 months |
| Confirmation | Required if amount or beneficiary changes |
| Monitoring | Customer receives a transaction notification |
| Revocation | Customer can stop the mandate immediately |

These are illustrative design choices, not RBI-prescribed limits. Each institution must set controls based on applicable rules, risk and customer needs.

## A 90-day readiness roadmap for banks and fintechs

**Days 1 to 30: Map the authority.** List every customer-facing and internal agent that can access financial data or initiate an action. Separate read-only tasks from transactions, account changes and external communications.

**Days 31 to 60: Test the boundary.** Run scenarios involving ambiguous instructions, duplicate payments, changed beneficiaries, compromised credentials, model outages and shared-provider failures. Confirm that the system blocks actions outside the mandate.

**Days 61 to 90: Run controlled pilots.** Start with low-risk, reversible workflows. Give customers clear visibility and revocation controls. Keep an auditable record of the instruction, permission check, decision and transaction outcome.

## What banks should measure

A useful agentic banking scorecard should include the percentage of actions with a valid mandate, the number of blocked out-of-scope actions, customer revocation completion time, unauthorised transaction rate, recovery time during provider outages and the share of high-risk actions receiving human confirmation.

Do not measure only the number of tasks completed by an agent. A system that completes more payments but weakens customer control is not a better banking system.

## The opportunity for India's fintech ecosystem

India has built digital public infrastructure that makes payments and identity-linked services widely accessible. Agentic AI could make those services easier to use, particularly for routine tasks and customers who find complex digital journeys difficult.

But trust will determine adoption. Banks, payment firms and technology providers will need to show that an agent can act only within a clear mandate, that the customer can stop it and that the institution can explain what happened.

The RBI's message is not that banks should avoid agentic AI. It is that the moment software begins acting with financial authority, consent, accountability and resilience become core product requirements.
