import About from "@/components/About.vue";
import Contact from "@/components/Contact.vue";
import Home from "@/components/Home.vue";
import Skill from "@/components/Skill.vue";
import { createWebHistory, createRouter } from "vue-router";
const routes = [
  {path:'/', component: Home},  
  {path:'/about', component:About},
  {path:'/contact', component: Contact},
  {path:'/skills',component:Skill},
  {path:'/:pathMatch(.*)*', redirect:'/'}

];
const router = createRouter({
  history: createWebHistory(),
  routes,
});
export default router;