import { createRouter, createWebHistory } from "vue-router";
import DashboardPage from "../pages/DashboardPage.vue";
import DecisionLoggerPage from "../pages/DecisionLoggerPage.vue";
import AnalyticsPage from "../pages/AnalyticsPage.vue";
import RecommendationsPage from "../pages/RecommendationsPage.vue";
import LoginPage from "../pages/LoginPage.vue";
import RegisterPage from "../pages/RegisterPage.vue";

const routes = [
  { path: "/", redirect: "/dashboard" },
  { path: "/login", component: LoginPage },
  { path: "/register", component: RegisterPage },
  { path: "/dashboard", component: DashboardPage },
  { path: "/log", component: DecisionLoggerPage },
  { path: "/analytics", component: AnalyticsPage },
  { path: "/recommendations", component: RecommendationsPage },
];

const router = createRouter({ history: createWebHistory(), routes });

router.beforeEach((to, from, next) => {
  const publicPages = ["/login", "/register"];
  const authRequired = !publicPages.includes(to.path);
  const token = localStorage.getItem("optimind_token");
  if (authRequired && !token) return next("/login");
  next();
});

export default router;
