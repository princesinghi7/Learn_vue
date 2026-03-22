<template>
  <div class="chat">
    <ChatHeader />
    <ChatMessages />
    <ChatInput />
  </div>
</template>

<script setup>
import ChatHeader from "../components/chat/ChatHeader.vue";
import ChatMessages from "../components/chat/ChatMessages.vue";
import ChatInput from "../components/chat/ChatInput.vue";
</script>

<style scoped>
.chat {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #f1f5f9;
}
</style>