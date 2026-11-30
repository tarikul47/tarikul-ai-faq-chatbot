# AI FAQ Chatbot v0.3.1

## 0.3.1
- Stricter system prompt: fixed fallback sentence, greeting handling, refuses to list or dump the whole FAQ or take on roles. Prompt rules reduce but cannot fully prevent leaks: never put secrets in the FAQ text.

## What changed in 0.3.0
- New providers: Google Gemini, Ollama (local), Groq, OpenRouter, Custom OpenAI-compatible, plus the existing OpenAI and Anthropic.
- Separate API key per provider (or one `AFCD_API_KEY` constant in wp-config.php).
- "Send test message" button on the settings page shows the real provider error.
- Rate limit window no longer extends on every message.
- OpenAI requests use `max_completion_tokens` (compatible providers keep `max_tokens`). Unverified against every OpenAI model.
- Non-JSON error replies no longer show "Network error" in the chat.

## Free testing
1. Offline Mode on: no API, answers from FAQ text.
2. Gemini: key from Google AI Studio, provider "Google Gemini", model name from AI Studio.
3. Ollama: install Ollama, pull a small model, provider "Ollama", model = that model name.
Turn Offline Mode off, save, press "Send test message".

## Limitations
Single-turn answers (no chat history). Free tiers have rate limits and may use your data: do not send private data.
