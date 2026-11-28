from flask import Flask, render_template, request, redirect, url_for, flash, jsonify
import json
import os
from datetime import datetime

app = Flask(__name__)
app.secret_key = 'ml-portfolio-secret-2024'

PROJECTS_FILE = 'projects.json'

def load_projects():
    if os.path.exists(PROJECTS_FILE):
        with open(PROJECTS_FILE, 'r') as f:
            return json.load(f)
    # Default sample projects
    return [
        {
            "id": 1,
            "title": "Sentiment Analysis Engine",
            "description": "Deep learning model for real-time sentiment analysis on social media data using BERT transformers with 94% accuracy on benchmark datasets.",
            "category": "NLP",
            "tech": ["Python", "PyTorch", "BERT", "FastAPI"],
            "accuracy": "94%",
            "github": "https://github.com",
            "demo": "",
            "date": "2024-01-15",
            "featured": True,
            "icon": "🧠"
        },
        {
            "id": 2,
            "title": "Image Segmentation System",
            "description": "Real-time semantic segmentation using U-Net architecture for medical imaging, enabling automated tumor detection with precision diagnostics.",
            "category": "Computer Vision",
            "tech": ["Python", "TensorFlow", "OpenCV", "Keras"],
            "accuracy": "97%",
            "github": "https://github.com",
            "demo": "",
            "date": "2024-02-20",
            "featured": True,
            "icon": "👁️"
        },
        {
            "id": 3,
            "title": "Stock Price Predictor",
            "description": "LSTM-based time series forecasting model trained on 10 years of market data, predicting stock prices with advanced feature engineering.",
            "category": "Time Series",
            "tech": ["Python", "Keras", "Pandas", "Scikit-learn"],
            "accuracy": "87%",
            "github": "https://github.com",
            "demo": "",
            "date": "2024-03-10",
            "featured": False,
            "icon": "📈"
        }
    ]

def save_projects(projects):
    with open(PROJECTS_FILE, 'w') as f:
        json.dump(projects, f, indent=2)

@app.route('/')
def index():
    projects = load_projects()
    featured = [p for p in projects if p.get('featured')]
    categories = list(set(p['category'] for p in projects))
    return render_template('index.html', projects=projects, featured=featured, categories=categories)

@app.route('/projects')
def projects():
    all_projects = load_projects()
    category = request.args.get('category', 'All')
    if category != 'All':
        filtered = [p for p in all_projects if p['category'] == category]
    else:
        filtered = all_projects
    categories = ['All'] + list(set(p['category'] for p in all_projects))
    return render_template('projects.html', projects=filtered, categories=categories, active_category=category)

@app.route('/project/<int:project_id>')
def project_detail(project_id):
    projects = load_projects()
    project = next((p for p in projects if p['id'] == project_id), None)
    if not project:
        return redirect(url_for('projects'))
    return render_template('project_detail.html', project=project)

@app.route('/add', methods=['GET', 'POST'])
def add_project():
    if request.method == 'POST':
        projects = load_projects()
        new_id = max([p['id'] for p in projects], default=0) + 1
        tech_raw = request.form.get('tech', '')
        tech_list = [t.strip() for t in tech_raw.split(',') if t.strip()]
        
        new_project = {
            "id": new_id,
            "title": request.form.get('title', ''),
            "description": request.form.get('description', ''),
            "category": request.form.get('category', ''),
            "tech": tech_list,
            "accuracy": request.form.get('accuracy', ''),
            "github": request.form.get('github', ''),
            "demo": request.form.get('demo', ''),
            "date": request.form.get('date', datetime.now().strftime('%Y-%m-%d')),
            "featured": 'featured' in request.form,
            "icon": request.form.get('icon', '🤖')
        }
        projects.append(new_project)
        save_projects(projects)
        flash('Project added successfully!', 'success')
        return redirect(url_for('projects'))
    return render_template('add_project.html')

@app.route('/edit/<int:project_id>', methods=['GET', 'POST'])
def edit_project(project_id):
    projects = load_projects()
    project = next((p for p in projects if p['id'] == project_id), None)
    if not project:
        return redirect(url_for('projects'))
    
    if request.method == 'POST':
        tech_raw = request.form.get('tech', '')
        tech_list = [t.strip() for t in tech_raw.split(',') if t.strip()]
        
        for p in projects:
            if p['id'] == project_id:
                p['title'] = request.form.get('title', '')
                p['description'] = request.form.get('description', '')
                p['category'] = request.form.get('category', '')
                p['tech'] = tech_list
                p['accuracy'] = request.form.get('accuracy', '')
                p['github'] = request.form.get('github', '')
                p['demo'] = request.form.get('demo', '')
                p['date'] = request.form.get('date', '')
                p['featured'] = 'featured' in request.form
                p['icon'] = request.form.get('icon', '🤖')
                break
        save_projects(projects)
        flash('Project updated successfully!', 'success')
        return redirect(url_for('project_detail', project_id=project_id))
    return render_template('edit_project.html', project=project)

@app.route('/delete/<int:project_id>', methods=['POST'])
def delete_project(project_id):
    projects = load_projects()
    projects = [p for p in projects if p['id'] != project_id]
    save_projects(projects)
    flash('Project deleted.', 'info')
    return redirect(url_for('projects'))

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/api/projects')
def api_projects():
    return jsonify(load_projects())

if __name__ == '__main__':
    app.run(debug=True, port=5000)
