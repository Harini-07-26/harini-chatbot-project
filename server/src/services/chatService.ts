import { Message } from '../types/chat';

export class ChatService {
  /**
   * Generates a response simulating an AI customer support bot for learning modern AI engineering.
   */
  public static async generateResponse(message: string, _history: Message[] = []): Promise<Message> {
    // Simulate a brief delay to mimic network latency & LLM computation
    await new Promise((resolve) => setTimeout(resolve, 800));

    const lowerInput = message.toLowerCase();
    let content = '';

    if (lowerInput.includes('rag') || lowerInput.includes('retrieval-augmented')) {
      content = `### What is Retrieval-Augmented Generation (RAG)?
RAG is a pattern where we enhance an LLM's responses by retrieving relevant data from an external source (like a Vector Database) and appending it to the user's prompt.

**Core Steps of RAG:**
1. **Ingestion**: Split documents into chunks, generate embeddings using an embedding model, and store them in a vector DB (e.g., Milvus, Pinecone).
2. **Retrieval**: When a user asks a query, embed the query and perform a similarity search to fetch the top-$K$ most relevant chunks.
3. **Generation**: Combine the retrieved chunks and user query into a system prompt, then send it to the LLM to generate the final response.

Would you like to learn how to write a simple node-based RAG pipeline, or focus on vector databases?`;
    } else if (lowerInput.includes('agent') || lowerInput.includes('copilot') || lowerInput.includes('mcp')) {
      content = `### AI Agents & Model Context Protocol (MCP)
An **AI Agent** is an LLM running in a loop that can reason, plan, and execute actions by calling tools.

**Model Context Protocol (MCP)** is an open standard designed by Anthropic that allows clients (like Cursor or your custom agent) to securely connect to data sources and developer tools via standardized APIs.

**Key Agent Architectures:**
* **ReAct (Reason + Act)**: The agent reasons about a step, selects a tool, executes it, observes the result, and loops until the goal is achieved.
* **Plan-and-Solve**: The agent generates an overall plan first, then executes the steps sequentially.

Would you like to talk about writing a simple Agent execution loop in Node.js?`;
    } else if (lowerInput.includes('prompt') || lowerInput.includes('system prompt')) {
      content = `### Prompt Engineering Best Practices
For building AI engineering assistants, structuring prompt templates is key.

**Good Prompt Structure:**
1. **Role & Context**: e.g., "You are an expert AI engineering tutor..."
2. **Task Guidelines**: Clear, concise rules about what the AI should and shouldn't do.
3. **Few-Shot Examples**: Providing input-output pairs to guide format and tone.
4. **Input Data**: The actual user question or code snippet wrapped in XML or markdown fences.

Would you like an example of a system prompt template designed for code generation?`;
    } else if (lowerInput.includes('hello') || lowerInput.includes('hi') || lowerInput.includes('hey')) {
      content = `### Welcome to the AI Engineering Copilot! 👋
I'm here to help you learn modern AI engineering. We can discuss:
* **Retrieval-Augmented Generation (RAG)** and Vector Databases.
* **AI Agents** and the **Model Context Protocol (MCP)**.
* **Prompt Engineering** and building production-grade LLM applications.

What AI concept are you currently exploring?`;
    } else {
      content = `### Learning Modern AI Engineering
That's a great question! In AI engineering, we build applications that leverage Foundation Models (LLMs) to solve real-world problems.

To guide you best, could you tell me which area you're focusing on?
1. **RAG** (Retrieval-Augmented Generation) & Vector DBs
2. **Agentic Workflows** & Tools (MCP)
3. **Evaluation & Prompting**

Or, if you have a specific question about a framework (like LangChain, LlamaIndex, or raw SDKs), feel free to ask!`;
    }

    return {
      id: Math.random().toString(36).substring(2, 9),
      role: 'assistant',
      content,
      createdAt: new Date().toISOString()
    };
  }
}
