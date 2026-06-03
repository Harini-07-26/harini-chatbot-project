# AI Customer Support Copilot

An AI-powered customer support assistant built to explore modern AI engineering concepts including:

* Large Language Models (LLMs)
* OpenRouter Integration
* Retrieval-Augmented Generation (RAG)
* Vector Databases (Milvus)
* Model Context Protocol (MCP)
* Tool Calling & AI Agents

The goal of this project is to simulate a real-world customer support system where an AI assistant can answer customer questions, retrieve company knowledge, check order statuses, manage complaints, and interact with external tools.

---

## Features

### Phase 1 - AI Chat Assistant

* Chat interface
* OpenRouter LLM integration
* Conversation history support

### Phase 2 - Customer Support Tools

* Customer lookup
* Order status lookup
* Complaint status lookup
* Tool calling architecture

### Phase 3 - Knowledge Base (RAG)

* Document ingestion
* Text chunking
* Embedding generation
* Semantic search

### Phase 4 - Milvus Integration

* Vector storage
* Similarity search
* Context retrieval

### Phase 5 - MCP Integration

* Order MCP Server
* Customer MCP Server
* Complaint MCP Server
* Dynamic tool discovery

### Phase 6 - AI Agent Workflows

* Multi-step reasoning
* Automated complaint creation
* Customer support orchestration

---

## Tech Stack

### Frontend

* React
* TypeScript
* Vite
* Tailwind CSS
* React Query

### Backend

* Node.js
* Express
* TypeScript

### AI & Data

* OpenRouter
* Milvus
* Embedding Models
* MCP

---

## Project Structure

project-root/

├── client/

│ ├── src/

│ ├── components/

│ ├── pages/

│ └── services/

│

├── server/

│ ├── src/

│ │ ├── routes/

│ │ ├── controllers/

│ │ ├── services/

│ │ ├── repositories/

│ │ ├── types/

│ │ └── utils/

│

├── docs/

├── README.md

└── package.json

---

## Architecture

Customer

↓

React Frontend

↓

Node.js Backend

↓

OpenRouter LLM

↓

Can Access:

* Customer Service
* Order Service
* Complaint Service
* Knowledge Base (Milvus)
* MCP Tools

---

## Getting Started

### Clone Repository

```bash
git clone <repository-url>
cd ai-customer-support-copilot
```

### Install Dependencies

```bash
cd client
npm install

cd ../server
npm install
```

### Environment Variables

Create `.env` inside `server`.

```env
OPENROUTER_API_KEY=your_api_key_here
```

### Run Frontend

```bash
cd client
npm run dev
```

### Run Backend

```bash
cd server
npm run dev
```

---

## Learning Objectives

This project is designed to help understand:

* How LLMs work
* Prompt Engineering
* Function Calling
* Tool Calling
* Embeddings
* Vector Databases
* RAG Pipelines
* MCP Architecture
* AI Agent Systems

---

## Future Enhancements

* Authentication & Authorization
* Conversation Persistence
* Feedback Loop
* Analytics Dashboard
* Voice Support
* Multi-Agent Collaboration
* Enterprise Knowledge Base
* CRM Integration

---

## License

MIT License
