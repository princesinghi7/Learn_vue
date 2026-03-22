<template>
  <div class="auth">
    <h1>Register</h1>
    <input v-model="email" placeholder="Email" />
    <input type="password" v-model="password" placeholder="Password" />
    <button @click="registerUser">Register</button>
    <router-link to="/">Login</router-link>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

const email = ref("");
const password = ref("");

const register = async () => {
  await createUserWithEmailAndPassword(auth, email.value, password.value);
};
</script>