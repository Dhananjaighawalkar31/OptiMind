<template>
  <div
    class="max-w-md mx-auto mt-20 p-6 rounded-xl bg-slate-800 border border-slate-700 shadow-lg"
  >
    <h1 class="text-2xl font-bold mb-5 text-center">Login to OptiMind</h1>
    <form @submit.prevent="submit" class="space-y-4">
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
        class="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-500"
      >
        Sign in
      </button>
      <p class="text-sm text-slate-400 text-center">
        No account?
        <router-link to="/register" class="text-blue-400">Register</router-link>
      </p>
    </form>
  </div>
</template>

<script>
import api from "../services/api";

export default {
  data() {
    return { email: "", password: "", error: "" };
  },
  methods: {
    async submit() {
      try {
        this.error = "";
        const rep = await api.post("/auth/login", {
          email: this.email,
          password: this.password,
        });
        localStorage.setItem("optimind_token", rep.data.token);
        localStorage.setItem("optimind_user", JSON.stringify(rep.data.user));
        this.$router.push("/dashboard");
      } catch (err) {
        this.error = err.response?.data?.error || "Login failed";
      }
    },
  },
};
</script>
