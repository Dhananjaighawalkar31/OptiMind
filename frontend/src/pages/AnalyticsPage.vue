<template>
  <div class="space-y-6">
    <h1 class="text-3xl font-bold">Analytics</h1>
    <div class="grid gap-4 sm:grid-cols-2">
      <div class="p-5 rounded-xl bg-slate-800 border border-slate-700">
        <h2 class="font-semibold">Event distribution</h2>
        <div class="mt-2 text-slate-300">
          Decision: {{ summary.byType.decision || 0 }}
        </div>
        <div class="mt-1 text-slate-300">
          Distraction: {{ summary.byType.distraction || 0 }}
        </div>
        <div class="mt-1 text-slate-300">
          Break: {{ summary.byType.break || 0 }}
        </div>
      </div>
      <div class="p-5 rounded-xl bg-slate-800 border border-slate-700">
        <h2 class="font-semibold">Fatigue curve</h2>
        <ul class="mt-2 text-slate-300">
          <li v-for="item in summary.fatigueTrend" :key="item.date">
            {{ new Date(item.date).toLocaleDateString() }} -
            {{ item.score }} ({{ item.category }})
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
import api from "../services/api";

export default {
  data() {
    return { summary: { byType: {}, fatigueTrend: [] } };
  },
  async created() {
    const result = await api.get("/analytics");
    this.summary = result.data;
  },
};
</script>
