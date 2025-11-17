import { createRouter, createWebHistory } from 'vue-router';
// 引入上面创建的Dashboard页面
import DashboardView from '@/views/DashboardView.vue';

// 路由配置
const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: DashboardView
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;