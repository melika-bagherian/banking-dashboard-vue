<script setup>
import { useLoadingStore } from '@/store/loading'
import LoadingComponent from '@/components/base/LoadingComponent.vue'
const loadingStore = useLoadingStore()
</script>

<template>
  <loading-component v-if="loadingStore.isLoading"></loading-component>
  <router-view />
</template>

<style lang="scss">
//global style
</style>
