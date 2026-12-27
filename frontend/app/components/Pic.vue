<script setup lang="ts">
// `name` is an image shipped in public/images (with a 760px copy for small screens) or the URL of a photo
// uploaded in the admin panel.
const props = withDefaults(defineProps<{
  name: string
  alt: string
  sizes?: string
  eager?: boolean
  fit?: 'cover' | 'contain'
}>(), { sizes: '100vw', eager: false, fit: 'cover' })

const dims = computed(() => imgSize(props.name))
const srcset = computed(() => (hasSmall(props.name)
  ? `${imgSrc(props.name, true)} 760w, ${imgSrc(props.name)} ${Math.max(dims.value.w, 761)}w`
  : undefined))
</script>

<template>
  <img
    v-if="name"
    :src="imgSrc(name)"
    :srcset="srcset"
    :sizes="srcset ? sizes : undefined"
    :width="dims.w"
    :height="dims.h"
    :alt="alt"
    :loading="eager ? 'eager' : 'lazy'"
    :fetchpriority="eager ? 'high' : undefined"
    decoding="async"
    class="h-full w-full"
    :class="fit === 'contain' ? 'object-contain' : 'object-cover'"
  >
</template>
