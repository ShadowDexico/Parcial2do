import { createRouter, createWebHistory } from "vue-router"
import LoginView from "@/views/LoginView.vue"
import MillasView from "@/views/MillasView.vue"

const routes = [
  { path: "/", name: "LoginView", component: LoginView },
  { path: "/millas/:id", name: "MillasView", component: MillasView }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
