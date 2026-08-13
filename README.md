# AI Agents — GHW Agents Week

This repository contains implementations of AI Agents built with **Node.js/JavaScript** and the **OpenAI API**. These projects were developed during the **Global Hack Week (GHW): Agents** event hosted by Major League Hacking (MLH) in **August 2026**.

The repository showcases the progression of AI agents - from basic single-turn query tools to interactive CLI systems with conversation memory.

---

## 🚀 Projects Included

### 1. Simple AI Agent (`index.js`)
* **Overview:** A simple, single-prompt AI agent that takes an input query, sends it to OpenAI's completion/chat model, and returns a structured response.

### 2. Interactive AI Agent (`interactive-agent.js`)
* **Overview:** A command-line interface agent that allows continuous user interaction in real time via the terminal using Node's `readline` module.

### 3. Interactive AI Agent with Memory (`agent-with-memory.js`)
* **Overview:** An upgraded interactive agent that maintains conversation state throughout the session. By storing conversation history, the agent remembers past context and follows conversations seamlessly.

---

## 🛠️ Tech Stack & Prerequisites

* **Language:** JavaScript / Node.js
* **SDK:** OpenAI Node.js SDK (`openai`)
* **Environment Management:** `dotenv`
* **CLI Handling:** `readline`

---

## ⚙️ Setup & Installation

1. **Clone the Repository:**
   ```bash
   git clone [https://github.com/vincentiroleh/ghw-agents-day1.git](https://github.com/vincentiroleh/ghw-agents-day1.git)
   cd ghw-agents-day1

2. **Install Dependencies:**
    ```bash
    npm install

3. **Configure Environment Variables:**
    Create a .env file in the root directory and add your OpenAI API Key.

---

## 🏃 Running the Agents

* **Run the Simple Agent:**
  ```bash
  node simple-agent.js

* **Run the Interactive Agent:**
  ```bash
  node interactive-agent.js

* **Run the Interactive Agent with Memory:**
  ```bash
  node agent-with-memory.js
---

## 🎓 Key Learnings
- Architecting agentic workflows in Node.js.
- Managing API requests and system prompts effectively.
- Implementing message history to achieve short-term conversation memory.
- Building interactive terminal apps powered by LLMs.
