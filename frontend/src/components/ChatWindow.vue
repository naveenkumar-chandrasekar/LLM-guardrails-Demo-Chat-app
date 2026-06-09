<template>
  <div class="chat-window" ref="containerRef">
    <div v-if="!messages.length" class="empty">
      <div class="empty-icon">💬</div>
      <p>Send a message to start chatting</p>
    </div>

    <template v-else>
      <ChatMessage v-for="(msg, i) in messages" :key="i" :msg="msg" />
      <div v-if="loading" class="msg-row assistant">
        <div class="avatar">🤖</div>
        <div class="thinking">
          <span class="dot" /><span class="dot" /><span class="dot" />
          <span>Thinking…</span>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from "vue";
import ChatMessage from "./ChatMessage.vue";

const props = defineProps({ messages: Array, loading: Boolean });
const containerRef = ref(null);

watch(
  () => [props.messages.length, props.loading],
  () => nextTick(() => {
    if (containerRef.value) {
      containerRef.value.scrollTo({ top: containerRef.value.scrollHeight, behavior: "smooth" });
    }
  })
);
</script>

<style scoped>
.chat-window {
  flex: 1;
  overflow-y: auto;
  padding: 28px 20px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.empty {
  flex: 1;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  gap: 12px;
  color: var(--text-faint);
}
.empty-icon { font-size: 36px; }
.empty p { font-size: 14px; }

.msg-row {
  display: flex; gap: 12px;
  max-width: 780px; width: 100%;
}
.msg-row.assistant { align-self: flex-start; }
.avatar {
  width: 32px; height: 32px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--primary), #a78bfa);
  display: flex; align-items: center; justify-content: center;
  font-size: 14px; flex-shrink: 0;
}
.thinking {
  display: flex; align-items: center; gap: 8px;
  padding: 12px 16px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px; border-bottom-left-radius: 4px;
  color: var(--text-muted); font-size: 13px;
}
.dot {
  display: inline-block;
  width: 5px; height: 5px; border-radius: 50%;
  background: var(--primary);
  animation: pulse 1.2s infinite;
}
.dot:nth-child(2) { animation-delay: 0.2s; }
.dot:nth-child(3) { animation-delay: 0.4s; }
@keyframes pulse {
  0%, 80%, 100% { opacity: 0.3; transform: scale(0.8); }
  40% { opacity: 1; transform: scale(1); }
}
</style>
