---
title: "OpenAI, Anthropic, Google and Microsoft Back Faster Move to Post-Quantum Encryption"
date: 2026-12-04T16:30:00+05:30
description: "Eight major technology companies have backed US government guidance urging organisations to accelerate migration to NIST post-quantum cryptography standards."
categories: ["AI", "Technology", "Cybersecurity"]
tags: ["OpenAI", "Anthropic", "Google", "Microsoft", "post-quantum cryptography", "cybersecurity"]
tldr: "Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle issued a joint statement on December 2 supporting faster adoption of NIST post-quantum cryptography standards. The statement calls for migration to the standards as soon as possible; it does not say that current encryption has already been broadly broken."
sources:
  - title: "Joint statement on transition to post-quantum cryptography"
    url: "https://openai.com/index/joint-statement-post-quantum-cryptography/"
    publisher: "OpenAI"
    reviewed: "2026-12-04"
  - title: "Supporting the U.S. government's guidance on post-quantum cryptography"
    url: "https://blog.google/innovation-and-ai/technology/safety-security/post-quantum-cryptography-statement/"
    publisher: "Google"
    reviewed: "2026-12-04"
  - title: "Reuters report on post-quantum encryption guidance"
    url: "https://www.reuters.com/legal/government/anthropic-others-support-us-post-quantum-encryption-guidance-2026-12-03/"
    publisher: "Reuters"
    reviewed: "2026-12-04"
image: "/images/post-quantum-cryptography-tech-companies-joint-warning/featured.jpg"
draft: false
playbook: false
---

## What the technology companies said

A group of major technology companies has backed a faster transition to post-quantum cryptography. In a joint statement published on December 2, Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle supported US government guidance urging organisations to move to algorithms in the National Institute of Standards and Technology (NIST) post-quantum cryptography standards.

The companies said they are working to support organisations and governments in implementing the transition across the internet.

Google separately said it has been championing the transition since 2015 and has accelerated its own timeline to 2029.

## What is post-quantum cryptography

Much of today's digital security depends on mathematical problems that are difficult for conventional computers to solve. A sufficiently capable future quantum computer could threaten some widely used public-key cryptographic systems.

Post-quantum cryptography refers to cryptographic algorithms designed to resist attacks from both conventional and quantum computers. NIST has published standards that organisations can begin adopting as part of a planned migration.

The issue is not that every encrypted system is suddenly unsafe today. The challenge is that infrastructure migrations take time. Organisations need to identify where cryptography is used, understand dependencies and update systems in a controlled way.

## Why businesses should pay attention

Banks, cloud providers, hospitals, governments and large enterprises rely on encryption across websites, identity systems, databases, backups and internal communications.

A migration can involve old applications, third-party vendors, hardware, certificates and systems that are difficult to update. Waiting until a future threat becomes immediate could leave too little time to make the transition safely.

There is also a long-term data concern: information intercepted and stored today could become more valuable if future technology makes it possible to decrypt it later.

## What organisations can do

Start by building an inventory of cryptographic systems and vendors. Identify sensitive data with long confidentiality requirements, track NIST guidance and ask technology suppliers for their migration plans.

The joint statement is a reminder that cybersecurity planning needs to account for the lifetime of data, not only the capabilities of computers available today. The move to post-quantum cryptography is a long infrastructure programme, not a one-click software update.

## What the transition looks like in practice

A bank may need to review encryption used by mobile applications, payment systems, customer identity checks and long term records. A hospital may need to examine medical devices and archived patient information. A software company may depend on third party libraries or cloud services whose cryptographic plans are not immediately visible.

The first step is an inventory. Organisations need to know where public key cryptography is used, which systems protect information that must remain confidential for many years and which suppliers control critical components. They can then ask vendors for migration timelines and test updated systems before deployment.

This work is not limited to large technology companies. Smaller businesses often rely on payment gateways, hosting providers and SaaS tools. They should ask those providers how post quantum migration will be handled and whether customers need to make changes.

The December statement is a signal to start planning, not a warning that everyday encryption has already failed.

## Sources

- [Joint statement on transition to post-quantum cryptography](https://openai.com/index/joint-statement-post-quantum-cryptography/) — OpenAI
- [Supporting the U.S. government's guidance on post-quantum cryptography](https://blog.google/innovation-and-ai/technology/safety-security/post-quantum-cryptography-statement/) — Google
- [Reuters report on post-quantum encryption guidance](https://www.reuters.com/legal/government/anthropic-others-support-us-post-quantum-encryption-guidance-2026-12-03/) — Reuters
