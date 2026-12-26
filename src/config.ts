// Facts used across the site. Edit here and every page updates.
export const SITE = {
  // Paste the content value of the Search Console HTML-tag verification here (optional).
  googleSiteVerification: 'sxPoZT3xoLuLLAEMqhOPd_IGbac5xcnxQdckPe7_Gp0',
  name: 'Rudra Kasturi',
  tagline: 'Search. Strategy. AI. Growth. Revenue. Coach. Farmer.',
  email: 'rudra@rudrakasturi.com',
  linkedin: 'https://www.linkedin.com/in/rudrakasturi',
  adsenseClient: 'ca-pub-2121262893172079',
};

export const YEARS = '24+';

// Toggle the Christmas/holiday site theme (snow, festive colours, banner) on or off.
// Switch to false once the season is over — no other code needs to change.
export const HOLIDAY_THEME = true;

// Bump this (any new string) whenever /logo.png, /icon-192.png, /icon-512.png or
// /apple-touch-icon.png change. It's appended as a ?v= query to those URLs in the
// manifest (see src/pages/manifest.webmanifest.ts) and in BaseLayout's <link> tags.
// Installed Android PWAs only re-check their home-screen icon when the manifest's
// *text* changes — same-URL icon swaps are invisible to that check, which is why
// the Christmas icon didn't show up without this. Changing this string is what
// makes the update (icon, and anything else manifest-driven) reach already-
// installed apps on its own, no reinstall needed. (iOS "Add to Home Screen" has no
// such update mechanism at all — that one is a hard platform limitation, not
// something any site-side fix can reach.)
export const ASSET_VERSION = 'xmas-2026-12-25';

// Hand-picked articles shown in the homepage "Top Stories" tab (post slugs). There is no
// pageview data wired into the site, so this is an editorial pick rather than true "most read" —
// update this list by hand whenever you want different posts to lead. Keep at least 3.
export const TOP_STORIES = [
  'the-aeo-and-geo-playbook-technology-content-schema-writing-style-and-myths',
  'aeo-geo-ai-seo-what-the-terms-mean-and-what-google-actually-says',
  '11-things-liz-reid-told-publishers-straight-from-googles-head-of-search',
  'what-is-aeo-answer-engine-optimisation-across-google-ai-overviews-ai-mode-chatgpt-gemini-and-perplexity',
];

// Hand-picked articles shown in "Start here" on the homepage (post slugs).
export const START_HERE = [
  'aeo-geo-ai-seo-what-the-terms-mean-and-what-google-actually-says',
  'why-chatgpt-perplexity-and-google-cite-different-sources',
  'how-to-do-youtube-seo-for-youtube-shorts-simple-tips-with-examples',
  'how-instagram-reels-can-boost-your-google-search-presence',
];

// "Subscriber reads": headlines that invite people to sign up (home page and under articles).
// All subscriber-only articles take turns, four a day. The ones listed here go first in the rotation.
export const MEMBER_PICKS = [
  'why-publishers-are-hit-harder-by-ai-overviews-than-transactional-businesses',
  '65-percent-us-searches-zero-click-similarweb-ai-influence-attribution-explained',
  'website-vs-youtube-vs-instagram-what-should-business-launch-in-ai-era',
  'query-fan-out-in-ai-search-what-it-is-how-it-works',
];

// Newsletter sign-up.
// provider 'formsubmit' (default): every sign-up is emailed to SITE.email as "New newsletter subscriber".
//   The first sign-up triggers a one-time activation email from formsubmit.co: click the link in it.
// provider 'self': our own newsletter service; set `id` to its address, e.g. https://news.rudrakasturi.com
// provider 'substack' or 'buttondown': sign-ups go straight into that service's list; set `id` to your
//   publication / username (yourname.substack.com or buttondown.com/yourname). Use one of these to send the weekly email.
export const NEWSLETTER = {
  // Sign-up boxes and the slide-in popup are hidden until this is true.
  enabled: true,
  provider: 'formsubmit' as 'formsubmit' | 'substack' | 'buttondown' | 'self',
  id: '',
  title: 'Get the weekly SEO & AI search briefing',
  blurb: "Every week: what changed in Google, AEO and AI search, and exactly what to do about it. No fluff, unsubscribe anytime.",
};
export function newsletterConfig(): { mode: 'ajax' | 'post'; action: string } {
  if (NEWSLETTER.id && NEWSLETTER.provider === 'substack') return { mode: 'post', action: `https://${NEWSLETTER.id}.substack.com/api/v1/free?nojs=true` };
  if (NEWSLETTER.id && NEWSLETTER.provider === 'buttondown') return { mode: 'post', action: `https://buttondown.com/api/emails/embed-subscribe/${NEWSLETTER.id}` };
  if (NEWSLETTER.id && NEWSLETTER.provider === 'self') return { mode: 'ajax', action: `${NEWSLETTER.id.replace(/\/$/, '')}/subscribe` };
  return { mode: 'ajax', action: `https://formsubmit.co/ajax/${SITE.email}` };
}

