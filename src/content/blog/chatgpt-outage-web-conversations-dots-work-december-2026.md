---
title: "ChatGPT Is Down: Users Locked Out of Conversations, Dots Chatrooms and ChatGPT Work"
date: 2026-12-10T15:10:00+05:30
description: "OpenAI confirmed elevated errors across ChatGPT web conversations, Dots chatrooms and ChatGPT Work starting around 2:58 PM IST on December 10, 2026. Users are seeing 'you don't have access to this conversation' errors even on their own chats."
tag: "AI Outage"
tldr: "OpenAI's status page confirmed an active incident, first posted at 3:03 PM IST on December 10, 2026: 'Elevated errors with ChatGPT web conversations, Dots chatrooms and ChatGPT Work.' Status: Investigating, Degraded performance. Affected users are seeing errors loading existing conversations on the web, with some getting a 'you don't have access to this conversation' message on chats they own, plus setup failures specifically in ChatGPT Work. Three components are listed as affected. This is a live, developing incident — check OpenAI's status page directly for the latest update before assuming your own account or workflow is broken."
categories: ["AI Outage", "ChatGPT", "OpenAI"]
tags: ["ChatGPT Down", "OpenAI Status", "ChatGPT Work", "Dots", "AI Reliability"]
image: "/images/chatgpt-outage-december-2026/openai-status-page.png"
sources:
  - title: "OpenAI Status"
    url: "https://status.openai.com/"
    publisher: "OpenAI"
    reviewed: "2026-12-10"
---

OpenAI confirmed an active incident affecting ChatGPT just after 3 PM IST today, December 10, 2026. If you're suddenly unable to open a conversation you had open five minutes ago, this is why — it isn't your account, and it isn't something you did.

![OpenAI's status page showing the active incident: Elevated errors with ChatGPT web conversations, Dots chatrooms and ChatGPT Work, status Investigating, Degraded performance](/images/chatgpt-outage-december-2026/openai-status-page.png)

## What's actually happening

OpenAI's own status page lists the incident as **"Elevated errors with ChatGPT web conversations, Dots chatrooms and ChatGPT Work,"** first posted at 3:03 PM IST, with status marked **Investigating** and impact marked **Degraded performance**. OpenAI's own description of the problem: "We are investigating errors loading ChatGPT conversations on the web and Dots chatrooms, along with setup failures in ChatGPT Work." Three components are currently listed as affected on the status dashboard.

The practical symptom users are hitting right now: opening a conversation and getting a message that reads **"You don't have access to this conversation. Make sure you're logged in to the right account, or ask the conversation owner to send you a share link."** — appearing even on a user's own account, on their own conversation, with no sharing or permissions issue actually involved. Below that message, the chat screen reverts to a blank "How can I help?" state, as if the conversation history has simply vanished from the interface.

![A user's own ChatGPT conversation showing the error: 'You don't have access to this conversation,' despite being logged into the correct account](/images/chatgpt-outage-december-2026/conversation-access-error.png)

## Who this affects, based on what OpenAI has named so far

Based on OpenAI's own incident description, three distinct surfaces are implicated:

- **ChatGPT web conversations** — existing chat history failing to load, surfacing the "no access" error shown above.
- **Dots chatrooms** — OpenAI's agent/chatroom feature affected alongside the main web conversation issue.
- **ChatGPT Work** — specifically described as having "setup failures," suggesting new workspace or account configuration is failing rather than existing Work sessions necessarily breaking.

OpenAI has not yet published a root cause, a scope (how many users or which regions), or an estimated time to resolution. The status is "Investigating," which in OpenAI's own incident taxonomy means the cause has not been confirmed publicly yet — anything beyond what's quoted above is not yet known.

## What to do if you're affected right now

1. **Don't assume it's your account.** The "you don't have access" error is misleading — it reads like a permissions problem but is currently presenting as part of a platform-wide incident, not an individual access issue.
2. **Don't re-authenticate or change sharing settings.** Based on OpenAI's own description, this is a backend/infrastructure issue, not a credentials or permissions issue, so changing your login or trying to "fix" sharing settings on a conversation is unlikely to help and may create confusion later about what was actually misconfigured versus what was the outage.
3. **Check OpenAI's status page directly** at status.openai.com for the live, authoritative update — this post reflects what was known as of 3:10 PM IST and an incident like this can resolve, worsen, or have its scope corrected within minutes.
4. **If you run ChatGPT Work for a team**, treat any in-progress setup or onboarding as blocked until OpenAI posts a resolution, rather than troubleshooting your own configuration.

We'll treat this as a developing story. If you're reading this well after December 10, 2026, check OpenAI's status page for the resolution update rather than relying on the snapshot above.
