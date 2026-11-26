import { useState, useEffect, useRef, useCallback } from 'react'
import { Github, ExternalLink, ChevronLeft, ChevronRight, Rocket } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import FeaturedProject from './FeaturedProject'
import ProjectArchitecture from './ProjectArchitecture'
import './Projects.css'

/**
 * OTHER ML & DL PROJECTS DATA
 * ─────────────────────────────────────────────────────────
 * Preserving all 5 existing projects in the animated carousel.
 * ─────────────────────────────────────────────────────────
 */
const CAROUSEL_PROJECTS = [
  {
    id: 'holiday-package',
    title: 'Holiday Package Purchase Prediction',
    category: 'Machine Learning',
    model: 'Random Forest Classifier',
    description:
      'Built a Random Forest model to predict whether a customer is likely to purchase a holiday package.',
    fullDescription:
      'Built a Random Forest classification model to predict whether a customer is likely to purchase a holiday package. Performed data cleaning, exploratory data analysis, feature engineering, preprocessing, model comparison, hyperparameter tuning, and model evaluation.',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'RandomizedSearchCV'],
    github: 'https://github.com/CreatorSubodh/holiday-package-prediciton',
    demo: 'https://holiday-package-prediciton.streamlit.app/#holiday-package-purchase-prediction',
  },
  {
    id: 'ann-churn',
    title: 'ANN-Based Customer Churn Prediction',
    category: 'Deep Learning',
    model: 'ANN (Classification)',
    description:
      'Developed a Deep Learning (ANN) model to predict whether a bank customer is likely to churn.',
    fullDescription:
      'Developed a Deep Learning model using an Artificial Neural Network (ANN) to predict whether a bank customer is likely to leave the bank. Implemented data preprocessing, categorical encoding, feature scaling, and neural network training using TensorFlow and Keras. Integrated the trained model into a Streamlit application for real-time churn probability prediction.',
    tags: ['Python', 'TensorFlow', 'Keras', 'NumPy', 'Pandas', 'Scikit-learn', 'Streamlit'],
    github: 'https://github.com/CreatorSubodh/ANN-Classification-Churn',
    demo: 'https://ann-classification-churn-wbkacntovcovnav3nrbyzr.streamlit.app/',
  },
  {
    id: 'ann-salary',
    title: 'ANN-Based Customer Salary Prediction',
    category: 'Deep Learning',
    model: 'ANN (Regression)',
    description:
      'Developed an ANN regression model to predict customer salaries using demographic and banking data.',
    fullDescription:
      'Developed an Artificial Neural Network (ANN) regression model to predict customer salaries using demographic and banking-related features. Implemented categorical encoding, feature scaling, neural network training, and hyperparameter tuning using GridSearchCV. Integrated the trained model into a Streamlit application for real-time salary predictions.',
    tags: ['Python', 'TensorFlow', 'Keras', 'Scikit-learn', 'SciKeras', 'Pandas', 'NumPy', 'Streamlit'],
    github: 'https://github.com/CreatorSubodh/ANN-Regression-Salary-Prediction',
    demo: 'https://ann-regression-salary-prediction-6pluwwen84hu3mwckcxnjd.streamlit.app/',
  },
  {
    id: 'churn',
    title: 'Telecom Customer Churn Prediction',
    category: 'Machine Learning',
    model: 'Logistic Regression',
    description:
      'Built a customer churn prediction model using Logistic Regression, data preprocessing, and feature engineering.',
    fullDescription:
      'Built a customer churn prediction model using Logistic Regression. Performed data cleaning, EDA, preprocessing, feature engineering, and model evaluation.',
    tags: ['Python', 'Scikit-learn', 'Streamlit'],
    github: 'https://github.com/CreatorSubodh/telco-churn-prediction',
    demo: 'https://ml-telco-churn-prediction.streamlit.app/',
  },
  {
    id: 'forest-fire',
    title: 'Algerian Forest Fire FWI Prediction',
    category: 'Machine Learning',
    model: 'Linear Regression',
    description:
      'Built a Linear Regression model to predict the Fire Weather Index (FWI) using weather and fire-weather indicators.',
    fullDescription:
      'Built a Linear Regression model to predict the Fire Weather Index (FWI) using weather and fire-weather indicators. Performed data preprocessing, EDA, feature selection, feature scaling, model training and evaluation, and deployed the model using Streamlit.',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'Streamlit'],
    github: 'https://github.com/CreatorSubodh/forest-fire-fwi-prediction',
    demo: 'https://forest-fire-fwi-prediction.streamlit.app/',
  },
]

