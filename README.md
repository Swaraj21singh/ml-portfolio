# NeuralForge — ML Portfolio Website

A sleek, dark-themed Flask website to showcase your machine learning projects.

## Features
- 🏠 **Homepage** — Hero section, domain categories, featured projects, project list
- 📂 **Projects Page** — Filter by category (NLP, Computer Vision, etc.)
- 📄 **Project Detail** — Full info, tech stack, accuracy metrics, GitHub/demo links
- ➕ **Add Project** — Form to add new ML projects
- ✏️ **Edit/Delete** — Full CRUD on all projects
- 🔌 **REST API** — `/api/projects` returns all projects as JSON
- 📱 **Responsive** — Works on mobile and desktop

## Quick Start

```bash
# 1. Install Flask
pip install flask

# 2. Run the app
cd ml_portfolio
python app.py

# 3. Open browser
# http://localhost:5000
```

## Project Structure
```
ml_portfolio/
├── app.py              # Flask routes and logic
├── projects.json       # Auto-created data file
├── requirements.txt
├── templates/
│   ├── base.html
│   ├── index.html
│   ├── projects.html
│   ├── project_detail.html
│   ├── add_project.html
│   ├── edit_project.html
│   └── about.html
└── static/
    ├── css/style.css
    └── js/main.js
```

## Adding a Project
Click **+ Add Project** in the navbar and fill in:
- Title, Description, Category
- Tech Stack (comma-separated)
- Accuracy metric
- GitHub / Demo URLs
- Toggle "Featured" to show on homepage

## API
```
GET /api/projects  →  JSON array of all projects
```
