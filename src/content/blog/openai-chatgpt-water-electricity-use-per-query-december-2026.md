---
title: "A ChatGPT Query Costs a Sesame Seed of Water. OpenAI Just Showed Its Math."
date: 2026-12-10T17:05:00+05:30
description: "OpenAI's first query-level water and electricity disclosure puts the median ChatGPT query at 0.33 Wh and 0.002 mL of water at the data center — far below the 'bottle of water per email' figure that's circulated for two years. Here's what the numbers actually cover, and what they leave out."
tag: "AI Infrastructure"
tldr: "OpenAI published its first direct measurement of what a ChatGPT or Codex query costs in electricity and water, based on real traffic from July 2026 across roughly a quarter of its inference capacity. Median query: 0.33 Wh of electricity and 0.002 mL of water at the data center — plus 0.91 mL (US-only) for generating that electricity. Averages run 3-10x higher because a small share of long, agentic jobs pull the mean up. Electricity per query fell 27% and water per query fell 49% between March and July 2026, even as queries carried more tokens. The study excludes training, API traffic, chip manufacturing, and data center construction, and covers one month at partial capacity — so it says nothing about OpenAI's total footprint, only about the shape of a single query."
categories: ["AI Infrastructure", "OpenAI", "Sustainability"]
tags: ["ChatGPT", "AI Water Use", "AI Electricity Use", "Data Centers", "AI Sustainability"]
image: "/images/ai-water-electricity-use/per-query-comparison.svg"
sources:
  - title: "How much water and electricity does AI use?"
    url: "https://openai.com/index/how-much-water-and-electricity-does-ai-use/"
    publisher: "OpenAI"
    reviewed: "2026-12-10"
---

For two years, the number that stuck in public debate about AI's environmental cost was simple and alarming: a 100-word email written with AI supposedly used a full bottle of water, and a five-second AI-generated video supposedly cost an hour of microwave use. OpenAI's own researchers have now published a number that contradicts that by three to five orders of magnitude, and they've shown the math behind it.

![Comparison chart showing median, average and 90th-percentile electricity and water use per ChatGPT query, plus everyday equivalents](/images/ai-water-electricity-use/per-query-comparison.svg)

## The number, and why it isn't one number

OpenAI measured real ChatGPT and Codex traffic in July 2026 — actual request logs and data-center records, not a hypothetical model of "an average query." A query, in their accounting, is one request plus everything it triggers: reasoning steps, web searches, generated images, audio, and a share of the cooling and spare equipment that keeps the data center running at all.

The result isn't a single figure, because the underlying distribution is heavily skewed. The median query — the midpoint, what a typical "write me a paragraph" request looks like — used 0.33 Wh of electricity, about what 15 seconds of a television running would cost. The average was 2.9 Wh, closer to two minutes of TV, because a small number of long jobs — OpenAI cites Codex sifting through lab data to select a drug candidate as an example — pull the mean well above the median. The 90th percentile sat at 2.7 Wh, close to the average, meaning the top 10% of queries are doing most of the heavy lifting on energy.

Water tells the same shape of story but with a wider gap between typical and average. The median query consumed 0.002 mL of water at the data center — OpenAI's own comparison is a single sesame-seed-sized drop. The average was 0.97 mL, about a fifth of a teaspoon; the 90th percentile, 1.0 mL. That's roughly a 500x gap between median and average, compared to an 9x gap for electricity — because water use depends heavily on which cooling system a given data center uses. Closed-loop cooling barely consumes water; evaporative cooling consumes more water but can use less electricity. Which one answers your query depends on where it happened to run.

There's a second water number that matters and is easy to miss: water used to *generate* the electricity in the first place, separate from water used to cool the data center itself. That one is US-only in this report — median 0.91 mL, average 11 mL, about two teaspoons. Add the two together and the average query's total water footprint is closer to 12 mL than to the sub-teaspoon data-center figure alone, which is the number most comparisons actually use.

## Where the "bottle of water" number went wrong

