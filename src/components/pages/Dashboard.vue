<script setup>
import cardComponent from '@/components/base/card-dashboard.vue'
import pointComponent from '@/components/general/pointCard-dashboard.vue'
import TableComponent from '@/components/base/TableComponent.vue'
import chevronIcon from '@/components/icons/chevron-icon.vue'
import circleIcon from '@/components/icons/info-circle.vue'
import searchIcon from '@/components/icons/search-icon.vue'
import PageLayout from '@/layout/main-layout.vue'
import dotsIcon from '@/components/icons/dots-icon.vue'
// import patternDash from '@/assets/images/pattern-dashboard.png'
import MaskComponent from '@/components/general/createAccount-mask.vue'
import { onMounted, computed, ref } from 'vue'
import { useUserDeposit } from '@/store/deposit-store'
import deleteAccontComponent from '../general/deleteAccont-component.vue'
import formatNumber from '@/utils/formatNumber'
import formatCardNumber from '@/utils/formatCardNumber'
import ConvertToShamsi from '@/utils/convertToShamsi'
import { useUserTransactions } from '@/store/transaction-store'
import { storeToRefs } from 'pinia'
import { getDeposits } from '@/services/deposit-api'

import { watchEffect } from 'vue'

const showMenu = ref(false)
function toggleMenu() {
  showMenu.value = !showMenu.value
}

const depositStore = useUserDeposit()

onMounted(async () => {
  await getDeposits()
  transactionStore.getTransactions(1)
})

const depositData = computed(() => depositStore.deposit[0])
const hasAccount = computed(() => depositStore.hasAccount)
watchEffect(() => {
  console.log('depositData:', depositData.value)
})

// table
const transactionStore = useUserTransactions()
const { transactions, loading, totalItems, page, pageSize } = storeToRefs(transactionStore)

// onMounted(() => {
// })

function handlePageChange(newPage) {
  transactionStore.getTransactions(newPage)
}
</script>

<template>
  <PageLayout>
    <div class="dashboard" v-if="hasAccount">
      <div class="dashboard__cards">
        <div class="dashboard__cards--deposit">
          <div class="menu-wrapper" id="menu-position">
            <!-- <button @click="toggleMenu" class="menu-button">⋮</button> -->
            <button @click="toggleMenu" class="menu-button"><dotsIcon /></button>
            <deleteAccontComponent v-if="showMenu" class="menu-popup animate" />
          </div>

          <div class="dashboard__cards--deposit--price">
            <p>موجودی کل</p>
            <p v-if="depositData">{{ formatNumber(depositData.balance) }}</p>
          </div>

          <div>
            <p v-if="depositData">{{ formatCardNumber(depositData.cardNumber) }}</p>
          </div>
        </div>
        <pointComponent title=" امتیاز حساب" btnTitle="محاسبه امتیاز">
          <template #action>
            <circleIcon />
          </template>
        </pointComponent>

        <cardComponent title="قسط پیش رو" btnTitle="پرداخت">
          <template #action>
            جزییات
            <chevronIcon />
          </template>
          <div class="dashboard__cards--body">
            <p>مبلغ قسط</p>
            <p v-if="depositData">
              <span>ریال</span>
              500
              <!-- {{ formatNumber(depositData.upcomingInstalment.amount) }} -->
            </p>
          </div>
          <div class="dashboard__cards--body">
            <p>تاریخ سررسید</p>
            12/1/1406
            <!-- <p v-if="depositData">{{ ConvertToShamsi(depositData.upcomingInstalment.dueDate) }}</p> -->
          </div>
        </cardComponent>
      </div>

      <div class="table">
        <header class="table__filter">
          <h5>
            لیست تراکنش ها
            <span>(ریال)</span>
          </h5>
          <div class="filter__container">
            <div class="search">
              <searchIcon />
              <input placeholder="جستجو" />
            </div>
          </div>
        </header>
        <!-- <TableComponent></TableComponent> -->
        <TableComponent
          :transactions="transactions"
          :loading="loading"
          :page="page"
          :total-items="totalItems"
          :page-size="pageSize"
          @update:page="handlePageChange"
        />
      </div>
    </div>

    <MaskComponent v-else>
      <div class="dashboard">
        <div class="dashboard__cards">
          <div class="dashboard__cards--deposit">
            <div class="menu-wrapper" id="menu-position">
              <button @click="toggleMenu" class="menu-button"><dotsIcon /></button>
              <!-- <button @click="toggleMenu" class="menu-button">⋮</button> -->

              <deleteAccontComponent v-if="showMenu" class="menu-popup animate" />
            </div>

            <div class="dashboard__cards--deposit--price">
              <p>موجودی کل</p>
              <p v-if="depositData">{{ formatNumber(depositData.balance) }}</p>
            </div>

            <div>
              <p v-if="depositData">{{ formatCardNumber(depositData.cardNumber) }}</p>
            </div>
          </div>
          <pointComponent title=" امتیاز حساب" btnTitle="محاسبه امتیاز">
            <template #action>
              <circleIcon />
            </template>
          </pointComponent>

          <cardComponent title="قسط پیش رو" btnTitle="پرداخت">
            <template #action>
              جزییات
              <chevronIcon />
            </template>
            <div class="dashboard__cards--body">
              <p>مبلغ قسط</p>
              <p v-if="depositData">
                <span>ریال</span>
                {{ formatNumber(depositData.upcomingInstalment.amount) }}
              </p>
            </div>
            <div class="dashboard__cards--body">
              <p>تاریخ سررسید</p>
              <p v-if="depositData">
                {{ ConvertToShamsi(depositData.upcomingInstalment.dueDate) }}
              </p>
            </div>
          </cardComponent>
        </div>

        <div class="table">
          <header class="table__filter">
            <h5>
              لیست تراکنش ها
              <span>(ریال)</span>
            </h5>
            <div class="filter__container">
              <div class="search">
                <searchIcon />
                <input placeholder="جستجو" />
              </div>
            </div>
          </header>
          <!-- <TableComponent></TableComponent> -->
          <TableComponent
            :transactions="[]"
            :loading="false"
            :page="1"
            :total-items="0"
            :page-size="10"
          />
        </div>
      </div>
    </MaskComponent>
  </PageLayout>
