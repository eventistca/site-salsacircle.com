import { defineConfig, fontProviders } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

// Demo build served from salsacircle.com (eventistca/site-salsacircle.com on GitHub Pages).
// Going live: set site below to 'https://eddysmobilephysio.com'. That also lets search engines index it
// (see `indexable` in src/lib/site.ts). If it is ever served from a sub-path, put that path in base.
const base = ''

// Squarespace URLs from the old site, so existing links and Google results keep working
// once eddysmobilephysio.com points here.
const squarespaceRedirects = {
  '/about': '/#about',
  '/services': '/#services',
  '/contact': '/#contact',
  '/blog/blog-post-title-four-mtyg8-edrg7-4k693-yg39k': '/blog/benefits-of-dry-needling/',
  '/blog/blog-post-title-four-mtyg8-edrg7-4k693': '/blog/hip-and-knee-replacement-recovery/',
  '/blog/blog-post-title-four-mtyg8-edrg7': '/blog/concussion-screening-and-treatment/',
  '/blog/blog-post-title-one-tyxnk': '/blog/perks-of-mobile-physiotherapy-in-guelph/',
  '/blog/blog-post-title-two-3gmrp': '/blog/your-first-mobile-physiotherapy-session/',
  '/blog/blog-post-title-three-ykabz': '/blog/knee-pain-misconceptions/',
  '/blog/blog-post-title-four-mtyg8': '/blog/physiotherapy-for-low-back-pain/',
}

export default defineConfig({
  site: 'https://salsacircle.com',
  base,
  // Astro does not add the base to redirect destinations, so add it here.
  redirects: Object.fromEntries(
    Object.entries(squarespaceRedirects).map(([from, to]) => [from, base + to]),
  ),
  vite: {
    plugins: [tailwindcss()]
  },
  experimental: {
    fonts: [{
      provider: fontProviders.google(),
      name: 'Poppins',
      cssVariable: '--font-poppins',
      weights: [400, 500, 600],
      styles: ['normal'],
      subsets: ['latin'],
    }]
  }
})
