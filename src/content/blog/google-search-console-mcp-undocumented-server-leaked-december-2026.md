---
title: "Google Has an Undocumented MCP Server for Search Console. SEOs Found It Without an Announcement"
description: "SEOs have spotted a working, unannounced Google Search Console MCP endpoint that returns clicks, impressions, CTR, position and AI Overview data. Google has not documented or confirmed it."
date: 2026-12-23T13:15:00+05:30
categories: ["SEO", "AEO", "Google Search", "AI Search"]
tags: ["Google Search Console", "MCP", "Model Context Protocol", "AI Agents", "SEO Tools"]
tldr: "SEOs have found a live, undocumented Google Search Console MCP endpoint at searchconsole.googleapis.com/mcp that returns clicks, impressions, CTR, position and AI Overview/AI Mode data. Google has not announced or documented it, and it is missing URL inspection, sitemaps and per-query AI breakdowns."
sources:
  - title: "Google Search Console MCP Leaked"
    url: "https://www.seroundtable.com/google-search-console-mcp-42834.html"
    publisher: "Search Engine Roundtable (Barry Schwartz)"
draft: false
---

Search Console data has always come through two routes: the dashboard a human reads, and the official API a developer's code calls on a schedule. SEOs have now found a third, unannounced route built for AI agents rather than either of those audiences.

Several SEOs report finding a live Google Search Console endpoint built on MCP, the Model Context Protocol, at `searchconsole.googleapis.com/mcp`. Google has not announced it, documented it or confirmed it is an intentional, stable release.

## What MCP is, and why it is different from an API

MCP is an open standard for connecting AI models and agents to external tools, apps and data sources through a single interface. A conventional API is built for a developer to write fixed, predictable code against. MCP is built so an AI agent can discover and call tools on its own, without a developer wiring up each endpoint by hand in advance.

That distinction is why this is being treated as news rather than a routine API update. Google already added AI click data to the standard, documented Search Console API earlier this year. This MCP endpoint is a separate, complementary surface for agents, not a replacement for it.

## What the endpoint can already do

Christian Amling, who tested the endpoint, described it on LinkedIn: "Google has its own MCP server for Search Console and tells no one. I tested it this morning. It delivers clicks, impressions, CTR, and position directly from Google, which is what previously required a third-party server."

He added that AI Overviews and AI Mode figures are also available, through a `GENERATIVE_AI` scope parameter, something that until now typically required third-party tooling layered on top of the official API.

A separate user who goes by Birkhoff first flagged the endpoint on X a couple of weeks earlier, describing setup as free and taking about five minutes. The steps reported are:

1. Enable the Google Search Console API in Google Cloud.
2. Configure an OAuth app, set to "External," and publish it under the Audience tab, since an unpublished app's login expires every seven days.
3. Create an OAuth client of type "Desktop app" and copy the client ID and secret.
4. Add the MCP URL, client ID and secret to an AI agent. For read-only access, the scope is `https://googleapis.com/auth/webmasters.readonly`.
5. Sign in with the Google account that owns the relevant sites. A "Google hasn't verified this app" warning is expected for a self-configured OAuth client and can be passed through Advanced, then Continue.

## What is still missing

Amling also reported two gaps. The endpoint does not support URL inspection or sitemaps. And while AI Overview and AI Mode data is available broken down by day and by page, a request for a breakdown by search query returns an error.

That makes it, for now, a partial mirror of what the documented Search Console API and dashboard already offer, with the AI-specific metrics as the main addition.

## Why this is still worth watching

Google documented a Google Analytics MCP server some time ago, so an MCP surface for Search Console is not out of character for the company. What is notable is the gap between an endpoint being live and functional, discovered by outside SEOs through testing, and Google formally announcing or supporting it.

Until Google documents the endpoint, teams building on it should treat it as unsupported: it could change shape, gain rate limits, or disappear without the kind of deprecation notice a documented API would get.

For SEO and AEO teams already experimenting with AI agents that read Search Console data, this is a faster, officially-sourced route to clicks, impressions and AI Overview visibility than wiring a third-party layer on top of the standard API, with the caveat that an undocumented endpoint carries no stability promise.
