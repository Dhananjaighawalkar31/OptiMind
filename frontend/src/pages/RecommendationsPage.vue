<template>
  <div class="space-y-6">
    <h1 class="text-3xl font-bold">Recommendations</h1>
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="item in recommendations"
        :key="item.id"
        class="p-4 rounded-xl bg-slate-800 border border-slate-700"
      >
        <p>{{ item.message }}</p>
        <small class="text-slate-400">{{
          new Date(item.created_at).toLocaleString()
        }}</small>
      </div>
    </div>
    <button
      @click="refresh"
      class="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500"
    >
      Refresh with current context
    </button>
  </div>
</template>

<script>
import api from "../services/api";

export default {
  data() {
    return { recommendations: [] };
  },
  async created() {
    await this.loadRecommendations();
  },
  methods: {
    async loadRecommendations() {
      const res = await api.get("/recommendations");
      this.recommendations = res.data;
    },
    async refresh() {
      try {
        const fat = await api.get("/fatigue", {
          params: { lat: 40.7128, lon: -74.006 },
        });
        await api.post("/recommendations", {
          score: fat.data.score,
          lateNight: fat.data.details.lateNight,
          weather: fat.data.details.weather,
        });
        await this.loadRecommendations();
      } catch (err) {
        console.error(err);
      }
    },
  },
};
</script>
