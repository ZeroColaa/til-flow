import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import LoginModal from '../components/common/LoginModal'

const FEATURES = [
  { icon: '🧱', title: '블록 에디터', desc: '텍스트·코드 블록을 드래그로 자유롭게 배치. 실시간 미리보기 제공.' },
  { icon: '🤖', title: 'AI 코드 리뷰 (BYOK)', desc: '내 API Key로 서버 비용 없이 OpenAI에서 직접 코드 피드백 수신.' },
  { icon: '👥', title: '커뮤니티 리뷰', desc: '다른 개발자의 공개 게시글에 코드 피드백 댓글을 남길 수 있어요.' },
  { icon: '🌱', title: 'GitHub 잔디 위젯', desc: 'GitHub 아이디 연동으로 꾸준한 커밋 기록을 대시보드에 시각화.' },
]

export default function LandingPage() {
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const [showLogin, setShowLogin] = useState(false)

  function handleStart() {
    if (user) navigate('/dashboard')
    else setShowLogin(true)
  }

  return (
    <div style={{ paddingTop: '56px', minHeight: '100vh' }}>
      {/* 히어로 */}
      <section style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '100px 24px 80px',
      }}>
        <div style={{
          display: 'inline-block',
          fontSize: '12px', fontWeight: 600,
          padding: '4px 12px', borderRadius: '20px',
          marginBottom: '24px',
          background: 'rgba(88,166,255,0.1)',
          color: 'var(--accent)',
          border: '1px solid rgba(88,166,255,0.25)',
        }}>
          개발자를 위한 TIL 플랫폼
        </div>

        <h1 style={{
          fontSize: 'clamp(36px, 6vw, 60px)',
          fontWeight: 800,
          lineHeight: 1.2,
          marginBottom: '20px',
          letterSpacing: '-1px',
        }}>
          오늘 배운 것을<br />
          <span style={{ color: 'var(--accent)' }}>기록하고 성장</span>하세요
        </h1>

        <p style={{
          fontSize: '17px', color: 'var(--text-muted)',
          maxWidth: '480px', lineHeight: 1.7, marginBottom: '40px',
        }}>
          블록 에디터로 TIL을 작성하고, AI 코드 리뷰와 커뮤니티 피드백으로 더 빠르게 성장하세요.
        </p>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            onClick={handleStart}
            style={{
              padding: '12px 28px', borderRadius: '10px',
              background: 'var(--accent)', color: '#fff',
              fontSize: '15px', fontWeight: 600, border: 'none', cursor: 'pointer',
              transition: 'opacity 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            시작하기 →
          </button>
          <button
            onClick={() => navigate('/explore')}
            style={{
              padding: '12px 28px', borderRadius: '10px',
              background: 'var(--surface)', color: 'var(--text)',
              fontSize: '15px', fontWeight: 600,
              border: '1px solid var(--border)', cursor: 'pointer',
              transition: 'opacity 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            둘러보기
          </button>
        </div>
      </section>

      {/* 기능 카드 */}
      <section style={{ maxWidth: '960px', margin: '0 auto', padding: '0 24px 80px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '16px',
        }}>
          {FEATURES.map(f => (
            <div key={f.title} style={{
              borderRadius: '12px', padding: '24px',
              border: '1px solid var(--border)',
              background: 'var(--surface)',
              boxShadow: 'var(--card-shadow)',
            }}>
              <div style={{ fontSize: '28px', marginBottom: '12px' }}>{f.icon}</div>
              <h3 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '8px' }}>{f.title}</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </div>
  )
}