<template>
  <div :class="['channel', { active }]">
    <div class="left">
      <h4>{{ name }}</h4>
      <p>{{ last }}</p>
    </div>
    <span>{{ time }}</span>
  </div>
</template>

<script setup>
defineProps({
  name: String,
  last: String,
  time: String,
  active: Boolean,
});
</script>

<style scoped>
.channel {
  display: flex;
  justify-content: space-between;
  padding: 12px;
  border-radius: 12px;
  cursor: pointer;
  transition: 0.2s;
}

.channel:hover {
  background: #1e293b;
}

.active {
  background: linear-gradient(90deg, #4f46e5, #6366f1);
}

.left p {
  font-size: 12px;
  color: #94a3b8;
}
</style>