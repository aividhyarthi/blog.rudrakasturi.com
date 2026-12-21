---
title: "Gemini Is Moving Beyond Solving Maths Problems. Google's AI Agents Are Working on Open Mathematical Proofs"
description: "Google Research says its Cogentic multi agent system made progress on long standing problems in number theory, game theory and computer science, with results checked by experts or Lean 4."
date: 2026-12-21T08:40:00+05:30
author: "Rudra Kasturi"
categories: ["Artificial Intelligence","Research","Google Gemini"]
tags: ["Cogentic","Gemini","Mathematical Proofs","Multi Agent AI","Google Research"]
draft: true
---

# Gemini Is Moving Beyond Solving Maths Problems. Google's AI Agents Are Working on Open Mathematical Proofs

Most people have seen an AI model solve a school mathematics question. Google's latest research announcement is about something very different: using a team of AI agents to work on research problems that mathematicians and computer scientists have studied for years.

Google Research says its Cogentic system, built using Gemini models, has made progress across number theory, game theory, learning theory, combinatorics and theoretical computer science.

The important distinction is that Cogentic is not simply asking one model to produce a clever answer. It coordinates multiple specialised agents that explore possible approaches, test conjectures, look for counterexamples and work towards formal proofs.

Google says the reported results were either verified by human experts or formally checked using Lean 4.

## What is Cogentic?

Cogentic is a multi agent research system built around Gemini models.

A difficult mathematical problem rarely yields to one quick answer. Researchers explore several possible directions, test intermediate claims, identify counterexamples, discard failed approaches and gradually assemble a proof.

Google says Cogentic is designed to support this longer research process by coordinating agents with complementary roles.

A simplified workflow looks like this:

1. A researcher gives the system a mathematical problem.
2. Different agents explore possible approaches and conjectures.
3. Agents attempt to prove intermediate claims and test whether they hold.
4. Other agents challenge the proposed reasoning and search for counterexamples.
5. Promising results are refined and formalised.
6. Human experts or Lean 4 formal verification are used to check the result.

The system is intended to make the process more like a research group than a chatbot answering a single question.

## What results did Google report?

Google's December 18 research post lists several results. These are the company's reported research achievements, not a claim that every open mathematical problem has been solved.

### 1. A new exact result in number theory

Google says its system worked with number theorist Carlo Pagano to establish a new exact case related to average 5 torsion, pinning the key average to exactly 2.

The company describes this as the first new exact case since 1971. It also reports a bound on how much a related 3 torsion case can vary.

### 2. A theoretical improvement for integer factoring

Google says Gemini produced a proven algorithm matching the L_N[1/3] exponent for integer factoring, closing a long standing theoretical proof gap.

The company explicitly notes that this algorithm is much slower than existing factoring methods in practice. This is a theoretical result, not a new practical method for breaking encryption.

That distinction is essential. A better mathematical bound does not automatically translate into a faster real world attack.

### 3. A better approximate Nash equilibrium

In game theory, a Nash equilibrium describes a situation in which no participant can improve their outcome by changing strategy alone.

Google says Gemini found a polynomial time algorithm for a 1/5 approximate equilibrium in a two player game. The previous best guarantee described in the post was 1/3, with a very recent result around 0.31.

The company says this is the largest improvement in nearly 20 years.

### 4. Progress on the log rank conjecture

The log rank conjecture is a long standing question in theoretical computer science about the relationship between the rank of a matrix and the communication required to compute a Boolean function.

Google says Gemini improved the exponent beyond the square root barrier, reaching an exponent of one half minus a small positive value.

### 5. Results in graph theory and learning theory

The research post also reports progress on the Erdős Hajnal conjecture for paths, graph edge reconstruction and sample compression for VC classes.

Some of these results were checked by named external researchers, while others were formally verified. The verification method should be considered alongside each individual result.

## Why Lean 4 matters

A language model can produce a proof that sounds convincing but contains a hidden logical gap. Mathematical research cannot rely on confidence or fluent explanation.

Lean 4 is a proof assistant. It allows mathematical statements and proof steps to be represented in a formal system that can mechanically check whether the argument follows from accepted rules.

Google says some of the Cogentic results were formalised and checked end to end in Lean 4, while others were verified by human experts.

This does not make every AI generated mathematical claim automatically correct. It gives researchers a stronger way to distinguish a plausible argument from a proof that has passed formal verification.

## Why this is different from an AI maths tutor

A maths tutor explains a known method and helps a student solve a problem. A research agent is being used to explore questions where the answer may not already be known.

The difference is similar to the difference between a calculator and a research laboratory. One applies established rules. The other helps investigate what is not yet established.

If such systems become reliable, they could help researchers explore more possible approaches, test conjectures faster and spend more time understanding the implications of a result.

## Which industries could benefit?

**Cryptography:** Mathematical advances can affect the assumptions behind encryption and security. The integer factoring result described by Google is theoretical and should not be mistaken for a practical break of current cryptography.

**Economics and markets:** Better algorithms for approximate equilibria could support research into strategic behaviour, auctions and market design.

**Computer science:** Formal proof discovery may help with algorithms, complexity theory and verification of software or hardware.

**Education:** Research systems could become tools for advanced students and teachers, but they should not replace proof understanding with unexamined answers.

**Scientific research:** The broader approach could be adapted to fields where researchers need to generate hypotheses, test them and validate complex reasoning.

## What remains uncertain?

Google's post is a company research announcement. It does not establish that Cogentic can solve arbitrary mathematical problems, operate without expert oversight or deliver commercial results across every scientific field.

The practical factoring result is explicitly slower than existing methods. Some results rely on external expert verification, while others use formal verification. The underlying paper and supporting proofs should be examined before treating every claim as independently established.

The system's cost, repeatability, failure rate and performance against independent baselines also matter. These will determine whether multi agent proof discovery becomes a dependable research tool or remains a powerful but specialised research system.

## The bigger shift

AI is moving from helping people understand established knowledge to participating in the process of creating new knowledge.

That does not mean mathematicians are being replaced. Research still needs problem selection, intuition, interpretation, independent scrutiny and an understanding of why a result matters.

But the research process may change. A team of human experts could increasingly work alongside AI agents that explore branches of a problem, challenge assumptions and formalise promising arguments.

**The remarkable development is not that Gemini can solve a difficult equation. It is that Google is building AI systems to explore mathematical questions for which the answer was not already known.**

## Sources

1. [Google Research: Mathematical proof discovery with Gemini, December 18, 2026](https://research.google/blog/mathematical-proof-discovery-with-gemini/)
2. [Google Research: Cogentic, Multi Agent Orchestration for Automated Proof Discovery](https://research.google/)

*Editorial note: Results and performance descriptions are attributed to Google Research. Review the linked paper and formal proof artefacts for each result before publication. The article distinguishes theoretical advances from practical cryptographic capability.*
