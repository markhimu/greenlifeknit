<script setup lang="ts">
import { company } from '~/data/site'
import { labels, seo } from '~/data/pages'

const abs = (src: string) => (/^https?:\/\//.test(src) ? src : `https://${company.web}${src.startsWith('/') ? '' : '/'}${src}`)

useHead({
  titleTemplate: (t) => (t ? `${t} | ${seo.siteName}` : seo.siteName),
  link: [{ rel: 'icon', type: 'image/png', href: company.favicon || '/favicon.png' }],
  script: [{
    type: 'application/ld+json',
    // '<' escaped so text from the admin panel can never close the script tag
    innerHTML: () => JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: company.name,
      slogan: company.tagline,
      foundingDate: String(company.founded),
      description: seo.description,
      url: `https://${company.web}`,
      logo: abs(imgSrc(company.logo)),
      email: company.email,
      telephone: company.phone.replace(/[^\d+]/g, ''),
      address: company.offices.map((o) => ({ '@type': 'PostalAddress', name: o.title, streetAddress: o.lines.join(', '), addressCountry: 'BD' })),
    }).replace(/</g, '\\u003c'),
  }],
})
useSeoMeta({
  description: () => seo.description,
  ogSiteName: () => seo.siteName,
  ogImage: () => abs(imgSrc(seo.shareImage)),
})
</script>

<template>
  <div>
    <a href="#main" class="sr-only z-[60] rounded bg-lime px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3">{{ labels.skipToContent }}</a>
    <SiteHeader />
    <main id="main">
      <NuxtPage />
    </main>
    <SiteFooter />
  </div>
</template>
