import { useInView } from '../hooks/useInView'
import './Skills.css'

/**
 * SKILLS DATA
 * Organized by domain categories:
 * - Programming Languages
 * - Data Science & Visualization
 * - Machine Learning
 * - Deep Learning & AI
 * - Development & Deployment Tools
 */
const SKILLS = [
  // Programming Languages
  { name: 'Python', emoji: '🐍', category: 'Programming Languages' },
  { name: 'MySQL', emoji: '🗄️', category: 'Programming Languages' },

  // Data Science & Visualization
  { name: 'NumPy', emoji: '🔢', category: 'Data Science & Viz' },
  { name: 'Pandas', emoji: '🐼', category: 'Data Science & Viz' },
  { name: 'Matplotlib', emoji: '📊', category: 'Data Science & Viz' },
  { name: 'Seaborn', emoji: '🎨', category: 'Data Science & Viz' },

  // Machine Learning
  { name: 'Scikit-learn', emoji: '⚙️', category: 'Machine Learning' },

  // Deep Learning & AI
  { name: 'TensorFlow', emoji: '🧠', category: 'Deep Learning & AI' },
  { name: 'Keras', emoji: '⚡', category: 'Deep Learning & AI' },
  { name: 'Natural Language Processing (NLP)', emoji: '💬', category: 'Deep Learning & AI' },

  // Development & Deployment Tools
  { name: 'Git', emoji: '🌿', category: 'Tools & Deployment' },
  { name: 'GitHub', emoji: '🐙', category: 'Tools & Deployment' },
  { name: 'Flask', emoji: '🧪', category: 'Tools & Deployment' },
  { name: 'Streamlit', emoji: '🚀', category: 'Tools & Deployment' },
  { name: 'Docker', emoji: '🐳', category: 'Tools & Deployment' },
]

const CATEGORY_COLORS = {
  'Programming Languages': {
    bg: 'rgba(56, 189, 248, 0.08)',
    border: 'rgba(56, 189, 248, 0.25)',
    bar: '#38bdf8',
  },
  'Data Science & Viz': {
    bg: 'rgba(167, 139, 250, 0.08)',
    border: 'rgba(167, 139, 250, 0.25)',
    bar: '#a78bfa',
  },
  'Machine Learning': {
    bg: 'rgba(34, 211, 238, 0.08)',
    border: 'rgba(34, 211, 238, 0.25)',
    bar: '#22d3ee',
  },
  'Deep Learning & AI': {
    bg: 'rgba(232, 121, 249, 0.08)',
    border: 'rgba(232, 121, 249, 0.25)',
    bar: '#e879f9',
  },
  'Tools & Deployment': {
    bg: 'rgba(251, 191, 36, 0.07)',
    border: 'rgba(251, 191, 36, 0.2)',
    bar: '#fbbf24',
  },
}

function SkillCard({ name, emoji, category }) {
  const colors = CATEGORY_COLORS[category] || CATEGORY_COLORS['Tools & Deployment']
  return (
    <div
      className="skill-card card"
      style={{ '--card-bg': colors.bg, '--card-border': colors.border }}
    >
      <div className="skill-card__top">
        <span className="skill-card__emoji" role="img" aria-label={name}>
          {emoji}
        </span>
        <div className="skill-card__info">
          <p className="skill-card__name">{name}</p>
          <span className="skill-card__category" style={{ color: colors.bar }}>
            {category}
          </span>
        </div>
      </div>
    </div>
  )
}

export default function Skills() {
  const headingRef = useInView()
  const gridRef = useInView()

  return (
    <section id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-heading fade-in" ref={headingRef}>
          <span className="label">Tech Stack</span>
          <h2 id="skills-heading">Skills &amp; Tools</h2>
          <p>Technologies I work with to build data-driven and machine learning projects.</p>
        </div>

        <div className="skills-grid stagger-children" ref={gridRef}>
          {SKILLS.map((skill) => (
            <SkillCard key={skill.name} {...skill} />
          ))}
        </div>
      </div>
    </section>
  )
}
