<script setup>
import { ref } from 'vue'

const name = ref('Prince')
const count = ref(0)

const increase = () => {
  count.value++
}
</script>

<template>
  <div class="card">
    <img src="https://i.pravatar.cc/100" class="avatar" />

    <h2>{{ name }}</h2>

    <input v-model="name" placeholder="Enter your name" />

    <p>Clicks: {{ count }}</p>

    <button @click="increase">Click Me 🔘</button>
  </div>
</template>

<style scoped>
.card {
  background: white;
  padding: 30px;
  width: 320px;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 15px 30px rgba(0,0,0,0.2);
  transition: 0.3s;
}

.card:hover {
  transform: translateY(-8px);
}

.avatar {
  border-radius: 50%;
  margin-bottom: 10px;
}

h2 {
  margin: 10px 0;
}

input {
  padding: 8px;
  width: 100%;
  margin: 10px 0;
  border-radius: 8px;
  border: 1px solid #ddd;
}

button {
  padding: 10px 15px;
  border: none;
  background: #667eea;
  color: white;
  border-radius: 8px;
  cursor: pointer;
}

button:hover {
  background: #5a67d8;
}
</style>