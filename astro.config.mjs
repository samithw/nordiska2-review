import { defineConfig } from 'astro/config';

const base = process.env.SITE_BASE_PATH || (process.env.GITHUB_ACTIONS === 'true' ? '/nordiska2-review' : '/');

export default defineConfig({
  output: 'static',
  site: 'https://samithw.github.io',
  // Keep local development at /; GitHub Actions builds for the repository URL.
  base,
  redirects: Object.fromEntries(Object.entries({
    '/services/partner-search/': '/services/go-to-market-strategy/',
    '/services/channel-sales-support/': '/services/go-to-market-strategy/',
    '/services/market-activation/': '/services/go-to-market-strategy/',
    '/services/aftersales-services/': '/services/go-to-market-strategy/',
    '/services/on-site-training/': '/services/training/',
    '/industries/bioenergy/': '/industries/renewable-energy/',
    '/industries/green-hydrogen/': '/industries/renewable-energy/',
    '/industries/solar-energy/': '/industries/renewable-energy/',
  }).map(([from,to]) => [from, `${base.replace(/\/$/,'')}${to}`])),
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
