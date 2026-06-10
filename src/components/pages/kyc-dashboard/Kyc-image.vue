<script setup>
import uploadIcon from '@/components/icons/upload-icon.vue'
// import { useDepositAccount } from '@/store/account-store'
import { ref } from 'vue'
import { useUserDeposit } from '@/store/deposit-store'

const depositStore = useUserDeposit()
const previewUrl = ref(null)
const fileInput = ref(null)

// handle file selection
function onFileChange(event) {
  const file = event.target.files[0]
  if (file) {
    previewUrl.value = URL.createObjectURL(file)
    depositStore.nationalCardImage = file
  }
}
// changed
function triggerFileInput() {
  fileInput.value.click()
}
</script>

<template>
  <div class="upload">
    <div class="upload__container">
      <uploadIcon v-if="!previewUrl" />

      <label v-if="!previewUrl" for="fileInput" class="upload__label"> یک تصویر انتخاب کنید </label>

      <input
        type="file"
        ref="fileInput"
        accept="image/*"
        @change="onFileChange"
        style="display: none"
      />

      <!-- Preview goes inside the same box -->
      <div v-if="previewUrl" class="upload__preview">
        <img :src="previewUrl" alt="Preview" />
      </div>

      <button @click="triggerFileInput" class="upload__button">
        {{ previewUrl ? 'تغییر تصویر' : 'کلیک کنید' }}
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.upload {
  display: flex;
  justify-content: center;

  &__container {
    background: #e2edff;
    padding: 2rem 4rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border-radius: 8px;
    gap: 0.7rem;
    width: 250px; // fixed width for nice preview
    min-height: 200px; // ensures box stays visible even before upload
  }

  &__preview img {
    width: 100%;
    height: auto;
    border-radius: 8px;
    object-fit: cover;
  }

  &__button {
    background: none;
    border: none;
    color: #4152a0;
    font-weight: 600;
    cursor: pointer;
  }
}
</style>
