<script setup>
import Inputbase from '@/components/base/input-base.vue'
// import { useDepositAccount } from '@/store/account-store'
// const account = useDepositAccount()
import { useUserDeposit } from '@/store/deposit-store'
const account = useUserDeposit()
</script>

<template>
  <div class="form">
    <form action="" class="form__container">
      <div class="form__inputGroup">
        <Inputbase v-model="account.firstName" label="نام" type="text" placeholder="نام فارسی" />
        <Inputbase
          v-model="account.lastName"
          label="نام خانوادگی"
          type="text"
          placeholder="نام خانوادگی به صورت کامل"
        />
        <Inputbase v-model="account.postalCode" label="کد پستی" type="text" placeholder="کد پستی" />
      </div>
      <div class="form__address">
        <label id="address">ادرس</label>
        <textarea
          placeholder="ادرس"
          id="address"
          name="address"
          rows="4"
          cols="50"
          v-model="account.address"
        ></textarea>
      </div>
    </form>
  </div>
</template>

<style scoped lang="scss">
.form {
  padding: 16px;
  &__container {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  &__inputGroup {
    display: flex;
    gap: 1rem;

    justify-content: space-between;
  }

  &__address {
    display: flex;
    flex-direction: column;
    color: #8999b9;
  }
  &__address textarea {
    border: none;
    outline: none;
    background-color: #f9fafb;
    border-color: #ececee;
    border-radius: 8px;
    resize: none;
  }
}
</style>
