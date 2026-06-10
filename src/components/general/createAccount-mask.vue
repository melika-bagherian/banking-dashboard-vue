<script setup>
import ButtonComponent from '../base/ButtonComponent.vue'
// import accountMask from '@/assets/images/account-mask.png'
import router from '@/router'

function submitHandle() {
  router.push({ name: 'kyc' })
}
</script>

<template>
  <div class="locked-component">
    <div class="content">
      <slot></slot>
    </div>

    <div class="overlay">
      <!-- <img :src="accountMask" alt="" srcset="" /> -->
      <p>برای دسترسی به داشبورد لطفا افتتاح حساب کنید</p>
      <ButtonComponent @click="submitHandle">افتتاح حساب</ButtonComponent>
    </div>
  </div>
</template>

<style scoped lang="scss">
.locked-component {
  position: relative;
  display: inline-block;
}

.content {
  opacity: 0.1;
  pointer-events: none;
}

.overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  justify-content: center;
  align-items: center;
  pointer-events: auto;
}
</style>
