import { createRouter, createWebHashHistory, type RouteRecordRaw } from "vue-router";
import HelloWorld from "./components/HelloWorld.vue";
import About from "./components/About.vue";
import Calculator from "./components/Calculator.vue";

const routes: RouteRecordRaw[] = [
  { path: "/", component: HelloWorld },
  { path: "/about", component: About },
  { path: "/calculator", component: Calculator },
];

export const router = createRouter({
  // Using createWebHashHistory since you were previously using window.location.hash
  history: createWebHashHistory(),
  routes,
});
