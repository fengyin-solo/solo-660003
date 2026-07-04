<template>
  <div class="mqtt-panel">
    <div class="connection-bar">
      <input v-model="brokerUrl" placeholder="broker URL (e.g., mqtt://localhost:1883)" />
      <input v-model="clientId" placeholder="Client ID" />
      <button @click="connect" :disabled="connected">连接</button>
      <button @click="disconnect" :disabled="!connected">断开</button>
    </div>
    <div class="main-content">
      <div class="sidebar">
        <h3>订阅主题</h3>
        <div class="topic-list">
          <div v-for="topic in subscriptions" :key="topic" class="topic-item" @click="selectTopic(topic)">
            {{ topic }}
          </div>
        </div>
        <div class="subscribe-box">
          <input v-model="newTopic" placeholder="输入主题 (e.g., sensor/#)" />
          <button @click="subscribe">订阅</button>
        </div>
      </div>
      <div class="message-area">
        <div class="messages" ref="msgList">
          <div v-for="(msg, i) in messages" :key="i" class="message">
            <span class="topic">[{{ msg.topic }}]</span>
            <span class="payload">{{ msg.payload }}</span>
            <span class="time">{{ msg.time }}</span>
          </div>
        </div>
        <div class="publish-box">
          <input v-model="pubTopic" placeholder="发布主题" />
          <input v-model="pubPayload" placeholder="消息内容" />
          <button @click="publish">发布</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick } from '"'"'vue'"'"'

const brokerUrl = ref('"'"'mqtt://broker.emqx.io:1883'"'"')
const clientId = ref('"'"'client-'"'"' + Date.now())
const connected = ref(false)
const subscriptions = ref<string[]>([])
const newTopic = ref('"'"'test/topic'"'"')
const messages = ref<{topic: string, payload: string, time: string}[]>([])
const pubTopic = ref('"'"'test/topic'"'"')
const pubPayload = ref('"'"'Hello MQTT'"'"')
const msgList = ref<HTMLElement>()

// Mock connection since browser cannot directly connect to MQTT
const connect = () => {
  connected.value = true
  subscriptions.value = ['"'"'sensor/temperature'"'"', '"'"'sensor/humidity'"'"']
  addMessage('"'"'system'"'"', '"'"'Connected to broker'"'"')
}

const disconnect = () => {
  connected.value = false
  subscriptions.value = []
  addMessage('"'"'system'"'"', '"'"'Disconnected'"'"')
}

const subscribe = () => {
  if (!subscriptions.value.includes(newTopic.value)) {
    subscriptions.value.push(newTopic.value)
    addMessage('"'"'system'"'"', `"'"'Subscribed to: ${newTopic.value}'"'"`)
  }
}

const selectTopic = (topic: string) => {
  pubTopic.value = topic
}

const publish = () => {
  if (connected.value) {
    addMessage(pubTopic.value, pubPayload.value)
  }
}

const addMessage = (topic: string, payload: string) => {
  messages.value.push({ topic, payload, time: new Date().toLocaleTimeString() })
  nextTick(() => {
    if (msgList.value) msgList.value.scrollTop = msgList.value.scrollHeight
  })
}

// Simulate incoming messages
setInterval(() => {
  if (connected.value) {
    addMessage('"'"'sensor/temperature'"'"', (20 + Math.random() * 10).toFixed(1) + '"'"'C'"'"')
  }
}, 3000)
</script>

<style scoped>
.mqtt-panel { background: white; border-radius: 8px; height: calc(100vh - 200px); display: flex; flex-direction: column; }
.connection-bar { display: flex; gap: 0.5rem; padding: 1rem; border-bottom: 1px solid #eee; }
.connection-bar input { flex: 1; padding: 0.5rem; border: 1px solid #d9d9d9; border-radius: 4px; }
.connection-bar button { padding: 0.5rem 1rem; background: #1890ff; color: white; border: none; border-radius: 4px; cursor: pointer; }
.connection-bar button:disabled { background: #ccc; }
.main-content { display: flex; flex: 1; overflow: hidden; }
.sidebar { width: 250px; border-right: 1px solid #eee; padding: 1rem; }
.sidebar h3 { margin-bottom: 1rem; font-size: 1rem; }
.topic-list { margin-bottom: 1rem; }
.topic-item { padding: 0.5rem; cursor: pointer; border-radius: 4px; margin-bottom: 0.25rem; }
.topic-item:hover { background: #f0f0f0; }
.subscribe-box { display: flex; flex-direction: column; gap: 0.5rem; }
.subscribe-box input { padding: 0.5rem; border: 1px solid #d9d9d9; border-radius: 4px; }
.subscribe-box button { padding: 0.5rem; background: #52c41a; color: white; border: none; border-radius: 4px; cursor: pointer; }
.message-area { flex: 1; display: flex; flex-direction: column; }
.messages { flex: 1; overflow-y: auto; padding: 1rem; background: #fafafa; }
.message { padding: 0.5rem; border-bottom: 1px solid #eee; font-family: monospace; font-size: 0.9rem; }
.message .topic { color: #1890ff; margin-right: 0.5rem; }
.message .payload { color: #333; }
.message .time { color: #999; float: right; font-size: 0.8rem; }
.publish-box { display: flex; gap: 0.5rem; padding: 1rem; border-top: 1px solid #eee; }
.publish-box input { flex: 1; padding: 0.5rem; border: 1px solid #d9d9d9; border-radius: 4px; }
.publish-box button { padding: 0.5rem 1rem; background: #faad14; color: white; border: none; border-radius: 4px; cursor: pointer; }
</style>
