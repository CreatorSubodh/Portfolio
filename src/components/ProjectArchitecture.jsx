import { useState } from 'react'
import {
  Folder,
  FolderOpen,
  FileCode,
  FileText,
  File,
  ChevronDown,
  ChevronRight,
  Code2,
  Layers,
  Database,
  Cpu,
  Terminal,
  Server,
  FileSpreadsheet,
  CheckCircle2,
} from 'lucide-react'

// Explanations for key components
export const MODULE_EXPLANATIONS = {
  'data_ingestion.py': {
    name: 'data_ingestion.py',
    role: 'Data Pipeline',
    badge: 'Ingestion',
    color: '#38bdf8',
    summary: 'Loads the student dataset and splits it into training and testing datasets.',
    icon: Database,
  },
  'data_transformation.py': {
    name: 'data_transformation.py',
    role: 'Feature Engineering',
    badge: 'Preprocessing',
    color: '#22d3ee',
    summary: 'Handles missing values, categorical encoding, and numerical feature scaling.',
    icon: Layers,
  },
  'model_trainer.py': {
    name: 'model_trainer.py',
    role: 'Core ML Engine',
    badge: 'Training',
    color: '#a78bfa',
    summary: 'Compares regression algorithms and performs hyperparameter tuning.',
    icon: Cpu,
  },
  'train_pipeline.py': {
    name: 'train_pipeline.py',
    role: 'Orchestrator',
    badge: 'Pipeline',
    color: '#818cf8',
    summary: 'Coordinates the model training workflow.',
    icon: Terminal,
  },
  'predict_pipeline.py': {
    name: 'predict_pipeline.py',
    role: 'Inference Engine',
    badge: 'Inference',
    color: '#38bdf8',
    summary: 'Loads the trained model and preprocessor and generates predictions for new inputs.',
    icon: Code2,
  },
  'exception.py': {
    name: 'exception.py',
    role: 'Robustness',
    badge: 'Exception',
    color: '#f43f5e',
    summary: 'Handles custom exception management.',
    icon: FileCode,
  },
  'logger.py': {
    name: 'logger.py',
    role: 'Observability',
    badge: 'Logging',
    color: '#fbbf24',
    summary: 'Provides logging functionality for tracking application events.',
    icon: FileText,
  },
  'utils.py': {
    name: 'utils.py',
    role: 'Utilities',
    badge: 'Helper',
    color: '#34d399',
    summary: 'Contains reusable helper functions for model and data operations.',
    icon: FileCode,
  },
  'app.py': {
    name: 'app.py',
    role: 'Web Application',
    badge: 'Flask App',
    color: '#38bdf8',
    summary: 'Runs the Flask web application and handles prediction requests.',
    icon: Server,
  },
  'Dockerfile': {
    name: 'Dockerfile',
    role: 'Containerization',
    badge: 'Docker',
    color: '#22d3ee',
    summary: 'Defines the Docker environment for containerizing the application.',
    icon: Server,
  },
}

