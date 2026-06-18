import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import { getMyPosts, deletePost } from '../firebase/posts'
import PostCard from '../components/post/PostCard'
import GitHubWidget from '../components/common/GitHubWidget'

export default function DashboardPage() {
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const githubUsername = localStorage.getItem('github_username') || ''

  useEffect(() => {
    if (!user) { navigate('/'); return }
    getMyPosts(user.uid).then(data => {
      setPosts(data)
      setLoading(false)
    })
  }, [user])

  async function handleDelete(postId) {
    if (!confirm('정말 삭제할까요?')) return
    await deletePost(postId)
    setPosts(prev => prev.filter(p => p.id !== postId))
  }

  const avatar = (name, photo) =>
    photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'U')}&background=58a6ff&color=fff&size=64`

  return (
    <div style={{ paddingTop: '56px', minHeight: '100vh' }}>
      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '32px 24px 80px' }}>

        {/* 헤더 카드 */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          borderRadius: '12px', padding: '20px 24px',
          border: '1px solid var(--border)', background: 'var(--surface)',
          marginBottom: '20px', boxShadow: 'var(--card-shadow)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <img
              src={avatar(user?.displayName, user?.photoURL)}
              style={{ width: '48px', height: '48px', borderRadius: '50%', border: '2px solid var(--border)' }}
              onError={e => { e.target.src = avatar(user?.displayName, null) }}
            />
            <div>
              <h1 style={{ fontSize: '18px', fontWeight: 700 }}>
                {user?.displayName}의 TIL
              </h1>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px' }}>
                총 {posts.length}개의 기록
              </p>
            </div>
          </div>
          <button
            onClick={() => navigate('/editor/new')}
            style={{
              padding: '8px 18px', borderRadius: '8px',
              background: 'var(--accent)', color: '#fff',
              fontSize: '13px', fontWeight: 600,
              border: 'none', cursor: 'pointer', transition: 'opacity 0.15s',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            + 새 글 작성
          </button>
        </div>

        {/* GitHub 잔디 */}
        <GitHubWidget githubUsername={githubUsername} />

        {/* 게시글 그리드 */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
            불러오는 중...
          </div>
        ) : posts.length === 0 ? (
          <div style={{
            textAlign: 'center', padding: '60px 24px',
            borderRadius: '12px', border: '1px solid var(--border)',
            background: 'var(--surface)',
          }}>
            <p style={{ fontSize: '36px', marginBottom: '12px' }}>✍️</p>
            <p style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px' }}>아직 작성한 글이 없어요</p>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>
              오늘 배운 것을 첫 TIL로 기록해보세요
            </p>
            <button
              onClick={() => navigate('/editor/new')}
              style={{
                padding: '8px 20px', borderRadius: '8px',
                background: 'var(--accent)', color: '#fff',
                fontSize: '13px', fontWeight: 600,
                border: 'none', cursor: 'pointer',
              }}
            >
              첫 TIL 작성하기
            </button>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '16px',
          }}>
            {posts.map(post => (
              <PostCard
                key={post.id}
                post={post}
                isOwner
                onEdit={() => navigate(`/editor/${post.id}`)}
                onDelete={() => handleDelete(post.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}