<script setup>
// import { login } from '@/services/user'
import { ref } from 'vue'
import ButtonComponent from '../base/ButtonComponent.vue'
// import loginBanner from '@/assets/images/banner-login.png'
// import logoLogin from '@/assets/images/logo-login.png'
import router from '@/router'
import eyeClose from '@/components/icons/eye-icon.vue'
import eyeOpen from '@/components/icons/eyeOpen-icon.vue'
// import { useUserStore } from '@/store/data-store'
import { toast } from 'vue3-toastify'

// const Store = useUserStore()

const password = ref()
const phoneNumber = ref()
// const error = ref('')
const loading = ref(false)

const showPassword = ref(false)
// this is use for api calling and check the value

// async function onSubmit() {
//   loading.value = true
//   try {
//     const { data } = await login(phoneNumber.value, password.value)
//     const userData = data.user
//     Store.setUserData(userData.firstName, userData.lastName, userData.phoneNumber)
//     toast.success('خوش امدید')
//     router.replace({ name: 'dashboard' })
//   } catch (err) {
//     error.value = err.data?.message || 'مشکلی در ورود رخ داده است'
//     toast.error(error.value, {
//       position: toast.POSITION.TOP_RIGHT,
//     })
//     loading.value = false
//   }
// }

async function onSubmit() {
  loading.value = true
  toast.success('خوش امدید')
  router.replace({ name: 'dashboard' })
}
</script>

<template>
  <div class="login">
    <div class="login__wrapper">
      <div class="login__container">
        <!-- logo -->
        <div class="login__logo">
          <!-- <img
            src="../../assets/images/classic-bank-logo.jpg"
            alt="logo login "
          /> -->
        </div>
        <!-- form -->
        <form @submit.prevent="onSubmit" class="login__form">
          <div class="login__field">
            <label for="" class="login__label">شماره همراه</label>
            <input
              type="text"
              v-model="phoneNumber"
              class="login__input"
              placeholder="مثلا ۰۹۱۲۳۴۵۶۷۸۹"
            />
          </div>

          <div class="login__field">
            <label for="" class="login__label"> رمز عبور</label>
            <div class="login--pass">
              <input
                :type="showPassword ? 'text' : 'password'"
                v-model="password"
                class="login__input"
                placeholder="رمز عبور"
              />
              <button type="button" @click="showPassword = !showPassword" class="toggle-btn">
                <eye-close v-if="!showPassword" />
                <eye-open v-else />
              </button>
            </div>
          </div>

          <button-component width="4" :loading="loading">ورود</button-component>
        </form>

        <!-- footer -->
        <div class="login__footer">پشتیبانی : ۱۲۳۴۵۶۷۸۹-۰۲۱</div>
      </div>
      <div class="login__banner">
        <img :src="loginBanner" alt="" srcset="../../assets/images/classic-bank-logo-3.png" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.login {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;

  &__wrapper {
    background: #fff;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    border-radius: 12px;
    overflow: hidden;
    padding: 1rem;
    display: flex;
    width: 80vw;
    max-height: 90vh;
  }

  &__container {
    flex: 1;
    padding: 3rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
  }

  &__logo {
    margin-bottom: 2rem;

    img {
      height: auto;
    }
  }

  &__form {
    width: 100%;
    max-width: 400px;
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  &__field {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    &__label {
      font-size: 0.9rem;
      color: #333;
    }
  }

  &__input {
    outline: none;
    background-color: #f9fafb;
    // background: none;
    padding: 0.8rem 1rem;
    border: none;
    border-radius: 8px;
    transition: border-color 0.2s ease;

    &:focus {
      background-color: #a8afd3;
    }
  }

  &__footer {
    font-size: 0.85rem;
    color: #666;
    text-align: center;
  }

  &__banner {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;

    img {
      width: 100%;
      height: auto;
      object-fit: cover;
    }
  }
}

.login--pass {
  background-color: #f9fafb;
  // background: red;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  padding-left: 0.7rem;
  // background: red;
  & input {
    border: none;
    width: 100%;
  }
}

.toggle-btn {
  background: #f9fafb;
  border: none;
  outline: none;
  height: auto;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
