<script setup lang="ts">
import type { NuxtError } from '#app'
import { errorPage } from '~/data/pages'
const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error.statusCode === 404)
useHead({ title: () => (is404.value ? errorPage.notFoundTitle : errorPage.otherTitle) })
</script>

<template>
  <div>
    <SiteHeader />
    <main class="relative isolate grid min-h-[100svh] place-items-center overflow-hidden bg-ink px-5 text-center text-white">
      <div class="absolute inset-0 -z-10 opacity-30"><Pic :name="errorPage.image" alt="" /></div>
      <div class="absolute inset-0 -z-10 bg-ink/70" />
      <div>
        <p class="display text-[110px] leading-none text-lime sm:text-[160px]">{{ error.statusCode }}</p>
        <h1 class="mt-4 font-head text-[28px] font-semibold text-white">{{ is404 ? errorPage.notFoundTitle : errorPage.otherTitle }}</h1>
        <p class="mx-auto mt-3 max-w-md text-white/70">{{ errorPage.text }}</p>
        <button type="button" class="btn-lime mt-8" @click="clearError({ redirect: '/' })">{{ errorPage.buttonLabel }}</button>
      </div>
    </main>
    <SiteFooter />
  </div>
</template>
