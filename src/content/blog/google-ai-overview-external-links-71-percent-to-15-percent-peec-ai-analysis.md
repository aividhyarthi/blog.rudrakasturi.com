---
title: "Google AI Overview Links Rose to 71%, Then Fell to 15%. What Changed?"
date: 2026-12-14T13:40:00+05:30
description: "Peec AI's tracking shows a sharp rise and fall in external links inside Google AI Overviews. Here is what the numbers show, what they do not prove, and what publishers and SEO teams should measure next."
categories: ["SEO", "AEO", "Google Search", "AI Search", "Research"]
tags: ["Google AI Overviews", "Peec AI", "External Links", "Inline Links", "AEO", "GEO", "Search Console", "Publisher Traffic"]
image: "/images/peec-ai-ai-overviews-external-links-december-11-2026.png"
tldr: "Peec AI's December chart reports that the share of AI Overview chats containing an external link reached 71.2% on November 19, 2026, before falling to 15.0% on December 11. Its earlier September chart showed 26.2% on September 20. The movement is significant, but the charts do not establish why it happened, whether the measurement definitions are identical, how many links were clicked, or whether publisher traffic declined. Google says AI Search uses several link formats and selects them according to relevance, quality and display considerations. SEO teams should separate answer-text links, source citations, AI Mode transitions, clicks and actual conversions."
sources:
  - title: "Google AI Overviews External Links Drops To 15% After Reaching 70%"
    url: "https://www.seroundtable.com/google-ai-overviews-external-links-drop-42743.html"
    publisher: "Search Engine Roundtable"
    reviewed: "2026-12-14"
  - title: "Google AI Overviews Have More Links, But Not All Reach The Web"
    url: "https://www.searchenginejournal.com/google-ai-overviews-have-more-links-but-not-all-reach-the-web/590762/"
    publisher: "Search Engine Journal"
    reviewed: "2026-12-14"
  - title: "More ways to connect with the web from Search"
    url: "https://blog.google/products-and-platforms/products/search/updates-ai-mode-overviews-explore-web/"
    publisher: "Google"
    reviewed: "2026-12-14"
  - title: "Attribution and Factuality in Search Generative AI Features"
    url: "https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality"
    publisher: "Google Search Central"
    reviewed: "2026-12-14"
playbook: false
---

Google AI Overviews appeared to be opening more doors to the web. Then the numbers moved in the opposite direction.

A Peec AI chart shared in September 2026 showed external links inside AI Overview answer text rising to 26.2% by September 20. A later chart, covering August 25 to December 11, showed a much bigger peak: 71.2% on November 19. By December 11, the figure had fallen to 15.0%.

That is a 56.2 percentage-point decline from the November peak in the later chart. It is a striking change in the way external links appeared in Peec AI's tracked sample.

But there is an important distinction. The data measures the presence of external links in AI Overview responses. It does not measure how many people clicked those links, how much traffic publishers received, or how many users moved from Google to another website.

For SEO teams, publishers and ecommerce businesses, this is a signal worth investigating. It is not yet proof that Google has reduced publisher referrals.

## What the two Peec AI charts show

The two charts below are recreated from Peec AI's reported figures and show different points in the same broader period; the original screenshots are not available.

![Peec AI chart: External links in AI Overviews rise to 26.2% by September 20, 2026](/images/peec-ai-ai-overviews-external-links-september-20-2026.svg)

The September chart is titled "External links in AI Overviews rise to 26%". It describes the share of AI Overviews carrying an external link inside the answer text, using a daily average from August 25 to September 20, 2026. The line remains close to zero until around September 10, rises sharply around September 11 and reaches 26.2% on September 20.

![Peec AI chart: External links in AI Overviews peak at 71.2% and fall to 15.0% by December 11, 2026](/images/peec-ai-ai-overviews-external-links-december-11-2026.svg)

The later chart reports a larger dataset and a longer period:

| Measurement | Peec AI figure |
|---|---:|
| Latest reading, December 11 | 15.0% |
| Peak, November 19 | 71.2% |
| Average across the full period | 21.9% |
| Period covered | August 25 to December 11, 2026 |
| Chats represented | 126,167,086 |

From the November 19 peak to December 11, the measured share fell by 56.2 percentage points. In relative terms, that is a decline of about 79% from the peak.

The scale of the dataset makes the trend interesting. It does not remove the need to understand how the metric was collected.

## One important caveat: are both charts measuring exactly the same thing?

The September chart explicitly describes external links inside the answer text. The December chart describes the share of AI Overview chats with an external link.

Those descriptions sound similar, but the labels are not identical. The December chart also does not, by itself, provide a full methodology explaining how a chat qualifies, which countries and devices are included, how prompts are selected, or how different link formats are classified.

