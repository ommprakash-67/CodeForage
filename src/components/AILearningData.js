/* ══════════════════════════════════════════════════════════════
   CLAUDE CODE ROADMAP DATA
   ══════════════════════════════════════════════════════════════ */
export const CLAUDE_ROADMAP = {
  id: 'claude',
  title: 'Claude Code',
  subtitle: 'Learn AI-powered coding — from your first prompt to building real apps',
  icon: 'Code2',
  color: '#f59e0b',
  colorBg: 'rgba(245,158,11,0.08)',
  colorBorder: 'rgba(245,158,11,0.3)',
  stages: [
    {
      stage: '🚀 Stage 1: What is Vibe Coding?',
      emoji: '🚀',
      items: [
        {
          title: 'What is Vibe Coding?',
          time: '30 min',
          difficulty: 'Beginner',
          desc: `Imagine if you could describe what you want in plain English and have a software engineer build it for you instantly. That's Vibe Coding.

Instead of memorizing syntax like "for (let i = 0; i < arr.length; i++)", you just type: "loop through this array and double every number". Claude does the rest.

🎯 **Why this matters:** In 2025, the most in-demand skill isn't memorizing syntax — it's knowing HOW to use AI effectively. A developer who knows Python + Claude is 3–5× more productive than one who just knows Python.

💡 **Real example:** A student built a working expense tracker web app in ONE afternoon using only Claude Code — without knowing React beforehand. That's the power of vibe coding.

⚠️ **Important:** Vibe coding doesn't mean you skip learning. It means you learn FASTER because Claude explains every line it writes, turning you into a better programmer along the way.`,
          links: [
            { label: '▶ Vibe Coding Explained – Andrej Karpathy (YouTube)', url: 'https://www.youtube.com/watch?v=LCEmiRjPEtQ' },
            { label: '📖 roadmap.sh – Claude Code Roadmap', url: 'https://roadmap.sh/claude-code' },
            { label: '🌐 Anthropic Claude Code Official Docs', url: 'https://docs.anthropic.com/en/docs/claude-code' },
          ]
        },
        {
          title: 'What is a Coding Agent?',
          time: '20 min',
          difficulty: 'Beginner',
          desc: `A coding agent is an AI that doesn't just answer questions — it takes ACTIONS. It reads your files, writes code, runs tests, fixes bugs, and repeats this loop until the job is done.

Think of it like this: if ChatGPT is a smart friend you text for advice, Claude Code is that same friend who actually sits next to you, opens your laptop, and DOES IT FOR YOU.

🔄 **The Agent Loop:**
1. You give Claude a task: "Add a login button to my app"
2. Claude READS your codebase to understand the structure
3. Claude WRITES the code and EDITS the files
4. Claude RUNS the app to check if it works
5. If broken → Claude FIXES and tries again
6. Reports back: "Done! Here's what I changed"

🏆 **What makes Claude unique:** Claude has a 200,000 token context window — meaning it can read and understand your ENTIRE codebase at once. No other tool does this as well.`,
          links: [
            { label: '📖 Anthropic: Building Effective Agents (Must Read)', url: 'https://www.anthropic.com/research/building-effective-agents' },
            { label: '▶ Claude Code Demo – Full Walkthrough (YouTube)', url: 'https://www.youtube.com/watch?v=0NxT5BNeEcQ' },
          ]
        },
        {
          title: 'Setting Up Claude Code (Step by Step)',
          time: '45 min',
          difficulty: 'Beginner',
          desc: `Let's get Claude Code running on your computer right now. You only need Node.js installed.

**Step 1: Install Claude CLI**
Open your terminal and run:
\`npm install -g @anthropic-ai/claude-code\`

**Step 2: Get Your API Key**
→ Go to console.anthropic.com → Sign up (free) → Create API Key

**Step 3: Authenticate**
\`claude auth\`
Paste your API key when prompted.

**Step 4: Run Claude in your project**
Navigate to any project folder, then:
\`claude\`
That's it. Claude is now your AI co-developer!

🎮 **First thing to try:** Type "explain this codebase to me" and Claude will read all your files and give you a complete summary. Mind-blowing for understanding someone else's project!

💰 **Cost:** Anthropic gives $5 free credits — enough to build several small projects before you need to pay anything.`,
          links: [
            { label: '📖 Claude Code Quickstart Guide', url: 'https://docs.anthropic.com/en/docs/claude-code/quickstart' },
            { label: '⬇ Node.js Download (Required)', url: 'https://nodejs.org' },
            { label: '🔑 Get Anthropic API Key (Free Credits)', url: 'https://console.anthropic.com' },
            { label: '📦 Claude Code on GitHub', url: 'https://github.com/anthropics/claude-code' },
          ]
        },
      ]
    },
    {
      stage: '💻 Stage 2: Ways to Use Claude',
      emoji: '💻',
      items: [
        {
          title: 'Claude CLI — Your Terminal Companion',
          time: '1 hour',
          difficulty: 'Beginner',
          desc: `The Claude CLI is the most powerful way to use Claude Code. You run it directly in your terminal alongside your code — and it can see, edit, and run everything in your project folder.

**Key commands to know:**
- \`claude\` → Start a conversation about your project
- \`claude "add dark mode to my app"\` → One-shot task execution
- \`/help\` → Show all slash commands
- \`/clear\` → Reset the conversation
- \`Ctrl+C\` → Stop Claude mid-task
- \`Ctrl+R\` → Reload with fresh context

🚀 **Power move:** Use Claude CLI in long-running "plan mode" where it first explains what it will do, then asks your permission before touching any files. Zero surprises!

📌 **Best use case:** Complex multi-file refactoring, adding features to existing codebases, debugging mysterious errors.`,
          links: [
            { label: '📖 Claude CLI Reference', url: 'https://docs.anthropic.com/en/docs/claude-code/cli-reference' },
            { label: '▶ Claude Code CLI Full Tutorial (YouTube)', url: 'https://www.youtube.com/watch?v=6FkBO9E1Bk4' },
          ]
        },
        {
          title: 'Cursor IDE — AI-First Code Editor',
          time: '1 hour',
          difficulty: 'Beginner',
          desc: `Cursor is VS Code with superpowers. It looks identical to VS Code (so nothing to relearn) but has deep AI integration — Claude and GPT are built right into the editor.

**What Cursor can do that VS Code alone can't:**
🔹 **Cmd+K** → Edit any selected code with AI ("make this function async")
🔹 **Cmd+L** → Chat with AI about your entire codebase
🔹 **Tab autocomplete** → Predicts entire functions, not just words
🔹 **@ mentions** → Reference files/functions (@utils.js, @fetchUser)

🎯 **Best for:** Students building web apps, JavaScript/Python projects, anyone who wants AI embedded in their typing experience.

✅ **Cursor is FREE** to start — 2 weeks of Pro features, then a capable free tier forever.

💡 **Hot tip:** In Cursor, type a comment like "// function that sorts users by age" and hit Tab. It writes the entire function for you. Students love this!`,
          links: [
            { label: '⬇ Download Cursor (Free)', url: 'https://cursor.sh' },
            { label: '▶ Cursor Full Tutorial for Beginners (YouTube)', url: 'https://www.youtube.com/watch?v=gqUQbjsYZLQ' },
            { label: '📖 Cursor Docs', url: 'https://docs.cursor.com' },
          ]
        },
        {
          title: 'continue.dev — Adding AI to VS Code',
          time: '30 min',
          difficulty: 'Beginner',
          desc: `If you love VS Code but want Claude inside it, Continue.dev is a free open-source extension that adds a full AI chat panel to VS Code — and it supports Claude, GPT, Gemini, and local Ollama models.

**Setup in 3 steps:**
1. Install "Continue" from VS Code Marketplace
2. Open Continue panel (sidebar)
3. Add your Claude API key

**What you can do:**
- Chat about your code in context
- Edit selections with natural language
- Ask "Why is this breaking?" and share error stack traces
- Auto-generate docstrings and tests

🆓 **100% Free** to install. You only pay for API usage (Claude credits).

📌 **When to use vs Cursor:** Use Continue if you're used to VS Code and don't want to switch editors. Use Cursor if you want the most polished AI experience.`,
          links: [
            { label: '⬇ Continue.dev – Free AI Extension', url: 'https://marketplace.visualstudio.com/items?itemName=Continue.continue' },
            { label: '📖 Continue.dev Docs', url: 'https://docs.continue.dev' },
          ]
        },
      ]
    },
    {
      stage: '✍️ Stage 3: Prompt Engineering for Code',
      emoji: '✍️',
      items: [
        {
          title: 'How to Write Prompts That Actually Work',
          time: '2 hours',
          difficulty: 'Beginner',
          desc: `Most beginners get bad results because their prompts are vague. Here's the difference:

❌ **Bad prompt:** "fix this function"
✅ **Good prompt:** "This JavaScript function is supposed to return the highest number in an array, but it returns undefined when the array is empty. Fix it to return 0 in that case. Here's the code: [paste code]"

**The perfect prompt has 5 parts:**
1. **Context** — What language? What framework? What is this for?
2. **Problem** — What exactly is broken or missing?
3. **Expected behavior** — What SHOULD happen?
4. **Current behavior** — What IS happening?
5. **Constraints** — Don't use X. Keep it under Y lines. Must work with Z.

🎓 **Practice exercise:** Take any bug you've encountered and write a prompt using this 5-part template. You'll get 10× better results immediately.

💡 **Golden rule:** Treat Claude like a new teammate. Give it context it needs to help you, just like you'd brief a human developer.`,
          links: [
            { label: '📖 Anthropic Prompt Engineering Guide (Official)', url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview' },
            { label: '🎓 DeepLearning.AI: Prompt Engineering for Devs (Free)', url: 'https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/' },
            { label: '📚 PromptingGuide.ai (Free)', url: 'https://www.promptingguide.ai/' },
          ]
        },
        {
          title: 'CLAUDE.md — Give Claude a Memory',
          time: '1 hour',
          difficulty: 'Beginner',
          desc: `Every time you start a new Claude session, Claude starts fresh with no memory of your project. CLAUDE.md solves this.

Create a file called \`CLAUDE.md\` in your project's root folder. Claude automatically reads it at the start of EVERY session — it's like giving Claude a project briefing every morning.

**What to put in CLAUDE.md:**
\`\`\`
# Project: MyShopApp
## Tech Stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB
- Styling: CSS (NO Tailwind)

## Important Rules
- Always use async/await (never .then())
- Keep components under 100 lines
- Forms must have validation

## File Structure
/src/components — React components
/src/api — Backend API calls
/src/utils — Helper functions
\`\`\`

🏆 **Pro result:** With a good CLAUDE.md, Claude writes code that fits your project from the very first message — no repeated explanations needed.`,
          links: [
            { label: '📖 Claude Memory & CLAUDE.md Official Docs', url: 'https://docs.anthropic.com/en/docs/claude-code/memory' },
          ]
        },
        {
          title: 'Skills, Subagents & MCP',
          time: '2 hours',
          difficulty: 'Intermediate',
          desc: `Once you're comfortable with Claude Code basics, these three power features will 10× your productivity:

**🎯 Skills** — Reusable instruction sets
Save a "skill" for tasks you repeat often. Example: a "create-component" skill that always makes React components with TypeScript props, tests, and Storybook stories. One command runs all of it.

**🤝 Subagents** — Parallel AI workers
Tell Claude to spin up multiple agents working simultaneously:
→ Agent 1: Write the database schema
→ Agent 2: Write the API endpoints
→ Agent 3: Write the frontend components
All at once. Perfect for large features.

**🔌 MCP (Model Context Protocol)** — Claude's plugin system
Connect Claude to external systems:
- 📊 Postgres/MySQL database → Claude can QUERY your data
- 🐙 GitHub → Claude can create PRs and review code
- 🌐 Browser → Claude can test your app visually
- 📁 Google Drive → Claude can read your documents
This is the future of AI-powered development.`,
          links: [
            { label: '📖 Claude Subagents Docs', url: 'https://docs.anthropic.com/en/docs/claude-code/sub-agents' },
            { label: '🔌 MCP Official Website', url: 'https://modelcontextprotocol.io' },
            { label: '🛒 MCP Server Directory', url: 'https://github.com/modelcontextprotocol/servers' },
          ]
        },
      ]
    },
    {
      stage: '🔐 Stage 4: Security & Production',
      emoji: '🔐',
      items: [
        {
          title: 'Security Best Practices with Claude Code',
          time: '1 hour',
          difficulty: 'Intermediate',
          desc: `AI tools are powerful, but they create new security risks if you're not careful. Here's what you MUST know before shipping AI-generated code to production:

**❌ Never do this:**
- Put API keys, passwords, or secrets in your prompts
- Commit .env files to GitHub (Claude might accidentally include them)
- Give Claude write access to production databases
- Trust AI-generated code without reviewing it

**✅ Always do this:**
- Use \`.gitignore\` to protect \`.env\` files
- Review every file change Claude makes before committing
- Use "plan mode" for risky operations (Claude asks permission first)
- Set up Permission Modes to restrict what folders/commands Claude can access

**🛡️ Understanding Permission Modes:**
Claude has 3 permission levels:
1. **Read-only** → Can read files but not edit
2. **Edit** → Can edit files but not run commands
3. **Full** → Can read, edit, and execute terminal commands

Start with "Edit" mode for safety, upgrade to "Full" only when needed.`,
          links: [
            { label: '📖 Claude Code Security Docs', url: 'https://docs.anthropic.com/en/docs/claude-code/security' },
            { label: '📖 Anthropic Responsible Scaling Policy', url: 'https://www.anthropic.com/responsible-scaling-policy' },
          ]
        },
      ]
    },
  ]
};

/* ══════════════════════════════════════════════════════════════
   AI DATA SCIENTIST ROADMAP DATA
   ══════════════════════════════════════════════════════════════ */
export const DATA_SCIENCE_ROADMAP = {
  id: 'datascience',
  title: 'AI Data Scientist',
  subtitle: 'From zero to analyzing data with AI — no PhD required',
  icon: 'Database',
  color: '#3b82f6',
  colorBg: 'rgba(59,130,246,0.08)',
  colorBorder: 'rgba(59,130,246,0.3)',
  stages: [
    {
      stage: '📐 Stage 1: Math You Actually Need',
      emoji: '📐',
      items: [
        {
          title: 'Linear Algebra for ML (Without the Pain)',
          time: '1 week',
          difficulty: 'Beginner',
          desc: `Don't let the name scare you. In machine learning, linear algebra is just about organizing numbers and doing math on them efficiently.

**The 4 things you actually need to understand:**

📦 **Vector** = a list of numbers. Example: [height=170, weight=65, age=22] is a vector representing a person.

📊 **Matrix** = a grid of numbers. Think of Excel — rows and columns. A dataset with 1000 people and 10 features is a 1000×10 matrix.

➕ **Dot product** = multiplying and summing two vectors. This is literally how neural networks "score" how relevant something is to a query.

🔄 **Matrix multiplication** = how neural network layers transform data from input → output.

🎓 **Real-world connection:** When Gmail classifies your email as spam, it multiplies the email's feature vector by a matrix of weights. That's linear algebra in production!

🎯 **Study tip:** Watch 3Blue1Brown's videos first, then do the Kaggle course. The visual explanations make everything click instantly.`,
          links: [
            { label: '▶ 3Blue1Brown: Essence of Linear Algebra (Best on YouTube)', url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab' },
            { label: '🎓 Khan Academy Linear Algebra (Free)', url: 'https://www.khanacademy.org/math/linear-algebra' },
            { label: '📖 Math for ML by Coursera (Audit Free)', url: 'https://www.coursera.org/specializations/mathematics-machine-learning' },
          ]
        },
        {
          title: 'Statistics & Probability — The Language of Data',
          time: '2 weeks',
          difficulty: 'Beginner',
          desc: `Statistics is how you turn raw numbers into understanding. Without it, you're just guessing.

**Core concepts — explained simply:**

📊 **Mean, Median, Mode** — Ways to find the "center" of your data. Salary data? Use median (mean gets distorted by billionaires).

📈 **Standard Deviation** — How SPREAD OUT the data is. IQ scores have small SD (most people near 100). Lottery winnings have huge SD (most people win ₹0, few win crores).

🎲 **Probability distribution** — A chart showing HOW LIKELY different values are. The bell curve (normal distribution) appears everywhere: exam scores, heights, measurement errors.

🔬 **Hypothesis Testing** — How scientists prove things are real, not random chance. You A/B tested two website designs — was the difference real or just luck? Statistics tells you.

🧮 **P-value** — The probability your result was just coincidence. p < 0.05 is the gold standard (less than 5% chance it's random).

💡 **Fun fact:** Netflix's recommendation system, Spotify's Discover Weekly, and Amazon's "Customers also bought" all run on probability and statistics at their core.`,
          links: [
            { label: '▶ StatQuest with Josh Starmer (Best Stats YouTube Channel)', url: 'https://www.youtube.com/@statquest' },
            { label: '🎓 Khan Academy Statistics (Free)', url: 'https://www.khanacademy.org/math/statistics-probability' },
            { label: '📖 Seeing Theory — Visual Statistics (Free)', url: 'https://seeing-theory.brown.edu' },
            { label: '🎓 Coursera: Statistics with Python (Audit Free)', url: 'https://www.coursera.org/specializations/statistics-with-python' },
          ]
        },
      ]
    },
    {
      stage: '🐍 Stage 2: Python for Data',
      emoji: '🐍',
      items: [
        {
          title: 'Python Fundamentals — Learn in 2 Weeks',
          time: '2 weeks',
          difficulty: 'Beginner',
          desc: `Python is the #1 language for data science because it reads almost like English. Here's a 2-week plan:

**Week 1 — The Basics:**
📌 Variables: \`name = "Rahul"\`, \`age = 22\`
📌 Lists: \`scores = [85, 90, 78, 92]\`
📌 Loops: \`for score in scores: print(score)\`
📌 Functions: \`def average(nums): return sum(nums)/len(nums)\`
📌 Conditions: \`if score > 90: print("Excellent!")\`

**Week 2 — Data Science Superpowers:**
📌 List comprehensions: \`doubled = [x*2 for x in scores]\`
📌 Dictionaries: \`student = {"name": "Priya", "gpa": 3.8}\`
📌 File reading: Open CSVs, JSONs, text files
📌 Error handling: \`try/except\` — prevent crashes

🚀 **Fastest way to learn:** Don't read theory. Write code EVERY DAY. Do the Kaggle Python course — it's free, interactive, and takes only 5 hours total.

🎯 **Milestone:** When you can write a function that reads a CSV file, calculates the average of a column, and prints a summary — you're ready for Pandas!`,
          links: [
            { label: '🎓 Kaggle: Learn Python — 5 Hours, Free, Interactive', url: 'https://www.kaggle.com/learn/python' },
            { label: '▶ Python for Beginners Full Course — freeCodeCamp (YouTube)', url: 'https://www.youtube.com/watch?v=rfscVS0vtbw' },
            { label: '🏆 Practice: HackerRank 30 Days of Code Challenge', url: 'https://www.hackerrank.com/domains/tutorials/30-days-of-code' },
          ]
        },
        {
          title: 'Pandas — Your Supercharged Spreadsheet',
          time: '1 week',
          difficulty: 'Beginner',
          desc: `Pandas is THE library for data science in Python. If Excel is a bicycle, Pandas is a sports car.

**The 10 Pandas operations you'll use 90% of the time:**

\`\`\`python
import pandas as pd

df = pd.read_csv("sales.csv")         # Load data
df.head()                              # See first 5 rows
df.info()                              # Check data types & missing values
df.describe()                          # Statistics (mean, min, max)
df["price"].mean()                     # Average price
df[df["city"] == "Mumbai"]            # Filter Mumbai rows
df.groupby("category")["revenue"].sum() # Revenue by category
df["profit"] = df["revenue"] - df["cost"] # New column
df.sort_values("profit", ascending=False) # Sort by profit
df.to_csv("results.csv", index=False) # Save result
\`\`\`

💡 **Real project:** Download a dataset from Kaggle (any topic you like), answer 5 questions about it using Pandas. Example: "Which city has the highest average salary?" You'll learn Pandas faster than any tutorial!

🤖 **Modern shortcut:** Use PandasAI — ask questions IN PLAIN ENGLISH: "Show me the top 5 customers by revenue" — and it writes the Pandas code for you.`,
          links: [
            { label: '🎓 Kaggle: Pandas Course (Free, 4 hours)', url: 'https://www.kaggle.com/learn/pandas' },
            { label: '📖 Pandas Official 10-Minute Tutorial', url: 'https://pandas.pydata.org/docs/user_guide/10min.html' },
            { label: '🤖 PandasAI — Query Data with Natural Language', url: 'https://github.com/Sinaptik-AI/pandas-ai' },
            { label: '📦 Kaggle Datasets (Thousands of Free Datasets)', url: 'https://www.kaggle.com/datasets' },
          ]
        },
        {
          title: 'SQL — Still the Most Important Skill in Data',
          time: '1 week',
          difficulty: 'Beginner',
          desc: `You will use SQL EVERY SINGLE DAY as a data professional. More job postings list SQL as a requirement than Python. Don't skip this.

**SQL in plain English:**

\`\`\`sql
-- "Show me every order from Mumbai"
SELECT * FROM orders WHERE city = 'Mumbai';

-- "How much total revenue per product category?"
SELECT category, SUM(revenue) as total
FROM sales
GROUP BY category
ORDER BY total DESC;

-- "Which customers bought Product A AND Product B?"
SELECT users.name FROM users
JOIN purchases ON users.id = purchases.user_id
WHERE purchases.product IN ('A', 'B')
GROUP BY users.name HAVING COUNT(DISTINCT product) = 2;
\`\`\`

**The 6 SQL concepts that cover 95% of real work:**
1. SELECT + FROM + WHERE (basic filtering)
2. GROUP BY + HAVING (aggregations)
3. JOINS (combining tables)
4. Subqueries (queries within queries)
5. Window functions (running totals, rankings)
6. CTEs (clean, readable complex queries)

🎯 **Practice platform:** SQLBolt is completely free and interactive. Complete all 20 lessons — takes about 3 hours total.`,
          links: [
            { label: '🎓 SQLBolt — Interactive SQL Lessons (Free)', url: 'https://sqlbolt.com' },
            { label: '🏆 LeetCode SQL Problems (Free)', url: 'https://leetcode.com/problemset/database/' },
            { label: '▶ SQL Full Course — freeCodeCamp (YouTube)', url: 'https://www.youtube.com/watch?v=HXV3zeQKqGY' },
            { label: '🎓 Mode Analytics SQL Tutorial', url: 'https://mode.com/sql-tutorial/' },
          ]
        },
      ]
    },
    {
      stage: '📊 Stage 3: Data Visualization',
      emoji: '📊',
      items: [
        {
          title: 'Matplotlib & Seaborn — Creating Beautiful Charts',
          time: '3 days',
          difficulty: 'Beginner',
          desc: `Data without visualization is just numbers. Visualization turns numbers into insights that people can actually understand and act on.

**Matplotlib** is the foundation — full control, but more code:
\`\`\`python
import matplotlib.pyplot as plt
plt.plot(years, revenue, color='cyan', linewidth=2)
plt.title("Revenue Growth 2020-2025")
plt.xlabel("Year") 
plt.ylabel("Revenue (₹ Cr)")
plt.savefig("chart.png")
\`\`\`

**Seaborn** is Matplotlib on autopilot — beautiful charts in 2 lines:
\`\`\`python
import seaborn as sns
sns.heatmap(df.corr(), annot=True, cmap='coolwarm')
\`\`\`

**The 8 charts every data scientist must know:**
📈 Line chart — trends over time
📊 Bar chart — comparing categories
🥧 Pie chart — proportions (use sparingly!)
📦 Box plot — distribution + outliers
🫧 Scatter plot — relationship between 2 variables
🗺️ Heatmap — correlations matrix
📉 Histogram — frequency distribution
🌊 Violin plot — fancy box plot with probability

💡 **Portfolio tip:** Create a visualization dashboard for a public dataset (IPL stats, Zomato data, NSE stocks) and share it on LinkedIn. Instant interview conversation-starter!`,
          links: [
            { label: '🎓 Kaggle: Data Visualization Course (Free)', url: 'https://www.kaggle.com/learn/data-visualization' },
            { label: '📖 Matplotlib Tutorial — Official', url: 'https://matplotlib.org/stable/tutorials/index.html' },
            { label: '🎨 Seaborn Gallery — See What\'s Possible', url: 'https://seaborn.pydata.org/examples/index.html' },
            { label: '📊 Plotly — Interactive Charts (Free)', url: 'https://plotly.com/python/' },
          ]
        },
      ]
    },
    {
      stage: '🤖 Stage 4: Machine Learning',
      emoji: '🤖',
      items: [
        {
          title: 'Machine Learning — How Computers Learn',
          time: '3 weeks',
          difficulty: 'Intermediate',
          desc: `Machine learning is teaching a computer to find patterns in data, so it can make predictions on new data it's never seen before.

**The Simple Mental Model:**
Old programming: You give the computer RULES → it applies them to data
ML: You give the computer DATA → it figures out the rules itself

**3 Types of Machine Learning:**

🏷️ **Supervised Learning** — You give labeled examples
→ Emails labeled "spam/not spam" → model learns to classify new emails
→ House prices with features → model predicts price of new house
→ Algorithms: Linear Regression, Decision Trees, Random Forest, SVM

🔍 **Unsupervised Learning** — No labels, find hidden patterns
→ Group customers by behavior (without knowing the groups beforehand)
→ Algorithm: K-Means Clustering, PCA

🎮 **Reinforcement Learning** — Learn by trial and reward
→ How AlphaGo learned to play chess better than humans
→ How robots learn to walk

🎯 **Start here for 90% of real business problems: Scikit-learn**
\`\`\`python
from sklearn.ensemble import RandomForestClassifier
model = RandomForestClassifier()
model.fit(X_train, y_train)
accuracy = model.score(X_test, y_test)
\`\`\`
That 4-line snippet can classify emails, predict churn, detect fraud.`,
          links: [
            { label: '🎓 Kaggle: Intro to Machine Learning (Free, 3 hours)', url: 'https://www.kaggle.com/learn/intro-to-machine-learning' },
            { label: '🎓 Kaggle: Intermediate ML (Free)', url: 'https://www.kaggle.com/learn/intermediate-machine-learning' },
            { label: '📖 Scikit-Learn Official User Guide', url: 'https://scikit-learn.org/stable/user_guide.html' },
            { label: '▶ ML for Everyone — Google Crash Course (Free)', url: 'https://developers.google.com/machine-learning/crash-course' },
          ]
        },
        {
          title: 'Deep Learning — Neural Networks Explained Simply',
          time: '1 month',
          difficulty: 'Intermediate',
          desc: `Deep Learning is a subset of ML that uses "neural networks" — algorithms loosely inspired by the human brain. This is what powers ChatGPT, DALL-E, Google Translate, and Face ID.

**How a neural network works (simple version):**
Imagine you want to recognize whether a photo has a cat:
1. Input layer receives the image (pixels as numbers)
2. Hidden layers look for patterns: edges → shapes → fur → ears → face
3. Output layer says: "87% cat, 13% dog"

Each layer learns to recognize increasingly complex patterns. The "deep" in Deep Learning = many layers.

**When to use Deep Learning vs Classic ML:**
| Use Classic ML | Use Deep Learning |
|---|---|
| Structured data (tables) | Images, audio, video |
| Small datasets (<10K rows) | Large datasets (millions) |
| Need explainability | Accuracy is priority |
| Limited compute | GPU available |

**Key architectures to know:**
🖼️ **CNN** — Images (ResNet, VGG)
📝 **RNN/LSTM** — Sequences, time series
🤖 **Transformer** — Text, the basis of GPT/Claude
🎨 **GAN** — Generate fake images (deepfakes)`,
          links: [
            { label: '🎓 fast.ai: Practical Deep Learning (Free — Best Course)', url: 'https://course.fast.ai' },
            { label: '▶ 3Blue1Brown: Neural Networks (Visual Magic)', url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi' },
            { label: '🎓 DeepLearning.AI Specialization (Audit Free)', url: 'https://www.deeplearning.ai/courses/deep-learning-specialization/' },
          ]
        },
        {
          title: 'MLOps — Taking Models to Production',
          time: '2 weeks',
          difficulty: 'Intermediate',
          desc: `Building a model locally is the easy part. MLOps is the discipline of deploying, monitoring, and maintaining ML models in production — where real users depend on them.

**The ML Lifecycle:**
Research → Prototype → Training → Evaluation → Deployment → Monitoring → Retraining

**Tools for each stage:**

📊 **Experiment Tracking (MLflow)**
Track every model you train: what hyperparameters, what accuracy, what dataset. So you can compare experiments and reproduce results.
\`\`\`python
with mlflow.start_run():
    mlflow.log_param("learning_rate", 0.01)
    mlflow.log_metric("accuracy", 0.94)
    mlflow.sklearn.log_model(model, "my-model")
\`\`\`

🐳 **Containerization (Docker)**
Package your model + code + dependencies into a container that runs identically on any machine. "It works on my computer" is no longer an excuse.

⚡ **Serving APIs (FastAPI)**
Expose your model as a REST API so any app can call it:
\`\`\`python
@app.post("/predict")
async def predict(data: InputData):
    result = model.predict([data.features])
    return {"prediction": result[0]}
\`\`\`

📈 **Monitoring (Evidently)**
Models drift over time as real-world data changes. Monitor: data drift, model accuracy degradation, prediction distribution shifts.

🎯 **First project:** Deploy a simple scikit-learn model using FastAPI + Docker to Railway.app (free hosting). This alone gets you noticed in interviews.`,
          links: [
            { label: '📖 MLflow Docs (Free)', url: 'https://mlflow.org/docs/latest/index.html' },
            { label: '🎓 MLOps Zoomcamp — DataTalks.Club (100% Free)', url: 'https://github.com/DataTalksClub/mlops-zoomcamp' },
            { label: '🎓 DeepLearning.AI: MLOps Specialization (Audit Free)', url: 'https://www.deeplearning.ai/courses/machine-learning-engineering-for-production-mlops/' },
            { label: '🚀 Deploy on Railway (Free Tier)', url: 'https://railway.app' },
          ]
        },
      ]
    },
  ]
};
