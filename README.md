 Yahiya AI

Yahiya AI is a simple chatbot built with React, Node.js, Express, and Ollama. It uses the Qwen 2.5 0.5B model to answer questions and generate basic code locally.

 Screenshots

![Chat interface](Screenshots/ai.png)

![Code generation](Screenshots/ai1.png)

 Tech Stack

React · Vite · Node.js · Express · Ollama · Qwen 2.5 0.5B

 Run Locally

```bash
# Backend
cd Backend
npm install
npm run dev

# Frontend (new terminal, from project root)
cd Frontend/Frontend
npm install
npm run dev
```

Create `Backend/.env` with `PORT=5000`, `OLLAMA_URL=http://127.0.0.1:11434`, and `OLLAMA_MODEL=qwen2.5:0.5b`. Install Ollama and run `ollama pull qwen2.5:0.5b` first.

 Note

This repository contains the source code. GitHub does not run the backend or local Ollama model.
