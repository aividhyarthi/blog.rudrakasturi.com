---
title: "ChatGPT Outage Resolved: Conversations, Dots Chatrooms and ChatGPT Work Back to Normal"
date: 2026-12-10T15:10:00+05:30
description: "OpenAI confirmed elevated errors across ChatGPT web conversations, Dots chatrooms and ChatGPT Work starting around 2:58 PM IST on December 10, 2026. The issue has since been resolved and OpenAI's status page shows all systems operational."
tag: "AI Outage"
tldr: "OpenAI's status page confirmed an incident starting at 3:03 PM IST on December 10, 2026: 'Elevated errors with ChatGPT web conversations, Dots chatrooms and ChatGPT Work.' During the incident, affected users saw errors loading existing conversations on the web, with some getting a 'you don't have access to this conversation' message on chats they own, plus setup failures specifically in ChatGPT Work. OpenAI's status page now shows the platform fully operational with no active incidents listed."
categories: ["AI Outage", "ChatGPT", "OpenAI"]
tags: ["ChatGPT Down", "OpenAI Status", "ChatGPT Work", "Dots", "AI Reliability"]
image: "/images/chatgpt-outage-december-2026/openai-status-page.png"
sources:
  - title: "OpenAI Status"
    url: "https://status.openai.com/"
    publisher: "OpenAI"
    reviewed: "2026-12-10"
---

**Update, December 10, 2026:** This incident has been resolved. OpenAI's status page now reads "We're fully operational," with no active incidents listed. The account below reflects what happened during the incident.

OpenAI confirmed an incident affecting ChatGPT just after 3 PM IST today, December 10, 2026. If you were suddenly unable to open a conversation you'd had open five minutes earlier, this was why — it wasn't your account, and it wasn't something you did.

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

OpenAI did not publish a root cause or a scope (how many users or which regions) for the incident. It was never escalated beyond "Investigating" with impact "Degraded performance" in the public incident log before being resolved.

## What to do if you saw this error

If you hit the "you don't have access" error or a stalled ChatGPT Work setup during the window above, there's nothing to fix on your end — it wasn't a permissions problem or a credentials issue, and re-authenticating or changing sharing settings wouldn't have helped. Your conversation history should be back to normal now that the incident is resolved; if a specific conversation still won't load, that's worth reporting to OpenAI rather than assuming it's a lingering version of this same issue.

OpenAI's status page (status.openai.com) is the authoritative source if something feels off again — this post is a record of the December 10, 2026 incident, not a live monitor.