function ProjectCard({ project, isActive, isNeighbor, onClickNeighbor }) {
  const { title, category, model, description, github, demo } = project
  const isRegression = model.includes('Regression')
  const isDeepLearning = category === 'Deep Learning'

  return (
    <article
      className={`project-card card ${isActive ? 'project-card--active' : ''} ${
        isNeighbor ? 'project-card--neighbor' : ''
      } ${isDeepLearning ? 'project-card--deep-learning' : ''}`}
      onClick={isNeighbor ? onClickNeighbor : undefined}
      aria-hidden={!isActive}
    >
      {/* Header Badges */}
      <div className="project-card__header">
        <span className="project-card__category tag">{category}</span>
        {model && (
          <span
            className={`project-card__model ${
              isRegression ? 'project-card__model--regression' : ''
            }`}
          >
            {model}
          </span>
        )}
      </div>

      {/* Content */}
      <h3 className="project-card__title">{title}</h3>
      <p className="project-card__desc">{description}</p>

      {/* Actions */}
      <div className="project-card__actions">
        {github ? (
          <a
            href={github}
            className="btn btn-ghost carousel-card-btn carousel-card-btn--github"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`GitHub repository for ${title} (opens in new tab)`}
            tabIndex={isActive ? 0 : -1}
          >
            <Github size={14} />
            <span>GitHub</span>
          </a>
        ) : (
          <span
            className="btn btn-ghost carousel-card-btn project-card__btn--disabled"
            aria-disabled="true"
          >
            <Github size={14} />
            <span>GitHub</span>
          </span>
        )}

        {demo && (
          <a
            href={demo}
            className="btn btn-primary carousel-card-btn carousel-card-btn--demo"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Live demo for ${title} (opens in new tab)`}
            tabIndex={isActive ? 0 : -1}
          >
            <ExternalLink size={14} />
            <span>Live Demo</span>
          </a>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  const headingRef = useInView()
  const featuredRef = useInView()
  const archRef = useInView()
  const carouselRef = useInView()

  const [activeIndex, setActiveIndex] = useState(1) // Default to index 1 (ANN-Based Customer Churn Prediction as center in mockup)
  const [isPaused, setIsPaused] = useState(false)
  const [isInteracting, setIsInteracting] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [stageHeight, setStageHeight] = useState(380)

  const cardRefs = useRef([])
  const timerRef = useRef(null)
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)
  const isSwiping = useRef(false)

  const total = CAROUSEL_PROJECTS.length

  // Check prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)
    const handler = (e) => setPrefersReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  // Navigation handlers
  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total)
  }, [total])

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }, [total])

  const goToSlide = useCallback((index) => {
    setActiveIndex(index)
  }, [])

  // Dynamic height measurement
  useEffect(() => {
    const updateHeight = () => {
      let maxH = 340
      cardRefs.current.forEach((el) => {
        if (el) {
          const h = el.scrollHeight || el.offsetHeight
          if (h > maxH) maxH = h
        }
      })
      setStageHeight(maxH + 16)
    }

    updateHeight()
    window.addEventListener('resize', updateHeight)
    return () => window.removeEventListener('resize', updateHeight)
  }, [])

  // Autoplay timer
  useEffect(() => {
    if (isPaused || isInteracting || prefersReducedMotion) {
      if (timerRef.current) clearInterval(timerRef.current)
      return
    }

    timerRef.current = setInterval(() => {
      nextSlide()
    }, 4500)

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [isPaused, isInteracting, prefersReducedMotion, nextSlide])

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      prevSlide()
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      nextSlide()
    }
  }

  // Touch handlers
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
    touchEndX.current = e.touches[0].clientX
    isSwiping.current = true
    setIsInteracting(true)
  }

  const handleTouchMove = (e) => {
    if (!isSwiping.current) return
    touchEndX.current = e.touches[0].clientX
  }

  const handleTouchEnd = () => {
    if (!isSwiping.current) return
    isSwiping.current = false
    setIsInteracting(false)

    const deltaX = touchStartX.current - touchEndX.current
    const threshold = 40

    if (Math.abs(deltaX) > threshold) {
      if (deltaX > 0) {
        nextSlide()
      } else {
        prevSlide()
      }
    }
  }

  // Circular offset calculation
  const getDiff = (index) => {
    let diff = index - activeIndex
    if (diff > total / 2) diff -= total
    if (diff < -total / 2) diff += total
    return diff
  }

  return (
    <section id="projects" className="projects-section" aria-labelledby="projects-heading">
      <div className="container">
        {/* Section Heading matching reference mockup */}
        <div className="section-heading section-heading--centered fade-in" ref={headingRef}>
          <div className="label-pill">
            <Rocket size={13} className="label-pill-icon" />
            <span>Projects</span>
          </div>

          <div className="featured-section-title-wrapper">
            <span className="divider-line" aria-hidden="true" />
            <h2 id="projects-heading">Featured Project</h2>
            <span className="divider-line" aria-hidden="true" />
          </div>

          <p>
            A complete end-to-end machine learning project, from data processing to deployment.
          </p>
        </div>

        {/* 1. Featured End-to-End ML Project (StudentInsight 3-column layout) */}
        <div className="featured-wrapper fade-in" ref={featuredRef}>
          <FeaturedProject />
        </div>

        {/* 2. Expandable Project Architecture (Preserved interactive directory tree) */}
        <div className="architecture-wrapper fade-in" ref={archRef}>
          <ProjectArchitecture />
        </div>

        {/* 3. Section Divider for Other Projects Carousel */}
        <div className="carousel-section-divider fade-in">
          <span className="divider-line" aria-hidden="true" />
          <h3 className="divider-title">Other Projects</h3>
          <span className="divider-line" aria-hidden="true" />
        </div>

        <p className="carousel-section-subtitle fade-in">
          Explore my other machine learning and deep learning projects.
        </p>

        {/* Other Projects Carousel */}
        <div
          className="project-carousel fade-in"
          ref={carouselRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="More Machine Learning Projects Carousel"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setIsPaused(false)
            }
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Stage Wrapper */}
          <div
            className="project-carousel__stage"
            style={{ minHeight: `${stageHeight}px` }}
          >
            {/* Desktop Side Navigation Buttons */}
            <button
              className="carousel-side-btn carousel-side-btn--prev"
              onClick={prevSlide}
              aria-label="Previous project"
              tabIndex={0}
            >
              <ChevronLeft size={20} />
            </button>

            <button
              className="carousel-side-btn carousel-side-btn--next"
              onClick={nextSlide}
              aria-label="Next project"
              tabIndex={0}
            >
              <ChevronRight size={20} />
            </button>

            {/* Slides Track */}
            {CAROUSEL_PROJECTS.map((project, index) => {
              const diff = getDiff(index)
              const isActive = diff === 0
              const isNeighbor = Math.abs(diff) === 1

              return (
                <div
                  key={project.id}
                  ref={(el) => (cardRefs.current[index] = el)}
                  className={`carousel-slide carousel-slide--pos-${diff} ${
                    isActive ? 'carousel-slide--active' : ''
                  } ${isNeighbor ? 'carousel-slide--neighbor' : ''}`}
                  style={{
                    zIndex: isActive ? 10 : isNeighbor ? 5 : 1,
                  }}
                >
                  <ProjectCard
                    project={project}
                    isActive={isActive}
                    isNeighbor={isNeighbor}
                    onClickNeighbor={() => (diff === 1 ? nextSlide() : prevSlide())}
                  />
                </div>
              )
            })}
          </div>

          {/* Bottom Pagination Dots */}
          <div className="project-carousel__controls" aria-label="Carousel navigation">
            <div className="carousel-dots" role="tablist" aria-label="Select a project">
              {CAROUSEL_PROJECTS.map((project, idx) => (
                <button
                  key={project.id}
                  role="tab"
                  className={`carousel-dot ${idx === activeIndex ? 'carousel-dot--active' : ''}`}
                  onClick={() => goToSlide(idx)}
                  aria-selected={idx === activeIndex}
                  aria-label={`Go to project ${idx + 1}: ${project.title}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
