import { ASSET_VERSION } from '../config';

// Generated (not a static public/ file) so icon URLs can carry a ?v= query.
// That query is what makes an already-installed Android WebAPK notice an icon
// change and update itself — see the ASSET_VERSION comment in config.ts.
export async function GET() {
  const v = (src: string) => `${src}?v=${ASSET_VERSION}`;
  const manifest = {
    name: 'Rudra Kasturi',
    short_name: 'Rudra Kasturi',
    description: 'SEO, AEO and AI search analysis.',
    start_url: '/?source=pwa',
    scope: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#2540f5',
    icons: [
      { src: v('/icon-192.png'), sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: v('/icon-512.png'), sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: v('/icon-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
  return new Response(JSON.stringify(manifest), {
    headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' },
  });
}
