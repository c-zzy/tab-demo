<template>
  <div class="dashboard-page">
    <h1>数据分析看板</h1>
    <!-- 这里就是用上面创建的Tab组件 -->
    <TabDashboard :tabs="tabs" />
  </div>
</template>

<script setup>
// 引入Tab组件
import TabDashboard from '@/components/TabDashboard.vue';

// 定义要显示的3个Tab
const tabs = [
  { key: 'metrics', label: '核心指标' },
  { key: 'traffic', label: '流量分析' },
  { key: 'transaction', label: '交易分析' }
];
</script>

<style scoped lang="less">
/* 页面样式 */
.dashboard-page {
  padding: 20px;
}
h1 {
  color: #333;
  font-size: 24px;
  margin-bottom: 20px;
  text-align: center;
}
</style>