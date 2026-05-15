<script setup>
import Clicker from './components/Clicker.vue'

// Задание 9: обработчик события button-clicked с alert
function handleClick(n) {
  alert(`Clicker ${n} clicked!`)
}
</script>

<template>
  <div class="app">
    <h1>Vue Clicker</h1>
    <!-- Задание 5: 100 кликеров через v-for, каждый работает независимо -->
    <!-- Задание 6: prop amount -->
    <!-- Задание 7: кастомная кнопка через slot -->
    <!-- Задание 9: обработчик button-clicked -->
    <div class="clickers">
      <Clicker
        v-for="n in 100"
        :key="n"
        :amount="n"
        @button-clicked="handleClick(n)"
      >
        <button class="custom-btn">Clicker #{{ n }} (+{{ n }})</button>
      </Clicker>
    </div>
  </div>
</template>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
}

.app {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  text-align: center;
}

h1 {
  color: #42b983;
  margin-bottom: 2rem;
}

.clickers {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 1rem;
}

.custom-btn {
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.custom-btn:hover {
  background-color: #2980b9;
}
</style>
