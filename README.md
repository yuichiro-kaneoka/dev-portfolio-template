# 🧠 Developer Portfolio Repository

This repository serves as a **personalized, context-rich companion repository** for software development.  
It encapsulates the developer’s *principles, patterns, preferences,* and *project histories*, designed to enhance:

- Cognitive consistency across multiple projects
- GitHub Copilot / LLM contextual guidance
- Self-reflexive development practices

> Use this repository as a template (`Use this template`) and clone it alongside any active development project.  
> This allows your own development context to be referenced dynamically.

---

## 🧭 Purpose

This repository is **not a showcase**, but a *thinking medium*.  
It is designed to record, reflect, and project your evolving development style — including:

- Design preferences and trade-offs
- Idiomatic patterns and naming conventions
- Technical stacks in active use
- Thought experiments, design failures, and refactoring traces
- Copilot/LLM-compatible prompt contexts and feedback loops

---

## 🗂 Repository Structure

```plaintext
dev-portfolio/
├── README.md                ← This file
├── philosophy/              ← Core beliefs, trade-offs, development ethics
├── stack/                   ← Frontend/backend/infra technologies in use
├── idioms/                  ← Patterns, naming, comments, abstraction styles
├── practices/               ← Test strategy, error handling, logging etc.
├── snippets/                ← Reusable code fragments (hooks, schema, utils)
├── templates/               ← Init templates: README, eslint config etc.
├── projects.md              ← Development journal (CV-style)
├── memory/                  ← Prompt fragments, Copilot context injection
└── meta/                    ← Structural index and meta-profile
```
Flat structure is preferred. Deep nesting is discouraged to keep LLM parsing and human overview efficient.

## 📝 Writing Style Guidelines
Use clear, self-contained, and explanatory entries.

Focus on decisions, rationales, failures, and generalizable insights.

Cross-link entries (e.g., snippets/, idioms/) when a project yields reusable outputs.

Treat projects.md as a living developer CV with design-theoretic metadata.

## 🔁 How to Use During Development
1. Clone this repo alongside your project:

```
git clone https://github.com/yourname/dev-portfolio.git
```

2. Reference it manually or programmatically as needed:

    - Load snippets into your editor

    - Inject memory/context.md into Copilot Chat

    - Refer to past design decisions during current work

3. After each session or milestone:

    - Append an entry to projects.md

    - Extract idioms or snippets if generalizable

    - Reflect via philosophy/ if a design belief shifted

## 🧩 Integration Ideas (Optional)
Use copilot-chat to inject context

Create a VSCode extension to auto-load memory/context.md per workspace

Export projects.md to a public portfolio (resume, devlog, etc.)

## 🛠 Template Initialization
To use this repository:

Click "Use this template" to fork into your own GitHub account.

Clone it locally and maintain it as a living repository.

Reference and modify files as you evolve as a developer.

## 📜 License

This repository is licensed under the [MIT License](./LICENSE).  
Feel free to reuse, modify, or fork it for your own development practice.

