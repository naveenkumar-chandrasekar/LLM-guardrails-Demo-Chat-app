<template>
  <div class="input-area">
    <div class="input-wrap" :class="{ focused }">
      <textarea
        ref="textareaRef"
        v-model="text"
        :disabled="loading"
        placeholder="Message the agent…"
        rows="1"
        @keydown.enter.exact.prevent="submit"
        @focus="focused = true"
        @blur="focused = false"
        @input="autoResize"
      />
      <button class="send-btn" :disabled="!text.trim() || loading" @click="submit">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="22" y1="2" x2="11" y2="13"/>
          <polygon points="22 2 15 22 11 13 2 9 22 2"/>
        </svg>
      </button>
    </div>
    <p class="hint">Enter to send · Shift+Enter for new line</p>
  </div>
</template>

<script setup>
import { ref } from "vue";

const props = defineProps({ loading: Boolean });
const emit = defineEmits(["send"]);

const text = ref("");
const focused = ref(false);
const textareaRef = ref(null);

function submit() {
  const val = text.value.trim();
  if (!val || props.loading) return;
  emit("send", val);
  text.value = "";
  if (textareaRef.value) {
    textareaRef.value.style.height = "auto";
  }
}

function autoResize() {
  const el = textareaRef.value;
  if (!el) return;
  el.style.height = "auto";
  el.style.height = Math.min(el.scrollHeight, 140) + "px";
}
</script>

<style scoped>
.input-area {
  padding: 14px 20px 16px;
  background: var(--surface);
  border-top: 1px solid var(--border);
  flex-shrink: 0;
}

.input-wrap {
  display: flex; gap: 10px; align-items: flex-end;
  background: var(--surface2);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 10px 12px;
  transition: border-color 0.15s;
}
.input-wrap.focused { border-color: var(--primary); }

textarea {
  flex: 1;
  background: none; border: none; outline: none;
  color: var(--text); font-size: 14px; line-height: 1.55;
  resize: none; max-height: 140px;
  font-family: inherit;
}
textarea::placeholder { color: var(--text-faint); }
textarea:disabled { opacity: 0.5; }

.send-btn {
  width: 34px; height: 34px;
  background: var(--primary); border: none; border-radius: 9px;
  color: #fff; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
  transition: background 0.15s, transform 0.1s;
}
.send-btn:hover:not(:disabled) { background: var(--primary-dark); }
.send-btn:active:not(:disabled) { transform: scale(0.93); }
.send-btn:disabled { opacity: 0.35; cursor: not-allowed; }

.hint { font-size: 11px; color: var(--text-faint); margin-top: 8px; text-align: center; }
</style>
