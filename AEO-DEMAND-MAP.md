# AEO / GEO demand map: what people ask LLMs, and the page that should answer it

Purpose: every daily story starts from a real question a person types into ChatGPT, Gemini / AI Mode, Claude, Perplexity, Copilot, Meta AI (WhatsApp), or asks on YouTube, Instagram and Threads. Pick 2 to 3 per day. Follow CONTENT-GUIDE.md and the QUALITY GATES in .content-queue.md. Before writing, grep src/content/blog for the question; if a close match exists, take a new angle.

Status: [x] published, [ ] open. "Gap" = no article on the site yet (checked 21 Dec 2026).

## A. Per LLM: "how do I get found in ..."
- [x] Claude: "Can Claude see my website / which Claude bots should I allow?" (21 Dec)
- [ ] ChatGPT: "How does ChatGPT choose which shops it shows?" (Gap: merchant feed submission, once an OpenAI page is readable)
- [ ] ChatGPT: "Why does ChatGPT describe my brand wrongly, and how do I fix it?" (brand fact sheet, entity pages)
- [ ] Gemini app (not AI Mode): "Does Gemini use different sources from Google AI Mode?" (Gap)
- [ ] Perplexity: "How do I check whether PerplexityBot and Perplexity-User can reach me?" (Gap on crawler test; ranking guide exists)
- [ ] Copilot: "Does Bing Webmaster Tools show Copilot citations?" (Bing AI performance article exists; add a worked example)
- [ ] Meta AI / WhatsApp: "How does a business show up in Meta AI answers?" (Gap; needs a readable Meta source)
- [ ] Grok and DeepSeek: "Do I need to optimise separately?" (decision table; DeepSeek guide exists)
- [ ] "Which AI crawler should I allow? One table for all" (blocking guide exists; build the cross-LLM table)

## B. Crawling, feeds, ads
- [ ] "How to get a product feed into ChatGPT shopping" (Gap)
- [ ] "Google Merchant Center feed fields that AI shopping uses" (scorecard exists; add field-level fixes)
- [ ] "Do ads in ChatGPT or AI Mode change organic citations?" (myth check, say what is unverified)
- [ ] "How to fix pages that return 200 but show an empty shell to bots" (rendering test)
- [ ] "Why was my new page not cited for 3 weeks? Discovery vs indexing vs citation"
- [ ] "Does Cloudflare / WAF block AI bots by default? How to check" (log method + dashboard checklist)

## C. Social, video, messaging as AI sources
- [x] WhatsApp: tagging shares so Direct traffic is explained (21 Dec)
- [ ] WhatsApp Channels / Business: "Can AI tools read my WhatsApp Channel?" (verify first; likely answer is no, say what we could not confirm)
- [ ] Instagram: "Does a bio and caption wording affect AI answers?" (Instagram search guide exists)
- [ ] Threads: "Do Threads replies get cited?" (Threads guide exists; add test method)
- [ ] YouTube: "What should my video description contain for AI answers?" (chapters/captions already covered; take description + pinned comment angle)
- [ ] Reddit / Quora: "Should a brand answer questions there? Rules that avoid spam"
- [ ] LinkedIn: "Do LinkedIn posts and articles get cited in AI answers?" (check data first)

## D. Questions beginners type (rank these as definitions + checklists)
- [ ] "What is the difference between SEO, AEO and GEO?" (exists; refresh with a comparison table)
- [ ] "How long does it take to appear in ChatGPT answers?" (honest range, no promises)
- [ ] "How much does AEO cost for a small business in India?" (decision guide, no invented prices)
- [ ] "Is AEO worth it for a local shop / clinic / school?" (industry playbooks)
- [ ] "How do I measure AEO without expensive tools?" (20-prompt test exists; add a Sheets template)
- [ ] "Does schema help ChatGPT?" (exists; keep fresh)
- [ ] "How to write for AI without sounding robotic" (before/after rewrites)

## Timing (fixed, every day, IST)
- Nothing is dated before 09:10. News starts at 09:10.
- Guides go out at 11:00, 15:00 and 18:00: slot 1 (11:00) = LLM or crawl/feed story, slot 2 (15:00) = social, video or messaging or measurement story, slot 3 (18:00) = optional beginner question.
- Guides are written as `draft: true` like the news drafts and listed in the day's editorial index. Nothing publishes until the owner removes `draft: true`.

## Daily rhythm
1. One LLM-specific or crawl/feed story.
2. One social/video/messaging story or measurement story.
3. Optional: one beginner question from section D.
Never three in the same section on one day.
