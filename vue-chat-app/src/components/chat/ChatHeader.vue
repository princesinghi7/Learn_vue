import { useChatStore } from "../../store/chat";

const chat = useChatStore();
<template>
  <div class="header">
    <div>
      <h2>General</h2>
      <span :class="{ online: chat.isOnline }">
        {{ chat.isOnline ? "Online" : "Offline" }}
      </span>
    </div>
  </div>
</template>


<style scoped>
.header {
  position: sticky;
  top: 0;
  background: white;
  padding: 15px;
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid #ddd;
  z-index: 10;
}

.status {
  font-size: 12px;
  color: green;
}

.actions button {
  margin-left: 10px;
  border: none;
  background: #f1f5f9;
  padding: 8px;
  border-radius: 8px;
  cursor: pointer;
}
</style>