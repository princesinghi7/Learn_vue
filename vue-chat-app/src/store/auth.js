import { defineStore } from "pinia";
import { auth, provider } from "../firebase";
import { signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null,
  }),
  actions: {
    async loginWithEmail(email, password) {
      const res = await signInWithEmailAndPassword(auth, email, password);
      this.user = res.user;
    },
    async loginWithGoogle() {
      const res = await signInWithPopup(auth, provider);
      this.user = res.user;
    },
    async register(email, password) {
      const res = await createUserWithEmailAndPassword(auth, email, password);
      this.user = res.user;
    },
    async logout() {
      await signOut(auth);
      this.user = null;
    },
    fetchUser() {
      onAuthStateChanged(auth, (user) => {
        this.user = user ? user : null;
      });
    },
  },
});