<template>
  <div class="app">
    <header>
      <h1>MQTT物联网网关管理</h1>
    </header>
    <main>
      <component :is="currentView" />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import MainPanel from './components/MainPanel.vue'

const currentView = computed(() => MainPanel)
</script>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
.app { min-height: 100vh; background: #f5f5f5; }
header { background: #1890ff; color: white; padding: 1rem 2rem; }
header h1 { font-size: 1.5rem; }
main { padding: 2rem; }
</style>
