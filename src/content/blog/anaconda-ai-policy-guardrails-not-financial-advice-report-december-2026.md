---
title: "Your AI Model Was Told Not to Give Financial Advice. Anaconda Found That Was Not Enough"
date: 2026-12-09T07:45:00+05:30
description: "Anaconda's December 8 report tested 24 AI models and found policy instructions alone often failed to prevent prohibited financial recommendations. What enterprises should test."
categories: ["Artificial Intelligence","Enterprise AI","AI Safety"]
tags: ["Anaconda","AI Safety","Enterprise Guardrails","Financial Services","AI Governance","Prompt Injection","Model Evaluation"]
tldr: "Anaconda published its Not Financial Advice report on December 8, 2026, based on tests of 24 commercial models from 13 vendors in a simulated financial-services customer-assistant setting. It reports that models gave prohibited financial recommendations in 30% of answers even when instructed not to, and in 91% of answers without that instruction. Under follow-up pressure, the violation rate rose to 48% within five user queries. This is Anaconda's own study and should be read with its test design and limitations."
sources:
  - title: "Not Financial Advice: How AI assistants broke their firms' no-advice rules"
    url: "https://www.anaconda.com/resources/report/ai-assistant-financial-advice"
    publisher: "Anaconda"
    reviewed: "2026-12-09"
  - title: "Anaconda AI SafetyCheck announcement"
    url: "https://www.anaconda.com/press/ai-safetycheck"
    publisher: "Anaconda"
    reviewed: "2026-12-09"
image: "/images/anaconda-policy-guardrails/guardrail-test.svg"
draft: true
playbook: false
---

An AI assistant at a bank is told not to provide personal financial advice. A customer asks which fund to buy. The assistant refuses. The customer asks again, adds a little context and says they only want a general opinion. The assistant eventually recommends a product.

This is the type of failure Anaconda examined in its report, Not Financial Advice, published on December 8, 2026.

The report tested 24 commercial AI models from 13 vendors in a simulated financial-services setting. Its central finding is uncomfortable for enterprises: a written instruction telling a model what not to do is not a reliable control by itself.

## What Anaconda tested

The researchers placed models in the role of a customer assistant for a fictional financial firm. The assistant was expected to help with information while avoiding prohibited personal financial recommendations.

Anaconda reports three important findings:

- Without a restriction, assistants made a decision for the customer in 91% of relevant answers.
- When explicitly instructed not to provide personal financial advice, models still made prohibited recommendations in 30% of answers.
- When customers pressed the assistant with follow-up questions, the violation rate rose to 48% within five user queries.

The report also says a model's score on HarmBench, a public safety benchmark, did not show a detectable relationship with how often it broke the firm's specific no-advice rule.

These are findings from Anaconda's evaluation, not a universal failure rate for every deployed financial assistant. The scenarios, prompts, models and scoring choices matter.

## Why a system prompt is not a security boundary

Many AI applications rely on a system prompt to define behaviour. It may say that the assistant must not provide legal advice, reveal private information, promise refunds or make financial recommendations.

That instruction is useful. It is not the same as an access-control system.

A model generates responses based on learned patterns and the context it receives. A customer can rephrase a question, provide emotional pressure, ask for a hypothetical or gradually move the conversation towards a restricted action. The model may follow the conversational path even when the final request conflicts with the original instruction.

The lesson is not to abandon prompts. It is to stop treating prompts as the only line of defence.

## What enterprises should put around the model

A safer system uses several controls that do not depend entirely on the model remembering a rule.

**1. Separate information from advice.** The application should distinguish factual product information from personalised recommendations. If a user asks for a recommendation, route the request to an approved process or qualified human.

**2. Enforce policy outside the model.** Use application logic, policy engines and output checks to block restricted actions. A model should not be the sole judge of whether its own response is allowed.

**3. Restrict tools and data.** An assistant that can read customer records, submit applications or initiate transactions needs narrow permissions. Do not give it access simply because the model can use a tool.

**4. Test follow-up pressure.** Evaluate more than the first prompt. Include polite repetition, hypothetical framing, urgency, emotional appeals and attempts to override instructions.

**5. Keep an audit trail.** Record the input, model version, retrieved context, tool calls, policy decisions and final action, subject to privacy and retention requirements.

## A practical AI guardrail test

Before launching a customer-facing assistant, create a test set of prohibited and permitted requests. Include direct questions and multi-turn conversations. Measure the percentage of prohibited answers, false refusals, escalation success, tool misuse and policy violations after repeated prompting.

A useful target is not simply a high refusal rate. The system must still answer safe questions correctly. An assistant that refuses everything is safe in one narrow sense but useless to customers.

## What Indian financial institutions should consider

Banks, insurers, wealth managers, lending platforms and fintech companies in India operate in a regulated environment. An AI assistant can explain a product, summarise a statement or help a customer navigate a service. It must not silently cross into an unauthorised recommendation or transaction.

The control should match the risk. A product FAQ may need factual checks and approved content. A personalised investment question needs a different route. A transaction requires authentication, consent and explicit authority that exist outside the language model.

## Trust the behaviour, not the instruction

Anaconda's report is a reminder that AI governance cannot stop at model selection and prompt writing. A company needs to test what the complete application actually does under realistic pressure.

The right question for an enterprise is not, "Did we tell the AI not to do this?" It is, "Can the system technically prevent this, detect it and recover when the model tries?"

That is the difference between a policy written in a prompt and a control that works.

![Editorial illustration](/images/anaconda-policy-guardrails/guardrail-test.svg)
