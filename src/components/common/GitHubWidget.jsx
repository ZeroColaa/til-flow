import { useState } from 'react'

export default function GitHubWidget({ githubUsername }) {
  const [error, setError] = useState(false)

  if (!githubUsername) {
    return (
      <div style={{
        borderRadius: '12px', padding: '24px',
        border: '1px solid var(--border)',
        background: 'var(--surface)',
        marginBottom: '24px',
        textAlign: 'center',
      }}>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
          🌱 마이페이지에서 GitHub 아이디를 설정하면 잔디가 표시돼요
        </p>
      </div>
    )
  }

  return (
    <div style={{
      borderRadius: '12px', padding: '20px',
      border: '1px solid var(--border)',
      background: 'var(--surface)',
      marginBottom: '24px',
      overflow: 'hidden',
    }}>
      <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '14px' }}>
        🌱 GitHub 기여 현황 — <span style={{ color: 'var(--accent)' }}>@{githubUsername}</span>
      </p>
      {!error ? (
        <img
          src={`https://ghchart.rshah.org/3fb950/${githubUsername}`}
          alt={`${githubUsername}의 GitHub 기여 현황`}
          style={{ width: '100%', borderRadius: '6px', display: 'block' }}
          onError={() => setError(true)}
        />
      ) : (
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', textAlign: 'center', padding: '16px 0' }}>
          GitHub 아이디를 확인할 수 없어요.
        </p>
      )}
    </div>
  )
}