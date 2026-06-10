<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },

  type: {
    type: String,
    required: true,
  },
  placeholder: {
    type: String,
    required: true,
  },
  modelValue: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])
function onInput(e) {
  emit('update:modelValue', e.target.value)
}
</script>

<template>
  <div class="input">
    <label for="" class="input__label"> {{ label }}</label>
    <input :type="type" class="input__field" :placeholder="placeholder" @input="onInput" />
  </div>
</template>

<style scoped lang="scss">
.input {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  &__label {
    font-size: 0.9rem;
    font-weight: bold;
    color: #8999b9;
  }
// change
  &__field {
    outline: none;
    color: #3c4351;
    background-color: #f9fafb;
    border-color: #ececee;
    padding: 0.8rem 1rem;
    border: none;
    border-radius: 8px;
    transition: border-color 0.2s ease;
    font-family: peyda-medium;
    width: 250px;

    & :focus {
      border-color: #007bff;
    }
  }
}
</style>
