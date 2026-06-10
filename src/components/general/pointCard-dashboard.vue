<script setup>
import ButtonComponent from '../base/ButtonComponent.vue'
import circleIcon from '@/components/icons/info-circle.vue'
import { useUserDeposit } from '@/store/deposit-store'
import { onMounted, computed } from 'vue'
import { getDeposits } from '@/services/deposit-api'

function formatNumber(num) {
  return new Intl.NumberFormat('fa-IR').format(num)
}

const depositStore = useUserDeposit()
onMounted(() => {
  getDeposits()
})
const depositData = computed(() => depositStore.deposit[0])
</script>

<template>
  <div class="pointcard">
    <div class="pointcard__title">
      <p>امتیاز حساب</p>
      <p class="pointcard__title--detail">
        <circleIcon />
      </p>
    </div>
    <div class="pointcard__container">
      <div class="pointcard__content">
        <p v-if="depositData">{{ formatNumber(depositData.score.amount) }}</p>
        <span>ریال</span>
      </div>
      <div class="pointcard__content--date">
        <p v-if="depositData">{{ formatNumber(depositData.score.paymentPeriod) }}</p>
        <span>ماهه</span>
      </div>
    </div>

    <ButtonComponent variant="light" width="4">محاسبه امتیاز</ButtonComponent>
  </div>
</template>

<style>
.pointcard {
  padding: 1rem;
  background: #fff;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  flex-direction: column;
}

.pointcard__title {
  color: #3c4351;
  font-weight: 600;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.pointcard__content {
  margin-top: 1rem;
}

.pointcard__title--detail {
  font-size: 0.7rem;
  color: #a8afd3;
}

.pointcard__content {
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 2rem;
  color: #4152a0;
}

.pointcard__content span {
  font-size: 0.9rem;
  padding: 0.5rem;
}

.pointcard__content--date {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 1rem 0;
  color: #4152a0;
}

.pointcard__content--date span {
  font-size: 0.9rem;
  color: #3c4351;
}

p {
  margin: 0;
}
</style>