// "Popular searches" chips in the article sidebar and on the home page: the keywords you want to rank for.
// One list per menu section (key = section slug); 'default' is used for every other category.
// Write them the way people type them into Google or ChatGPT. Edit freely.
// 'Keyword => post-slug' pins a keyword to the article you want to rank for it (the page you are building up).
// Each keyword links to the best-matching article (most of its words in the title, then the most focused title);
// two chips never point to the same article, and a keyword with no good match is skipped automatically.
export const POPULAR_SEARCHES: Record<string, string[]> = {
  seo: ['AI SEO => aeo-geo-ai-seo-what-the-terms-mean-and-what-google-actually-says', 'Is SEO dead', 'SEO starter guide => the-seo-starter-guide-in-ten-steps-a-practical-order-for-a-new-site', 'Technical SEO => the-secret-superpower-every-seo-needs-technical-seo', 'SEO audit checklist => google-search-essentials-as-an-onboarding-checklist-for-new-seo-and-aeo-team-members', 'Core Web Vitals fix', 'Schema markup for SEO => does-schema-markup-help-ai-search-engines-cite-your-website', 'Internal linking for SEO => how-does-internal-linking-help-seo-a-simple-guide', 'XML sitemap for blog', 'Canonical URL', 'Robots.txt for SEO', 'Local SEO'],
  aeo: ['What is AEO => what-is-aeo-answer-engine-optimisation-across-google-ai-overviews-ai-mode-chatgpt-gemini-and-perplexity', 'Google AEO => aeo-geo-ai-seo-what-the-terms-mean-and-what-google-actually-says', 'AEO vs SEO vs GEO => aso-vs-seo-vs-aeo-vs-geo-one-plan-for-apps-and-websites', 'AEO playbook => the-aeo-and-geo-playbook-technology-content-schema-writing-style-and-myths', 'Ranking in LLMs => how-chatgpt-and-perplexity-decide-which-brands-to-mention', 'How to rank in ChatGPT => ai-seo-guide-how-to-rank-your-website-on-chatgpt', 'Rank in AI Overviews => ai-overviews-and-ai-mode-what-google-says-you-need-and-a-team-checklist-for-seo-and-aeo', 'Why AI cites some pages => agentgeo-research-why-ai-search-engines-cite-some-pages-not-others', 'Schema for AEO => schema-for-aeo-and-geo-a-decision-table-by-page-type-and-a-ten-point-audit', 'Internal linking for AEO => how-to-optimise-internal-linking-for-aeo-and-geo', 'llms.txt => do-you-need-an-llms-txt-file-what-google-has-said', 'AEO tools => how-to-judge-aeo-and-geo-tools-and-advice-googles-third-party-guidance-as-a-six-question-scorecard'],
  llms: ['Ranking in LLMs => how-chatgpt-and-perplexity-decide-which-brands-to-mention', 'How to rank in ChatGPT => ai-seo-guide-how-to-rank-your-website-on-chatgpt', 'Rank in Perplexity => ai-seo-guide-how-to-rank-your-website-on-perplexity-ai', 'How Perplexity cites sources => how-perplexity-decides-which-sources-to-cite', 'LLM SEO => is-schema-useful-for-llms-the-impact-of-schema-on-search-and-content-visibility', 'ChatGPT search', 'ChatGPT ads', 'ChatGPT shopping => how-to-make-chatgpts-shop-at-button-point-to-your-own-store', 'AI citation tracking => how-to-measure-ai-citation-consistency-chatgpt-gemini-perplexity-2026', 'AI agents for business'],
  google: ['Google AI Mode => ai-overviews-and-ai-mode-what-google-says-you-need-and-a-team-checklist-for-seo-and-aeo', 'AI Mode in India => ai-mode-just-went-live-in-india-and-my-first-observations-are-wild', 'Are AI Overviews killing clicks => are-ai-overviews-really-killing-clicks-what-the-studies-say', 'Google core update => google-december-2026-core-update-personalised-search-context', 'Google spam update => google-december-2026-spam-update-what-seo-teams-should-monitor', 'Google spam policies => google-spam-policies-in-plain-english-a-self-audit-for-your-site-in-four-groups', 'Search Console AI data', 'Google Discover checklist => google-discover-checklist-for-blogs-a-10-minute-test', 'Google Ads in AI Mode', 'Google Business Profile'],
  youtube: ['YouTube SEO => how-to-do-youtube-seo-for-youtube-shorts-simple-tips-with-examples', 'YouTube in AI Mode', 'Video SEO', 'YouTube Shorts SEO', 'Video in AI search'],
  forums: ['Reddit in AI answers', 'Why Reddit ranks in AI => how-reddit-quietly-became-the-1-domain-for-ai-and-why-it-changes-everything', 'Instagram SEO => how-to-rank-your-brand-or-topic-in-instagram-search', 'Instagram Reels in Google => how-instagram-reels-can-boost-your-google-search-presence', 'Threads in AI Mode', 'Forum markup => discussion-forum-markup-how-community-sites-tell-google-which-posts-are-user-generated'],
  default: ['AI SEO => aeo-geo-ai-seo-what-the-terms-mean-and-what-google-actually-says', 'What is AEO => what-is-aeo-answer-engine-optimisation-across-google-ai-overviews-ai-mode-chatgpt-gemini-and-perplexity', 'Google AEO => ai-overviews-and-ai-mode-what-google-says-you-need-and-a-team-checklist-for-seo-and-aeo', 'Ranking in LLMs => how-chatgpt-and-perplexity-decide-which-brands-to-mention', 'How to rank in ChatGPT => ai-seo-guide-how-to-rank-your-website-on-chatgpt', 'AEO vs SEO vs GEO => aso-vs-seo-vs-aeo-vs-geo-one-plan-for-apps-and-websites', 'AEO playbook => the-aeo-and-geo-playbook-technology-content-schema-writing-style-and-myths', 'Are AI Overviews killing clicks => are-ai-overviews-really-killing-clicks-what-the-studies-say', 'Instagram SEO => how-to-rank-your-brand-or-topic-in-instagram-search', 'YouTube SEO => how-to-do-youtube-seo-for-youtube-shorts-simple-tips-with-examples'],
};

