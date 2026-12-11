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

// Google "Preferred sources": readers who tap this see your articles more often in Top Stories.
export const PREFERRED_SOURCE_URL = 'https://www.google.com/preferences/source?q=blog.rudrakasturi.com';

// Push notifications ("new post" alerts) through OneSignal (free).
// 1. Sign up at onesignal.com > New app > Web > "Typical site", site URL https://blog.rudrakasturi.com
// 2. Paste the App ID below and set enabled: true. The bell button and alerts switch on by themselves.
// 3. In OneSignal > Messages > Automated > RSS-to-push, use https://blog.rudrakasturi.com/rss.xml (one digest a day is best).
export const PUSH = {
  enabled: false,
  oneSignalAppId: '',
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
