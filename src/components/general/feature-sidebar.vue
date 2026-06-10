<script setup>
// import { name } from '@vue/eslint-config-prettier/skip-formatting'

defineProps({
  disabled: {
    type: Boolean,
    default: false,
  },
})
</script>
<template>
  <div :class="['box', { box__disable: disabled }]">
    <slot></slot>
  </div>
</template>
<style scoped lang="scss">
.box {
  line-height: 44px;
  color: #4152a0;

  &__disable {
    color: #8999b9;
  }
}
</style>
