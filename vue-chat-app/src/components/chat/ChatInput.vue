<template>
  <div class="input">
    <input
      v-model="text"
      @keyup.enter="send"
      placeholder="Type a message..."
    />
    <button @click="send">Send</button>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useChatStore } from "../../store/chat";

const chat = useChatStore();
const text = ref("");

const send = () => {
  if (!text.value.trim()) return;
  chat.addMessage(text.value);
  text.value = "";
};
</script>

<style scoped>
.input {
  display: flex;
  padding: 10px;
  background: white;
  border-top: 1px solid #ddd;
}

input {
  flex: 1;
  padding: 10px;
  border-radius: 20px;
  border: 1px solid #ccc;
}

button {
  margin-left: 10px;
  padding: 10px 20px;
  border: none;
  background: #3b82f6;
  color: white;
  border-radius: 20px;
  cursor: pointer;
}
</style>