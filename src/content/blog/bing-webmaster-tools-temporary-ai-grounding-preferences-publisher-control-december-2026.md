---
title: "Bing Is Giving Publishers a New AI Content Control. Website Owners Need to Act Before the Deadline"
description: "Microsoft's Temporary AI Preferences in Bing Webmaster Tools give eligible sites a temporary host level control over AI Grounding while Bing recrawls permanent page level instructions."
date: 2026-12-21T08:10:00+05:30
author: "Rudra Kasturi"
categories: ["SEO","AI Search","Microsoft Bing"]
tags: ["Bing Webmaster Tools","AI Grounding","Publisher Controls","Robots.txt","AEO"]
draft: true
---

# Bing Is Giving Publishers a New AI Content Control. Website Owners Need to Act Before the Deadline

Website owners have spent years managing how search engines crawl, index and display their content. AI systems have added a new question: can a publisher control whether its pages are used to ground an AI generated answer?

Microsoft is introducing a temporary AI preference setting in Bing Webmaster Tools for a specific group of verified websites. The control is intended for sites where Bing detected NoArchive or NoCache as of December 15, 2026. Eligible publishers can set a temporary host level preference while Microsoft recrawls the permanent page level instructions published on their websites.

This is not a universal switch for every website, and it is not a control for AI model training. The distinction is important.

## What exactly has Microsoft introduced?

The Temporary AI Preferences page allows eligible website owners to set an AI Grounding preference for a verified host.

The options include:

| Option | What it means |
|---|---|
| Allow | Permit the relevant AI Grounding use |
| DisallowExtended | Apply the extended restriction described in Microsoft's AI preference documentation |
| Disallow | Disallow the relevant AI Grounding use |

The temporary setting gives publishers a way to record a preference in Bing Webmaster Tools while Bingbot revisits the website and reads its permanent page level controls.

Microsoft says the temporary preference ends when Bing recrawls a page and finds a permanent page level directive, or on September 30, 2027, whichever comes first.

## Who can use this setting?

Eligibility is limited.

1. Bing must have detected NoArchive or NoCache on the site as of December 15, 2026.
2. The website host must be verified in Bing Webmaster Tools.
3. Each domain or subdomain must be configured separately.
4. Subfolder properties, such as example.com/blog, are not supported as separate properties for this setting.
5. Administrators and Read Write users can submit or edit the preference. Read only users can view it.

A website owner should not assume that every property in their Bing Webmaster Tools account will show the setting.

## The most important distinction: AI Grounding is not AI Training

Publishers should not confuse two different forms of AI use.

**AI Grounding** concerns whether content can be used to support or provide context for AI generated responses.

**AI Training** concerns whether content can be used in the process of training or improving an AI model.

Microsoft's documentation says the Temporary AI Preferences page does not provide a temporary AI Training setting. Publishers must configure AI Training through robots.txt or page level tags using the permanent controls Microsoft documents.

This matters because a publisher may want to allow content to appear in search and AI answers while restricting its use for model training. One preference should not be assumed to control every type of use.

## What should website owners do now?

A practical checklist:

1. Open Bing Webmaster Tools and check whether the verified host is eligible for Temporary AI Preferences.
2. Review the current robots.txt file and page level directives.
3. Decide separately what the organisation wants for AI Grounding and AI Training.
4. Publish the permanent page level controls recommended in Microsoft's documentation.
5. Use the temporary host level setting only as a bridge while Bing recrawls.
6. Record which domains and subdomains have been configured.
7. Monitor Bingbot recrawling and confirm that permanent controls have replaced the temporary preference.

Do not remove existing controls simply because a temporary setting has been submitted. Microsoft's guidance says to keep existing controls in place during the transition.

## Why this matters for publishers and SEO teams

The change signals that AI content permissions are becoming part of technical website management.

Until now, many publishers treated robots.txt and crawler rules as a single SEO configuration. They now need to think about different forms of access and use: crawling, indexing, AI grounding and AI training.

For a media company, these choices can affect how articles are discovered and used in answers. For an ecommerce business, they can affect how product information is surfaced. For a specialist publisher, they may influence whether proprietary research can support AI responses.

The commercial trade off is not identical for every website. Blocking all AI use may reduce some forms of visibility. Allowing every form of use may not fit a publisher's licensing or business model. The right decision depends on the value of the content, the traffic and attribution model, and the publisher's rights strategy.

## A simple AI permissions register

Large websites should maintain a central register rather than making crawler decisions one domain at a time without oversight.

| Field | What to record |
|---|---|
| Host | Domain or subdomain |
| Verification owner | Person responsible in Bing Webmaster Tools |
| AI Grounding | Allow, DisallowExtended or Disallow |
| AI Training | Permanent robots.txt or page level setting |
| Last checked | Date of configuration review |
| Recrawl status | Whether permanent directives have been detected |
| Business owner | Editorial, legal, product or SEO lead |

This creates accountability when a business operates several brands, regional websites or content platforms.

## What this setting does not guarantee

A preference setting does not guarantee that a page will be crawled, indexed, cited, ranked or sent referral traffic. It also does not provide a universal control over every AI service.

The temporary setting is limited to eligible verified hosts in Bing Webmaster Tools. It should not be interpreted as a control over Google, OpenAI, Anthropic or other platforms.

## The larger change

AI content permissions are becoming a new layer of technical SEO and publisher governance. Website owners need to know not only which bots visit their pages, but what each platform says it does with the information it accesses.

The immediate task is straightforward: check eligibility, understand the difference between grounding and training, and make sure permanent page level instructions are in place.

**The next generation of website governance will require publishers to manage not just who can crawl a page, but how different AI systems are allowed to use it.**

## Sources

1. [Microsoft Bing Webmaster Tools: Temporary AI Preferences](https://www.bing.com/webmasters/help/temporary-ai-preferences-a7e4c91b)
2. [Microsoft Bing Webmaster Tools: New AI Preferences FAQ](https://www.bing.com/webmasters/help/)

*Editorial note: Eligibility and deadlines are based on Microsoft's documentation available at the time of drafting. Check the live documentation and each site's eligibility before publication.*
