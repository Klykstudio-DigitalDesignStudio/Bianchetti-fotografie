<template>
  <div class="contact-actions">
    <Bottone v-for="channel in [contact.whatsapp,contact.email]" :key="channel === contact.whatsapp ? 'whatsapp' : 'email'" :as="channel.href ? 'a' : 'span'" :href="channel.href" :aria-disabled="!channel.href || undefined"
      :target="channel === contact.whatsapp ? '_blank' : undefined" :rel="channel === contact.whatsapp ? 'noopener noreferrer' : undefined"
      :variant="channel === contact.whatsapp ? 'full' : 'outline'" size="lg" :class="['contact-card', channel === contact.whatsapp ? 'contact-whatsapp' : 'contact-email']">
      <span><span class="eyebrow">{{ channel.eyebrow }}</span><strong class="font-display">{{ channel.title }}</strong><span>{{ channel.description }}</span></span>
      <span class="contact-action">{{ channel.href ? channel.actionLabel : content.site.labels.contactUnavailable }} <span v-if="channel.href" aria-hidden="true">→</span></span>
    </Bottone>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { useWebsiteContent } from '../lib/pages'
import Bottone from './Bottone.vue'
const {content} = useWebsiteContent()
const contact = computed(() => content.value.contactPage)
</script>
