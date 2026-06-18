import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import useAuthStore from '../../store/authStore'
import useThemeStore from '../../store/themeStore'
import { logout } from '../../firebase/auth'
import { listenNotifications } from '../../firebase/notifications'
import LoginModal from './LoginModal'
import NotificationDrawer from './NotificationDrawer'

export default function GNB() {
  const { user } = useAuthStore()
  const { theme, toggleTheme } = useThemeStore()
  const navigate = useNavigate()
  const [showDropdown, setShowDropdown] = useState(false)
  const [showLogin, setShowLogin] = useState(false)
  const [showNotif, setShowNotif] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    if (!user) return
    const unsub = listenNotifications(user.uid, (n) => {
      setUnreadCount(n.filter(x => !x.read).length)
    })
    return () => unsub()
  }, [user])

  async function handleLogout() {
    await logout()
    setShowDropdown(false)
    navigate('/')
  }

  const avatar = (name, photo) =>
    photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'U')}&background=58a6ff&color=fff&size=64`

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        height: '56px',
        background: 'var(--surface)',
        borderBottom: '1px solid var(--border)',
        backdropFilter: 'blur(12px)',
      }}>
        <div style={{
          maxWidth: '1080px', margin: '0 auto',
          padding: '0 24px', height: '100%',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          {/* 로고 */}
          <Link to="/" style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '20px', letterSpacing: '-0.5px' }}>
            TIL Flow
          </Link>

          {/* 메뉴 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            {user && (
              <Link to="/dashboard" style={{
                fontSize: '14px', color: 'var(--text-muted)',
                transition: 'color 0.15s',
              }}
                onMouseEnter={e => e.target.style.color = 'var(--text)'}
                onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
              >
                대시보드
              </Link>
            )}
            <Link to="/explore" style={{
              fontSize: '14px', color: 'var(--text-muted)', transition: 'color 0.15s',
            }}
              onMouseEnter={e => e.target.style.color = 'var(--text)'}
              onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
            >
              탐색
            </Link>
          </div>

          {/* 우측 액션 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {/* 테마 */}
            <button onClick={toggleTheme} style={{
              width: '34px', height: '34px', borderRadius: '8px',
              background: 'var(--surface2)', border: '1px solid var(--border)',
              cursor: 'pointer', fontSize: '16px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'opacity 0.15s',
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>

            {user ? (
              <>
                {/* 알림 */}
                <button onClick={() => setShowNotif(v => !v)} style={{
                  position: 'relative', width: '34px', height: '34px',
                  borderRadius: '8px', background: 'var(--surface2)',
                  border: '1px solid var(--border)', cursor: 'pointer',
                  fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  🔔
                  {unreadCount > 0 && (
                    <span style={{
                      position: 'absolute', top: '-4px', right: '-4px',
                      width: '16px', height: '16px', borderRadius: '50%',
                      background: '#f85149', color: 'white',
                      fontSize: '9px', fontWeight: 700,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  )}
                </button>

                {/* 프로필 */}
                <div style={{ position: 'relative' }}>
                  <button onClick={() => setShowDropdown(v => !v)} style={{ cursor: 'pointer', border: 'none', background: 'transparent' }}>
                    <img
                      src={avatar(user.displayName, user.photoURL)}
                      alt="profile"
                      style={{ width: '34px', height: '34px', borderRadius: '50%', border: '2px solid var(--border)', display: 'block' }}
                      onError={e => { e.target.src = avatar(user.displayName, null) }}
                    />
                  </button>

                  {showDropdown && (
                    <>
                      <div
                        onClick={() => setShowDropdown(false)}
                        style={{ position: 'fixed', inset: 0, zIndex: 10 }}
                      />
                      <div style={{
                        position: 'absolute', right: 0, top: '42px',
                        width: '180px', zIndex: 20,
                        background: 'var(--surface)',
                        border: '1px solid var(--border)',
                        borderRadius: '12px',
                        boxShadow: 'var(--card-shadow)',
                        overflow: 'hidden',
                        padding: '6px',
                      }}>
                        <div style={{ padding: '8px 12px 10px', borderBottom: '1px solid var(--border)', marginBottom: '4px' }}>
                          <p style={{ fontSize: '13px', fontWeight: 600 }}>{user.displayName}</p>
                          <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>{user.email}</p>
                        </div>
                        {[
                          { to: '/dashboard', label: '대시보드' },
                          { to: '/mypage', label: '마이페이지' },
                        ].map(item => (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => setShowDropdown(false)}
                            style={{
                              display: 'block', padding: '8px 12px',
                              fontSize: '13px', borderRadius: '6px',
                              transition: 'background 0.1s',
                            }}
                            onMouseEnter={e => e.currentTarget.style.background = 'var(--surface2)'}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                          >
                            {item.label}
                          </Link>
                        ))}
                        <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '4px 0' }} />
                        <button
                          onClick={handleLogout}
                          style={{
                            display: 'block', width: '100%', textAlign: 'left',
                            padding: '8px 12px', fontSize: '13px',
                            borderRadius: '6px', border: 'none', background: 'transparent',
                            color: 'var(--red)', cursor: 'pointer', transition: 'background 0.1s',
                          }}
                          onMouseEnter={e => e.currentTarget.style.background = 'var(--surface2)'}
                          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                        >
                          로그아웃
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </>
            ) : (
              <button
                onClick={() => setShowLogin(true)}
                style={{
                  padding: '6px 16px', borderRadius: '8px',
                  background: 'var(--accent)', color: '#fff',
                  fontSize: '13px', fontWeight: 600,
                  border: 'none', cursor: 'pointer',
                  transition: 'opacity 0.15s',
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                로그인
              </button>
            )}
          </div>
        </div>
      </nav>

      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
      <NotificationDrawer isOpen={showNotif} onClose={() => setShowNotif(false)} />
    </>
  )
}