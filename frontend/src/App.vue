<template>
  <div class="min-h-screen text-slate-100 px-2 sm:px-6 py-4">
    <header class="flex flex-wrap items-center justify-between gap-3 mb-6">
      <router-link to="/dashboard" class="text-2xl font-bold text-white"
        >OptiMind</router-link
      >
      <nav class="flex gap-2">
        <router-link to="/dashboard" class="btn">Dashboard</router-link>
        <router-link to="/log" class="btn">Journal</router-link>
        <router-link to="/analytics" class="btn">Analytics</router-link>
        <router-link to="/recommendations" class="btn"
          >Recommendations</router-link
        >
      </nav>
      <button @click="logout" class="btn btn-secondary">Sign Out</button>
    </header>
    <main>
      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  methods: {
    logout() {
      localStorage.removeItem("optimind_token");
      localStorage.removeItem("optimind_user");
      this.$router.push("/login");
    },
  },
};
</script>

<style>
.btn {
  @apply px-4 py-2 rounded-lg border border-slate-600 bg-slate-800 text-sm hover:bg-slate-700;
}
.btn-secondary {
  @apply bg-rose-600 hover:bg-rose-500;
}
</style>
