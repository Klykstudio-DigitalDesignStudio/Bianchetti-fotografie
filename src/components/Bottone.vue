<template>
    <component
        :is="isInternal ? RouterLink : as"
        :href="as === 'a' && !isInternal ? destination : undefined"
        :to="isInternal ? destination : undefined"
        :target="as === 'a' ? target : undefined"
        :rel="as === 'a' ? rel : undefined"
        :type="as === 'button' ? type : undefined"
        :class="[
            'fb-button',
            sizeClasses,
            variantClasses,
        ]"
    >
        <slot />
    </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { safeHref } from '../lib/links'

type Variant = 'full' | 'outline'
type Size = 'sm' | 'md' | 'lg'
type AsTag = 'button' | 'a' | 'span'

const props = withDefaults(
    defineProps<{
        variant?: Variant
        size?: Size
        as?: AsTag
        href?: string
        target?: string
        rel?: string
        type?: 'button' | 'submit' | 'reset'
    }>(),
    {
        variant: 'full',
        size: 'md',
        as: 'button',
        type: 'button',
    }
)

const sizeClasses = computed(() => {
    return `fb-button-${props.size}`
})

const destination = computed(() => safeHref(props.href))
const isInternal = computed(() => props.as === 'a' && (destination.value.startsWith('/') || destination.value.startsWith('#')))

const variantClasses = computed(() => {
    if (props.variant === 'outline') {
        return 'fb-button-outline'
    }

    return 'fb-button-full'
})
</script>
