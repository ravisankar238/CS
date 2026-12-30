import { useEffect, useMemo, useState } from 'react'
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  Circle,
  FileText,
  FlaskConical,
  HelpCircle,
  Lightbulb,
  Moon,
  Printer,
  RotateCcw,
  Search,
  Sigma,
  Sparkles,
  StickyNote,
  Sun,
  Timer,
  Wrench,
} from 'lucide-react'
import { GATE_CS_SECTIONS } from './data/syllabus'
import { EXAM_TIPS, type TipCategory } from './data/tips'
import { QUIZ_QUESTIONS } from './data/quiz'
import { MathText } from './components/MathText'
import { LabsPanel } from './components/LabsPanel'
import { PyqPanel } from './components/PyqPanel'
import { AiAssistant } from './components/AiAssistant'

type TabId = 'syllabus' | 'tips' | 'formulas' | 'labs' | 'pyqs' | 'ai' | 'quiz'

const STORAGE_COMPLETED = 'gate-cs-completed'
const STORAGE_BOOKMARKS = 'gate-cs-bookmarks'
const STORAGE_NOTES = 'gate-cs-notes'
const STORAGE_THEME = 'gate-cs-theme'

export default function App() {
  const [tab, setTab] = useState<TabId>('syllabus')
  const [search, setSearch] = useState('')
  const [selectedSectionId, setSelectedSectionId] = useState<string>(GATE_CS_SECTIONS[0].id)
  const [tipFilter, setTipFilter] = useState<TipCategory | 'All' | 'Saved'>('All')
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem(STORAGE_THEME)
    return saved === 'light' ? 'light' : 'dark'
  })

  const [completed, setCompleted] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_COMPLETED) || '[]')
    } catch {
      return []
    }
  })

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_BOOKMARKS) || '[]')
    } catch {
      return []
    }
  })

  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [notes, setNotes] = useState<Record<string, string>>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_NOTES) || '{}')
    } catch {
      return {}
    }
  })
  const [quizSeconds, setQuizSeconds] = useState(15 * 60)
  const [timerRunning, setTimerRunning] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_NOTES, JSON.stringify(notes))
  }, [notes])

  useEffect(() => {
    if (!timerRunning || quizSeconds <= 0) return
    const id = window.setInterval(() => {
      setQuizSeconds((s) => (s > 0 ? s - 1 : 0))
    }, 1000)
    return () => window.clearInterval(id)
  }, [timerRunning, quizSeconds])

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60)
    const s = sec % 60
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem(STORAGE_THEME, theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem(STORAGE_COMPLETED, JSON.stringify(completed))
  }, [completed])

  useEffect(() => {
    localStorage.setItem(STORAGE_BOOKMARKS, JSON.stringify(bookmarks))
  }, [bookmarks])

  const toggleCompleted = (id: string) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const progressPct = Math.round((completed.length / GATE_CS_SECTIONS.length) * 100)

  const filteredSections = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return GATE_CS_SECTIONS
    return GATE_CS_SECTIONS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.overview.toLowerCase().includes(q) ||
        s.topics.some(
          (t) =>
            t.title.toLowerCase().includes(q) ||
            t.summary.toLowerCase().includes(q) ||
            t.keyPoints.some((p) => p.toLowerCase().includes(q)),
        ),
    )
  }, [search])

  const activeSection =
    filteredSections.find((s) => s.id === selectedSectionId) ??
    filteredSections[0] ??
    GATE_CS_SECTIONS[0]

  const filteredTips = useMemo(() => {
    const q = search.trim().toLowerCase()
    return EXAM_TIPS.filter((tip) => {
      if (tipFilter === 'Saved' && !bookmarks.includes(tip.id)) return false
      if (tipFilter !== 'All' && tipFilter !== 'Saved' && tip.category !== tipFilter) {
        return false
      }
      if (!q) return true
      return (
        tip.title.toLowerCase().includes(q) ||
        tip.detail.toLowerCase().includes(q) ||
        tip.subject.toLowerCase().includes(q)
      )
    })
  }, [search, tipFilter, bookmarks])

  const allFormulas = useMemo(() => {
    const q = search.trim().toLowerCase()
    return GATE_CS_SECTIONS.flatMap((section) =>
      section.formulas
        .filter(
          (f) =>
            !q ||
            f.label.toLowerCase().includes(q) ||
            section.title.toLowerCase().includes(q) ||
            (f.note && f.note.toLowerCase().includes(q)),
        )
        .map((f) => ({ ...f, sectionTitle: section.title, sectionCode: section.code })),
    )
  }, [search])

  const quizScore = useMemo(() => {
    let score = 0
    let attempted = 0
    for (const q of QUIZ_QUESTIONS) {
      if (answers[q.id] === undefined) continue
      attempted++
      if (answers[q.id] === q.answerIndex) {
        score += q.marks
      } else {
        score -= q.marks / 3
      }
    }
    return { score, attempted, totalMarks: QUIZ_QUESTIONS.reduce((a, b) => a + b.marks, 0) }
  }, [answers])

  return (
    <div className="shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">
            <BookOpen size={18} />
          </div>
          <div>
            <h1>GATE CS Studio</h1>
            <p className="brand-sub">Computer Science &amp; Information Technology</p>
          </div>
        </div>

        <div className="topbar-actions">
          <div className="search-box">
            <Search size={15} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search topics, formulas, tips..."
              aria-label="Search syllabus"
            />
          </div>
          <button
            className="icon-btn"
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            aria-label="Toggle theme"
            title="Toggle light/dark theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>

      <nav className="nav-tabs" aria-label="Primary sections">
        <button
          className={`tab-btn ${tab === 'syllabus' ? 'active' : ''}`}
          onClick={() => setTab('syllabus')}
        >
          <FlaskConical size={16} />
          Syllabus &amp; Details
        </button>
        <button
          className={`tab-btn ${tab === 'tips' ? 'active' : ''}`}
          onClick={() => setTab('tips')}
        >
          <Lightbulb size={16} />
          Tips &amp; Tricks ({EXAM_TIPS.length})
        </button>
        <button
          className={`tab-btn ${tab === 'formulas' ? 'active' : ''}`}
          onClick={() => setTab('formulas')}
        >
          <Sigma size={16} />
          Formula Sheet
        </button>
        <button
          className={`tab-btn ${tab === 'labs' ? 'active' : ''}`}
          onClick={() => setTab('labs')}
        >
          <Wrench size={16} />
          Visual Labs
        </button>
        <button
          className={`tab-btn ${tab === 'pyqs' ? 'active' : ''}`}
          onClick={() => setTab('pyqs')}
        >
          <FileText size={16} />
          Important Topics &amp; PYQs
        </button>
        <button
          className={`tab-btn ${tab === 'ai' ? 'active' : ''}`}
          onClick={() => setTab('ai')}
        >
          <Sparkles size={16} />
          AI Tutor
        </button>
        <button
          className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`}
          onClick={() => setTab('quiz')}
        >
          <HelpCircle size={16} />
          Quick Quiz
        </button>
      </nav>

      <section className="progress-strip" aria-label="Study progress">
        <div className="progress-info">
          <span>
            Progress: <strong>{completed.length}</strong> / {GATE_CS_SECTIONS.length} sections completed
          </span>
          <span>{progressPct}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </section>

      <main className="content">
        {tab === 'syllabus' && (
          <div className="syllabus-layout">
            <aside className="section-list" aria-label="GATE CS Sections">
              {filteredSections.map((section) => {
                const isDone = completed.includes(section.id)
                const isActive = activeSection.id === section.id
                return (
                  <button
                    key={section.id}
                    className={`section-nav-item ${isActive ? 'active' : ''}`}
                    onClick={() => setSelectedSectionId(section.id)}
                  >
                    <span className="section-code">{section.code}</span>
                    <span className="section-nav-title">{section.title}</span>
                    <span className={`done-dot ${isDone ? 'done' : ''}`}>
                      {isDone ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                    </span>
                  </button>
                )
              })}
            </aside>

            <article className="section-detail">
              <div className="detail-header">
                <div>
                  <div className="meta-row">
                    <span className="pill">Section {activeSection.code}</span>
                    <span className="pill accent">{activeSection.weightage}</span>
                    <span className="pill">{activeSection.difficulty}</span>
                  </div>
                  <h2>{activeSection.title}</h2>
                  <p className="detail-overview">{activeSection.overview}</p>
                </div>
                <button
                  className={`complete-btn ${completed.includes(activeSection.id) ? 'completed' : ''}`}
                  onClick={() => toggleCompleted(activeSection.id)}
                >
                  {completed.includes(activeSection.id) ? (
                    <>
                      <CheckCircle2 size={16} /> Completed
                    </>
                  ) : (
                    <>
                      <Circle size={16} /> Mark Complete
                    </>
                  )}
                </button>
              </div>

              <div className="detail-block">
                <h3>Core Topics &amp; Key Details</h3>
                <div className="topic-grid">
                  {activeSection.topics.map((topic) => (
                    <div key={topic.title} className="topic-card">
                      <h4>{topic.title}</h4>
                      <p>{topic.summary}</p>
                      <ul>
                        {topic.keyPoints.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="detail-block">
                <h3>Essential Formulas</h3>
                <div className="formula-grid">
                  {activeSection.formulas.map((f) => (
                    <div key={f.label} className="formula-card">
                      <div className="formula-label">{f.label}</div>
                      <div className="formula-math">
                        <MathText latex={f.latex} display />
                      </div>
                      {f.note && <div className="formula-note">{f.note}</div>}
                    </div>
                  ))}
                </div>
              </div>

              <div className="detail-block tips-callout">
                <h3>
                  <Lightbulb size={17} /> Section Tips &amp; Shortcuts
                </h3>
                <ul>
                  {activeSection.sectionTips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>

              <div className="detail-block notes-box">
                <h3>
                  <StickyNote size={17} /> My Study Notes (Saved Locally)
                </h3>
                <textarea
                  value={notes[activeSection.id] || ''}
                  onChange={(e) =>
                    setNotes((prev) => ({
                      ...prev,
                      [activeSection.id]: e.target.value,
                    }))
                  }
                  placeholder={`Write your key takeaways, weak areas, or shortcuts for ${activeSection.title}...`}
                  rows={4}
                />
              </div>
            </article>
          </div>
        )}

        {tab === 'tips' && (
          <section>
            <div className="filter-bar">
              {(['All', 'Shortcut', 'Trap', 'Memory Aid', 'Strategy', 'Saved'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    className={`filter-pill ${tipFilter === cat ? 'active' : ''}`}
                    onClick={() => setTipFilter(cat)}
                  >
                    {cat}
                    {cat === 'Saved' ? ` (${bookmarks.length})` : ''}
                  </button>
                ),
              )}
            </div>

            <div className="tips-grid">
              {filteredTips.map((tip) => {
                const isSaved = bookmarks.includes(tip.id)
                return (
                  <article key={tip.id} className="tip-card">
                    <div className="tip-card-top">
                      <span className={`category-tag tag-${tip.category.toLowerCase().replace(' ', '-')}`}>
                        {tip.category}
                      </span>
                      <button
                        className={`bookmark-btn ${isSaved ? 'saved' : ''}`}
                        onClick={() => toggleBookmark(tip.id)}
                        aria-label={isSaved ? 'Remove bookmark' : 'Bookmark tip'}
                      >
                        <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                    <div className="tip-subject">{tip.subject}</div>
                    <h3>{tip.title}</h3>
                    <p>{tip.detail}</p>
                    {tip.example && (
                      <div className="tip-example">
                        <strong>Example:</strong> {tip.example}
                      </div>
                    )}
                  </article>
                )
              })}
            </div>
          </section>
        )}

        {tab === 'formulas' && (
          <section className="formula-sheet">
            <div className="sheet-toolbar">
              <span>{allFormulas.length} formulas matching</span>
              <button className="tab-btn" onClick={() => window.print()}>
                <Printer size={15} /> Print Formula Sheet
              </button>
            </div>
            <div className="formula-grid large">
              {allFormulas.map((f) => (
                <div key={`${f.sectionCode}-${f.label}`} className="formula-card">
                  <div className="formula-meta">
                    <span className="pill">{f.sectionCode}</span>
                    <span>{f.sectionTitle}</span>
                  </div>
                  <div className="formula-label">{f.label}</div>
                  <div className="formula-math">
                    <MathText latex={f.latex} display />
                  </div>
                  {f.note && <div className="formula-note">{f.note}</div>}
                </div>
              ))}
            </div>
          </section>
        )}

        {tab === 'labs' && <LabsPanel />}

        {tab === 'pyqs' && <PyqPanel />}

        {tab === 'ai' && <AiAssistant />}

        {tab === 'quiz' && (
          <section className="quiz-section">
            <div className="quiz-header">
              <div>
                <h2>Quick Practice Quiz</h2>
                <p>Official GATE MCQ marking: +marks for correct, −marks/3 for wrong.</p>
              </div>
              <div className="quiz-controls">
                <button
                  className={`tab-btn ${timerRunning ? 'active' : ''}`}
                  onClick={() => setTimerRunning((r) => !r)}
                >
                  <Timer size={15} /> {formatTimer(quizSeconds)}
                </button>
                <div className="quiz-score-box">
                  <span>
                    Score: <strong>{quizScore.score.toFixed(2)}</strong> / {quizScore.totalMarks}
                  </span>
                  <button
                    className="icon-btn"
                    onClick={() => {
                      setAnswers({})
                      setQuizSeconds(15 * 60)
                      setTimerRunning(false)
                    }}
                    title="Reset quiz & timer"
                  >
                    <RotateCcw size={16} />
                  </button>
                </div>
              </div>
            </div>

            <div className="palette-bar" aria-label="Question palette">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const isDone = answers[q.id] !== undefined
                return (
                  <a
                    key={q.id}
                    href={`#quiz-${q.id}`}
                    className={`palette-btn ${isDone ? 'answered' : ''}`}
                  >
                    Q{idx + 1}
                  </a>
                )
              })}
            </div>

            <div className="quiz-list">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const chosen = answers[q.id]
                const isAnswered = chosen !== undefined
                return (
                  <article key={q.id} id={`quiz-${q.id}`} className="quiz-card">
                    <div className="meta-row">
                      <span className="pill">Q{idx + 1}</span>
                      <span className="pill accent">{q.subject}</span>
                      <span className="pill">{q.marks} Mark{q.marks > 1 ? 's' : ''}</span>
                    </div>
                    <h3>{q.question}</h3>
                    <div className="options-grid">
                      {q.options.map((opt, optIdx) => {
                        let cls = 'option-btn'
                        if (isAnswered) {
                          if (optIdx === q.answerIndex) cls += ' correct'
                          else if (optIdx === chosen) cls += ' wrong'
                        }
                        return (
                          <button
                            key={opt}
                            className={cls}
                            onClick={() =>
                              setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                            }
                          >
                            {opt}
                          </button>
                        )
                      })}
                    </div>
                    {isAnswered && (
                      <div className="explanation">
                        <strong>Explanation:</strong> {q.explanation}
                      </div>
                    )}
                  </article>
                )
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
