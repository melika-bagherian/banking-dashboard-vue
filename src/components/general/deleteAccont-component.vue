<script setup>
import DeleteCardIcon from '../icons/deleteCard-icon.vue'
import ChangeAccountIcon from '@/components/icons/changeAccont-icon.vue'
import { useUserDeposit } from '@/store/deposit-store'
import { deleteDeposit } from '@/services/deposit-api'
const userDeposit = useUserDeposit()

function deleteAccount() {
  console.log(userDeposit)
  deleteDeposit()
}
</script>

<template>
  <div class="extra">
    <div class="extra__option">
      <ChangeAccountIcon class="icon" />
      <span class="extra--change"> تغییر حساب متصل</span>
    </div>
    <hr class="line" />
    <div class="extra__option">
      <DeleteCardIcon class="icon" />
      <button @click="deleteAccount" class="extra--delete">حذف حساب کاربری</button>
    </div>
  </div>
</template>
<style scoped lang="scss">
.extra {
  background-color: white;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  justify-content: right;
  width: 150px;
  z-index: 999;

  &__option {
    display: flex;
    align-items: center;
    gap: 5px;
  }
  &--delete {
    color: #eb482b;

    cursor: pointer;
  }
  &--change {
    color: #c3c5c9;
  }
}
.line {
  border: none;
  height: 1px;
  margin: 10px;
  background-color: #e2edff;
}
.icon {
  align-items: center;
}
</style>
