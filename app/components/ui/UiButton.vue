<template>
  <NuxtLink v-if="to" :to="to" :class="classes" :aria-label="ariaLabel">
    <slot />
  </NuxtLink>
  <a
    v-else-if="href"
    :href="href"
    :class="classes"
    :aria-label="ariaLabel"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener' : undefined"
  >
    <slot />
  </a>
  <button v-else :type="type" :class="classes" :aria-label="ariaLabel" :disabled="disabled">
    <slot />
  </button>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

const props = withDefaults(
  defineProps<{
    variant?: 'solid' | 'outline' | 'ghost'
    size?: 'sm' | 'md'
    to?: RouteLocationRaw
    href?: string
    type?: 'button' | 'submit'
    iconOnly?: boolean
    ariaLabel?: string
    disabled?: boolean
  }>(),
  { variant: 'outline', size: 'md', type: 'button' },
)

const external = computed(() => !!props.href && /^https?:\/\//.test(props.href))

const classes = computed(() => [
  'ui-btn',
  `ui-btn--${props.variant}`,
  `ui-btn--${props.size}`,
  { 'ui-btn--icon': props.iconOnly },
])
</script>

<style scoped>
.ui-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-family: var(--font-sans);
  font-size: 0.9375rem;
  font-weight: 500;
  line-height: 1;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--ink);
  cursor: pointer;
  text-decoration: none;
  transition:
    background-color var(--transition-fast),
    color var(--transition-fast),
    border-color var(--transition-fast),
    transform var(--transition-fast);
}

.ui-btn--md {
  padding: 0.7rem 1rem;
}

.ui-btn--sm {
  padding: 0.45rem 0.7rem;
  font-size: 0.875rem;
}

.ui-btn--icon.ui-btn--md {
  padding: 0.6rem;
}

.ui-btn--icon.ui-btn--sm {
  padding: 0.4rem;
}

.ui-btn--solid {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--on-accent);
}

.ui-btn--solid:hover {
  background: color-mix(in srgb, var(--accent) 86%, var(--ink));
}

.ui-btn--outline {
  border-color: var(--rule);
}

.ui-btn--outline:hover {
  border-color: var(--ink);
  background: var(--ink-5);
}

.ui-btn--ghost {
  color: var(--muted);
}

.ui-btn--ghost:hover {
  background: var(--ink-5);
  color: var(--ink);
}

.ui-btn:active {
  transform: scale(0.98);
}

.ui-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.ui-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

@media (max-width: 420px) {
  .ui-btn--md.ui-btn--ghost {
    padding-left: 0.6rem;
    padding-right: 0.6rem;
  }
}
</style>
