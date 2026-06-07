# Ajaia Docs - AI-Native Lightweight Document Editor

A lightweight, collaborative-ready responsive document editor built with React, Vite, Tailwind CSS, and TipTap. This project simulates full-stack user access and real-time environment persistence locally using high-leverage product engineering concepts.

## 🚀 Live Demo URL
Check out the live deployment here: (https://ajaia-docs-taupe.vercel.app/)

---

## ✨ Features Implemented
1. **Rich-Text Document Editing:** Powered by TipTap. Supports Bold, Italic, Underline, Heading 1, Heading 2, Bulleted Lists, and Ordered Lists.
2. **Document Management:** Create new documents, dynamically rename them, and switch documents instantly.
3. **File Upload & Parsing:** Users can click to upload any raw `.txt` or `.md` file, which automatically parses and injects into a newly generated document draft.
4. **Granular Simple Sharing Model:** Simulates full-stack ownership permissions. An owner can share a document with a seeded guest.
5. **Seeded Identity Switching Engine:** Built-in top-navigation user dropdown allowing reviewers to seamlessly toggle between `Nariman (Owner)` and `Reviewer (Guest)` to instantly test document access segregation without authentication overhead.
6. **State Persistence:** Automatic local synchronization utilizing `localStorage` to ensure zero data loss on browser refreshes.

---

## 🛠️ Local Setup and Installation

Follow these quick steps to run the workspace locally on your machine:

1. **Clone or extract the source folder** and navigate into the root directory:
```bash
   cd ajaia-docs

   Install all required dependencies:
   npm install

Spin up the local Vite development server:
   npm run dev
   
Open your browser and navigate to the local URL provided in your terminal (typically http://localhost:5173).

🧠 Core Engineering Principles Applied
Timeboxing & Pragmatic Prioritization: Choosing local storage and seeded accounts bypassed backend configuration roadblocks, maintaining deep focus on excellent front-facing UX capabilities.

Maintainable Component Separation: The editor layer (Editor.jsx) is neatly decoupled from application shell workflows, making future database migrations (e.g., Supabase/Postgres) seamless.