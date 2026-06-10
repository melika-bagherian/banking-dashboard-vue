<script setup>
import featureSide from '@/components/general/feature-sidebar.vue'
import dash from '@/components/icons/dash-icon.vue'
import cardpose from '@/components/icons/cardpose-icon.vue'
import cards from '@/components/icons/cards-icon.vue'
import wallet from '@/components/icons/wallet-icon.vue'
import exit from '@/components/icons/exit-icon.vue'
import receipt from '@/components/icons/receipt-icon.vue'
import facilits from '@/components/icons/Facilities-icon.vue'
import { logout } from '@/services/user'
import router from '@/router'
import { useUserStore } from '@/store/data-store'
import { useUserDeposit } from '@/store/deposit-store'

function userExit() {
  logout()
  router.replace({ name: 'login' })
}

const userStore = useUserStore()
const userDeposit = useUserDeposit()
if (userDeposit.firstName && userDeposit.lastName) {
  userStore.firstName = userDeposit.firstName
  userStore.lastName = userDeposit.lastName
}
</script>

<template>
  <div class="container">
    <div class="container__user">
      <h3>{{ userStore.firstName }} {{ userStore.lastName }}</h3>
      <div class="code">
        <span class="code--name"> کد ملی :</span>
        <span class="code--number">09123456</span>
      </div>
    </div>
    <hr class="line" />
    <div class="container__menu">
      <featureSide>
        <div class="item">
          <dash />
          <span>داشبورد</span>
        </div>
      </featureSide>

      <featureSide disabled="true">
        <div class="item">
          <wallet />
          <span>حساب</span>
        </div>
      </featureSide>

      <featureSide disabled="true">
        <div class="item">
          <facilits />
          <span>تسهیلات</span>
        </div>
      </featureSide>

      <featureSide disabled="true">
        <div class="item">
          <cards />
          <span>عملیات کارت</span>
        </div>
      </featureSide>

      <featureSide disabled="true">
        <div class="item">
          <receipt />
          <span> سفته الکترونیک </span>
        </div>
      </featureSide>

      <featureSide disabled="true">
        <div class="item">
          <cardpose />
          <span>خدمات</span>
        </div>
      </featureSide>

      <featureSide disabled="true">
        <div class="item">
          <exit />
          <button class="exit" @click="userExit">خروج</button>
        </div>
      </featureSide>
    </div>
  </div>
</template>
<style scoped lang="scss">
.container {
  display: flex;
  flex-direction: column;
  border-radius: 8px;
  background: #fff;
  width: 14rem;

  &__user {
    margin: 1.5rem;
    color: #3c4351;
    text-align: center;
  }
  &__menu {
    margin: 0.5rem;
  }
}
.line {
  border: none;
  height: 1px;
  margin: 10px;
  background-color: #e2edff;
}
.code {
  margin-top: 1rem;
  position: relative;
  font-family: peyda-regular;
  &--number {
    position: absolute;
    left: 0;
  }
  &--name {
    position: absolute;
    right: 0;
    color: #8999b9;
  }
}
.item {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.5rem;
  padding-right: 1rem;
}

h3 {
  margin: 0;
}
.exit {
  font-family: peyda-medium;
  color: #eb482b;
  cursor: pointer;
}
</style>
