import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { listenNotifications, markAsRead, markAllAsRead } from '../../firebase/notifications'
import useAuthStore from '../../store/authStore'

export default function NotificationDrawer({ isOpen, onClose }) {
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const [notifications, setNotifications] = useState([])
  const unreadCount = notifications.filter(n => !n.read).length

  useEffect(() => {
    if (!user) return
    const unsub = listenNotifications(user.uid, setNotifications)
    return () => unsub()
  }, [user])

  async function handleClick(notif) {
    await markAsRead(notif.id)
    onClose()
    navigate(`/post/${notif.postId}`)
  }

  async function handleMarkAll() {
    if (!user) return
    await markAllAsRead(user.uid)
  }

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-black/40" onClick={onClose} />
      )}

      <div
        className="fixed top-0 right-0 h-full z-50 flex flex-col"
        style={{
          width: '360px',
          background: 'var(--surface)',
          borderLeft: '1px solid var(--border)',
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: isOpen ? '-8px 0 40px rgba(0,0,0,0.3)' : 'none',
        }}
      >
        {/* 헤더 */}
        <div
          className="flex items-center justify-between px-6 py-4 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="flex items-center gap-2">
            <span className="font-semibold">알림</span>
            {unreadCount > 0 && (
              <span
                className="text-xs px-2 py-0.5 rounded-full font-bold"
                style={{ background: '#ef4444', color: 'white' }}
              >
                {unreadCount}
              </span>
            )}
          </div>
          <div className="flex items-center gap-4">
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAll}
                className="text-xs font-medium"
                style={{ color: 'var(--accent)' }}
              >
                모두 읽음
              </button>
            )}
            <button
              onClick={onClose}
              className="text-lg hover:opacity-60 transition"
              style={{ color: 'var(--text-muted)' }}
            >
              ✕
            </button>
          </div>
        </div>

        {/* 알림 목록 */}
        <div className="flex-1 overflow-y-auto">
          {notifications.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center h-full gap-3"
              style={{ color: 'var(--text-muted)' }}
            >
              <span className="text-5xl">🔕</span>
              <p className="text-sm">새 알림이 없어요</p>
            </div>
          ) : (
            notifications.map(notif => (
              <button
                key={notif.id}
                onClick={() => handleClick(notif)}
                className="w-full flex gap-3 px-6 py-4 border-b text-left transition hover:opacity-80"
                style={{
                  borderColor: 'var(--border)',
                  background: notif.read ? 'transparent' : 'rgba(59,130,246,0.05)',
                }}
              >
                <img
                  src={notif.fromUserPhoto || `https://ui-avatars.com/api/?name=${encodeURIComponent(notif.fromUserName || 'U')}&background=3b82f6&color=fff`}
                  className="w-10 h-10 rounded-full flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm leading-relaxed">
                    <span className="font-semibold">{notif.fromUserName}</span>
                    님이{' '}
                    <span className="font-medium" style={{ color: 'var(--accent)' }}>
                      {notif.postTitle}
                    </span>
                    에 댓글을 남겼어요
                  </p>
                  <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                    {notif.createdAt?.toDate?.()?.toLocaleDateString('ko-KR') || '방금'}
                  </p>
                </div>
                {!notif.read && (
                  <div
                    className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                    style={{ background: 'var(--accent)' }}
                  />
                )}
              </button>
            ))
          )}
        </div>
      </div>
    </>
  )
}