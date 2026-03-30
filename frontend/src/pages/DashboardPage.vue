<template>
  <div class="space-y-6">
    <section class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div class="p-5 rounded-xl bg-slate-800 border border-slate-700 shadow">
        <h2 class="text-sm uppercase text-slate-400">CLI Score</h2>
        <p class="text-4xl font-bold mt-2">{{ fatigue.score }}</p>
        <p class="text-slate-300">{{ fatigue.category }}</p>
      </div>
      <div class="p-5 rounded-xl bg-slate-800 border border-slate-700 shadow">
        <h2 class="text-sm uppercase text-slate-400">Activity</h2>
        <p class="text-2xl font-bold mt-2">{{ summary.eventCount }}</p>
        <p class="text-slate-300">events in last 14 days</p>
      </div>
      <div class="p-5 rounded-xl bg-slate-800 border border-slate-700 shadow">
        <h2 class="text-sm uppercase text-slate-400">Weather</h2>
        <p class="text-2xl font-bold mt-2">{{ weather.condition }}</p>
        <p class="text-slate-300">{{ weather.temp }}°C</p>
      </div>
      <div class="p-5 rounded-xl bg-slate-800 border border-slate-700 shadow">
        <h2 class="text-sm uppercase text-slate-400">Recent Suggestions</h2>
        <p class="text-slate-300">{{ recCount }} items</p>
      </div>
    </section>

    <section class="grid gap-4 lg:grid-cols-2">
      <div class="p-6 rounded-xl bg-slate-800 border border-slate-700 shadow">
        <h3 class="text-xl font-semibold mb-2">Fatigue trend</h3>
        <div class="space-y-1">
          <div
            v-for="item in summary.fatigueTrend"
            :key="item.date"
            class="flex justify-between text-slate-300 text-sm"
          >
            <span>{{ new Date(item.date).toLocaleDateString() }}</span>
            <span>{{ item.score }}</span>
          </div>
        </div>
      </div>
      <div class="p-6 rounded-xl bg-slate-800 border border-slate-700 shadow">
        <h3 class="text-xl font-semibold mb-2">Activity breakdown</h3>
        <ul class="space-y-1 text-slate-300">
          <li>Decision: {{ summary.byType.decision || 0 }}</li>
          <li>Distraction: {{ summary.byType.distraction || 0 }}</li>
          <li>Break: {{ summary.byType.break || 0 }}</li>
        </ul>
      </div>
    </section>
  </div>
</template>

<script>
import api from "../services/api";

export default {
  data() {
    return {
      fatigue: { score: 0, category: "Fresh" },
      summary: { eventCount: 0, byType: {}, fatigueTrend: [] },
      weather: { condition: "unknown", temp: null },
      recCount: 0,
    };
  },
  async created() {
    await this.loadData();
  },
  methods: {
    async loadData() {
      try {
        const pos = await this.getLocation();
        const fat = await api.get("/fatigue", {
          params: { lat: pos.lat, lon: pos.lon },
        });
        this.fatigue = fat.data;
        this.weather = fat.data.details.weather;

        const summary = await api.get("/analytics");
        this.summary = summary.data;

        const recs = await api.get("/recommendations");
        this.recCount = recs.data.length;
      } catch (err) {
        console.error(err);
      }
    },
    getLocation() {
      return new Promise((resolve) => {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude });
            },
            () => resolve({ lat: 40.7128, lon: -74.006 }),
          );
        } else {
          resolve({ lat: 40.7128, lon: -74.006 });
        }
      });
    },
  },
};
</script>
