<template>
  <div class="layout">
    <header class="header">
      <div class="header-left">
        <div class="logo">🛡️</div>
        <span class="title">Agent Chat</span>
        <span class="badge">llm-guardrails</span>
      </div>
      <div class="header-right">
        <select v-model="provider" @change="onProviderChange">
          <option value="ollama">Ollama (local)</option>
          <option value="openai">OpenAI</option>
          <option value="anthropic">Anthropic</option>
        </select>
        <input v-model="model" type="text" placeholder="Model" />
        <button class="btn-icon" @click="clearMessages">Clear</button>
        <a href="/guardrails/" target="_blank" class="btn-icon">
          <svg width="13" height="13" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h6a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd"/>
          </svg>
          Policies
        </a>
      </div>
    </header>

    <ChatWindow :messages="messages" :loading="loading" />
    <ChatInput :loading="loading" @send="sendMessage" />
  </div>
</template>

<script setup>
import ChatWindow from "./components/ChatWindow.vue";
import ChatInput from "./components/ChatInput.vue";
import { useChat } from "./composables/useChat.js";

const { messages, loading, provider, model, sendMessage, clearMessages } = useChat();

const DEFAULT_MODELS = {
  ollama: "llama3.2",
  openai: "gpt-4o-mini",
  anthropic: "claude-sonnet-4-6",
};

function onProviderChange() {
  model.value = DEFAULT_MODELS[provider.value] ?? "";
}
</script>

<style scoped>
.layout {
  height: 100dvh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 12px 20px;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}

.header-left { display: flex; align-items: center; gap: 10px; }

.logo {
  width: 32px; height: 32px;
  background: linear-gradient(135deg, var(--primary), #a78bfa);
  border-radius: 9px;
  display: flex; align-items: center; justify-content: center;
  font-size: 16px;
}

.title { font-size: 15px; font-weight: 600; }

.badge {
  font-size: 11px;
  background: var(--primary-glow);
  color: var(--primary);
  border: 1px solid rgba(124,111,247,0.25);
  padding: 2px 9px; border-radius: 99px; font-weight: 500;
}

.header-right { display: flex; align-items: center; gap: 8px; }

select, input[type=text] {
  background: var(--surface2);
  border: 1px solid var(--border);
  color: var(--text);
  border-radius: 8px;
  padding: 6px 10px;
  font-size: 12px;
  outline: none;
  transition: border-color 0.15s;
  font-family: inherit;
}
input[type=text] { width: 160px; }
select:focus, input[type=text]:focus { border-color: var(--primary); }

.btn-icon {
  display: inline-flex; align-items: center; gap: 5px;
  background: none;
  border: 1px solid var(--border);
  color: var(--text-muted);
  border-radius: 8px;
  padding: 6px 11px;
  font-size: 12px;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.15s;
  font-family: inherit;
}
.btn-icon:hover { background: var(--surface2); color: var(--text); border-color: var(--primary); }
</style>
