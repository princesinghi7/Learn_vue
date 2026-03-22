import { createRouter, createWebHistory } from "vue-router";
import ChatRoom from "../pages/ChatRoom.vue";

const routes = [
  {
    path: "/",
    component: ChatRoom,
  },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});