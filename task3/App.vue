<template>
  <div class="container">
    <h1>ToDo List</h1>
    <div class="todo-input">
      <input v-model="newTask" @keyup.enter="addTask" type="text" placeholder="New Task" />
      <button @click="addTask">Add</button>
    </div>
    <ul class="todo-list">
      <li v-for="task in tasks" :key="task.id" class="todo-item" :class="{ completed: task.completed }">
        <input type="checkbox" :checked="task.completed" @change="toggleCompleted(task)" />
        <span>{{ task.text }}</span>
        <button @click="askRemoveTask(task.id)">🗑</button>
      </li>
    </ul>
    <Popup v-model="showPopup">
      <div style="text-align:center; padding: 16px 8px;">
        <div style="font-size:48px; color:#ff9800;">&#9888;</div>
        <h2 style="margin: 12px 0 8px 0;">Delete?</h2>
        <div style="color:#888; margin-bottom: 24px;">Please ensure and then confirm!</div>
        <div style="display:flex; gap:12px; justify-content:center;">
          <button class="popup-btn popup-cancel" @click="showPopup = false" :disabled="isDeleting">No, cancel!</button>
          <button class="popup-btn popup-delete" @click="confirmRemoveTask" :disabled="isDeleting">Yes, delete it!</button>
        </div>
      </div>
    </Popup>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import Popup from './Popup.vue';

const API_URL = 'https://jsonplaceholder.typicode.com/todos';
const USER_ID = 1;

const STORAGE_KEY = 'todo-tasks';
const newTask = ref("");
const tasks = ref([]);
let nextId = ref(1);
const showPopup = ref(false);
const confirmDeleteId = ref(null);
const isDeleting = ref(false);

function loadTasks() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      tasks.value = parsed;
      nextId.value = parsed.length > 0 ? Math.max(...parsed.map(t => t.id)) + 1 : 1;
    } catch {}
  } else {
    tasks.value = [
      { id: 1, text: "First item", completed: true },
      { id: 2, text: "Second item", completed: false },
      { id: 3, text: "Third item", completed: false },
    ];
    nextId.value = 4;
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks.value));
}

async function addTask() {
  const text = newTask.value.trim();
  if (!text) return;
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: USER_ID,
        title: text,
        completed: false
      })
    });
    if (!response.ok) throw new Error('API error');
    const data = await response.json();
    tasks.value.push({
      id: data.id || nextId.value++,
      text,
      completed: false
    });
    newTask.value = "";
  } catch (e) {
    alert('Ошибка при добавлении задачи!');
  }
}

function askRemoveTask(id) {
  confirmDeleteId.value = id;
  showPopup.value = true;
}

async function confirmRemoveTask() {
  if (!confirmDeleteId.value) return;
  isDeleting.value = true;
  try {
    const response = await fetch(`${API_URL}/${confirmDeleteId.value}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('API error');
    tasks.value = tasks.value.filter(task => task.id !== confirmDeleteId.value);
    showPopup.value = false;
    confirmDeleteId.value = null;
  } catch (e) {
    alert('Ошибка при удалении задачи!');
  } finally {
    isDeleting.value = false;
  }
}

async function toggleCompleted(task) {
  try {
    const response = await fetch(`${API_URL}/${task.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !task.completed })
    });
    if (!response.ok) throw new Error('API error');
    task.completed = !task.completed;
  } catch (e) {
    alert('Ошибка при изменении статуса задачи!');
  }
}

watch(tasks, saveTasks, { deep: true });
loadTasks();
</script>

<style scoped>
.container {
  max-width: 600px;
  margin: 40px auto;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  padding: 32px 24px 24px 24px;
}
h1 {
  margin-bottom: 24px;
}
.todo-input {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
}
.todo-input input {
  flex: 1;
  padding: 8px;
  font-size: 16px;
}
.todo-input button {
  padding: 8px 16px;
  font-size: 16px;
  background: #1976d2;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.todo-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.todo-item {
  display: flex;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #eee;
}
.todo-item:last-child {
  border-bottom: none;
}
.todo-item.completed span {
  text-decoration: line-through;
  color: #aaa;
}
.todo-item span {
  flex: 1;
  font-size: 18px;
}
.todo-item input[type="checkbox"] {
  margin-right: 16px;
}
.todo-item button {
  background: none;
  border: none;
  color: #e53935;
  font-size: 20px;
  cursor: pointer;
}
.popup-overlay {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.popup-content {
  background: #fff;
  border-radius: 8px;
  padding: 32px 24px 24px 24px;
  min-width: 320px;
  min-height: 120px;
  box-shadow: 0 2px 16px rgba(0,0,0,0.2);
  position: relative;
}
.popup-close {
  position: absolute;
  top: 8px;
  right: 12px;
  background: none;
  border: none;
  font-size: 28px;
  color: #888;
  cursor: pointer;
}
.popup-btn {
  padding: 8px 20px;
  font-size: 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  min-width: 120px;
  transition: background 0.2s;
}
.popup-cancel {
  background: #eee;
  color: #333;
}
.popup-cancel:hover:enabled {
  background: #ddd;
}
.popup-delete {
  background: #1976d2;
  color: #fff;
}
.popup-delete:hover:enabled {
  background: #1256a0;
}
</style> 