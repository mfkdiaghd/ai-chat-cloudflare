import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1 className="title">AI 聊天</h1>
        <p className="subtitle">文字与语音对话，智能 AI 回答</p>
        <Link to="/chat" className="enterBtn">
          进入聊天
        </Link>
      </div>

      <div className="links">
        <a
          href="https://guolaimoni.dpdns.org"
          target="_blank"
          rel="noopener noreferrer"
          className="navLink"
        >
          松山周江正导航
        </a>
      </div>
    </div>
  )
}
