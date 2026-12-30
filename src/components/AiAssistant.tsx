import { useEffect, useState } from 'react'
import { Eye, EyeOff, KeyRound, Loader2, Send, Sparkles, Trash2 } from 'lucide-react'

const STORAGE_KEY = 'gate-cs-gemini-key'

interface Message {
  role: 'user' | 'assistant'
  text: string
}

const QUICK_PROMPTS = [
  'Explain Master Theorem with 3 GATE examples',
  'Give a quick shortcut for finding candidate keys in DBMS',
  'Difference between conflict and view serializability',
  'Generate 2 tricky GATE CS MCQs on Operating Systems',
]

export function AiAssistant() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem(STORAGE_KEY) || '')
  const [draftKey, setDraftKey] = useState(apiKey)
  const [showKey, setShowKey] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (apiKey) localStorage.setItem(STORAGE_KEY, apiKey)
    else localStorage.removeItem(STORAGE_KEY)
  }, [apiKey])

  const saveKey = () => {
    setApiKey(draftKey.trim())
    setError(null)
  }

  const clearKey = () => {
    setApiKey('')
    setDraftKey('')
  }

  const askGemini = async (promptText: string) => {
    const trimmed = promptText.trim()
    if (!trimmed) return
    if (!apiKey) {
      setError('Please enter and save your Gemini API key first.')
      return
    }

    setError(null)
    setLoading(true)
    setInput('')
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }])

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: {
              parts: [
                {
                  text: 'You are a concise, accurate GATE Computer Science & IT tutor. Give clear step-by-step explanations, shortcuts, and exam traps.',
                },
              ],
            },
            contents: [{ parts: [{ text: trimmed }] }],
          }),
        },
      )

      const data = await res.json()
      if (!res.ok) {
        throw new Error(data?.error?.message || `API error (${res.status})`)
      }

      const reply =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        'No response text returned from Gemini.'
      setMessages((prev) => [...prev, { role: 'assistant', text: reply }])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to reach Gemini API.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="ai-panel">
      <article className="lab-card">
        <div className="lab-title">
          <KeyRound size={18} />
          <div>
            <h3>Gemini API Key Setup</h3>
            <p>Stored only in your browser’s localStorage — never uploaded or committed.</p>
          </div>
        </div>

        <div className="key-row">
          <div className="key-input-wrap">
            <input
              type={showKey ? 'text' : 'password'}
              value={draftKey}
              onChange={(e) => setDraftKey(e.target.value)}
              placeholder="Paste your Gemini API key (AIza...)"
              aria-label="Gemini API key"
            />
            <button
              className="icon-btn"
              type="button"
              onClick={() => setShowKey((s) => !s)}
              title={showKey ? 'Hide key' : 'Show key'}
            >
              {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          <button className="tab-btn active" type="button" onClick={saveKey}>
            Save Key
          </button>
          {apiKey && (
            <button className="tab-btn" type="button" onClick={clearKey}>
              Clear
            </button>
          )}
        </div>
        <div className="key-status">
          Status: {apiKey ? <strong className="ok">Key saved locally ✓</strong> : <span>Not configured</span>}
        </div>
      </article>

      <article className="lab-card ai-chat-card">
        <div className="lab-title" style={{ justifyContent: 'space-between', width: '100%' }}>
          <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
            <Sparkles size={18} />
            <div>
              <h3>GATE CS AI Tutor (Gemini)</h3>
              <p>Ask doubts, request shortcuts, or generate practice MCQs.</p>
            </div>
          </div>
          {messages.length > 0 && (
            <button className="icon-btn" type="button" onClick={() => setMessages([])} title="Clear chat">
              <Trash2 size={15} />
            </button>
          )}
        </div>

        <div className="prompt-chips">
          {QUICK_PROMPTS.map((p) => (
            <button
              key={p}
              className="filter-pill"
              type="button"
              onClick={() => askGemini(p)}
              disabled={loading}
            >
              {p}
            </button>
          ))}
        </div>

        <div className="chat-window">
          {messages.length === 0 ? (
            <p className="chat-empty">Save your Gemini API key above and ask any GATE CS question.</p>
          ) : (
            messages.map((m, i) => (
              <div key={i} className={`chat-bubble ${m.role}`}>
                <div className="chat-role">{m.role === 'user' ? 'You' : 'Gemini Tutor'}</div>
                <pre className="chat-text">{m.text}</pre>
              </div>
            ))
          )}
          {loading && (
            <div className="chat-bubble assistant">
              <Loader2 size={16} className="spin" /> Thinking...
            </div>
          )}
        </div>

        {error && <p className="lab-error" style={{ marginTop: '0.6rem' }}>{error}</p>}

        <form
          className="chat-form"
          onSubmit={(e) => {
            e.preventDefault()
            askGemini(input)
          }}
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask any GATE CS doubt, formula, or shortcut..."
          />
          <button className="tab-btn active" type="submit" disabled={loading}>
            <Send size={15} /> Ask
          </button>
        </form>
      </article>
    </section>
  )
}
