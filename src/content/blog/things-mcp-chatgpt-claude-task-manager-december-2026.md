---
title: "Things Opens Its Task Manager to ChatGPT and Claude Through MCP"
description: "The public beta lets AI assistants create and organise tasks through the Model Context Protocol. The two connection methods have different access levels, making permissions an important part of the story."
date: 2026-12-25T11:10:00+05:30
categories: ["AI Agents", "Apps", "Productivity"]
tags: ["MCP", "Things", "Cultured Code", "AI Agents", "Productivity Apps"]
tldr: "Cultured Code has added public beta MCP support to Things 3.26, letting ChatGPT and Claude create and organise tasks. A local Mac server offers wider access including reading existing lists, while a cloud server offers narrower, create-only access, and AI connections are disabled by default."
sources:
  - title: "Official announcement"
    url: "https://culturedcode.com/things/blog/"
    publisher: "Cultured Code"
  - title: "Popular to-do app Things now works with ChatGPT and Claude"
    url: "https://techcrunch.com/2026/12/24/popular-to-do-app-things-now-works-with-chatgpt-and-claude/"
    publisher: "TechCrunch"
  - title: "Things 3 adds MCP support on iPhone, iPad and Mac"
    url: "https://www.macrumors.com/2026/12/22/things-3-adds-mcp-support-on-iphone-ipad-and-mac/"
    publisher: "MacRumors"
draft: false
---

The popular task management app Things has opened a route for AI assistants to work with its task lists. Cultured Code has introduced public beta support for the Model Context Protocol, or MCP, in Things 3.26.

The integration allows users to connect AI apps such as ChatGPT and Claude to Things. Depending on the connection method, an assistant can help create to-dos, build projects, organise tasks, add headings and notes, and work with existing information.

The announcement is significant because it brings an open integration standard into a mainstream productivity workflow. Instead of asking an AI assistant for a list of things to do and then manually copying that list into an app, a user can ask the assistant to create the tasks in the app itself.

## What MCP changes

MCP is a standard that allows AI applications to connect to external tools and data sources through a defined interface. In simple terms, it gives an AI assistant a structured way to request an action from another application.

For example, a user planning a product launch could ask an assistant to break the work into research, content, design and release tasks. With the right permissions, the assistant could create the project and its tasks inside Things.

This is different from merely generating a checklist in a chat window. The work is written into the user's productivity system.

## Two ways to connect

Cultured Code describes two MCP connection options.

**The local Mac server:** This runs through Things on the Mac and can provide the connected AI application with access to existing Things data. It supports more involved workflows, such as sorting an inbox, reorganising projects and changing tasks.

**The cloud server:** This enables task creation and project creation through supported AI apps across devices. Its access is more limited. It can create and edit items in the context of the workflow, but it cannot read the user's existing lists in the same way as the local server.

These differences matter. A connection that can read existing lists has a different privacy profile from one that can only create new items.

## The permission question

Cultured Code says AI connections are disabled unless users choose to enable them. Users must complete the setup themselves.

That is a useful default. A task manager can contain private plans, work priorities, personal reminders and sensitive notes. Giving an AI assistant access to this information means the user should understand what data is available and what may be included in the assistant's conversation history.

The local server's wider access should be treated carefully. Users should connect only the AI applications they trust, review the permissions and avoid sending sensitive information into a chat unless they understand the service's data handling terms.

The cloud option's narrower access may be sufficient for users who simply want to convert a conversation into a project or checklist.

## Why this matters beyond Things

The larger development is the gradual shift from AI assistants that answer questions to assistants that can carry out actions across software.

Productivity applications have traditionally tried to keep users inside their own interfaces. MCP creates another possibility: the user can remain in the AI interface while the assistant works with the productivity app in the background.

This could reduce repetitive data entry. It could also create new competition over who owns the user's workflow. If a person starts planning, delegating and tracking work from an AI assistant, the assistant becomes the front door to several applications.

For software companies, opening an MCP connection may help their products remain useful in an agent-driven environment. For users, it can make work easier, provided the integrations are reliable and permissions are clear.

## What users should try first

A safe first use case is a low-risk project with no confidential information. Ask the assistant to create a small checklist, then inspect the result in Things. Check whether task names, dates, headings and project structure have been created correctly.

Do not begin by giving an assistant unrestricted access to a large personal or company task database. Test the workflow, understand the data access and expand permissions only when necessary.

## The next stage of the AI application market

The MCP integration is not proof that AI agents can reliably manage every part of a person's work. The user still needs to review the tasks, resolve ambiguity and decide what should be done.

But it is a practical example of a larger transition. AI assistants are beginning to connect with the applications where work actually happens.

The next competitive question for productivity software may be less about how many features an app has and more about how safely and reliably it can work with the user's chosen AI assistant.
