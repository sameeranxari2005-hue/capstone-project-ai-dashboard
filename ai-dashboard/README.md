# Nexus AI Dashboard — Capstone Project

A modern, highly interactive, and responsive AI-powered SaaS productivity dashboard built using **React**, **Vite**, and **Tailwind CSS**. This dashboard serves as a central hub for task management, calendar scheduling, workspace notes, and simulated real-time statistics, complete with a mock AI assistant.

---

### 👤 Student Information
* **Name:** Sameer Ansari
* **Course:** B.Tech (Bachelor of Technology)
* **Roll No:** 2501010107

---

### ✨ Features
* **Interactive Multi-Tab Navigation:** Seamlessly switch views between the **Dashboard**, **Complete Task Manager**, **Calendar Schedule**, and **Notes Workspace** without page reloads.
* **Persistent LocalStorage State:** All tasks and workspace notes are automatically saved to the browser's storage, ensuring no data is lost on page refresh.
* **Smart Mock AI Search Bar:** An interactive input field that simulates natural language processing, displaying simulated "AI Insights" with an elegant floating toast notification after a brief loading state.
* **Dynamic Live Statistics:** Real-time simulated metrics that fluctuate dynamically, showcasing a constantly updating **Focus Score** and **Weather widget** (Delhi temperature).
* **High-Fidelity UI/UX:** Dark-mode design system styled with Tailwind CSS, featuring subtle hover effects, linear gradients, spinning animations, and custom scrollbar styling.

---

### 📂 Folder Structure After Extraction
```text
ai-dashboard/
├── public/                 # Static assets (icons, images)
├── src/
│   ├── assets/             # Asset files
│   ├── App.jsx             # Main Application Logic (Tabs, State, Mock AI, Calculations)
│   ├── index.css           # Global Styles & Custom CSS Animations
│   ├── main.jsx            # Application Entry Point
│   └── App.css             # Component-level styles
├── index.html              # HTML shell
├── package.json            # Project dependencies and npm scripts
├── postcss.config.js       # PostCSS configuration for Tailwind
├── tailwind.config.js      # Custom theme, colors, and font settings
└── README.md               # Project documentation (This file)