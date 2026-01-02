# 🎤 Text2Speech

A small demo that uses the browser's built-in Web Speech APIs so you can do Text-to-Speech (TTS) and Speech-to-Text (STT) without signing up for any external service or using an API key.

## ✨ What this project is
- Simple web files that demonstrate converting text → speech and speech → text using only browser features.
- No external API key required — works entirely in the user's browser (subject to browser support).

## 🔧 How it works (no API key needed)
- Text-to-Speech: uses the `SpeechSynthesis` Web API (available in modern Chrome, Edge, Safari, Firefox with partial support). The browser converts text into spoken audio locally.
- Speech-to-Text: uses the `SpeechRecognition` (a.k.a. Web Speech Recognition) API — often available as `webkitSpeechRecognition` in Chromium-based browsers. This runs in the browser and does not require an API key, though it may depend on the browser vendor implementation and network.

## 🧩 Files in this folder
- `index.html` — demo UI to enter text and play or start/stop recognition.
- `index.js` — JavaScript logic that calls `SpeechSynthesis` and `SpeechRecognition`.


## 🧭 Browser support & notes
- `SpeechSynthesis` (TTS) is widely supported but voices and quality vary by platform.
- `SpeechRecognition` (STT) has spotty cross-browser support; Chrome / Edge have the best support (sometimes as `webkitSpeechRecognition`).
- No API keys are needed because all calls are to browser-native APIs. However, implementation details and privacy behavior depend on the browser vendor (some browser STT implementations may send audio to vendor servers for processing).

## ⚠️ Privacy
- Even though no API key is used, speech recognition implementations may send audio to remote servers for transcription (browser-dependent). Do not use the demo with sensitive audio unless you understand the browser's privacy policy.

## ✅ Summary
- This project demonstrates TTS and STT using only browser capabilities — quick to run, no sign-ups, and ideal for learning and prototypes.

Enjoy! 🎧🚀
