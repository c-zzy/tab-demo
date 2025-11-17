<template>
  <div class="tab-dashboard">
    <!-- Tab切换按钮（顶部的核心指标、流量分析这些） -->
    <div class="tab-nav">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        @click="switchTab(tab.key)"
        :class="{ 'tab-active': currentTabKey === tab.key }"
        class="tab-item"
      >
        {{ tab.label }}
      </button>
    </div>
    <!-- 下面显示内容的区域 -->
    <div class="tab-content">
      <div v-if="isLoading" class="loading-state">加载中...</div>
      <div v-else>{{ currentContent }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted,defineProps } from 'vue';

// 接收父组件传过来的tabs数据
const props = defineProps({
  tabs: {
    type: Array,
    required: true,
    validator: (value) => {    // 验证数组里的每个元素是否符合要求
      return value.every(item => item.key && item.label);  //要求每个元素同时包含key与label
    }
  }
});

// 记录当前选中的Tab、显示的内容、是否在加载、哪些Tab已经加载过
const currentTabKey = ref('');
const currentContent = ref('');  
const isLoading = ref(false);    //记录是否已加载
const loadedTabs = ref(new Set());    // 记录已加载过的Tab的key（用Set方便判断是否存在）

// 点击Tab按钮切换的函数
const switchTab = (key) => {
  if (currentTabKey.value === key) return;
  currentTabKey.value = key;   // 否则，把当前选中的Tab的key改成点击的key
};

// 模拟从服务器加载数据的函数（实际项目中这里会调用真正的API）
const loadTabContent = (key) => {
  // 从tabs数组里找到当前key对应的Tab
  const targetTab = props.tabs.find(tab => tab.key === key);
  if (!targetTab) return;

  isLoading.value = true;  // 先开启加载状态
  setTimeout(() => {
    currentContent.value = `这是${targetTab.label}的内容`;    
    loadedTabs.value.add(key);   // 记录这个Tab的key（表已经加载过了）
    isLoading.value = false;   // 关闭加载状态
  }, 1000);
};

// 监听Tab切换（若选中的Tab变了，就执行下面的代码）
watch(currentTabKey, (newKey) => {
  if (!newKey) return;  
  // 检查这个Tab是否已经加载过（也就是loadedTabs里有没有这个key）
  if (!loadedTabs.value.has(newKey)) {  
    loadTabContent(newKey);
  } else {
    const targetTab = props.tabs.find(tab => tab.key === newKey);
    currentContent.value = `这是${targetTab.label}的内容`;
  }
});

onMounted(() => {
  if (props.tabs.length > 0) {
    currentTabKey.value = props.tabs[0].key;
  }
});
</script>



<style scoped lang="less">
.tab-dashboard {
  width: 50%;
  margin: 20px auto;
  border: 1px solid #e0e0e0;
  border-radius: 15px;
  overflow: hidden;
}
.tab-nav {
  display: flex;
  background-color: #f5f5f5;
  border-bottom: 1px solid #e0e0e0;
}
.tab-item {
  padding: 12px 20px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 15px;
  color: #1e1616;
  transition: all 0.2s ease;
  flex: 1;
  text-align: center;
}
.tab-item:hover {
  color: #2c3e50;
  background-color: pink;
}
.tab-active {
  color: #3498db;
  background-color: #fff;
  border-bottom: 2px solid #3498db;
}
.tab-content {
  padding: 30px;
  height: 200px;
  margin-top: 30px;
  text-align: center;
}
.loading-state {
  color: #666;
  padding: 40px 0;
  font-size: 16px;
}
</style>