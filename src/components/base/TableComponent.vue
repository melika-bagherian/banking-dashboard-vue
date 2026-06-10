<script setup>
import paginationCommon from '@/components/common/Pagination-common.vue'
import ConvertToPersian from '@/utils/convertToPersian'
import ConvertToShamsi from '@/utils/convertToShamsi'
import formatNumber from '@/utils/formatNumber'
import pickedupIcon from '@/components/icons/pickedup.icon.vue'
import depositIcon from '@/components/icons/deposit-icon.vue'

defineProps({
  transactions: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  page: { type: Number, default: 1 },
  totalItems: { type: Number, default: 0 },
  pageSize: { type: Number, default: 10 },
})

defineEmits(['update:page'])
</script>

<template>
  <div class="table__container">
    <table>
      <thead>
        <tr class="row">
          <th>نوع تراکنش</th>
          <th>تاریخ و ساعت تراکنش</th>
          <th>مبلغ تراکنش</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="loading">
          <td colspan="3"><div class="spinner"></div></td>
        </tr>

        <tr v-else-if="transactions.length === 0">
          <td colspan="3" class="no-data">هیچ تراکنشی وجود ندارد</td>
        </tr>

        <tr v-else class="row" v-for="transaction in transactions" :key="transaction.Id">
          <td>
            <pickedup-icon v-if="transaction.type === 'withdraw'" />
            <deposit-icon v-else />
            {{ ConvertToPersian(transaction.type) }}
          </td>
          <td>{{ ConvertToShamsi(transaction.date) }}</td>
          <td>{{ formatNumber(transaction.amount) }}</td>
        </tr>
      </tbody>
    </table>

    <paginationCommon
      :page="page"
      :total-items="totalItems"
      :item-per-page="pageSize"
      @update:page="$emit('update:page', $event)"
      :max-visible-pages="3"
    />
  </div>
</template>

<style scoped lang="scss">
.no-data {
  text-align: center;
  padding: 1rem;
}

table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}
.row {
  // height: 15px;

  td {
    @include td-style();
    &:first-child {
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 0 12px 12px 0;
    }
    &:last-child {
      border-radius: 12px 0 0 12px;
    }
    &.recive {
      background-color: #f9fafb;
    }
  }
  th {
    @include th-style();
    &:first-child {
      border-radius: 0 12px 12px 0;
    }
    &:last-child {
      border-radius: 12px 0 0 12px;
    }
  }
}

td,
th {
  padding: 0.5rem;
  word-wrap: break-word;
  white-space: normal;
}

.spinner {
  border: 4px solid #f3f3f3;
  border-top: 4px solid #3498db;
  border-radius: 50%;
  width: 24px;
  height: 24px;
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
