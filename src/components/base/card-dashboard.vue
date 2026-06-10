<script setup>
import ButtonComponent from './ButtonComponent.vue'

defineProps({
  action: {
    type: String,
  },
  title: {
    type: String,
    required: true,
  },
  btnTitle: {
    type: String,
  },
})
</script>

<template>
  <div class="card">
    <div class="card__title">
      <p>{{ title }}</p>
      <p class="card__title--detail">
        <slot name="action"> </slot>
      </p>
    </div>
    <div class="card__content">
      <slot></slot>
    </div>

    <ButtonComponent variant="light" width="4">{{ btnTitle }}</ButtonComponent>
  </div>
</template>

<style>
p {
  margin: 0;
}
.card {
  display: flex;
  padding: 1rem;
  background: #fff;
  border-radius: 8px;
  justify-content: center;
  flex-direction: column;
}

.card__title {
  color: #3c4351;
  font-weight: 600;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card__content {
  margin: 2rem 0 1.2rem;
}

.card__content--price {
  display: flex;
  justify-content: space-between;
  font-size: 0.7rem;
}

.card__title--detail {
  font-size: 0.7rem;
  color: #a8afd3;
  display: flex;
  align-items: center;
}
</style>
