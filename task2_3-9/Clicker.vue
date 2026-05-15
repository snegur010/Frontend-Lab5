<script setup>
import { ref } from 'vue'

// Задание 6: prop amount — сколько очков за клик
const props = defineProps({
  amount: {
    type: Number,
    default: 1
  }
})

// Задание 8: событие button-clicked
const emit = defineEmits(['button-clicked'])

// Задание 4: реактивный счётчик (Composition API)
const counter = ref(0)

function increment() {
  counter.value += props.amount
  emit('button-clicked')
}
</script>

<template>
  <div class="clicker">
    <div class="counter">{{ counter }}</div>
    <!-- Задание 7: слот для кастомной кнопки -->
    <div @click="increment" class="click-area">
      <slot>
        <button class="default-btn">Click me!</button>
      </slot>
    </div>
  </div>
</template>

<style scoped>
.clicker {
  padding: 1rem;
  border: 1px solid #42b983;
  border-radius: 8px;
  background-color: #f8f8f8;
  text-align: center;
}

.counter {
  font-size: 2rem;
  font-weight: bold;
  color: #2c3e50;
  margin: 0.5rem 0;
}

.click-area {
  cursor: pointer;
}

.default-btn {
  padding: 0.5rem 1rem;
  font-size: 1rem;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.default-btn:hover {
  background-color: #3aa876;
}
</style>
