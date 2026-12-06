---
title: "OpenAI and Anthropic Say Their AI Models Found Cryptographic Weaknesses. What It Means for Cybersecurity"
date: 2026-12-06T08:25:00+05:30
description: "OpenAI and Anthropic say researchers using unreleased models separately identified weaknesses in existing internet cryptography, prompting disclosure, safeguards and faster post-quantum migration."
categories: ["Artificial Intelligence", "Cybersecurity", "Technology"]
tags: ["OpenAI", "Anthropic", "cryptography", "AI cybersecurity", "post-quantum cryptography", "responsible disclosure"]
tldr: "In a joint statement dated December 5, OpenAI and Anthropic said researchers testing unreleased models separately found weaknesses in some cryptography protecting the internet. The weaknesses are in existing mathematics, are not an immediate public threat and do not affect NIST's post-quantum standards. Both companies reported the findings to the US government, restricted access to details and said they are accelerating migration of their own systems to post-quantum cryptography, targeting the first half of 2027."
image: "/images/ai-models-cryptography-discovery/defender-response-flow.svg"
draft: true
playbook: false
sources:
  - title: "Joint statement from OpenAI and Anthropic on recent advances in cryptography"
    url: "https://openai.com/index/joint-statement-recent-advances-cryptography/"
    publisher: "OpenAI"
    reviewed: "2026-12-06"
  - title: "Joint statement from Anthropic and OpenAI on recent advances in cryptography"
    url: "https://www.anthropic.com/news/joint-statement-cryptography"
    publisher: "Anthropic"
    reviewed: "2026-12-06"
  - title: "OpenAI and Anthropic say newfound cryptography vulnerabilities aren't an immediate threat"
    url: "https://techcrunch.com/2026/12/05/openai-and-anthropic-say-newfound-cryptography-vulnerabilities-arent-an-immediate-threat/"
    publisher: "TechCrunch"
    reviewed: "2026-12-06"
---

Two leading AI companies have disclosed that researchers testing unreleased models independently found weaknesses in some of the cryptography that protects the internet. OpenAI and Anthropic published a joint statement on December 5, saying the findings were reported to the US government and are not an immediate threat to the public.

The announcement is significant because it shows how increasingly capable AI systems may help researchers examine complex mathematical and security problems. It also raises a difficult question: how can companies use advanced models to find weaknesses while preventing the same capabilities from being used to develop attacks?

The companies have not published the methods or exact discovery timelines. This article therefore focuses on what they have confirmed, what they have not disclosed and what organisations should take from the announcement.

## What did OpenAI and Anthropic discover?

The companies say researchers at each organisation separately found weaknesses in some cryptography used to protect internet systems while testing unreleased models.

They stress three points:

- The weaknesses are in the underlying mathematics and have existed for a long time.
- The findings do not affect the post-quantum standards published by the US National Institute of Standards and Technology (NIST).
- The findings are not an immediate threat to the public.

The companies reported the weaknesses to the US government and say they have been working with officials on responsible disclosure. They also say they are not publishing the technical methods or exact discovery timelines.

This is not a statement that the internet's encryption has suddenly been broken. It is a disclosure that AI-assisted research identified weaknesses in existing cryptographic systems and that defenders need to respond responsibly.

## Why is this an important AI capability?

Cryptography depends on mathematical problems that are difficult to solve with available computing methods. Security researchers examine these systems to understand where assumptions may fail, how protocols can be attacked and how safer alternatives should be deployed.

AI models that can reason through complex code, mathematics and technical material may help researchers explore more possibilities. That can be useful for defenders looking for weaknesses before attackers exploit them.

The same capability can create risk if a model helps someone turn a discovery into a practical attack. That is why OpenAI and Anthropic say they have restricted access to the findings, tightened security around their most capable models and increased safeguards around commercial and internal systems.

![The responsible response described by OpenAI and Anthropic: model-assisted discovery, confidential disclosure, safeguards and migration to stronger cryptographic standards](/images/ai-models-cryptography-discovery/defender-response-flow.svg)

## What does post-quantum cryptography have to do with this?

Post-quantum cryptography refers to cryptographic standards designed to resist attacks from both conventional and future quantum computers. NIST has published standards based on different mathematical foundations from the weaknesses described in the joint statement.

OpenAI and Anthropic explicitly say their findings do not affect NIST's post-quantum standards. The companies support accelerating the transition to those standards and say they are bringing forward the migration of their own systems to the first half of 2027, with critical systems to be migrated earlier.

This announcement is connected to the broader post-quantum migration effort, but it is not the same as saying that a quantum computer has broken today's internet encryption.

We have already covered the broader industry push in our article on [technology companies backing a faster move to post-quantum encryption](/post-quantum-cryptography-tech-companies-joint-warning/). This development adds a new angle: advanced AI models are now part of the research and threat-assessment process.

## What should businesses and technology teams do?

Most businesses do not need to change their encryption settings because of this announcement alone. The companies have not disclosed a public vulnerability list or an immediate exploit that organisations can patch.

However, the broader post-quantum migration is a real planning issue. Organisations can take sensible steps:

1. Build an inventory of where public-key cryptography is used across applications, infrastructure and vendors.
2. Identify sensitive information that must remain confidential for many years.
3. Ask cloud, identity, payment and security providers for their post-quantum migration plans.
4. Track NIST standards and guidance from relevant national cybersecurity authorities.
5. Test cryptographic updates in a controlled environment before production deployment.
6. Establish a process for handling AI-assisted security findings and responsible disclosure.
7. Review access controls for advanced AI tools used in security research.

These are preparation steps, not emergency instructions triggered by a confirmed public attack.

## What does this mean for AI safety?

The announcement highlights a dual-use problem. A capability that helps a security researcher find a weakness can also be misused by someone trying to exploit it.

A useful security framework needs to consider access controls, monitoring, disclosure rules, safeguards against harmful assistance and cooperation between AI developers, governments and infrastructure providers.

It also shows why testing a model before release matters. If an organisation knows what its most capable models can do in cybersecurity research, it can design safeguards and response processes before broad access is granted.

## What has not been disclosed?

OpenAI and Anthropic have not published the cryptographic methods, the precise weaknesses, the exact discovery timelines or a list of affected products and services. They have not said that the public should assume every common encryption system is compromised.

Those limits are important. Speculation about specific algorithms or a sudden collapse of online security would go beyond the companies' statement.

## The bigger story: AI is becoming a tool for finding weaknesses, not just writing code

The significance of this disclosure is not that AI has broken the internet. It is that advanced models are being tested for their ability to reason about the mathematical foundations of digital security.

That creates both an opportunity for defenders and a responsibility for AI developers. The next phase of AI cybersecurity will depend on how effectively companies can discover weaknesses, share information with the right authorities and prevent harmful use while giving legitimate researchers the tools they need.

**The takeaway:** OpenAI and Anthropic say their models helped identify existing cryptographic weaknesses, but the findings are not an immediate public threat and do not affect NIST's post-quantum standards. Businesses should continue planned security modernisation and avoid reacting to speculation.

## Sources

- [OpenAI and Anthropic: Joint statement on recent advances in cryptography](https://openai.com/index/joint-statement-recent-advances-cryptography/)
- [Anthropic: Joint statement on recent advances in cryptography](https://www.anthropic.com/news/joint-statement-cryptography)
- [TechCrunch: OpenAI and Anthropic say newfound cryptography vulnerabilities aren't an immediate threat](https://techcrunch.com/2026/12/05/openai-and-anthropic-say-newfound-cryptography-vulnerabilities-arent-an-immediate-threat/)
