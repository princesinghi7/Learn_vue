<template>
  <div class="messages" ref="container">
    <MessageBubble
      v-for="msg in chat.messages"
      :key="msg.id"
      :message="msg"
    />

    <!-- 🔥 typing indicator -->
    <div v-if="chat.isTyping" class="typing">
      <span></span>
      <span></span>
      <span></span>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from "vue";
import { useChatStore } from "../../store/chat";
import MessageBubble from "./MessageBubble.vue";

const chat = useChatStore();
const container = ref(null);

// auto scroll
watch(
  () => chat.messages.length,
  async () => {
    await nextTick();
    container.value.scrollTop = container.value.scrollHeight;
  }
);
</script>

<style scoped>
.messages {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}
.typing {
  display: flex;
  gap: 5px;
  margin: 10px;
}

.typing span {
  width: 8px;
  height: 8px;
  background: gray;
  border-radius: 50%;
  animation: bounce 1s infinite;
}

.typing span:nth-child(2) {
  animation-delay: 0.2s;
}
.typing span:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes bounce {
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1); }
}
</style>