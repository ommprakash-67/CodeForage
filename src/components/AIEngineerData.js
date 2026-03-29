/* ══════════════════════════════════════════════════════════════
   AI ENGINEER ROADMAP DATA
   ══════════════════════════════════════════════════════════════ */
export const AI_ENGINEER_ROADMAP = {
  id: 'aiengineer',
  title: 'AI Engineer',
  subtitle: 'Build production AI apps with LLMs, RAG, Agents — no PhD required',
  icon: 'Brain',
  color: '#8b5cf6',
  colorBg: 'rgba(139,92,246,0.08)',
  colorBorder: 'rgba(139,92,246,0.3)',
  stages: [
    {
      stage: '🧠 Stage 1: LLM Fundamentals',
      emoji: '🧠',
      items: [
        {
          title: 'What is an AI Engineer? (vs ML Engineer, Data Scientist)',
          time: '1 hour',
          difficulty: 'Beginner',
          desc: `AI Engineering is the hottest job in tech right now — and it has NOTHING to do with PhDs or math degrees. Here's the breakdown:

**📊 The 3 AI roles — who does what:**

| Role | What they build | Skills needed |
|---|---|---|
| **ML Engineer** | Trains custom models from scratch | Math, Python, PyTorch, GPU clusters |
| **Data Scientist** | Analyzes data, builds predictive models | Statistics, Pandas, ML, SQL |
| **AI Engineer** | Builds APPS using existing AI models | APIs, Python, Prompt engineering, System design |

**🚀 AI Engineer is for you if:**
- You want to build real products (chatbots, search engines, coding assistants, agents)
- You want to use ChatGPT/Claude APIs to build something useful
- You don't want to spend years on math before shipping something

**💰 Salary reality (2025):**
AI Engineer roles at startups: ₹15–40 LPA
At Big Tech (Google, Microsoft, Anthropic): ₹50–1.5 Cr+ per year

**🛣️ The AI Engineer skill stack:**
Python basics → API calls → Prompt engineering → RAG → Agents → Deployment

You can be job-ready in 6 months with focused effort.`,
          links: [
            { label: '📰 Latent Space: The Rise of the AI Engineer (Must Read)', url: 'https://www.latent.space/p/ai-engineer' },
            { label: '🗺️ roadmap.sh — AI Engineer Complete Roadmap', url: 'https://roadmap.sh/ai-engineer' },
            { label: '▶ What is an AI Engineer? Full Explanation (YouTube)', url: 'https://www.youtube.com/watch?v=QL7JSvKqaVA' },
          ]
        },
        {
          title: 'How LLMs Work — Transformers Without the PhD',
          time: '2 hours',
          difficulty: 'Beginner',
          desc: `You don't need to build a transformer from scratch. But understanding HOW it works makes you dramatically better at using it. Here's the intuition:

**📚 Step 1: Tokenization**
Before an LLM reads text, it breaks it into "tokens" — chunks of ~4 characters. "Hello world" → ["Hello", " world"]. Claude 3.5 can handle 200,000 tokens at once (about 150,000 words — an entire book!).

**🎯 Step 2: Attention — How the Model "Focusses"**
When the model reads "The cat sat on the mat, and it was happy", it needs to know "it" refers to "the cat", not "the mat". The attention mechanism is how the model figures out which words should influence each other.

**🔄 Step 3: Prediction Loop**
LLMs generate text ONE TOKEN AT A TIME. At each step, the model looks at all previous tokens and predicts: "What's the most likely NEXT token?" This is why they sometimes ramble — they're optimizing for "the most likely next word", not "the most accurate answer".

**🌡️ Temperature — The Creativity Dial**
- Temperature 0 = Deterministic, always picks highest-probability token. Best for code, math, factual answers.
- Temperature 1 = Creative, sometimes picks surprising tokens. Best for brainstorming, creative writing.
- Temperature > 1 = Chaotic (usually don't do this)

**💡 Why does this matter?** Knowing these internals helps you:
- Understand WHY Claude gives wrong answers (hallucination = confident wrong prediction)
- Know when to use temperature 0 vs higher
- Understand context windows and their limits`,
          links: [
            { label: '▶ 3Blue1Brown: Attention in Transformers (Watch This First)', url: 'https://www.youtube.com/watch?v=eMlx5fFNoYc' },
            { label: '📖 The Illustrated Transformer — Jay Alammar', url: 'https://jalammar.github.io/illustrated-transformer/' },
            { label: '▶ How ChatGPT Works — Simple Explanation (YouTube)', url: 'https://www.youtube.com/watch?v=flXrLGPY3SU' },
            { label: '🎓 DeepLearning.AI: How LLMs Work (Free Short Course)', url: 'https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/' },
          ]
        },
        {
          title: 'Your First AI API Call — OpenAI & Anthropic',
          time: '2 hours',
          difficulty: 'Beginner',
          desc: `The fastest way to understand AI Engineering is to make an API call RIGHT NOW. Let's do it:

**🔑 Setup (5 minutes):**
1. Go to platform.openai.com → Sign up → Get API key (free credits)
OR go to console.anthropic.com → Sign up → Get API key (free credits)

**📞 Your first API call (Python):**
\`\`\`python
from anthropic import Anthropic

client = Anthropic()  # reads ANTHROPIC_API_KEY from env

response = client.messages.create(
    model="claude-opus-4-5",      # which model to use
    max_tokens=1024,               # max response length
    system="You are a helpful coding tutor.", # Claude's personality
    messages=[
        {"role": "user", "content": "Explain recursion like I'm 10 years old."}
    ]
)

print(response.content[0].text)
\`\`\`

**⚙️ Key parameters you must understand:**
- \`model\` — which AI to use (cheaper ≠ always worse)
- \`max_tokens\` — limit response length (controls cost)
- \`temperature\` — 0 for precise, 1 for creative
- \`system\` — defines Claude's behavior and persona
- \`messages\` — the conversation history as array

**💰 Understanding costs:**
- Claude 3 Haiku: ~$0.25 per million input tokens (cheapest, fastest)
- Claude 3.5 Sonnet: ~$3 per million (best balance)
- Claude 3.5 Opus: ~$15 per million (most capable)

**🎯 First project:** Build a simple CLI chatbot that remembers conversation history. Append each user message and AI response to the \`messages\` array.`,
          links: [
            { label: '📖 Anthropic API Quickstart', url: 'https://docs.anthropic.com/en/api/getting-started' },
            { label: '📖 OpenAI API Quickstart', url: 'https://platform.openai.com/docs/quickstart' },
            { label: '🔑 Get Anthropic API Key (Free Credits)', url: 'https://console.anthropic.com' },
            { label: '🎓 DeepLearning.AI: API-based LLM calls (Free Course)', url: 'https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/' },
          ]
        },
        {
          title: 'Tokens, Context Windows & Managing Costs',
          time: '1 hour',
          difficulty: 'Beginner',
          desc: `Understanding tokens is how you go from "the API is too expensive" to "why is my bill so low?" — it's all about efficient usage.

**🔤 What is a token?**
Roughly 1 token = 4 characters = ¾ of a word.
- "Hello, how are you?" = 5 tokens
- A full novel = ~100,000 tokens
- One page of text ≈ 500–600 tokens

**📏 Context Windows (as of 2025):**
| Model | Context Window | Good for |
|---|---|---|
| Claude 3.5 Sonnet | 200K tokens | Entire codebases |
| GPT-4o | 128K tokens | Large documents |
| Gemini 1.5 Pro | 1M tokens | Entire books |
| Llama 3.1 (local) | 128K tokens | Private data |

**💡 Why context window matters:**
If a user has a 3-hour conversation, you might hit the context limit. Solution: summarize older messages and include the summary instead of the full history.

**💸 Cost control tricks:**
1. Use \`max_tokens\` to cap response length
2. Cache common prompts (Anthropic has prompt caching — 90% cost reduction for repeated context)
3. Use cheaper models for simple tasks (Haiku for classification, Sonnet for complex reasoning)
4. Count tokens before sending: \`pip install tiktoken\`

**🔧 Useful tool — Check your token count:**
\`\`\`python
import anthropic
client = anthropic.Anthropic()
# Count tokens without sending the message
response = client.messages.count_tokens(
    model="claude-opus-4-5",
    messages=[{"role": "user", "content": "Your prompt here"}]
)
print(f"Token count: {response.input_tokens}")
\`\`\``,
          links: [
            { label: '🔢 OpenAI Tokenizer (Visualize tokens)', url: 'https://platform.openai.com/tokenizer' },
            { label: '📖 Anthropic Token Counting Guide', url: 'https://docs.anthropic.com/en/docs/build-with-claude/token-counting' },
            { label: '💰 Anthropic Pricing Page', url: 'https://www.anthropic.com/pricing' },
          ]
        },
      ]
    },
    {
      stage: '✍️ Stage 2: Prompt Engineering',
      emoji: '✍️',
      items: [
        {
          title: 'The 4 Core Prompting Techniques',
          time: '3 hours',
          difficulty: 'Beginner',
          desc: `Prompt engineering is the art of talking to AI effectively. Master these 4 techniques and you'll get dramatically better results from any LLM.

**1️⃣ Zero-Shot Prompting** — Just ask
No examples needed. Works for clear, simple tasks.
\`\`\`
"Translate this Python function to JavaScript: [code]"
\`\`\`

**2️⃣ Few-Shot Prompting** — Give examples first
When zero-shot gives inconsistent results, show the model what you want:
\`\`\`
Classify these reviews as positive or negative:

Review: "Product broke in 2 days" → Negative
Review: "Absolutely love it, works perfectly!" → Positive
Review: "It's okay, nothing special" → ?
\`\`\`

**3️⃣ Chain-of-Thought (CoT)** — Make it think step by step
Magic words: "Let's think step by step" or "Think through this carefully before answering"
\`\`\`
Q: A store has 30 apples. They sell 8, receive 15 more,
then sell half of what's remaining. How many are left?

A: Let's think step by step:
- Start: 30
- After selling 8: 30 - 8 = 22
- After receiving 15: 22 + 15 = 37
- After selling half: 37 / 2 = 18.5 → 18 apples remain
\`\`\`
CoT dramatically improves performance on math, logic, and multi-step reasoning tasks.

**4️⃣ Role Prompting** — Give the AI an identity
\`\`\`
You are a senior software engineer at Google with 15 years of experience.
Review this code and point out any issues you'd flag in a code review:
[code]
\`\`\`
The AI calibrates its response to the expertise level you define.

**🏆 Advanced: XML Tags**
Claude works best when you use XML tags to separate content:
\`\`\`
<context>We're building a React e-commerce app</context>
<task>Create a product card component</task>
<requirements>Must have: image, title, price, add-to-cart button</requirements>
<output_format>Return only the JSX code, no explanation</output_format>
\`\`\``,
          links: [
            { label: '🎓 DeepLearning.AI: Prompt Engineering (Free, 1 hour)', url: 'https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/' },
            { label: '📚 PromptingGuide.ai — Complete Free Reference', url: 'https://www.promptingguide.ai/' },
            { label: '📖 Anthropic\'s Official Prompt Library', url: 'https://docs.anthropic.com/en/prompt-library/library' },
            { label: '📖 Anthropic Prompt Engineering Guide', url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview' },
          ]
        },
        {
          title: 'System Prompts & Structured Output (JSON)',
          time: '2 hours',
          difficulty: 'Beginner',
          desc: `System prompts define WHO the AI is. Structured output defines HOW it responds. Together, they're the foundation of every production AI application.

**📋 Writing Great System Prompts:**
A system prompt has 5 parts:
1. **Identity** — What role the AI plays
2. **Context** — Background information
3. **Constraints** — What it should/shouldn't do
4. **Output format** — How to structure responses
5. **Examples** — Optional, shows the desired style

\`\`\`
You are CodeReviewer, an expert Python code reviewer for junior developers.

Context: You are reviewing code submitted by beginners learning programming.

Rules:
- Be encouraging and kind — never harsh or discouraging
- Point out issues with clear explanations WHY, not just what
- Provide corrected code examples for each issue
- Prioritize readability over cleverness

Output format:
Always respond in this structure:
✅ What's good:
⚠️ Issues found:
💡 Improved version:
\`\`\`

**📊 Structured Output (JSON Mode):**
When your app needs to parse AI responses reliably, use JSON:
\`\`\`python
response = client.messages.create(
    model="claude-opus-4-5",
    system="Always respond in valid JSON format as specified by the user.",
    messages=[{
        "role": "user",
        "content": """Extract this from the text and return as JSON:
        {"name": string, "email": string, "issue": string}
        
        Text: Hi I'm Rahul Sharma, rahul@email.com,
        my payment failed three times today."""
    }]
)
# Response: {"name": "Rahul Sharma", "email": "rahul@email.com", 
#            "issue": "payment failed three times"}
\`\`\`

This is how you build reliable AI pipelines that your code can actually work with.`,
          links: [
            { label: '📖 Anthropic: System Prompt Guide', url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/system-prompts' },
            { label: '📖 OpenAI Structured Outputs', url: 'https://platform.openai.com/docs/guides/structured-outputs' },
            { label: '🎓 Prompt Engineering Course — Coursera (Audit Free)', url: 'https://www.coursera.org/learn/prompt-engineering' },
          ]
        },
      ]
    },
    {
      stage: '🔍 Stage 3: Embeddings & Vector Search',
      emoji: '🔍',
      items: [
        {
          title: 'What are Embeddings? (The Secret Behind Semantic Search)',
          time: '2 hours',
          difficulty: 'Beginner',
          desc: `Embeddings are how AI gives text a location in mathematical space, so that similar texts are "close" to each other — even if they use different words.

**🗺️ The Map Analogy:**
Imagine plotting cities on a map. Mumbai and Pune are close. London and New York are far. Embeddings do the same thing for text — "sick" and "ill" are close; "sick" and "rocket" are far.

**📐 What an embedding looks like:**
"The cat sat on the mat" → [0.23, -0.84, 0.15, 0.67, ... ] (1536 numbers)
"A feline rested on the rug" → [0.21, -0.79, 0.18, 0.65, ... ] (very similar!)
"Quantum physics equations" → [-0.91, 0.43, -0.22, ... ] (very different!)

**🎯 What you can BUILD with embeddings:**

🔎 **Semantic Search** — Users search your docs with natural language:
"How do I reset my password?" finds "Account recovery process: step 1..."
Even though the words don't match!

📚 **RAG systems** — Let Claude answer questions about YOUR documents

🏷️ **Classification** — Group docs by topic without labeling training data

🛍️ **Recommendations** — "Products similar to what you viewed"

**💻 Code: Create and compare embeddings:**
\`\`\`python
from anthropic import Anthropic
import numpy as np

client = Anthropic()

# OpenAI embeddings are most commonly used
from openai import OpenAI
oai = OpenAI()

def embed(text):
    return oai.embeddings.create(
        input=text, model="text-embedding-3-small"
    ).data[0].embedding

def similarity(a, b):
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

e1 = embed("I love programming in Python")
e2 = embed("Python coding is my favorite hobby")
e3 = embed("The stock market crashed today")

print(similarity(e1, e2))  # ~0.95 (very similar!)
print(similarity(e1, e3))  # ~0.15 (very different)
\`\`\``,
          links: [
            { label: '▶ Embeddings Explained Visually (YouTube)', url: 'https://www.youtube.com/watch?v=ySus5ZS0b94' },
            { label: '📖 OpenAI Embeddings Guide', url: 'https://platform.openai.com/docs/guides/embeddings' },
            { label: '🎓 DeepLearning.AI: Embeddings Short Course (Free)', url: 'https://www.deeplearning.ai/short-courses/building-systems-with-chatgpt/' },
          ]
        },
        {
          title: 'Vector Databases — Where Embeddings Live',
          time: '2 hours',
          difficulty: 'Beginner',
          desc: `You've created embeddings. Now where do you store them so you can search millions of them in milliseconds? That's what vector databases do.

**🗄️ How vector DBs work:**
1. You have 50,000 documents about your product
2. Convert all of them to embeddings and store in vector DB
3. User asks: "How do I cancel my subscription?"
4. Convert question to embedding → find the 5 most similar document embeddings → return those documents to Claude as context

**📊 Popular Vector Databases:**
| Tool | Best for | Free tier |
|---|---|---|
| **ChromaDB** | Local development, getting started | Yes (runs locally) |
| **Pinecone** | Managed cloud, production apps | Yes (1 free index) |
| **Qdrant** | High-performance production | Yes (open source) |
| **Weaviate** | Complex queries + filtering | Yes (open source) |

**💻 ChromaDB in 10 lines:**
\`\`\`python
import chromadb

client = chromadb.Client()
collection = client.create_collection("my-docs")

# Store documents
collection.add(
    documents=["Return policy is 30 days", "Delivery takes 3-5 days"],
    ids=["doc1", "doc2"]
)

# Search
results = collection.query(
    query_texts=["can I return this?"],
    n_results=1
)
print(results['documents'])  # ["Return policy is 30 days"]
\`\`\`

🎯 **Project idea:** Load 20 Wikipedia articles into ChromaDB. Build a Q&A chatbot that only answers from those articles. This is a complete RAG system in under 50 lines.`,
          links: [
            { label: '📖 ChromaDB Getting Started (Easiest)', url: 'https://docs.trychroma.com/getting-started' },
            { label: '📖 Pinecone Quickstart', url: 'https://docs.pinecone.io/guides/get-started/quickstart' },
            { label: '📖 Qdrant Docs', url: 'https://qdrant.tech/documentation/' },
            { label: '▶ Vector Databases Explained (YouTube)', url: 'https://www.youtube.com/watch?v=klTvEwg3oJ4' },
          ]
        },
      ]
    },
    {
      stage: '📄 Stage 4: RAG — Retrieval Augmented Generation',
      emoji: '📄',
      items: [
        {
          title: 'What is RAG and Why Every AI App Needs It',
          time: '2 hours',
          difficulty: 'Beginner',
          desc: `RAG solves the #1 limitation of LLMs: they don't know your private data, and their knowledge is out of date.

**The Problem:**
- Your company docs, internal wikis, customer data, current prices — Claude has NEVER seen this data
- LLMs have a training cutoff (Claude's is early 2024 — it doesn't know what happened yesterday)

**The RAG Solution:**
Instead of "Tell Claude everything upfront", you RETRIEVE only the relevant parts:

🔄 **The RAG Pipeline:**
\`\`\`
User: "What's our refund policy for annual subscriptions?"
        ↓
Step 1: RETRIEVE — Search your docs with the question as embedding
        → Found: "Refund Policy Doc: Annual plans can be refunded..."
        ↓  
Step 2: AUGMENT — Add retrieved docs to Claude's prompt as context
        → "Using this document: [refund policy text]"
        ↓
Step 3: GENERATE — Claude answers using the retrieved context
        → "Based on your annual subscription, you can get a full refund within 30 days..."
\`\`\`

**🆚 RAG vs Fine-Tuning — Choose wisely:**
| Scenario | Use RAG | Use Fine-tuning |
|---|---|---|
| New/changing data | ✅ | ❌ |
| Private company data | ✅ | ✅ |
| No GPU/budget | ✅ | ❌ |
| Specific output style | ❌ | ✅ |
| Domain-specific vocabulary | ❌ | ✅ |

**Rule of thumb:** Start with RAG. Only fine-tune if RAG doesn't meet your accuracy needs after optimization.`,
          links: [
            { label: '▶ RAG Explained Simply (YouTube)', url: 'https://www.youtube.com/watch?v=T-D1OfcDW1M' },
            { label: '🎓 DeepLearning.AI: Advanced RAG (Free)', url: 'https://www.deeplearning.ai/short-courses/building-and-evaluating-advanced-rag/' },
            { label: '📖 Anthropic: RAG with Claude', url: 'https://docs.anthropic.com/en/docs/build-with-claude/retrieval-augmented-generation' },
          ]
        },
        {
          title: 'Building a Complete RAG System from Scratch',
          time: '4 hours',
          difficulty: 'Intermediate',
          desc: `Let's build a real RAG system that lets Claude answer questions about any PDF or website. Here's the complete workflow:

**📦 Tools we'll use:**
- \`anthropic\` — LLM
- \`openai\` — Embeddings (text-embedding-3-small is cheapest)
- \`chromadb\` — Vector storage
- \`PyPDF2\` or \`BeautifulSoup\` — Document loading

**🏗️ Full RAG Pipeline:**
\`\`\`python
import chromadb
from openai import OpenAI
from anthropic import Anthropic

oai = OpenAI()
claude = Anthropic()
db = chromadb.Client()
collection = db.get_or_create_collection("knowledge-base")

# STEP 1: Index your documents (run once)
def add_documents(texts, ids):
    embeddings = [
        oai.embeddings.create(input=t, model="text-embedding-3-small")
        .data[0].embedding for t in texts
    ]
    collection.add(documents=texts, embeddings=embeddings, ids=ids)

# STEP 2: Query — find relevant chunks
def retrieve(question, n=3):
    q_embed = oai.embeddings.create(
        input=question, model="text-embedding-3-small"
    ).data[0].embedding
    results = collection.query(query_embeddings=[q_embed], n_results=n)
    return results['documents'][0]

# STEP 3: Generate — Claude answers from context
def rag_answer(question):
    context = retrieve(question)
    context_str = "\\n---\\n".join(context)
    
    response = claude.messages.create(
        model="claude-opus-4-5",
        max_tokens=1024,
        system=f"""Answer using ONLY the provided context.
If the answer isn't in the context, say "I don't know."
Context: {context_str}""",
        messages=[{"role": "user", "content": question}]
    )
    return response.content[0].text

# Usage
add_documents(["Your company policy here..."], ["policy-1"])
print(rag_answer("What is the refund policy?"))
\`\`\`

**🎯 Real project:** Build a "Chat with your PDF" app using this + Streamlit (free web framework). Upload any PDF → ask questions. This is immediately portfolio-worthy!`,
          links: [
            { label: '🎓 LangChain RAG Tutorial (Official)', url: 'https://python.langchain.com/docs/tutorials/rag/' },
            { label: '📖 LlamaIndex Docs — Production RAG', url: 'https://docs.llamaindex.ai' },
            { label: '▶ Build a RAG from Scratch — Full Tutorial (YouTube)', url: 'https://www.youtube.com/watch?v=sVcwVQRHIc8' },
            { label: '🎓 DeepLearning.AI: RAG Short Course (Free)', url: 'https://www.deeplearning.ai/short-courses/building-and-evaluating-advanced-rag/' },
          ]
        },
      ]
    },
    {
      stage: '🤖 Stage 5: AI Agents',
      emoji: '🤖',
      items: [
        {
          title: 'What Are AI Agents? The Future of Automation',
          time: '2 hours',
          difficulty: 'Intermediate',
          desc: `An AI agent doesn't just answer questions — it takes ACTIONS to accomplish a goal. It can browse the web, write files, call APIs, run code, and decide what to do next based on results.

**🤔 Analogy:** 
- Chatbot = a smart calculator. You give input, it gives output, that's it.
- AI Agent = a smart employee. You give a goal, it FIGURES OUT the steps, does the work, handles obstacles, and reports back.

**🔄 The Agent Loop:**
\`\`\`
Goal: "Research competitors and create a comparison table"
        ↓
Think: "I need to search for competitor websites"
        ↓
Act: [Search tool] → search("top 5 competitors of product X")
        ↓
Observe: Got 5 URLs
        ↓
Think: "Now I need to read each website"
        ↓
Act: [Browser tool] → scrape each URL
        ↓
Observe: Got pricing, features for each
        ↓
Think: "Now I can create the comparison"
        ↓
Act: [File tool] → create "comparison.md"
        ↓
Done! ✅
\`\`\`

**🛠️ Real-world agents being built today:**
- Customer support agents that check orders, issue refunds, escalate issues
- Coding agents (Claude Code!) that build features autonomously
- Research agents that gather and summarize information
- Sales agents that qualify leads and book meetings

The key insight: **LLM + Tools + Loop = Agent**`,
          links: [
            { label: '📖 Anthropic: Building Effective Agents (Must Read)', url: 'https://www.anthropic.com/research/building-effective-agents' },
            { label: '▶ AI Agents Explained — Full Breakdown (YouTube)', url: 'https://www.youtube.com/watch?v=F8NKVhkZZWI' },
            { label: '📖 LangGraph — Build Stateful Agents', url: 'https://langchain-ai.github.io/langgraph/' },
          ]
        },
        {
          title: 'Tool Use & Function Calling — Giving AI Hands',
          time: '3 hours',
          difficulty: 'Intermediate',
          desc: `Tool use (also called function calling) is how you give an AI the ability to DO things — not just say things. This is the single most important skill for building AI agents.

**🔧 How tool use works:**
1. You DEFINE tools (search, calculator, send_email, query_db) as JSON schemas
2. You give the LLM a user request + the tool definitions
3. The LLM DECIDES which tool to call and with what arguments
4. Your code EXECUTES the tool
5. You send the RESULT back to the LLM
6. LLM uses the result to continue or answer

**💻 Claude Tool Use Example:**
\`\`\`python
import anthropic, json

client = anthropic.Anthropic()

# 1. Define your tools
tools = [{
    "name": "get_weather",
    "description": "Get current weather for a city",
    "input_schema": {
        "type": "object",
        "properties": {
            "city": {"type": "string", "description": "City name"}
        },
        "required": ["city"]
    }
}]

# 2. Send message with tools
response = client.messages.create(
    model="claude-opus-4-5",
    max_tokens=1024,
    tools=tools,
    messages=[{"role": "user", "content": "What's the weather in Mumbai?"}]
)

# 3. Check if Claude wants to use a tool
if response.stop_reason == "tool_use":
    tool_call = response.content[1]
    city = tool_call.input["city"]
    
    # 4. Actually execute the tool (your code)
    weather_data = f"Mumbai: 32°C, Humid, Sunny"  # call real API here
    
    # 5. Send the result back to Claude
    final_response = client.messages.create(
        model="claude-opus-4-5",
        max_tokens=1024,
        tools=tools,
        messages=[
            {"role": "user", "content": "What's the weather in Mumbai?"},
            {"role": "assistant", "content": response.content},
            {"role": "user", "content": [{
                "type": "tool_result",
                "tool_use_id": tool_call.id,
                "content": weather_data
            }]}
        ]
    )
    print(final_response.content[0].text)
    # "The current weather in Mumbai is 32°C with humid and sunny conditions."
\`\`\``,
          links: [
            { label: '📖 Anthropic Tool Use Official Docs', url: 'https://docs.anthropic.com/en/docs/build-with-claude/tool-use' },
            { label: '📖 OpenAI Function Calling Guide', url: 'https://platform.openai.com/docs/guides/function-calling' },
            { label: '▶ Function Calling Tutorial (YouTube)', url: 'https://www.youtube.com/watch?v=0lOSvOoF2to' },
          ]
        },
      ]
    },
    {
      stage: '🚀 Stage 6: Deployment & Open-Source Models',
      emoji: '🚀',
      items: [
        {
          title: 'Deploy AI Apps with FastAPI + Docker',
          time: '3 hours',
          difficulty: 'Intermediate',
          desc: `You've built an amazing AI app locally. Now let's put it on the internet so anyone can use it.

**⚡ FastAPI — Python's Best API Framework:**
\`\`\`python
from fastapi import FastAPI
from anthropic import Anthropic
from pydantic import BaseModel

app = FastAPI()
client = Anthropic()

class ChatRequest(BaseModel):
    message: str
    conversation_id: str = "default"

conversations = {}  # Simple in-memory store

@app.post("/chat")
async def chat(req: ChatRequest):
    history = conversations.get(req.conversation_id, [])
    history.append({"role": "user", "content": req.message})
    
    response = client.messages.create(
        model="claude-opus-4-5",
        max_tokens=1024,
        system="You are a helpful assistant.",
        messages=history
    )
    
    reply = response.content[0].text
    history.append({"role": "assistant", "content": reply})
    conversations[req.conversation_id] = history
    
    return {"reply": reply}
\`\`\`
Run it: \`uvicorn main:app --reload\`
Test it: Go to \`localhost:8000/docs\` to see auto-generated API documentation!

**🐳 Docker — Ship your app anywhere:**
\`\`\`dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
\`\`\`

**🌐 Free Deployment Options:**
1. **Railway.app** — Connect GitHub → auto-deploy in 2 minutes (free tier)
2. **Render.com** — Similar to Railway, very beginner-friendly
3. **Hugging Face Spaces** — Perfect for AI/ML apps with Gradio/Streamlit UI
4. **Vercel** — Perfect for Next.js frontends calling your AI API`,
          links: [
            { label: '📖 FastAPI Official Tutorial (Excellent Docs)', url: 'https://fastapi.tiangolo.com/tutorial/' },
            { label: '🚂 Railway.app — Easiest Free Deployment', url: 'https://railway.app' },
            { label: '🤗 Hugging Face Spaces — Free AI App Hosting', url: 'https://huggingface.co/spaces' },
            { label: '▶ FastAPI Full Tutorial — freeCodeCamp (YouTube)', url: 'https://www.youtube.com/watch?v=0sOvCWFmrtA' },
          ]
        },
        {
          title: 'Open-Source Models with Ollama (Run AI Locally — Free!)',
          time: '2 hours',
          difficulty: 'Beginner',
          desc: `Don't want to pay API costs? Have private data you can't send to the cloud? Open-source models run ENTIRELY on your own computer.

**🦙 Ollama — Run Any Model Locally in 2 Commands:**
\`\`\`bash
# Install Ollama
curl -fsSL https://ollama.ai/install.sh | sh

# Pull and run Llama 3.2 (8B model, works on 8GB RAM)
ollama run llama3.2

# Now chat with it right in your terminal!
\`\`\`

**💻 Use Ollama in Python (same API as OpenAI!):**
\`\`\`python
from openai import OpenAI

# Just point to local Ollama!
client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")

response = client.chat.completions.create(
    model="llama3.2",
    messages=[{"role": "user", "content": "Write a Python function to reverse a string"}]
)
print(response.choices[0].message.content)
\`\`\`

**📊 Best Open-Source Models (2025):**
| Model | Size | Best for | RAM needed |
|---|---|---|---|
| Llama 3.2 3B | 3B | Quick tasks, mobile devices | 4GB |
| Llama 3.1 8B | 8B | General use (free alternative to GPT-3.5) | 8GB |
| Mistral 7B | 7B | Fast, efficient, great at coding | 8GB |
| Phi-3 Mini | 3.8B | Surprisingly capable small model | 4GB |
| Qwen2.5 Coder | 7B | Code generation specifically | 8GB |

🎯 **When to use local models:**
- Processing private medical/financial data
- High volume applications (no per-token costs)
- Building AI features that work offline`,
          links: [
            { label: '⬇ Ollama — Download & Run LLMs Locally (Free)', url: 'https://ollama.ai' },
            { label: '🤗 Hugging Face Model Hub (10K+ Free Models)', url: 'https://huggingface.co/models' },
            { label: '🎓 Hugging Face NLP Course (Free)', url: 'https://huggingface.co/learn/nlp-course' },
            { label: '▶ Run Local AI Models Tutorial (YouTube)', url: 'https://www.youtube.com/watch?v=Qa1h7ygwiss' },
          ]
        },
      ]
    },
  ]
};
