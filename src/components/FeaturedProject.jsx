import {
  Github,
  ArrowUpRight,
  Database,
  Settings,
  Layers,
  Code2,
  FlaskConical,
  CloudUpload,
  CheckCircle2,
  Star,
  Sparkles,
} from 'lucide-react'

// 6 ML Pipeline Workflow stages
const WORKFLOW_STAGES = [
  {
    step: '01',
    id: 'ingestion',
    title: 'Data Ingestion',
    desc: 'Loads the student performance dataset and splits it into training and testing data.',
    icon: Database,
    color: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.2)',
  },
  {
    step: '02',
    id: 'transformation',
    title: 'Data Transformation',
    desc: 'Handles missing values, performs categorical encoding, and applies numerical feature scaling.',
    icon: Settings,
    color: '#60a5fa',
    glow: 'rgba(96, 165, 250, 0.2)',
  },
  {
    step: '03',
    id: 'training',
    title: 'Model Training',
    desc: 'Compares seven regression algorithms, tunes hyperparameters with GridSearchCV, and saves artifacts.',
    icon: Layers,
    color: '#a78bfa',
    glow: 'rgba(167, 139, 250, 0.2)',
  },
  {
    step: '04',
    id: 'prediction',
    title: 'Prediction Pipeline',
    desc: 'Loads trained model and preprocessing components to generate mathematics score predictions.',
    icon: Code2,
    color: '#22d3ee',
    glow: 'rgba(34, 211, 238, 0.2)',
  },
  {
    step: '05',
    id: 'webapp',
    title: 'Flask Web Application',
    desc: 'Provides a clean web interface for user inputs and displays real-time score predictions.',
    icon: FlaskConical,
    color: '#c084fc',
    glow: 'rgba(192, 132, 252, 0.2)',
  },
  {
    step: '06',
    id: 'deployment',
    title: 'Docker & Render Deployment',
    desc: 'Containerizes the complete application using Docker and deploys it live on Render.',
    icon: CloudUpload,
    color: '#e879f9',
    glow: 'rgba(232, 121, 249, 0.2)',
  },
]

// Project Highlights — 8 items in 2-column grid
const HIGHLIGHTS = [
  'Modular ML architecture',
  'Automated data ingestion',
  'Data preprocessing pipelines',
  'Seven regression algorithms compared',
  'GridSearchCV hyperparameter tuning',
  'Flask web application',
  'Docker containerization',
  'Deployment on Render',
]

// Technology stack badges
const TECHNOLOGIES = [
  'Python',
  'Pandas',
  'NumPy',
  'Scikit-learn',
  'CatBoost',
  'XGBoost',
  'Flask',
  'Docker',
  'Render',
]

export default function FeaturedProject() {
  return (
    <article className="featured-project-card card" aria-labelledby="featured-project-title">
      {/* Background glow effects */}
      <div className="featured-project-glow" aria-hidden="true" />
      <div className="featured-project-glow-left" aria-hidden="true" />

      {/* ── 1. FULL-WIDTH HEADER ── */}
      <div className="fp-header">
        <div className="fp-header__badges">
          <span className="badge badge--featured">
            <Star size={11} className="badge-star" />
            FEATURED PROJECT
          </span>
          <span className="badge badge--category fp-header__badge-right">
            END-TO-END MACHINE LEARNING
          </span>
        </div>

        <h3 id="featured-project-title" className="featured-title">
          <span className="featured-title__accent">StudentInsight</span> – Student Performance Prediction
        </h3>

        <p className="featured-desc">
          Developed an end-to-end machine learning application that predicts a student&apos;s
          mathematics score based on demographic information, parental education, lunch type,
          test preparation status, and previous reading and writing scores.
        </p>
      </div>

      {/* ── 2. PROJECT OVERVIEW & ML WORKFLOW (FULL WIDTH) ── */}
      <div className="fp-workflow-section">
        <div className="fp-section-header">
          <div className="fp-section-title-wrap">
            <Sparkles size={16} className="fp-section-icon" />
            <h4 className="fp-section-title">End-to-End Machine Learning Workflow</h4>
          </div>
          <span className="fp-section-subtitle">6 Modular Pipeline Stages</span>
        </div>

        {/* 6 Stages Grid with sequence numbers and visual indicators */}
        <div className="fp-workflow-grid">
          {WORKFLOW_STAGES.map((stage) => {
            const Icon = stage.icon
            return (
              <div
                key={stage.id}
                className="fp-stage-card"
                style={{
                  '--stage-color': stage.color,
                  '--stage-glow': stage.glow,
                }}
              >
                <div className="fp-stage-header">
                  <span className="fp-stage-num">{stage.step}</span>
                  <div className="fp-stage-icon-wrap">
                    <Icon size={18} />
                  </div>
                </div>

                <h5 className="fp-stage-title">{stage.title}</h5>
                <p className="fp-stage-desc">{stage.desc}</p>
              </div>
            )
          })}
        </div>

        {/* Single Prominent Button Pair (Placed once after workflow) */}
        <div className="featured-actions">
          <a
            href="https://github.com/CreatorSubodh/mlproject"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost featured-btn featured-btn--github"
            aria-label="GitHub Repository for Student Performance Prediction (opens in new tab)"
          >
            <Github size={16} />
            <span>GitHub Repository</span>
          </a>

          <a
            href="https://mlproject-whnx.onrender.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary featured-btn featured-btn--demo"
            aria-label="Live Demo on Render for Student Performance Prediction (opens in new tab)"
          >
            <ArrowUpRight size={16} />
            <span>Live Demo on Render ↗</span>
          </a>
        </div>
      </div>

      {/* ── 3. PROJECT HIGHLIGHTS (2-COLUMN GRID) ── */}
      <div className="fp-highlights">
        <div className="fp-section-header">
          <h4 className="fp-section-title">Project Highlights</h4>
        </div>

        <div className="fp-highlights-grid">
          {HIGHLIGHTS.map((item) => (
            <div key={item} className="fp-highlight-item">
              <CheckCircle2 size={16} className="fp-highlight-check" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── 4. TECHNOLOGY STACK ── */}
      <div className="fp-techstack">
        <div className="fp-section-header">
          <h4 className="fp-section-title">Technology Stack</h4>
        </div>

        <div className="tech-tags">
          {TECHNOLOGIES.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}
