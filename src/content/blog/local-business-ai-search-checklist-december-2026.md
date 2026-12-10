---
title: "How Local Businesses Show Up in AI Search Now: A Five-Point Checklist"
date: 2026-12-10T16:40:00+05:30
description: "Google AI Mode now shows bookable time slots for plumbers and handymen, dealership inventory is rolling out on Business Profile, and city pages that are thin copies of each other get filtered out before any AI answer considers citing them. A detailed, source-grounded checklist for local businesses."
tag: "Local SEO"
tldr: "Local business visibility in AI search is no longer just about ranking. ChatGPT requires its own verification step, separate from Google. Google AI Mode now shows star ratings, open status, descriptions and actual bookable time slots for home-service businesses through partners like Angi and Thumbtack — Robby Stein's own example was finding and booking an emergency plumber entirely inside AI Mode. A parallel pilot shows live dealership inventory directly on Google Business Profile. Meanwhile, Google's spam policy explicitly names 'multiple pages targeted at specific regions or cities that funnel users to one page' as doorway abuse, and lists of city names as keyword stuffing — meaning thin location pages can be filtered out before an AI answer ever gets the chance to cite them. This checklist walks through each mechanism in detail, not just the headline, with a five-question test for location pages and a step-by-step audit routine."
categories: ["Local SEO", "AEO", "Small Business"]
tags: ["Local Business", "Google Business Profile", "ChatGPT Verification", "AI Mode", "Local SEO Checklist"]
image: "/images/local-business-ai-search/checklist.svg"
draft: true
sources:
  - title: "Google AI Mode adds home services booking links"
    url: "https://searchengineland.com/google-ai-mode-adds-home-services-booking-links-500603"
    publisher: "Search Engine Land"
  - title: "Google Business Profile Help: Car dealership inventory (limited availability)"
    url: "https://support.google.com/business/answer/3039617?hl=en"
    publisher: "Google Business Profile Help"
  - title: "Spam policies for Google web search"
    url: "https://developers.google.com/search/docs/essentials/spam-policies"
    publisher: "Google Search Central"
  - title: "Shopping in ChatGPT and business verification"
    url: "https://help.openai.com/en/articles/11146633-shopping-in-chatgpt"
    publisher: "OpenAI"
---

Local business owners get the vaguest version of "optimise for AI search" advice, because most guides are written with ecommerce or content sites in mind. But our own coverage over the past six weeks adds up to something much more specific and mechanical for a plumber, a dentist, a car dealership or a neighbourhood restaurant. Walked through in detail rather than summarised in a sentence each, it is five real, actionable checks.

![The local business AI search checklist: five checks, in the order that matters most](/images/local-business-ai-search/checklist.svg)

## 1. Verify your business on ChatGPT — a separate system from Google entirely

This is the step most local businesses skip because, until recently, it didn't exist. [ChatGPT now has its own business verification process](/how-to-verify-business-on-chatgpt/), completely independent of Google Business Profile, and the correct path depends on what kind of business you run: a [physical store or office](/verify-physical-business-on-chatgpt/) verifies differently from an [online-only business](/verify-online-business-on-chatgpt/) with no storefront at all. Skipping this means ChatGPT has no reliable, verified way to confirm who you are when a user asks for a recommendation near them — you can have a perfect Google presence and still be invisible to ChatGPT's shopping and recommendation features because this is a parallel system Google's rules say nothing about.

## 2. Make your local page structurally findable, not just present

Having a page is not the same as having a page an AI system can actually extract information from. Google's own guidance is specific here: keep your business name, address and phone number **identical, character for character**, across your website, your Business Profile, and every directory listing — inconsistencies make it harder for any system to confirm two records describe the same business. Then add **LocalBusiness structured data**: Google requires only `name` and `address` as mandatory fields, but explicitly recommends adding as many address properties and details (opening hours, departments, and more) as genuinely apply and are visible on the page — markup should never describe something not actually shown to a visitor. [Our full walkthrough](/how-to-get-your-local-business-page-found-in-google-ai-mode-and-chatgpt/) covers the complete checklist. Google's own AI features documentation adds one more practical note: no special markup is strictly required for AI features to pick up a page, but the page must already be indexed and eligible for a normal snippet — AI visibility is built on top of ordinary search eligibility, not a separate track.

