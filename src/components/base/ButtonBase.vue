<script setup>
defineProps({
  variant: {
    type: String,
    default: 'dark',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  width: {
    type: [Number, String],
    default: '200px',
  },
})
</script>
<template>
  <button
    class="btn"
    :class="[`btn--${variant}`]"
    :style="{ width: typeof width === 'number' ? width + 'rem' : width }"
    :disabled="disabled"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>
<style scoped lang="scss">
.btn {
  &--dark {
    @include button-dark();
  }
  &--light {
    @include button-light();
  }
}
</style>