// Google "Preferred sources": readers who tap this see your articles more often in Top Stories.
export const PREFERRED_SOURCE_URL = 'https://www.google.com/preferences/source?q=blog.rudrakasturi.com';

// Push notifications ("new post" alerts) through OneSignal (free).
// 1. Sign up at onesignal.com > New app > Web > "Typical site", site URL https://blog.rudrakasturi.com
// 2. Paste the App ID below and set enabled: true. The bell button and alerts switch on by themselves.
// 3. In OneSignal > Messages > Automated > RSS-to-push, use https://blog.rudrakasturi.com/rss.xml (one digest a day is best).
export const PUSH = {
  enabled: true,
  oneSignalAppId: 'f575cf5e-2bc1-4197-a964-78837db256b0',
};

// Posts from the AppRankr blog, shown as cross-promotion. Each card links to apprankr.in.
export const APPRANKR_POSTS = [
  { id: 'creative-assets', title: "Apple's New App Store Creative Assets: A Discovery Surface Beyond Screenshots", url: 'https://www.apprankr.in/blog/apple-app-store-creative-assets', blurb: 'What Apple\'s new visual placements mean for your listing, and what to audit once they ship.' },
  { id: 'play-for-you', title: "Google Play's Redesign Made Personalized Recommendations the Default View", url: 'https://www.apprankr.in/blog/google-play-for-you-default-tab-redesign', blurb: 'The For You feed now opens first on Google Play. How that changes app discovery.' },
  { id: 'play-memory', title: "Google Play's New Memory and Zero-Tap Sign-In Requirements, With the Exact Numbers", url: 'https://www.apprankr.in/blog/google-play-memory-zero-tap-signin-requirements', blurb: 'The new Android checks and deadlines, with the numbers developers need.' },
  { id: 'apple-live-activities', title: "Apple's New Rule 4.5.3: Live Activities Can't Be Used to Spam Users", url: 'https://www.apprankr.in/blog/apple-live-activities-spam-guideline', blurb: "Apple's anti-spam rule now names Live Activities. What it covers." },
  { id: 'play-experiments', title: 'How to Read Google Play Store Listing Experiment Results', url: 'https://www.apprankr.in/blog/how-to-read-google-play-experiment-results', blurb: 'Conversion rate and confidence, explained so you do not ship a false win.' },
];

export const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent('Consulting enquiry')}`;

export const TOOLS = [
  {
    name: 'AIPageAudit',
    url: 'https://aipageaudit.com',
    host: 'aipageaudit.com',
    blurb: 'Audit a web page for search and AI-answer visibility, and get a ranked list of what to fix first.',
  },
  {
    name: 'AppRankr',
    url: 'https://apprankr.in',
    host: 'apprankr.in',
    blurb: "Track your app's keyword and store rankings every day, and audit your store listing.",
  },
];

export const COMPANIES = [
  {
    name: 'AI Vidhyarthi',
    url: 'https://aividhyarthi.org',
    host: 'aividhyarthi.org',
    blurb: "India's first student-led AI literacy initiative.",
  },
  {
    name: 'AppStudioX',
    url: 'https://appstudiox.com',
    host: 'appstudiox.com',
    blurb: 'Product studio building apps and digital experiences.',
  },
  {
    name: 'Dhvani AI',
    url: 'https://dhvaniai.org',
    host: 'dhvaniai.org',
    blurb: 'An AI venture in the group.',
  },
];

// Adds tracking so you can see blog -> tool clicks in the tools' analytics.
export const utm = (url: string, medium: string) => `${url}${url.includes('?') ? '&' : '?'}utm_source=rudrakasturi.com&utm_medium=${medium}`;
