<script setup>
import { computed } from 'vue'
import rightArrowIcon from '@/components/icons/rightArrow-icon.vue'
import leftArrowIcon from '@/components/icons/leftArrow-icon.vue'

const props = defineProps({
  page: { type: Number, required: true },
  totalItems: { type: Number, default: 0 },
  itemPerPage: { type: Number, default: 5 },
  maxVisiblePages: { type: Number, default: 3 },
})

const emit = defineEmits(['update:page'])

const totalPage = computed(() => {
  if (!props.itemPerPage || props.itemPerPage <= 0) return 1
  return Math.ceil(props.totalItems / props.itemPerPage)
})

const visiblePages = computed(() => {
  const maxPages = props.maxVisiblePages
  const total = totalPage.value
  const current = props.page
  let start = Math.max(1, current - Math.floor(maxPages / 2))
  let end = start + maxPages - 1

  if (end > total) {
    end = total
    start = Math.max(1, end - maxPages + 1)
  }

  const pages = []
  for (let i = start; i <= end; i++) pages.push(i)
  return pages
})

const changePage = (page) => {
  if (page < 1 || page > totalPage.value) return
  emit('update:page', page)
}
</script>

<template>
  <nav class="nav">
    <button @click="changePage(props.page - 1)" :disabled="props.page === 1" class="button">
      <right-arrow-icon />
    </button>
    <button
      v-for="p in visiblePages"
      :key="p"
      @click="changePage(p)"
      class="button"
      :class="{ active: p === props.page }"
    >
      {{ p }}
    </button>
    <button
      class="button"
      @click="changePage(props.page + 1)"
      :disabled="props.page === totalItems.value"
    >
      <left-arrow-icon />
    </button>
  </nav>
</template>

<style scoped lang="scss">
.nav {
  // background: red;
  font-family: peyda-medium;
  width: 100%;
  display: flex;
  justify-content: center;
}
.button {
  background: #f9fafb;
  border-radius: 4px;
  padding: 0.5rem 1rem;
  margin: 0 0.2rem;
  color: #8999b9;
  &:hover {
    background: #4152a0;
    color: #f9fafb;
  }
}

.active {
  font-weight: bold;
  background: #4152a0;
}
</style>
