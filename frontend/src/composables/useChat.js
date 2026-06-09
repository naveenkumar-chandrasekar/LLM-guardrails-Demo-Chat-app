import { ref } from "vue";

export function useChat() {
  const messages = ref([]);
  const loading = ref(false);
  const provider = ref("ollama");
  const model = ref("llama3.2");

  async function sendMessage(text) {
    if (!text.trim() || loading.value) return;

    const userMsg = { role: "user", content: text };
    messages.value.push(userMsg);
    loading.value = true;

    try {
      const history = messages.value
        .filter((m) => m.role === "user" || m.role === "assistant")
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history,
          provider: provider.value,
          model: model.value,
        }),
      });

      const data = await res.json();

      if (data.blocked) {
        messages.value.push({
          role: "blocked",
          violations: data.inputViolations || [],
        });
        return;
      }

      if (!res.ok) {
        messages.value.pop();
        messages.value.push({ role: "error", content: data.error || "Request failed" });
        return;
      }

      messages.value.push({
        role: "assistant",
        content: data.content,
        inputViolations: data.inputViolations || [],
        outputViolations: data.outputViolations || [],
        latencyMs: data.latencyMs,
        provider: data.provider,
        model: data.model,
      });
    } catch (err) {
      messages.value.pop();
      messages.value.push({ role: "error", content: "Could not reach the server." });
    } finally {
      loading.value = false;
    }
  }

  function clearMessages() {
    messages.value = [];
  }

  return { messages, loading, provider, model, sendMessage, clearMessages };
}
