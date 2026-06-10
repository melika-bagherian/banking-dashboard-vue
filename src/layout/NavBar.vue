<script setup>
import notificationIcon from '@/components/icons/notification-icon.vue'
import bChevron from '@/components/icons/bChaevron.vue'
import { useUserStore } from '@/store/data-store'
const userData = useUserStore()
</script>
<template>
  <nav>
    <div class="user">
      <notification-icon />
      <div class="user__face">
        <img class="user--img" src="../assets/images/disigner.png" alt="" />
      </div>
      <div class="user__phone">
        <span class="user__number"> {{ userData.phoneNumber }}</span>
        <b-chevron />
      </div>
    </div>

    <div class="logo">
      <div>
        <img src="../assets/images/logo-circle.png" alt="" />
      </div>
      <div class="logo__content">بانک شما</div>
    </div>
  </nav>
</template>
<style scoped lang="scss">
nav {
  width: 100vw;
  height: 68px;
  position: relative;
  background: #fff;
}
.user {
  width: 212px;
  height: 40px;
  margin-left: 30px;
  position: absolute;
  left: 20px;
  top: 14px;
  direction: rtl;
  display: flex;
  align-items: center;

  text-align: center;
  gap: 16px;
  .bell {
    height: 22px;
    width: 18px;
  }
  &__face {
    width: 40px;
    height: 40px;
    background-color: #1818181a;
    border-radius: 50%;
  }
  &--img {
    width: 40px;
    border-radius: 50%;
  }
  &__number {
    // position: absolute;
    // right: 80px;

    color: #3c4351;
    // margin-bottom: 4rem;
  }
}
.logo {
  width: 178px;
  height: 32px;
  position: absolute;
  right: 40px;
  top: 18px;
  display: flex;
  gap: 40px;
  &__content {
    line-height: 32px;
    color: #3c4351;
  }
  img {
    width: 28.55px;
    height: 24px;
    position: absolute;
    right: 0;
    top: 4px;
  }
}
</style>
