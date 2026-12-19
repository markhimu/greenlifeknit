<script setup lang="ts">
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
useHead({ title: props.error.statusCode === 404 ? 'Page not found' : 'Something went wrong' })
</script>

<template>
  <div>
    <SiteHeader />
    <main class="relative isolate grid min-h-[100svh] place-items-center overflow-hidden bg-ink px-5 text-center text-white">
      <div class="absolute inset-0 -z-10 opacity-30"><Pic name="knitting-floor" alt="" /></div>
      <div class="absolute inset-0 -z-10 bg-ink/70" />
      <div>
        <p class="display text-[110px] leading-none text-lime sm:text-[160px]">{{ error.statusCode }}</p>
        <h1 class="mt-4 font-head text-[28px] font-semibold text-white">{{ error.statusCode === 404 ? 'This page has dropped a stitch.' : 'Something went wrong.' }}</h1>
        <p class="mx-auto mt-3 max-w-md text-white/70">The page you were looking for has moved or never existed.</p>
        <button type="button" class="btn-lime mt-8" @click="clearError({ redirect: '/' })">Back to home</button>
      </div>
    </main>
    <SiteFooter />
  </div>
</template>