// Tree structure matching user project specification
const PROJECT_TREE = {
  name: 'ML Project',
  type: 'folder',
  id: 'root',
  children: [
    {
      name: 'artifacts',
      type: 'folder',
      id: 'artifacts',
      children: [
        { name: 'data.csv', type: 'data' },
        { name: 'train.csv', type: 'data' },
        { name: 'test.csv', type: 'data' },
        { name: 'model.pkl', type: 'binary' },
        { name: 'preprocessor.pkl', type: 'binary' },
      ],
    },
    {
      name: 'notebook',
      type: 'folder',
      id: 'notebook',
      children: [
        { name: 'EDA STUDENT PERFORMANCE.ipynb', type: 'notebook' },
        { name: 'MODEL TRAINING.ipynb', type: 'notebook' },
      ],
    },
    {
      name: 'src',
      type: 'folder',
      id: 'src',
      children: [
        {
          name: 'components',
          type: 'folder',
          id: 'src/components',
          children: [
            { name: 'data_ingestion.py', type: 'code', isKey: true },
            { name: 'data_transformation.py', type: 'code', isKey: true },
            { name: 'model_trainer.py', type: 'code', isKey: true },
          ],
        },
        {
          name: 'pipeline',
          type: 'folder',
          id: 'src/pipeline',
          children: [
            { name: 'predict_pipeline.py', type: 'code', isKey: true },
            { name: 'train_pipeline.py', type: 'code', isKey: true },
          ],
        },
        { name: 'exception.py', type: 'code', isKey: true },
        { name: 'logger.py', type: 'code', isKey: true },
        { name: 'utils.py', type: 'code', isKey: true },
      ],
    },
    {
      name: 'static',
      type: 'folder',
      id: 'static',
      children: [
        {
          name: 'css',
          type: 'folder',
          id: 'static/css',
          children: [{ name: 'style.css', type: 'style' }],
        },
      ],
    },
    {
      name: 'templates',
      type: 'folder',
      id: 'templates',
      children: [
        { name: 'home.html', type: 'html' },
        { name: 'index.html', type: 'html' },
      ],
    },
    { name: 'app.py', type: 'code', isKey: true },
    { name: 'Dockerfile', type: 'docker', isKey: true },
    { name: 'requirements.txt', type: 'config' },
    { name: 'setup.py', type: 'config' },
    { name: 'README.md', type: 'doc' },
  ],
}

function getFileIcon(type, isKey) {
  if (isKey) return <FileCode size={14} className="tree-file-icon tree-file-icon--key" />
  switch (type) {
    case 'data':
      return <FileSpreadsheet size={14} className="tree-file-icon tree-file-icon--data" />
    case 'notebook':
      return <FileCode size={14} className="tree-file-icon tree-file-icon--notebook" />
    case 'binary':
      return <File size={14} className="tree-file-icon tree-file-icon--binary" />
    case 'docker':
      return <Server size={14} className="tree-file-icon tree-file-icon--docker" />
    case 'html':
      return <FileText size={14} className="tree-file-icon tree-file-icon--html" />
    case 'style':
      return <FileText size={14} className="tree-file-icon tree-file-icon--style" />
    case 'config':
    case 'doc':
    default:
      return <FileText size={14} className="tree-file-icon" />
  }
}

