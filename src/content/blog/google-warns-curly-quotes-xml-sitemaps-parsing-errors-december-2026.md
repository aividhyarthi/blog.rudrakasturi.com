---
title: "Google Warns That Curly Quotes Can Break XML Sitemaps. A Small CMS Error With SEO Consequences"
date: 2026-12-08T10:10:00+05:30
description: "Google has restated that smart quotes inserted by word processors can cause XML sitemap parsing errors. Here is how to prevent and validate the problem."
categories: ["Google", "SEO", "Technical SEO"]
tags: ["XML Sitemap", "Sitemap Errors", "Curly Quotes", "Technical SEO", "Crawling"]
tldr: "Google's December 7 documentation update reminds site owners that word processors can replace straight quotation marks with curly smart quotes. In manually created XML sitemaps, those characters can break XML syntax and cause parsing errors. Create XML in a code editor, disable smart quotes in writing tools, and validate the raw sitemap before submitting it."
sources:
  - title: "Latest documentation updates"
    url: "https://developers.google.com/search/updates"
    publisher: "Google Search Central"
    reviewed: "2026-12-08"
  - title: "Build and submit a sitemap"
    url: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap"
    publisher: "Google Search Central"
    reviewed: "2026-12-08"
image: "/images/google-sitemap-curly-quotes/straight-vs-curly.svg"
draft: true
playbook: false
---

A typographic improvement in a document editor can become a technical problem when the same text is copied into an XML sitemap.

Google's December 7, 2026 documentation update repeats a warning that is easy to overlook: word processors may automatically turn straight quotation marks into curly quotation marks. When those characters are inserted into manually created XML, they can cause parsing errors.

This is not a ranking change and it does not mean Google has changed how it evaluates content. It is a reminder that XML is structured data, not ordinary prose.

## Straight quotes and curly quotes are not interchangeable

A normal XML attribute uses straight quotation marks:

`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`

A word processor may replace them with typographic curly marks:

`<urlset xmlns=“http://www.sitemaps.org/schemas/sitemap/0.9”>`

The second example may look more polished in a document, but it is not the correct XML attribute syntax. XML parsers expect the proper quotation characters around attribute values.

A single character substitution can make a sitemap invalid or prevent the parser from reading the file correctly.

## How does this happen

The common workflow is surprisingly ordinary:

1. Someone copies a sitemap template into Microsoft Word or another writing tool.
2. The editor automatically converts straight quotes into smart quotes.
3. The file is copied into a CMS, text editor or manual sitemap.
4. The sitemap is uploaded without validating the raw XML.
5. Search Console reports a sitemap parsing problem, or the sitemap fails to process as intended.

This risk is higher when teams maintain a sitemap manually or use a document editor as an intermediate step.

## What website owners should do

**Use a code editor.** Create XML files in a text or code editor that preserves the exact characters you type.

**Turn off smart quotes.** If a word processor is part of the workflow, disable automatic quote substitution before copying XML.

**Validate the raw file.** Check the actual sitemap served by the website, not only the version in a document. A browser view can make malformed characters less obvious.

**Automate sitemap generation.** For larger websites, let the CMS or sitemap generator create the XML. Manual editing should be the exception, not the operating process.

**Check Search Console after deployment.** Confirm that the sitemap can be fetched and processed. If parsing errors appear, inspect the raw XML around the reported line.

## Does this affect rankings directly

No. Curly quotes are not a ranking signal. The risk is operational: if the sitemap cannot be parsed, Google may not process the submitted URL list as intended.

A sitemap is a discovery aid. It does not guarantee indexing, but a broken sitemap can make URL discovery and troubleshooting harder, especially on large sites with frequent content updates.

## Before and after the Google documentation update

The warning itself is not new. Google has moved the older, still-valid guidance into its current sitemap documentation. The update is useful because it gives developers, publishers and SEO teams a current official reference when a sitemap fails validation.

The rule is simple: write XML as XML. Do not let a word processor beautify the characters that make the file work.

![Straight quotation marks used in valid XML compared with curly smart quotes that can break XML parsing](/images/google-sitemap-curly-quotes/straight-vs-curly.svg)