## 3. Pass the doorway and city-page test — or get filtered out before AI even sees you

If your business serves multiple locations and you've built a separate page for each city with only the city name swapped, you may be closer to a spam violation than you realise. Google's spam policy names this explicitly, not vaguely: [doorway abuse](/doorway-pages-and-city-pages-what-googles-spam-policy-says-and-a-five-question-test-for-location-pages/) specifically includes "multiple domain names or pages targeted at specific regions or cities that funnel users to one page," and separately, keyword stuffing explicitly names "blocks of text that list the cities and regions a page is trying to rank for" as a violation. Pages that trip these rules can be demoted automatically or hit with a manual action — and either way, they never get the chance to be cited in an AI answer, because they've already been filtered out upstream.

The practical test, worth running on every location page you have: does it (1) provide real value standing alone, (2) genuinely differ from its sibling pages beyond the city name, (3) lead to something more useful than itself, (4) avoid listing cities/towns just to catch searches, and (5) fit cleanly into a real site hierarchy rather than existing only to intercept a query? A concrete worked example from this test: a plumbing company with 80 near-identical city pages (each listing 40 nearby towns in the footer) kept only the 6 pages tied to an actual branch with real local detail, redirected the rest to a single service-area page, and deleted the town-name footer lists entirely. That is the scale of cleanup Google's own policy language is pointing at.

## 4. Keep Google Business Profile current — Google is actively adding new fields, not freezing the format

It's tempting to treat Google Business Profile as a "set it up once" task. It isn't, and a pilot rolling out now is a clear example why. Google is piloting **live dealership inventory directly on Business Profile** — shoppers searching for a dealership can now search and sort its actual cars for sale right there, before ever visiting. Dealers join through an interest form, then manage inventory under **Edit Profile → Cars for Sale**, choosing whether to show stock and which data provider feeds it. The failure mode Google itself flags implicitly: a car shown on the profile that was actually sold last week wastes the shopper's trip and they will remember it — this feature is only as good as how current the underlying inventory feed is kept. The broader lesson for any local category, not just dealerships: Google keeps shipping new structured fields into Business Profile, and the businesses that benefit are the ones with an already-complete, current profile when a new feature reaches their category — not the ones scrambling to backfill data after the fact.

## 5. Be bookable, not just findable — AI Mode now completes the booking itself

This is the most consequential of the five changes. Google's own Robby Stein described testing this personally: when a main water line backed up at his home, he opened AI Mode, described the emergency, and it "compared local pricing, checked reviews and made recommendations" — he booked a plumber directly through it and the problem was fixed. **[Google AI Mode now shows direct booking links for home services](/google-ai-mode-now-links-straight-to-home-service-bookings-why-ranking-there-is-becoming-a-sales-channel/)**, live in the US through partners including Angi, Thumbtack, Housecall Pro and Jobber, with ServiceTitan coming soon. For a query like "help me find a handyman to assemble a bed and dresser tomorrow," the AI Mode answer doesn't just list businesses — each one shows a star rating and review count, whether it's open now, its address, a short description ("rapid response times and seamless online booking"), and actual bookable time slots the user can tap directly.

This changes what "ranking" means for a local business in a specific, structural way. It used to mean showing up in a list a person would then independently call or visit. Now, for categories where this has rolled out, ranking well in AI Mode is closer to being listed inside a direct booking terminal — the businesses shown are specifically the ones with online availability that can be booked from the answer itself, and a business with no online booking system is structurally harder to include at all. Google has not disclosed exactly how it selects which businesses make the shortlist. Google has only confirmed this for home services so far, but the mechanism — descriptions pulled from reviews, live availability, one-tap booking — has no obvious reason to stay confined to plumbers and handymen; clinics, salons, repair shops and tutors are the next plausible candidates for the same pattern.

## The order matters, and here is why

A business that chases step 5 (AI Mode booking visibility) while skipping step 1 (ChatGPT verification) or step 3 (passing the doorway-page test) is building a storefront AI systems either don't trust yet or have already filtered out of consideration. The order above is deliberate: verification and structural findability come first because every later step — being selected for a dealership inventory pilot, being chosen as one of AI Mode's bookable shortlist businesses — depends on AI systems already being able to confirm who you are and locate clean, consistent information about you. Only once that foundation is solid does it make sense to chase the newer, higher-value surfaces like live inventory listings or direct service booking.
