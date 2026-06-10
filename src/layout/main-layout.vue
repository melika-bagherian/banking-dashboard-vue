<script setup>
import NavBar from './NavBar.vue'
import sideBar from './sideBar.vue'
</script>

<template>
  <div class="main">
    <NavBar></NavBar>
    <div class="layout__container">
      <sideBar></sideBar>
      <div class="page__container">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<style>
.layout__container {
  display: flex;
  gap: 1rem;
  margin-top: 3rem;
  justify-content: center;

  /* flex-wrap: wrap; */
}

.page__container {
  width: 100%;
  max-width: 1000px; /* maximum page width */
  min-width: 0;
  /* background: red; */
}
</style>