The 100-words-per-bottle estimate that's circulated since 2023 wasn't fabricated — it came from genuine attempts to model AI's resource use before anyone had production-traffic data to measure it against. The gap between that estimate and OpenAI's figure comes down to two things: direct versus indirect water accounting, and which assumptions about hardware efficiency and utilization got baked into the model. Google's own more recent public figure — "five drops of water" per typical Gemini prompt — sits much closer to OpenAI's number than to the original viral claim, suggesting the correction isn't unique to OpenAI's infrastructure.

Put in terms that are easier to hold onto: a half-liter bottle of water is roughly 250,000 median ChatGPT queries, or about 500 queries if every single one of them happened to be in the unlucky 90th percentile for water use. A full American household's daily water use — about 310 liters by USGS estimates — is around 155 million median queries. One minute of a 1,000-watt microwave running costs about the same electricity as 51 median ChatGPT queries, or roughly 6 of the heavier average ones. OpenAI also ran the scale question the other direction: a hypothetical 1 billion queries would use less than 3% of the electricity that televisions in US homes use on an average day, using EIA residential survey data as the baseline.

## What got better, and why that matters more than the snapshot

The more durable finding in the report isn't the absolute number — it's the trend. Between March and July 2026, average electricity per query fell 27% and average water use at the data center fell 49%, while the average query was carrying *more* tokens, not fewer. That's a four-month window on one model family, driven mostly by software and serving-infrastructure improvements rather than new hardware. If that rate of improvement is anything close to durable, a per-query cost measured today says relatively little about the per-query cost a year from now — the efficiency curve is doing real work independent of which chips are installed.

That said, efficiency per query falling doesn't mean total resource use is falling. If query volume grows faster than per-query cost shrinks — which is the default trajectory for a product still in its growth phase — aggregate electricity and water use rises even as every individual query gets cheaper. OpenAI's report is explicit that it isn't attempting to answer the aggregate question: "it measures queries, not communities."

## What this measurement doesn't cover

The report is narrower than the headline number suggests, and OpenAI is reasonably direct about the limits:

It covers one month — July 2026 — across "just over a quarter" of OpenAI's inference capacity, not the whole fleet. Energy and direct water figures come from a global sample of sites; the indirect water-for-electricity and emissions figures are US-only, so the full water picture for international data centers isn't in this report at all. Emissions are calculated against the local electricity grid rather than any clean-energy purchases OpenAI has made — for comparison, Google's own reporting shows renewable energy purchases cutting its data centers' effective emissions by 89%, which gives a sense of how much a grid-based number can understate or overstate a company's actual carbon impact depending on what it's buying.

Most significantly, the study excludes model training entirely, excludes API traffic (it covers ChatGPT and Codex specifically), and excludes the energy and water embedded in building data centers and manufacturing chips in the first place. Training cost is not nothing: OpenAI notes that one recent flagship model's pretraining amounts to roughly 2.43 Wh amortized per query served so far — a number that falls over the model's lifetime as it serves more queries, but that starts well above the inference-only figures that make up the rest of the report.

None of this is disclosed to make the original number look smaller than it is — it's disclosed because a single query's footprint and a company's total footprint are different questions, and OpenAI's report only answers the first one.

## The infrastructure commitments sitting underneath the number

The per-query figures arrive alongside, not instead of, site-level commitments that are arguably more consequential for the communities actually hosting these data centers. OpenAI's National Community Compact commits every future data center the company owns or operates to a custom water plan and public reporting on water use at that site — a commitment that matters more to a specific town's water supply than any per-query median does. Two projects are cited as live tests of that commitment: a site in Milam County, Texas, built with SB Energy, which is targeting "water positive" status within its first five years of operation, and Project Lighthouse in Port Washington, Wisconsin, run by Oracle and Vantage, attempting the same.

Those commitments are the part of this story that will actually show up in a given region's water stress or grid load — the sesame-seed-per-query number is a useful corrective to a bad viral statistic, but it was never going to be the number that determines whether a data center is a good neighbor to the town it's built in.
