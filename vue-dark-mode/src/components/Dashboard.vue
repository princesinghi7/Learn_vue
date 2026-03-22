<script setup>
import { ref, onMounted } from 'vue'

const darkMode = ref(false)

// Load saved theme
onMounted(() => {
  const saved = localStorage.getItem('theme')
  if (saved === 'dark') {
    darkMode.value = true
    document.body.classList.add('dark')
  }
})

// Toggle theme
const toggleTheme = () => {
  darkMode.value = !darkMode.value

  if (darkMode.value) {
    document.body.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  } else {
    document.body.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  }
}
</script>

<template>
  <div class="container">
    <div class="card">
      <h2>🌙 Dark Mode Dashboard</h2>

      <p>Theme: {{ darkMode ? 'Dark' : 'Light' }}</p>

      <button @click="toggleTheme">
        Toggle Mode
      </button>
    </div>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

/* Card */
.card {
  padding: 30px;
  border-radius: 20px;
  width: 300px;
  text-align: center;
  background: white;
  color: black;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
  transition: 0.3s;
}

/* Dark mode styles */
body.dark {
  background: #121212;
}

body.dark .card {
  background: #1e1e1e;
  color: white;
}

/* Button */
button {
  padding: 10px 15px;
  border: none;
  background: #667eea;
  color: white;
  border-radius: 8px;
  cursor: pointer;
  margin-top: 10px;
}

button:hover {
  opacity: 0.8;
}
</style>