<template>
  <div class="max-w-3xl mx-auto space-y-6">
    <h1 class="text-3xl font-bold">Decision Logger</h1>
    <div class="grid grid-cols-3 gap-3">
      <button @click="quickLog('decision', 'study')" class="action-btn">
        Study
      </button>
      <button @click="quickLog('decision', 'scroll')" class="action-btn">
        Scroll
      </button>
      <button @click="quickLog('break', 'rest')" class="action-btn">
        Break
      </button>
      <button @click="quickLog('distraction', 'social')" class="action-btn">
        Distraction
      </button>
      <button @click="quickLog('decision', 'work')" class="action-btn">
        Work
      </button>
      <button @click="quickLog('break', 'walk')" class="action-btn">
        Walk
      </button>
    </div>
    <form
      @submit.prevent="submit"
      class="space-y-3 p-4 rounded-xl bg-slate-800 border border-slate-700"
    >
      <div class="grid grid-cols-3 gap-3">
        <select
          v-model="event_type"
          class="p-3 rounded bg-slate-900 border border-slate-700"
        >
          <option value="decision">Decision</option>
          <option value="distraction">Distraction</option>
          <option value="break">Break</option>
        </select>
        <input
          v-model="value"
          placeholder="value"
          class="p-3 rounded bg-slate-900 border border-slate-700"
        />
        <input
          v-model="timestamp"
          type="datetime-local"
          class="p-3 rounded bg-slate-900 border border-slate-700"
        />
      </div>
      <button
        type="submit"
        class="w-full py-3 rounded-lg bg-green-600 hover:bg-green-500"
      >
        Log event
      </button>
      <p v-if="message" class="text-green-300">{{ message }}</p>
    </form>
  </div>
</template>

<script>
import api from "../services/api";

export default {
  data() {
    return {
      event_type: "decision",
      value: "study",
      timestamp: "",
      message: "",
    };
  },
  methods: {
    async quickLog(event_type, value) {
      await this.sendEvent({
        event_type,
        value,
        timestamp: new Date().toISOString(),
      });
    },
    async submit() {
      await this.sendEvent({
        event_type: this.event_type,
        value: this.value,
        timestamp: this.timestamp || new Date().toISOString(),
      });
    },
    async sendEvent(payload) {
      try {
        await api.post("/events", payload);
        this.message = "Event logged successfully";
      } catch (err) {
        this.message = "Failed to log event";
      }
    },
  },
};
</script>

<style scoped>
.action-btn {
  @apply py-4 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700;
}
</style>
