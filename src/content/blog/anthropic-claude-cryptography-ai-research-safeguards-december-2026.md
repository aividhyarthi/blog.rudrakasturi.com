---
title: "Anthropic Tightens Claude Safeguards for Cryptography and AI Research. Where Should the Line Be Drawn?"
description: "The company says its latest safeguards are intended to prevent powerful models from accelerating work that could weaken internet encryption. The move raises difficult questions about defensive research, access and independent scrutiny."
date: 2026-12-25T10:55:00+05:30
categories: ["Anthropic", "AI Safety", "Cybersecurity"]
tags: ["Anthropic", "Claude", "AI Safety", "Cryptography", "AI Research"]
tldr: "Anthropic said on December 18 it will expand safeguards on Claude, blocking research on pretraining starting with its next Opus model and adding classifiers that redirect cryptography, number theory and quantum-algorithm queries away from Opus 5.6 and Sonnet 5.6 to earlier models. The company says it is targeting specific high-risk capabilities, not blocking AI research broadly."
sources:
  - title: "Expanding safeguards for AI research"
    url: "https://www.anthropic.com/news/expanding-safeguards-ai-research"
    publisher: "Anthropic"
  - title: "Claude Opus 5.6 and Sonnet 5.6"
    url: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
    publisher: "Anthropic"
draft: false
---

Anthropic is expanding restrictions on how its most capable Claude models can be used for certain forms of technical research. The company's stated concern is that advanced AI systems could help discover weaknesses in cryptography and other mathematical areas that underpin digital security.

The announcement adds another dimension to the debate about access to frontier AI. The same capabilities that could help security researchers identify vulnerabilities and strengthen systems could also help malicious actors find ways around them.

Anthropic says it is taking a cautious approach while it develops a broader framework for handling these risks.

## What Anthropic has changed

In a December 18 announcement, Anthropic said it would expand safeguards around the use of Claude for AI research. It said that, beginning with its next Opus model, it would block research on pretraining, the first stage of building large language models.

The company also described changes intended to slow how quickly publicly released models improve at LLM research and development.

Separately, Anthropic's information about Claude Opus 5.6 and Sonnet 5.6 describes classifiers that redirect some queries involving cryptography, number theory, complexity theory and quantum algorithms to earlier models. The company says some adjacent areas, including algebraic geometry and combinatorics, may also trigger the restrictions.

Anthropic says a small internal team continues defensive research into cryptographic weaknesses, working with the US government and aiming to disclose findings responsibly.

These are targeted restrictions. Anthropic says it is not blocking all AI research, and that ordinary coding and machine-learning work on other kinds of models is not the intended target.

## Why cryptography is sensitive

Modern digital security relies on mathematical problems that are difficult for conventional computers to solve at scale. Public-key cryptography, digital signatures and secure communication protocols use these mathematical foundations to protect information.

A sufficiently capable AI system could potentially help researchers discover new weaknesses, improve attacks or automate parts of complex mathematical analysis. The same assistance could help defenders test systems and fix vulnerabilities before they are exploited.

This creates a difficult dual-use problem. A capability is not automatically safe or unsafe because of the person using it. The context, intent, model capability and level of detail all matter.

Quantum algorithms are part of this discussion because some could eventually threaten widely used public-key cryptographic systems if large, fault-tolerant quantum computers become practical. Today's quantum computers do not have the scale and reliability required to break modern internet encryption in this way. But organisations are already preparing for the transition to post-quantum cryptography.

## The access dilemma

Anthropic's position is that the risk from highly capable models may justify restricting some requests, at least temporarily. Critics of broad restrictions worry that limiting access could also make independent research harder.

There are legitimate concerns on both sides.

A company may have information about a model's capabilities that is not available to outside researchers. It may therefore believe that a restriction is necessary before the wider research community can independently evaluate the risk.

On the other hand, independent cryptographers and security researchers play an important role in finding flaws, testing claims and validating defences. If access becomes concentrated among a small group of companies and government-linked teams, the wider community may have less ability to scrutinise the technology.

The challenge is to prevent harmful assistance without blocking legitimate defensive work.

## What a responsible framework could look like

A workable approach would need more than a simple list of blocked topics.

- **Risk-based access:** Apply stronger controls to requests that meaningfully enable exploitation, rather than treating every mention of cryptography as dangerous.
- **Defensive research pathways:** Create a process for verified researchers to conduct legitimate security work.
- **Independent evaluation:** Allow qualified external experts to test whether safeguards work and whether they create excessive false positives.
- **Transparency reporting:** Publish aggregate information about blocked requests, appeals, false positives and policy changes.
- **Responsible disclosure:** Establish clear processes for reporting and fixing vulnerabilities discovered with AI assistance.

Anthropic says it expects to reduce false positives and narrow some restrictions as its framework develops. That commitment will need to be assessed through evidence and practical experience.

## Why this is bigger than one company

The issue is not unique to Anthropic. As AI systems become better at coding, mathematics and scientific reasoning, other model developers will face similar decisions.

A model that can help design a secure system may also be able to identify ways to attack it. A model that assists with AI development could potentially accelerate the creation of more capable systems.

The industry therefore needs a shared language for describing high-risk capabilities, evaluating safeguards and allowing legitimate research. If every company creates opaque restrictions without independent scrutiny, users and researchers will struggle to understand what is being blocked and why.

## The question that remains

The central question is not whether AI research should be open or restricted in every circumstance. It is how to preserve independent science and defensive security while reducing the risk that powerful models make dangerous work substantially easier.

Anthropic's decision is one example of a company trying to draw that boundary. Whether its approach is proportionate will depend on how accurately the restrictions identify harmful use, how legitimate researchers are treated and how much evidence the company makes available.
