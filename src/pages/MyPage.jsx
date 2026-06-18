import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'

export default function MyPage() {
  const { user } = useAuthStore()
  const navigate = useNavigate()

  const [apiKey, setApiKey] = useState(localStorage.getItem('byok_api_key') || '')
  const [showKey, setShowKey] = useState(false)
  const [saved, setSaved] = useState(false)
  const [githubId, setGithubId] = useState(localStorage.getItem('github_username') || '')
  const [githubSaved, setGithubSaved] = useState(false)

  if (!user) { navigate('/'); return null }

  function handleSave() {
    localStorage.setItem('byok_api_key', apiKey)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  function handleSaveGithub() {
    localStorage.setItem('github_username', githubId)
    setGithubSaved(true)
    setTimeout(() => setGithubSaved(false), 2000)
  }

  return (
    <div className="px-6 max-w-lg mx-auto" style={{ paddingTop: '80px' }}>
      <h1 className="text-2xl font-bold mb-8">마이페이지</h1>

      {/* 프로필 */}
      <div
        className="rounded-2xl p-6 mb-6 border"
        style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <div className="flex items-center gap-4">
          <img
            src={user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || 'U')}&background=3b82f6&color=fff`}
            className="w-16 h-16 rounded-full"
            onError={e => {
              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || 'U')}&background=3b82f6&color=fff`
            }}
          />
          <div>
            <p className="font-semibold text-lg">{user.displayName}</p>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{user.email}</p>
          </div>
        </div>
      </div>

      {/* GitHub 아이디 */}
      <div
        className="rounded-2xl p-6 border mb-6"
        style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <h2 className="font-semibold mb-1">GitHub 아이디</h2>
        <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
          대시보드에 잔디 위젯을 표시합니다.
        </p>
        <div className="flex gap-2">
          <input
            value={githubId}
            onChange={e => setGithubId(e.target.value)}
            placeholder="예: octocat"
            className="flex-1 rounded-xl px-4 py-2 text-sm outline-none"
            style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}
          />
          <button
            onClick={handleSaveGithub}
            className="px-4 py-2 rounded-xl text-sm font-semibold"
            style={{ background: githubSaved ? '#22c55e' : 'var(--accent)' }}
          >
            {githubSaved ? '✓ 저장됨' : '저장'}
          </button>
        </div>
      </div>

      {/* OpenAI API Key */}
      <div
        className="rounded-2xl p-6 border"
        style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <h2 className="font-semibold mb-1">OpenAI API Key</h2>
        <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
          브라우저 로컬에만 저장됩니다. 서버로 전송되지 않아요.
        </p>
        <div className="flex gap-2 mb-4">
          <input
            type={showKey ? 'text' : 'password'}
            value={apiKey}
            onChange={e => setApiKey(e.target.value)}
            placeholder="sk-..."
            className="flex-1 rounded-xl px-4 py-2 text-sm outline-none"
            style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}
          />
          <button
            onClick={() => setShowKey(v => !v)}
            className="px-3 py-2 rounded-xl text-sm"
            style={{ background: 'var(--surface2)' }}
          >
            {showKey ? '숨기기' : '보기'}
          </button>
        </div>
        <button
          onClick={handleSave}
          className="w-full py-2 rounded-xl text-sm font-semibold"
          style={{ background: saved ? '#22c55e' : 'var(--accent)' }}
        >
          {saved ? '✓ 저장됨' : '저장'}
        </button>
      </div>
    </div>
  )
}