</template>

<style scoped lang="scss">
.dashboard {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  &__cards {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    width: 100%;
    gap: 1rem;
    padding-bottom: 1rem;

    &--deposit {
      border-radius: 8px;
      display: flex;
      justify-content: space-between;
      flex-direction: column;
      align-items: center;
      padding: 2rem;
      font-size: 1.5rem;
      color: #fff;
      background: linear-gradient(135deg, #3d4f8a 0%, #d4d1c9 100%);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
      position: relative;

      &--price {
        align-self: self-end;
        & p:first-child {
          text-align: end;
          font-size: 0.75rem;
        }
      }
    }

    &--body {
      display: flex;
      justify-content: space-between;
      margin-bottom: 0.7rem;
      &-- p:nth-child(2),
      span {
        color: #8999b9;
      }
    }
  }
}

.table {
  background: #fff;
  padding: 1rem;
  border-radius: 8px;

  &__filter {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 1.5rem;
    padding: 0.5rem;
  }
  &__filter span {
    font-size: 0.9rem;
    color: #8999b9;
  }
}

.filter__container {
  display: flex;
  & input {
    border: none;
    outline: none;
  }
}

.search {
  border: 1px solid #8999b9;
  border-radius: 8px;
  display: flex;
  padding: 0.5rem;
}

.menu-wrapper {
  position: relative;
  display: inline-block;
}

#menu-position {
  position: absolute;
  right: 10px;
  top: 0;
}

.menu-button {
  background: none;
  border: none;
  font-size: 32px;
  cursor: pointer;
  color: white;
  position: absolute;
  right: 15px;
  top: 32px;
}

.menu-popup {
  position: absolute;
  top: 66px;
  right: 25px;
  font-size: small;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  padding: 8px;
  z-index: 999;
}

.animate {
  animation: fadeSlide 0.25s ease;
}

@keyframes fadeSlide {
  from {
    opacity: 0;
    transform: translateY(-10px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
</style>