The two charts can be read as evidence of a sharp change in Peec AI's reported external-link measure. They should not be treated as a perfectly controlled experiment unless Peec confirms that the collection method, prompt set, geography, device mix and link definition remained consistent.

There is another limitation. The December chart gives a peak date and a latest reading, but it does not explain what caused the peak or the subsequent decline.

That distinction matters. A measurement can change because the product changed, because the sample changed, because the tracking method changed, or because more than one of these things happened.

## Google has been changing how links appear in AI Search

Google has publicly said that it wants AI Search to connect people with useful websites.

In its June 2026 announcement for website owners, Google said it had increased inline links in generative AI responses and was experimenting with different link designs. In an October 15, 2026 update, Google announced clearer inline links, more prominent placement of links higher in responses, dedicated sections for official websites, news carousels and more visible links to related articles.

These announcements establish Google's product direction. They do not establish that a particular Google release caused the rise to 71.2% or the subsequent fall to 15.0%.

Google's own documentation also explains why a single link count can be misleading. AI Overviews and AI Mode can show supporting links in several ways:

1. Inline links placed within the generated answer.
2. Source cards or citation links associated with the answer.
3. Expandable carousels containing relevant pages.
4. Links to official websites or other destinations.
5. Links or prompts that continue the user's search inside AI Mode.

These are not interchangeable. A link embedded in a sentence may take a user to a publisher's page. A source card may show where information came from. A follow-up action may keep the user inside Google's search experience.

A tracker that counts only one of these formats will produce a different number from a tracker that counts all of them.

## What could explain the fall?

There are several plausible explanations. At this stage, they are hypotheses, not confirmed causes.

### 1. Google may have changed the way links are displayed

Google regularly tests layouts and interaction patterns. It may change how often inline links appear, where they are placed, or whether supporting sources are grouped into cards or carousels.

If a link moves from the answer text into a separate source panel, a tracker focused on inline links could report a decline even if the answer still displays sources elsewhere.

### 2. The tracking method or prompt sample may have changed

A large dataset is useful, but sample size alone does not establish representativeness. The result can be affected by the countries, languages, devices, query categories and prompts included.

If the December measurement uses a different prompt mix or a changed classification rule, some of the movement could be methodological. Peec AI would need to publish comparable methodology or confirm consistency to settle this.

### 3. Different AI Overview formats may be counted differently

Not every query produces the same kind of AI Overview. A simple factual question, a product comparison, a local search and a complex research question may produce different answer structures.

If the mix of query types changes, the share of answers containing inline external links can change as well.

### 4. Links may be moving to other parts of the search experience

Google's October announcement described more than inline links. It also discussed official website sections, article carousels and related links. A change in the placement of links could affect the metric without removing every route to a publisher.

These possibilities should be tested against actual search results and Search Console data. None should be presented as the explanation until there is evidence.

## Does this mean publishers will lose traffic?

Not necessarily.

The Peec AI chart measures whether an external link appears. It does not measure whether a person clicks it. A response can contain a link that nobody clicks. Another response may have no inline link but still show source cards or other ways to reach a website.

There are at least five separate measurements that SEO teams should keep apart:

| Metric | What it tells you |
|---|---|
| Inline link presence | Whether a link appears within the answer text |
| Source citation presence | Whether a page or domain is shown as a supporting source |
| Brand mention | Whether the brand is named, even without a link |
| Search Console clicks | Whether users clicked through to the website from Google |
| Business outcome | Whether the visit generated a lead, sale, subscription or another valuable action |

A fall in the first metric does not automatically mean a fall in the other four.

Google's Search Console documentation and reporting should be used to check what is visible for an individual site. Compare relevant pages, countries and devices over the same dates. Also examine ordinary Web search performance and analytics referrals. Do not use a third-party link-presence chart as a substitute for your own traffic data.

## What SEO and AEO teams should do now

The practical response is not to chase a higher number of inline links. It is to understand whether your brand and pages remain discoverable across the different parts of AI Search.

### 1. Track citations and links separately

Record whether a page is cited as a source, whether it is linked inside the answer, whether the brand is mentioned, and whether a click reaches the website. These should be separate fields in your reporting.

### 2. Check the exact destination

When an AI Overview displays a link, inspect where it goes. Is it a publisher article, a product page, an official website, a source card, a related article or a follow-up that opens AI Mode?

The destination matters more than the visual appearance of an underline.

### 3. Build a stable prompt panel

Choose a fixed set of queries that represent your business. Include informational questions, comparisons, product research, local intent and purchase-intent queries. Run the same prompts across the same markets and devices on a regular schedule.

