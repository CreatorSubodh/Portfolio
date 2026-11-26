import { useState } from 'react'
import { Sparkles, Gauge } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import './MLAlgorithms.css'

/**
 * ML ALGORITHMS & TOPICS DATA
 * ─────────────────────────────────────────────────────────
 * Categories:
 *   - Classification
 *   - Regression
 *   - Ensemble
 *   - Boosting
 *   - Unsupervised
 *   - Dimensionality Reduction
 *   - Deep Learning
 *   - Evaluation (metrics displayed separately)
 * ─────────────────────────────────────────────────────────
 */
const ALGORITHMS = [
  // Supervised: Regression & Classification
  { name: 'Linear Regression', tags: ['Regression'], isEvaluation: false },
  { name: 'Logistic Regression', tags: ['Classification'], isEvaluation: false },
  { name: 'K-Nearest Neighbors (KNN)', tags: ['Classification', 'Regression'], isEvaluation: false },
  { name: 'Naive Bayes', tags: ['Classification'], isEvaluation: false },
  { name: 'Support Vector Machine (SVM)', tags: ['Classification', 'Regression'], isEvaluation: false },
  { name: 'Decision Tree', tags: ['Classification', 'Regression'], isEvaluation: false },

  // Ensemble & Boosting
  { name: 'Random Forest', tags: ['Classification', 'Regression', 'Ensemble'], isEvaluation: false },
  { name: 'AdaBoost', tags: ['Classification', 'Regression', 'Ensemble', 'Boosting'], isEvaluation: false },
  { name: 'Gradient Boosting', tags: ['Classification', 'Regression', 'Ensemble', 'Boosting'], isEvaluation: false },
  { name: 'XGBoost', tags: ['Classification', 'Regression', 'Ensemble', 'Boosting'], isEvaluation: false },

  // Unsupervised Learning
  { name: 'K-Means Clustering', tags: ['Unsupervised'], isEvaluation: false },
  { name: 'Hierarchical Clustering', tags: ['Unsupervised'], isEvaluation: false },
  { name: 'DBSCAN', tags: ['Unsupervised'], isEvaluation: false },
  { name: 'Anomaly Detection', tags: ['Unsupervised'], isEvaluation: false },

  // Dimensionality Reduction
  { name: 'Principal Component Analysis (PCA)', tags: ['Dimensionality Reduction', 'Unsupervised'], isEvaluation: false },

  // Deep Learning
  { name: 'Artificial Neural Network (ANN)', tags: ['Deep Learning', 'Classification', 'Regression'], isEvaluation: false },

  // Clustering Evaluation (Evaluation Technique — displayed separately)
  {
    name: 'Silhouette Score',
    tags: ['Evaluation'],
    isEvaluation: true,
    description: 'Clustering validation metric measuring cluster cohesion & separation',
  },
]

const FILTERS = [
  'All',
  'Classification',
  'Regression',
  'Ensemble',
  'Boosting',
  'Unsupervised',
  'Dimensionality Reduction',
  'Deep Learning',
  'Evaluation',
]

const TAG_STYLES = {
  Classification: {
    color: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.1)',
    border: 'rgba(56, 189, 248, 0.25)',
  },
  Regression: {
    color: '#a78bfa',
    bg: 'rgba(167, 139, 250, 0.1)',
    border: 'rgba(167, 139, 250, 0.25)',
  },
  Ensemble: {
    color: '#22d3ee',
    bg: 'rgba(34, 211, 238, 0.1)',
    border: 'rgba(34, 211, 238, 0.25)',
  },
  Boosting: {
    color: '#fbbf24',
    bg: 'rgba(251, 191, 36, 0.1)',
    border: 'rgba(251, 191, 36, 0.25)',
  },
  Unsupervised: {
    color: '#34d399',
    bg: 'rgba(52, 211, 153, 0.1)',
    border: 'rgba(52, 211, 153, 0.25)',
  },
  'Dimensionality Reduction': {
    color: '#818cf8',
    bg: 'rgba(129, 140, 248, 0.1)',
    border: 'rgba(129, 140, 248, 0.25)',
  },
  'Deep Learning': {
    color: '#e879f9',
    bg: 'rgba(232, 121, 249, 0.1)',
    border: 'rgba(232, 121, 249, 0.25)',
  },
  Evaluation: {
    color: '#f43f5e',
    bg: 'rgba(244, 63, 94, 0.1)',
    border: 'rgba(244, 63, 94, 0.25)',
  },
}

