import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Chat() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [recording, setRecording] = useState(false)
  const [recognition, setRecognition] = useState(null)
  const [debugInfo, setDebugInfo] = useState('')

  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      console.warn('浏览器不支持语音识别')
      return
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const rec = new SpeechRecognition()
    rec.lang = 'zh-CN'
    rec.interimResults = true
    rec.continuous = false

    rec.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((r) => r[0].transcript)
        .join('')
      setInput(transcript)
    }

    rec.onerror = (e) => {
      console.error('语音识别错误', e)
      setRecording(false)
    }

    rec.onend = () => {
      setRecording(false)
    }

    setRecognition(rec)
  }, [])

  const startRecording = () => {
    if (!recognition) {
      alert('浏览器不支持语音识别')
      return
    }
    setRecording(true)
    recognition.start()
  }

  const stopRecording = () => {
    if (recognition && recording) {
      recognition.stop()
    }
  }

  const send = async () => {
    const text = input.trim()
    if (!text || loading) return

    const userMsg = { role: 'user', content: text }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)
    setDebugInfo('')

    const apiUrl = import.meta.env.VITE_AI_API_URL
    const apiKey = import.meta.env.VITE_AI_API_KEY
    const model = import.meta.env.VITE_AI_MODEL || 'gpt-3.5-turbo'

    // 本地调试：打印环境变量（生产环境不会暴露给用户）
    console.log('=== Debug Info ===')
    console.log('API_URL:', apiUrl)
    console.log('API_KEY:', apiKey ? `${apiKey.slice(0, 7)}...` : 'undefined')
    console.log('MODEL:', model)

    if (!apiUrl || !apiKey) {
      setDebugInfo('❌ 环境变量未配置：请在 Cloudflare Pages 设置中添加 VITE_AI_API_URL 与 VITE_AI_API_KEY')
      setLoading(false)
      return
    }

    try {
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages: [...messages, userMsg],
        }),
      })

      console.log('Response status:', res.status)
      console.log('Response headers:', Object.fromEntries(res.headers.entries()))

      if (!res.ok) {
        const errText = await res.text()
        console.error('API Error Body:', errText)
        throw new Error(`API ${res.status}: ${errText}`)
      }

      const data = await res.json()
      console.log('API Response:', data)

      const reply = data.choices?.[0]?.message?.content || '（无回复）'

      setMessages((prev) => [...prev, { role: 'assistant', content: reply }])
    } catch (e) {
      console.error('=== 请求错误 ===', e)
      setDebugInfo(`❌ 请求失败：${e.message}`)
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: '请求失败，请稍后再试。' },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  return (
    <div className="chat">
      <header className="chatHeader">
        <Link to="/" className="backBtn">
          ← 首页
        </Link>
        <span className="chatTitle">AI 聊天</span>
        <div className="placeholder" />
      </header>

      <div className="messages">
        {messages.map((msg, i) => (
          <div key={i} className={`msg ${msg.role}`}>
            <div className="bubble">{msg.content}</div>
          </div>
        ))}
        {loading && (
          <div className="msg assistant">
            <div className="bubble typing">AI 正在输入…</div>
          </div>
        )}
        {debugInfo && (
          <div className="msg assistant">
            <div className="bubble debug">{debugInfo}</div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="inputArea">
        <textarea
          className="input"
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="输入消息…"
          disabled={loading}
        />
        <button
          className={`micBtn ${recording ? 'rec' : ''}`}
          onMouseDown={startRecording}
          onMouseUp={stopRecording}
          onTouchStart={startRecording}
          onTouchEnd={stopRecording}
          type="button"
          title="按住说话"
        >
          🎤
        </button>
        <button className="sendBtn" onClick={send} disabled={loading || !input.trim()}>
          发送
        </button>
      </div>
    </div>
  )
}
