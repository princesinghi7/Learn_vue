import { defineStore } from "pinia";
import { ref } from "vue";

export const useChatStore = defineStore("chat", () => {
  const messages = ref([
    {
      id: 1,
      text: "Hi there!",
      sender: "other",
      time: "10:01",
    },
  ]);

  const isTyping = ref(false);
  const isOnline = ref(true);

  const addMessage = (text) => {
    messages.value.push({
      id: Date.now(),
      text,
      sender: "me",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    });

    // 🤖 simulate typing
    isTyping.value = true;

    setTimeout(() => {
      isTyping.value = false;

      messages.value.push({
        id: Date.now() + 1,
        text: "Typing reply... 😎",
        sender: "other",
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      });
    }, 1500);
  };

  return { messages, addMessage, isTyping, isOnline };
});