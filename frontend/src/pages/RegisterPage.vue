<template>
  <div
    class="max-w-md mx-auto mt-20 p-6 rounded-xl bg-slate-800 border border-slate-700 shadow-lg"
  >
    <h1 class="text-2xl font-bold mb-5 text-center">Create an account</h1>
    <form @submit.prevent="submit" class="space-y-4">
      <div>
        <label class="block mb-1 text-sm">Name</label>
        <input
          v-model="name"
          type="text"
          class="w-full p-3 rounded bg-slate-900 border border-slate-700"
          required
        />
      </div>
      <div>
        <label class="block mb-1 text-sm">Email</label>
        <input
          v-model="email"
          type="email"
          class="w-full p-3 rounded bg-slate-900 border border-slate-700"
          required
        />
      </div>
      <div>
        <label class="block mb-1 text-sm">Password</label>
        <input
          v-model="password"
          type="password"
          class="w-full p-3 rounded bg-slate-900 border border-slate-700"
          required
        />
      </div>
      <div class="text-red-300">{{ error }}</div>
      <button
        type="submit"
        class="w-full py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500"
      >
        Create account
      </button>
      <p class="text-sm text-slate-400 text-center">
        Already have an account?
        <router-link to="/login" class="text-blue-400">Login</router-link>
      </p>
    </form>
  </div>
</template>

<script>
import api from "../services/api";

export default {
  data() {
    return { name: "", email: "", password: "", error: "" };
  },
  methods: {
    async submit() {
      try {
        this.error = "";
        await api.post("/auth/register", {
          name: this.name,
          email: this.email,
          password: this.password,
        });
        this.$router.push("/login");
      } catch (err) {
        this.error = err.response?.data?.error || "Register failed";
      }
    },
  },
};
</script>
