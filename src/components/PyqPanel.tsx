import { useEffect, useState } from 'react'
import { CheckCircle2, Circle, ExternalLink, FileText, Flame } from 'lucide-react'
import { IMPORTANT_TOPICS, QUESTION_PAPERS } from '../data/pyqs'

const STORAGE_TOPICS = 'gate-cs-important-topics'

export function PyqPanel() {
  const [checked, setChecked] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_TOPICS) || '[]')
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_TOPICS, JSON.stringify(checked))
  }, [checked])

  const toggleTopic = (id: string) => {
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  return (
    <section className="pyq-layout">
      <article className="lab-card">
        <div className="lab-title">
          <Flame size={18} />
          <div>
            <h3>Most Important GATE CS Topics ({checked.length}/{IMPORTANT_TOPICS.length})</h3>
            <p>High-frequency exam topics — click any row to track your mastery.</p>
          </div>
        </div>

        <div className="topic-checklist">
          {IMPORTANT_TOPICS.map((item) => {
            const done = checked.includes(item.id)
            return (
              <button
                key={item.id}
                className={`check-row ${done ? 'done' : ''}`}
                onClick={() => toggleTopic(item.id)}
              >
                <span className={`done-dot ${done ? 'done' : ''}`}>
                  {done ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                </span>
                <div className="check-main">
                  <div className="check-title">{item.topic}</div>
                  <div className="check-meta">
                    <span>{item.subject}</span>
                    <span>• {item.avgQuestions}</span>
                  </div>
                </div>
                <span className="pill accent">{item.priority}</span>
              </button>
            )
          })}
        </div>
      </article>

      <article className="lab-card">
        <div className="lab-title">
          <FileText size={18} />
          <div>
            <h3>Previous Year Question Papers (2020–2025)</h3>
            <p>Official pattern: 65 Questions • 100 Marks • 180 Minutes (MCQ, MSQ, NAT).</p>
          </div>
        </div>

        <div className="paper-list">
          {QUESTION_PAPERS.map((paper) => (
            <div key={paper.year} className="paper-card">
              <div className="paper-top">
                <strong>GATE CS {paper.year}</strong>
                <span className="pill">{paper.difficulty}</span>
              </div>
              <div className="paper-meta">
                {paper.organizer} • {paper.sets}
              </div>
              <p>{paper.highlight}</p>
            </div>
          ))}
        </div>

        <a
          className="tab-btn active"
          style={{ marginTop: '1rem', textDecoration: 'none' }}
          href="https://gate2025.iitr.ac.in/download.html"
          target="_blank"
          rel="noreferrer"
        >
          <ExternalLink size={15} /> Official GATE Question Paper Archive
        </a>
      </article>
    </section>
  )
}
