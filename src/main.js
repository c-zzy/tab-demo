// 从vue里导入创建App的函数
import { createApp } from 'vue';
// 导入根组件（App.vue）
import App from './App.vue';
// 引入路由
import router from './router';

//创建App实例，使用路由功能，然后挂载到index.html里的#app元素上
createApp(App)
  .use(router)     // 启用路由功能
  .mount('#app');  // 把App显示到页面上（#a