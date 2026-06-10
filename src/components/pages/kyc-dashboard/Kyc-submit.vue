<script setup>
// import { useDepositAccount } from '@/store/account-store'
// const account = useDepositAccount()
import { useUserDeposit } from '@/store/deposit-store'
const account = useUserDeposit()
</script>

<template>
  <div class="info">
    <div class="info__content">
      <div class="info__field">
        <h5 class="info__label">نام:</h5>
        <p class="info__value">{{ account.firstName }}</p>
      </div>

      <div class="info__field">
        <h5 class="info__label">نام خانوادگی:</h5>
        <p class="info__value">{{ account.lastName }}</p>
      </div>

      <div class="info__field">
        <h5 class="info__label">کدپستی:</h5>
        <p class="info__value">{{ account.postalCode }}</p>
      </div>
    </div>
    <div class="info__field">
      <h5 class="info__label">محل سکونت</h5>
      <p class="info__value">{{ account.address }}</p>
    </div>
  </div>
</template>

<style lang="scss" scoped>
h5,
p {
  margin: 0;
}

.info {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin: 1rem;

  &__content {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    width: 50%;
  }
}
</style>