export default function ProjectArchitecture() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [selectedFile, setSelectedFile] = useState('data_ingestion.py')
  const [openFolders, setOpenFolders] = useState({
    root: true,
    src: true,
    'src/components': true,
    'src/pipeline': true,
    artifacts: false,
    notebook: false,
    static: false,
    'static/css': false,
    templates: false,
  })

  const toggleFolder = (id) => {
    setOpenFolders((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const handleSelectFile = (fileName) => {
    if (MODULE_EXPLANATIONS[fileName]) {
      setSelectedFile(fileName)
    }
  }

  const renderTree = (node, depth = 0) => {
    if (node.type === 'folder') {
      const isOpen = Boolean(openFolders[node.id])
      return (
        <div key={node.id || node.name} className="tree-folder-group">
          <div
            className={`tree-item tree-folder ${isOpen ? 'tree-folder--open' : ''}`}
            style={{ paddingLeft: `${depth * 1.15 + 0.5}rem` }}
            onClick={() => toggleFolder(node.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                toggleFolder(node.id)
              }
            }}
          >
            <span className="tree-toggle">
              {isOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
            </span>
            {isOpen ? (
              <FolderOpen size={15} className="tree-icon tree-icon--folder" />
            ) : (
              <Folder size={15} className="tree-icon tree-icon--folder" />
            )}
            <span className="tree-name tree-name--folder">{node.name}/</span>
          </div>
          {isOpen && node.children && (
            <div className="tree-children">
              {node.children.map((child) => renderTree(child, depth + 1))}
            </div>
          )}
        </div>
      )
    }

    const isSelected = selectedFile === node.name
    const isKeyModule = Boolean(node.isKey)

    return (
      <div
        key={node.name}
        className={`tree-item tree-file ${isKeyModule ? 'tree-file--interactive' : ''} ${
          isSelected ? 'tree-file--selected' : ''
        }`}
        style={{ paddingLeft: `${depth * 1.15 + 1.25}rem` }}
        onClick={() => handleSelectFile(node.name)}
        role={isKeyModule ? 'button' : undefined}
        tabIndex={isKeyModule ? 0 : undefined}
        onKeyDown={(e) => {
          if (isKeyModule && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault()
            handleSelectFile(node.name)
          }
        }}
        title={isKeyModule ? `Click to view details for ${node.name}` : node.name}
      >
        {getFileIcon(node.type, isKeyModule)}
        <span className={`tree-name tree-name--file ${isKeyModule ? 'tree-name--key' : ''}`}>
          {node.name}
        </span>
        {isKeyModule && <span className="tree-key-dot" />}
      </div>
    )
  }

  return (
    <div className="project-architecture card">
      {/* Expand/Collapse Header Bar */}
      <button
        type="button"
        className="project-architecture__header"
        onClick={() => setIsExpanded((prev) => !prev)}
        aria-expanded={isExpanded}
        aria-controls="architecture-content"
      >
        <div className="project-architecture__title-group">
          <div className="project-architecture__icon-wrap">
            <Folder size={20} />
          </div>
          <div className="project-architecture__texts">
            <h3 className="project-architecture__title">Explore Project Architecture</h3>
            <p className="project-architecture__subtitle">
              A closer look at how the project is organized and the role of each component.
            </p>
          </div>
        </div>

        <div className="project-architecture__chevron">
          {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
        </div>
      </button>

      {/* Expandable Content Area */}
      {isExpanded && (
        <div id="architecture-content" className="project-architecture__body">
          <div className="architecture-layout">
            {/* Left Column: Interactive Directory Tree */}
            <div className="architecture-tree-panel">
              <div className="architecture-panel-header">
                <span className="architecture-panel-title">
                  <Terminal size={14} />
                  Directory Structure
                </span>
                <span className="architecture-hint">Click files to view details</span>
              </div>
              <div className="architecture-tree-scroller">
                <div className="architecture-tree-root">{renderTree(PROJECT_TREE)}</div>
              </div>
            </div>

            {/* Right Column: Key Components Explanation Panel */}
            <div className="architecture-details-panel">
              <div className="architecture-panel-header">
                <span className="architecture-panel-title">
                  <Code2 size={14} />
                  Key Components
                </span>
                <span className="architecture-count">
                  {Object.keys(MODULE_EXPLANATIONS).length} modules
                </span>
              </div>

              <div className="architecture-modules-list">
                {Object.entries(MODULE_EXPLANATIONS).map(([fileName, info]) => {
                  const Icon = info.icon
                  const isSelected = selectedFile === fileName

                  return (
                    <div
                      key={fileName}
                      className={`architecture-module-card ${
                        isSelected ? 'architecture-module-card--selected' : ''
                      }`}
                      onClick={() => setSelectedFile(fileName)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setSelectedFile(fileName)
                        }
                      }}
                    >
                      {/* Row 1: Icon + Filename on left, Category Badge on right */}
                      <div className="module-card__header">
                        <div className="module-card__title-group">
                          <span
                            className="module-card__icon"
                            style={{ color: info.color }}
                            aria-hidden="true"
                          >
                            <Icon size={18} />
                          </span>
                          <span className="module-card__filename">{info.name}</span>
                        </div>
                        <span className="module-card__badge">{info.badge}</span>
                      </div>

                      {/* Row 2: Full Component Description */}
                      <p className="module-card__desc">{info.summary}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
