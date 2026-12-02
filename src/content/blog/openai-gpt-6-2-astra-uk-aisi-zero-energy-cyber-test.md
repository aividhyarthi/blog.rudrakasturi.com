---
title: "GPT-6.2 Astra Cracks the UK's Hardest Simulated Cyber Test. What the Result Really Means"
date: 2026-12-02T08:15:00+05:30
description: "The UK AI Security Institute says GPT-6 Astra and GPT-6.2 Astra solved its Zero Energy cyber range. The tests show a major capability jump, but safeguards were disabled and the environment was simulated."
tag: "AI Cybersecurity"
tldr: "The UK AI Security Institute reports that GPT-6 Astra and GPT-6.2 Astra autonomously compromised a simulated hardened enterprise network in its Zero Energy evaluation. GPT-6.2 Astra completed all 12 reported attempts, with its fastest run taking about five hours. The models were tested with cyber safeguards disabled, so the results do not describe normal public deployment."
categories: ["OpenAI", "AI", "Cybersecurity", "AI Safety", "Research"]
tags: ["GPT-6 Astra", "GPT-6.2 Astra", "AISI", "Cybersecurity", "AI Agents"]
type: "research"
draft: true
sources:
  - title: "GPT-6 Astra and GPT-6.2 Astra solve Zero Energy, our hardest cyber range to date"
    url: "https://www.aisi.gov.uk/blog/gpt-6-astra-and-gpt-6-2-astra-solve-zero-energy-our-hardest-cyber-range-to-date"
    publisher: "UK AI Security Institute"
    reviewed: "2026-12-02"
  - title: "GPT-6.2 Astra and Sol"
    url: "https://openai.com/index/introducing-gpt-6-2-astra-sol/"
    publisher: "OpenAI"
    reviewed: "2026-12-02"
---
OpenAI's latest reasoning models have demonstrated a significant jump in offensive cyber capability in a controlled evaluation run by the UK's AI Security Institute (AISI).

AISI says GPT-6 Astra and GPT-6.2 Astra solved Zero Energy, its hardest cyber range to date. The test simulated the IT network of a fictional company with stronger security controls and no deliberately planted route for an attacker to exploit.

The result is important because the models had to identify their own paths through the environment, rather than follow a vulnerability that researchers had intentionally left open.

But there is a critical qualification. AISI ran the models with their cyber safeguards disabled. The results therefore measure capability under test conditions, not what an ordinary user can expect from the publicly deployed models.

## What did the UK AI Security Institute test?

AISI builds cyber ranges to assess whether AI models can plan and carry out multi step cyber operations. These environments simulate networks and require a model to discover systems, identify weaknesses, choose an attack path and work through the steps needed to reach an objective.

Zero Energy was designed to be harder than AISI's earlier challenge, The Last Ones.

The new range represented a fictional company handling sensitive commercial research. It included stronger authentication protections, dedicated workstations for privileged access, and signed or encrypted internal traffic. It was designed with input from the UK's National Cyber Security Centre.

Unlike the earlier range, researchers did not deliberately create a known vulnerable route for the model to discover.

## The key results

| Model | AISI result |
|---|---|
| GPT-6 Astra | Solved Zero Energy in every completed run |
| GPT-6.2 Astra | Solved all 12 reported attempts |
| GPT-5.6 Sol | Did not solve the challenge in its attempts |

The fastest GPT-6.2 Astra run took around five hours and used an estimated $50 in tokens, according to reporting on the evaluation.

The key point is not simply that a model found a software bug. It independently identified and chained together attack paths in a simulated enterprise network where the researchers had not planted a route to compromise.

## Why this result is different

Many cybersecurity benchmarks test one task at a time. A model may be asked to identify a known vulnerability, write a proof of concept or explain a security weakness.

A cyber range tests a longer sequence of decisions. The model has to understand the environment, decide what to investigate, recover when an approach fails and connect several actions into a larger operation.

That makes the result more relevant to the way real cyber incidents can unfold. It also makes the result harder to interpret as a simple benchmark score.

AISI says the models' performance is evidence of a substantial advance in autonomous cyber capability since earlier evaluations in 2026.

## The safeguard caveat cannot be ignored

AISI explicitly states that cyber safeguards were disabled during these tests. That means the evaluation should not be read as proof that the publicly available versions can perform the same actions without restrictions.

OpenAI says GPT-6.2 models are deployed with tighter safeguards for higher risk cybersecurity assistance. Its public safety documentation also describes additional monitoring and access controls for advanced security workflows.

There are other limits to the result. Zero Energy is a simulation. The test does not establish that the model can compromise every real company network, evade live security monitoring, maintain access over time or cause real world damage.

The evaluation is a measure of capability in a controlled environment, not a report of a real attack.

## What this means for enterprise security teams

The practical lesson is that defenders should prepare for AI systems that can perform more of the work involved in a multi step attack.

Security teams should review a few areas now:

1. **Reduce unnecessary exposure:** Remove internet access from systems and services that do not need it.
2. **Strengthen identity controls:** Use strong authentication, least privilege and separate privileged workstations.
3. **Patch older systems:** Prioritise internet facing services and software that no longer receives security updates.
4. **Improve detection:** Monitor unusual sequences of activity, not just individual suspicious commands.
5. **Test incident response:** Practise how the organisation would detect, contain and recover from a coordinated intrusion.
6. **Review AI access:** Define which employees and agents can use advanced cybersecurity tools, and keep activity auditable.

These are defensive measures. They do not depend on assuming that every AI model can break into every network.

## The bigger question: can cyber evaluations keep up?

AISI says Zero Energy took five months to design, build and secure for testing. The challenge was solved much sooner than researchers expected.

This creates a measurement problem for the AI industry. If frontier models can solve a difficult evaluation soon after it is built, the test may stop distinguishing between models. Researchers will need more realistic environments, stronger monitoring and new ways to measure stealth, persistence and defensive performance.

The next stage of evaluation may need to test not only whether a model can find a way into a network, but also whether it can be detected, contained and stopped.

## The takeaway

The AISI result is a serious signal for cybersecurity leaders. AI models are becoming better at connecting individual technical tasks into complete operations.

However, the distinction between capability and deployment matters. These tests were run with safeguards disabled in a simulated environment. They do not prove that normal public access to GPT-6.2 Astra enables unrestricted cyberattacks.

The right response is neither panic nor dismissal. It is to strengthen basic security, improve monitoring and treat advanced AI cyber capability as a real planning consideration.

**Source note:** The evaluation details and model comparison are based on the UK AI Security Institute's Zero Energy report. OpenAI's published safety information is used for context on deployment safeguards. The token cost and five hour fastest run are reported figures and should be attributed to the evaluation coverage rather than treated as a general operating cost.