A practical starting point is 50 to 100 queries per category, repeated weekly. Keep the prompt wording and measurement rules stable so that week-to-week comparisons mean something.

### 4. Monitor the pages AI uses, not just the pages that rank

A page can rank well in traditional search and still be absent from AI answers. Another page may be used as a source even when it is not the first organic result.

Identify which URLs and third-party domains repeatedly appear in answers. Improve the pages that already demonstrate relevance, and investigate why competitors or industry publications are being selected instead.

### 5. Strengthen the reason to visit your website

If an AI answer gives away the basic definition, a generic introduction or a simple list, users may have little reason to click. Give the page something useful that the answer cannot fully replace: original data, detailed comparisons, tools, product availability, local information, expert analysis, downloadable resources or a clear next step.

### 6. Connect AI visibility to revenue

For ecommerce, measure product discovery, product-page visits and sales. For B2B, measure qualified leads and assisted conversions. For publishers, measure referral sessions, engaged reading, newsletter registrations and subscriptions.

A mention is not a conversion. A citation is not a conversion. The business outcome is the final test.

## A better AEO measurement model

The Peec AI movement is a reminder that AI search visibility cannot be reduced to one percentage.

A useful reporting framework should have five layers:

1. **Presence:** Is the brand mentioned in the answer?
2. **Evidence:** Is the brand's own page or a trusted third-party source cited?
3. **Placement:** Is the link inside the answer, in a source card, or elsewhere?
4. **Traffic:** Does the interaction send a visitor to the website?
5. **Value:** Does that visit contribute to revenue, leads, subscriptions or another business goal?

This makes it possible to diagnose what actually changed. If citations remain stable but inline links fall, the issue may be presentation. If brand mentions remain stable but citations fall, the brand may still be known to the model but its pages may be less visible as evidence. If clicks fall while citations remain stable, the problem may be the user journey or the value of the destination.

That is a much more useful conversation than asking whether AEO is up or down.

## The bigger lesson: AI Search is still a moving interface

In September, Peec AI's chart showed a rise to 26.2%. In November, its later series reached 71.2%. By December 11, the reported share was 15.0%.

The movement deserves attention, but it does not prove that Google has stopped linking to publishers. It does show why businesses should be careful about treating a single AI Search feature or tracker metric as a permanent source of traffic.

Google is changing how AI answers present sources. The same answer can contain a brand mention, a source citation, an inline link or a route into another Google experience. These interactions have different implications for publishers and businesses.

The next phase of SEO is not simply about getting a link inside an AI answer. It is about being selected as a source, being represented accurately, being visible when a customer compares options, and giving that customer a reason to visit.

For now, watch the trend. Verify it against your own Search Console and analytics data. And keep citations, links, traffic and revenue separate.

## Frequently asked questions

### Did external links in Google AI Overviews fall from 71% to 15%?

Peec AI's later chart reports a peak of 71.2% on November 19, 2026 and a reading of 15.0% on December 11. It describes the measure as the share of AI Overview chats with an external link.

### Does the 15% figure mean only 15% of AI Overviews cite websites?

No. The chart measures external links in the tracked responses. It does not establish the total share of AI Overviews that show source citations, source cards or other link formats.

### Did Google confirm that it reduced external links?

No confirmation of this specific decline was found in Google's public announcements reviewed for this article. Google has separately announced efforts to make inline links and other source pathways more visible.

### Does fewer inline links mean less website traffic?

Not automatically. The Peec AI chart measures link presence, not clicks or visits. Website owners need to check their own Search Console and analytics data.

### What should publishers track for AEO?

Track brand mentions, source citations, inline links, destination URLs, Search Console clicks, referral sessions, engagement and conversions as separate metrics.

### Should companies stop investing in SEO because of this change?

No. Search visibility, crawlability, useful content, strong information architecture and credible sources remain important. The sensible response is to expand measurement to include AI answers and the traffic or business outcomes they generate.

## Sources and further reading

- Peec AI charts supplied for this analysis, covering September 20 and December 11, 2026.
- [Search Engine Roundtable: Google AI Overviews External Links Drops To 15% After Reaching 70%](https://www.seroundtable.com/google-ai-overviews-external-links-drop-42743.html)
- [Search Engine Journal: Google AI Overviews Have More Links, But Not All Reach The Web](https://www.searchenginejournal.com/google-ai-overviews-have-more-links-but-not-all-reach-the-web/590762/)
- [Google: More ways to connect with the web from Search, October 15, 2026](https://blog.google/products-and-platforms/products/search/updates-ai-mode-overviews-explore-web/)
- [Google Search Central: Attribution and Factuality in Search Generative AI Features](https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality)
