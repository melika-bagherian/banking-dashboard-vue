<script setup>
import NavBar from '@/layout/NavBar.vue'
import ButtonComponent from '../base/ButtonComponent.vue'
import { useRouter, useRoute } from 'vue-router'
import { checkPersonalInfo } from '@/services/deposit-api'
import { toast } from 'vue3-toastify'
import { ref } from 'vue'

const router = useRouter()
const route = useRoute()
const loading = ref(false)
const error = ref('')

// change
async function Submit() {
  loading.value = true
  try {
    console.log('Submit function called')
    const respone = await checkPersonalInfo()
    if (respone.status === 201) {
      toast.success('اطلاعات شما با موفقیت ثبت شد ')
      router.push({ name: 'dashboard' })
    }
  } catch (err) {
    error.value = err.data?.message || 'مشکلی در ثبت اطلاعات رخ داده است'
    toast.error(error.value, {
      position: toast.POSITION.TOP_RIGHT,
    })
    loading.value = false
  }
}

const goNext = () => {
  const current_route = route.name
  switch (current_route) {
    case 'kycInfo':
      router.push({ name: 'kycImage' })
      break
    case 'kycImage':
      router.push({ name: 'kycSubmit' })
      break
    case 'kycSubmit':
      Submit()
      break
  }
}

const goPrevious = () => {
  router.back()
}
</script>

<template>
  <navBar></navBar>
  <main class="kyc__container">
    <div class="kyc__content">
      <!-- <h3>{{ cardTitle }}</h3> -->
      <div class="kyc__content--dynamic">
        <router-view />
      </div>

      <div class="kyc__buttonGroup">
        <ButtonComponent variant="light" @click="goPrevious">قبلی</ButtonComponent>
        <ButtonComponent @click="goNext" :loading="loading">ثبت و ادامه</ButtonComponent>
      </div>
    </div>
  </main>
</template>
<style scoped lang="scss">
.kyc__container {
  max-width: 100%;
  margin-top: 4rem;
  display: grid;
  place-items: center;
}

.kyc__content {
  /* //   replace with max-width */
  /* //   Change based on the content after creation */
  border-radius: 8px;
  width: 900px;

  background: #ffff;
  & h3 {
    text-align: center;
    color: #3c4351;
  }

  &--dynamic {
    height: 30vh;
  }
}

.kyc__buttonGroup {
  display: flex;
  gap: 1rem;
  justify-content: end;
  padding: 1rem;
}
</style>