function AlgoTag({ label }) {
  const s = TAG_STYLES[label] || {}
  return (
    <span
      className="algo-tag"
      style={{ color: s.color, background: s.bg, borderColor: s.border }}
    >
      {label}
    </span>
  )
}

function AlgoCard({ name, tags, description }) {
  return (
    <div className="algo-card card">
      <div className="algo-card__content">
        <p className="algo-card__name">{name}</p>
        {description && <p className="algo-card__desc">{description}</p>}
      </div>
      <div className="algo-card__tags">
        {tags.map((t) => (
          <AlgoTag key={t} label={t} />
        ))}
      </div>
    </div>
  )
}

export default function MLAlgorithms() {
  const [active, setActive] = useState('All')
  const headingRef = useInView()

  // Separate algorithm models from evaluation techniques
  const filteredAlgos = ALGORITHMS.filter((item) => {
    if (item.isEvaluation) return false
    if (active === 'All') return true
    return item.tags.includes(active)
  })

  const filteredEvaluation = ALGORITHMS.filter((item) => {
    if (!item.isEvaluation) return false
    if (active === 'All' || active === 'Evaluation') return true
    return item.tags.includes(active)
  })

  return (
    <section id="ml" aria-labelledby="ml-heading">
      <div className="container">
        <div className="section-heading fade-in" ref={headingRef}>
          <span className="label">Machine Learning</span>
          <h2 id="ml-heading">Algorithms I&apos;ve Learned</h2>
          <p>
            A growing collection of supervised learning, unsupervised learning, and deep learning
            techniques I&apos;ve studied and practiced.
          </p>
        </div>

        {/* Dynamic Category Filter Bar */}
        <div className="ml-filters" role="group" aria-label="Filter algorithms by category">
          {FILTERS.map((f) => {
            const count =
              f === 'All'
                ? ALGORITHMS.length
                : ALGORITHMS.filter((a) => a.tags.includes(f)).length

            return (
              <button
                key={f}
                className={`ml-filter-btn ${active === f ? 'ml-filter-btn--active' : ''}`}
                onClick={() => setActive(f)}
                aria-pressed={active === f}
              >
                {f}
                <span className="ml-filter-count">{count}</span>
              </button>
            )
          })}
        </div>

        {/* Algorithm Grid */}
        {filteredAlgos.length > 0 && (
          <div className="algo-grid" key={active}>
            {filteredAlgos.map((algo, i) => (
              <div
                key={algo.name}
                className="algo-grid__item"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <AlgoCard {...algo} />
              </div>
            ))}
          </div>
        )}

        {/* Evaluation Techniques (Displayed separately from algorithms) */}
        {filteredEvaluation.length > 0 && (
          <div className="algo-eval-section">
            <div className="algo-eval-header">
              <div className="algo-eval-title-wrap">
                <Gauge size={18} className="algo-eval-icon" />
                <h3 className="algo-eval-title">Evaluation Techniques</h3>
              </div>
              <span className="algo-eval-badge">Clustering &amp; Model Metrics</span>
            </div>

            <div className="algo-grid">
              {filteredEvaluation.map((evalItem, i) => (
                <div
                  key={evalItem.name}
                  className="algo-grid__item"
                  style={{ animationDelay: `${i * 40}ms` }}
                >
                  <AlgoCard {...evalItem} />
                </div>
              ))}
            </div>
          </div>
        )}

        {filteredAlgos.length === 0 && filteredEvaluation.length === 0 && (
          <p className="ml-empty">No algorithms or techniques match this filter.</p>
        )}

        <p className="ml-note fade-in" ref={useInView()}>
          More algorithms and advanced deep learning techniques will be added as I continue learning.
        </p>
      </div>
    </section>
  )
}
