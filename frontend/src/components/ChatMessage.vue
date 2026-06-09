<template>
  <div class="msg-row" :class="msg.role">
    <div class="avatar">
      <span v-if="msg.role === 'user'">U</span>
      <span v-else-if="msg.role === 'blocked'">🛡️</span>
      <span v-else-if="msg.role === 'error'">⚠</span>
      <span v-else>🤖</span>
    </div>

    <div class="msg-body">
      <div v-if="msg.role === 'blocked'" class="bubble blocked">
        🚫 Blocked: {{ blockReason }}
      </div>
      <div v-else-if="msg.role === 'error'" class="bubble error">
        {{ msg.content }}
      </div>
      <div v-else class="bubble">{{ msg.content }}</div>

      <div v-if="allViolations.length" class="badges">
        <span
          v-for="v in allViolations"
          :key="v.rule + v.severity"
          class="badge"
          :class="v.severity"
          :title="v.message || v.rule"
        >
          {{ v.severity === 'block' ? '🚫' : '⚠️' }} {{ v.rule }}
        </span>
      </div>

      <div v-if="msg.latencyMs != null" class="meta">
        {{ msg.latencyMs }}ms · {{ msg.provider }} / {{ msg.model }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({ msg: Object });

const blockReason = computed(() =>
  (props.msg.violations || []).map((v) => v.message || v.rule).join(" · ") || "Policy violation"
);

const allViolations = computed(() => [
  ...(props.msg.inputViolations || []),
  ...(props.msg.outputViolations || []),
  ...(props.msg.violations || []),
]);
</script>

<style scoped>
.msg-row {
  display: flex;
  gap: 12px;
  max-width: 780px;
  width: 100%;
}
.msg-row.user { align-self: flex-end; flex-direction: row-reverse; }
.msg-row.assistant, .msg-row.blocked, .msg-row.error { align-self: flex-start; }

.avatar {
  width: 32px; height: 32px;
  border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  font-size: 14px; flex-shrink: 0;
  background: var(--surface2);
  border: 1px solid var(--border);
}
.msg-row.user .avatar { background: linear-gradient(135deg, #6366f1, #8b5cf6); border: none; color: #fff; }
.msg-row.assistant .avatar { background: linear-gradient(135deg, var(--primary), #a78bfa); border: none; }

.msg-body { display: flex; flex-direction: column; gap: 6px; min-width: 0; }

.bubble {
  padding: 12px 16px;
  border-radius: 14px;
  font-size: 14px;
  line-height: 1.65;
  white-space: pre-wrap;
  word-break: break-word;
}
.msg-row.user .bubble {
  background: var(--primary);
  color: #fff;
  border-bottom-right-radius: 4px;
}
.msg-row.assistant .bubble {
  background: var(--surface);
  border: 1px solid var(--border);
  border-bottom-left-radius: 4px;
}
.bubble.blocked {
  background: rgba(248,113,113,0.08);
  border: 1px solid rgba(248,113,113,0.2);
  color: var(--danger);
  border-radius: 12px;
}
.bubble.error {
  background: rgba(251,191,36,0.06);
  border: 1px solid rgba(251,191,36,0.2);
  color: var(--warn);
  border-radius: 12px;
  font-size: 13px;
}

.badges { display: flex; flex-wrap: wrap; gap: 5px; }
.badge {
  display: inline-flex; align-items: center; gap: 4px;
  font-size: 11px; font-weight: 500;
  padding: 3px 9px; border-radius: 99px;
  cursor: default;
}
.badge.block { background: rgba(248,113,113,0.1); color: var(--danger); border: 1px solid rgba(248,113,113,0.2); }
.badge.warn  { background: rgba(251,191,36,0.1);  color: var(--warn);   border: 1px solid rgba(251,191,36,0.2); }

.meta { font-size: 11px; color: var(--text-faint); padding: 0 4px; font-family: var(--mono); }
</style>
