---
title: "OpenAI Adds Organisation Level Controls for Text Watermarking"
date: 2026-12-13T07:26:00+05:30
description: "OpenAI's December 11 API update lets eligible organisations manage text watermarking settings centrally, with project level overrides."
categories: ["OpenAI", "AI", "Technology", "Content Governance"]
tags: ["Text Watermarking", "Content Provenance", "OpenAI API", "AI Governance", "Admin API"]
tldr: "OpenAI added Admin API endpoints on December 11 that let organisations with access read and update which models watermark text output. Projects inherit the organisation default unless a project override is configured. This is an administrative control for eligible customers, not a universal AI text detector or proof of human authorship."
sources:
  - title: "OpenAI API Changelog"
    url: "https://developers.openai.com/api/docs/changelog"
    publisher: "OpenAI"
    reviewed: "2026-12-13"
  - title: "Our approach to EU text provenance rules"
    url: "https://openai.com/index/eu-text-provenance/"
    publisher: "OpenAI"
    reviewed: "2026-12-13"
draft: true
playbook: false
---

![Organisation defaults flowing into project level text watermarking settings](/images/editorial/openai-text-watermarking-admin-controls.svg)

OpenAI has added organisation level controls for text watermarking to its API. The change appeared in the API changelog on December 11, 2026.

For organisations that have access to text watermarking, an Admin API key can now be used to read and update which models watermark their output. Projects inherit the organisation default unless an administrator sets a project specific override.

This is an administrative capability, rather than a new claim that every piece of AI generated text can now be detected.

## What changed

OpenAI lists two endpoints in its changelog: one for organisation settings and another for project level settings. Together, they give eligible customers a central way to manage watermarking behaviour across projects.

The change follows OpenAI's broader text provenance work. In its published explanation of EU text provenance rules, OpenAI says eligible API customers can opt in to watermarking for selected models, while watermarking remains off by default in the API. OpenAI also warns that watermarking and detection have limitations.

The distinction is important. The December 11 update adds administrative management of settings. It does not mean watermarking is automatically enabled for every organisation, every model or every API response.

## Why businesses should care

Companies increasingly use several AI projects across marketing, customer support, research, software development and publishing. Without central governance, teams may configure content provenance differently or fail to document which settings apply.

An organisation default creates a baseline. A project override allows a team to make a documented exception where its workflow requires a different setting.

For publishers and agencies, this can become part of a content governance policy. The policy should state which workflows use watermarked output, who can change the setting, how exceptions are approved and what records are retained.

## What a watermark can and cannot establish

OpenAI's own provenance explanation cautions that a watermark is a limited signal about the role its systems played in a passage.

It does not measure how much a human contributed. It does not establish ownership, legal responsibility or factual accuracy. A missing watermark does not prove that a person wrote the text. Editing, translation, short passages and unsupported models can all affect detection.

That means businesses should not use a watermark result as a stand alone employee monitoring tool or as the sole basis for rejecting a writer's work.

## A practical implementation checklist

1. Confirm that the organisation has access to text watermarking.
2. Review the organisation default before changing it.
3. Decide whether every project should inherit the default.
4. Document any project level override and its business reason.
5. Restrict Admin API access to authorised administrators.
6. Test outputs and preserve a record of the configuration used.
7. Keep human review, fact checking and source verification separate from watermark detection.

For a wider publishing workflow, see our guide to [using generative AI content responsibly](/using-generative-ai-content-on-your-site-what-google-says-and-a-pre-publish-checklist/) and our explainer on [how AI search systems decide which sources to cite](/how-generative-ai-decides-which-sources-to-cite/).

## Frequently asked questions

### Does OpenAI watermark every API response?

No. The feature is available to eligible customers and the broader OpenAI announcement says API watermarking is opt in for selected models.

### Can a text watermark prove that a person used ChatGPT?

No. OpenAI says the watermark does not identify a user, account, prompt or conversation.

### Does a watermark prove that text is accurate?

No. It is a provenance signal, not a fact checking system.

### Can a project use a different setting from its organisation?

Yes. OpenAI says projects inherit the organisation default unless a project override is set.

**Editorial note:** The endpoint and inheritance behaviour are confirmed in OpenAI's API changelog. Availability is conditional on organisational access. Watermarking limitations are based on OpenAI's own published explanation and should remain explicit in any coverage.
