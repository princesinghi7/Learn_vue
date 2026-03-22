<template>
  <div :class="['bubble', message.sender]">
    <p>{{ message.text }}</p>
    <span>{{ message.time }}</span>
  </div>
</template>

<script setup>
defineProps({
  message: Object,
});
</script>

<style scoped>
.bubble {
  max-width: 60%;
  margin-bottom: 10px;
  padding: 10px 15px;
  border-radius: 15px;
  position: relative;
  animation: fadeIn 0.3s ease;
}

.me {
  background: #3b82f6;
  color: white;
  margin-left: auto;
}

.other {
  background: #e5e7eb;
  color: black;
  margin-right: auto;
}

span {
  display: block;
  font-size: 10px;
  margin-top: 5px;
  opacity: 0.7;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>