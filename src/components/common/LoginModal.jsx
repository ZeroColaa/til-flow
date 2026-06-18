import { loginWithGoogle, loginWithGithub } from '../../firebase/auth'
import useAuthStore from '../../store/authStore'

export default function LoginModal({ onClose }) {
  const { user } = useAuthStore()

  // 이미 로그인된 경우 모달 닫기
  if (user) { onClose(); return null }

  async function handleGoogle() {
    try {
      await loginWithGoogle()
      onClose()
    } catch (e) {
      alert('Google 로그인 실패: ' + e.message)
    }
  }

  async function handleGithub() {
    try {
      await loginWithGithub()
      onClose()
    } catch (e) {
      alert('GitHub 로그인 실패: ' + e.message)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
      onClick={onClose}
    >
      <div
        className="w-[400px] rounded-2xl p-8 flex flex-col gap-4"
        style={{ background: 'var(--surface)' }}
        onClick={e => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold text-center mb-2">로그인</h2>

        <button
          onClick={handleGithub}
          className="flex items-center justify-center gap-3 w-full py-3 rounded-xl border text-sm font-medium transition hover:opacity-80"
          style={{ borderColor: 'var(--border)', background: 'var(--surface2)' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.37.6.1.82-.26.82-.57v-2c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02.005 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.69.82.57C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
          </svg>
          GitHub로 계속하기
        </button>

        <button
          onClick={handleGoogle}
          className="flex items-center justify-center gap-3 w-full py-3 rounded-xl border text-sm font-medium transition hover:opacity-80"
          style={{ borderColor: 'var(--border)', background: 'var(--surface2)' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Google로 계속하기
        </button>

        <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
          계속하면 이용약관에 동의하게 됩니다
        </p>
      </div>
    </div>
  )
}