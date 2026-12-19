<script setup lang="ts">
import { company } from '~/data/site'

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: company.name,
      slogan: company.tagline,
      foundingDate: String(company.founded),
      description: 'Knit composite garment manufacturer and exporter in Ashulia, Dhaka, Bangladesh.',
      url: `https://${company.web}`,
      logo: `https://${company.web}/images/logo.png`,
      email: company.email,
      telephone: company.phoneHref,
      address: [
        { '@type': 'PostalAddress', streetAddress: 'House 16, Road 19, Sector 4, Uttara', addressLocality: 'Dhaka', postalCode: '1230', addressCountry: 'BD' },
        { '@type': 'PostalAddress', streetAddress: 'Tongabari, Ashulia, Savar', addressLocality: 'Dhaka', addressCountry: 'BD' },
      ],
    }),
  }],
})
</script>

<template>
  <div>
    <a href="#main" class="sr-only z-[60] rounded bg-lime px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
    <SiteHeader />
    <main id="main">
      <NuxtPage />
    </main>
    <SiteFooter />
  </div>
</template>
