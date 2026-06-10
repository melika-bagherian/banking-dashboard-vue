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
  loading: {
    type: Boolean,
    default: false,
  },
})
const emit = defineEmits(['click'])
</script>
<template>
  <button
    class="btn"
    :class="[`btn--${variant}`, { 'btn--loading': loading }]"
    :style="{ width: typeof width === 'number' ? width + 'rem' : width }"
    :disabled="disabled || loading"
    @click="emit('click')"
  >
    <span v-if="loading" class="btn__spinner">
      <div class="spinner"></div>
    </span>
    <span v-else>
      <slot></slot>
    </span>
  </button>
</template>
<style scoped lang="scss">
.btn {
  &--dark {
    @include button-dark();
    &:hover {
      background-color: #2e3a72;
    }
  }
  &--light {
    @include button-light();
    &:hover {
      background-color: #c4c9e2;
    }
  }
  &--loading {
    opacity: 0.7;
    cursor: wait;
  }
  &__spinner {
    font-size: 0.8rem;
  }
}

.spinner {
  border: 4px solid #f3f3f3;
  border-top: 4px solid #3498db;
  border-radius: 50%;
  width: 10px;
  height: 10px;
  animation: spin 1s linear infinite;
  margin: auto;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
