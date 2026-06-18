import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import { getPost } from '../firebase/posts'
import CommentSection from '../components/comment/CommentSection'

export default function DetailPage() {
  const { postId } = useParams()
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getPost(postId).then(data => {
      setPost(data)
      setLoading(false)
    })
  }, [postId])

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', color: 'var(--text-muted)' }}>
      불러오는 중...
    </div>
  )
  if (!post) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', color: 'var(--text-muted)' }}>
      게시글을 찾을 수 없어요.
    </div>
  )

  return (
    <div style={{ paddingTop: '56px', minHeight: '100vh' }}>
      <div style={{ maxWidth: '760px', margin: '0 auto', padding: '48px 24px 80px' }}>

        {/* 제목 */}
        <h1 style={{ fontSize: '32px', fontWeight: 800, lineHeight: 1.3, marginBottom: '20px', letterSpacing: '-0.5px' }}>
          {post.title}
        </h1>

        {/* 작성자 + 날짜 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
          <img
            src={post.authorPhoto || `https://ui-avatars.com/api/?name=${encodeURIComponent(post.authorName || 'U')}&background=58a6ff&color=fff&size=32`}
            style={{ width: '28px', height: '28px', borderRadius: '50%' }}
          />
          <span style={{ fontSize: '14px', fontWeight: 600 }}>{post.authorName}</span>
          <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>·</span>
          <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
            {post.createdAt?.toDate?.()?.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
        </div>

        {/* 태그 */}
        {post.tags?.length > 0 && (
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '32px' }}>
            {post.tags.map(tag => (
              <span key={tag} style={{
                fontSize: '12px', fontWeight: 600,
                padding: '3px 10px', borderRadius: '20px',
                background: 'rgba(88,166,255,0.1)',
                color: 'var(--accent)',
                border: '1px solid rgba(88,166,255,0.2)',
              }}>
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* 수정 버튼 */}
        {user?.uid === post.authorId && (
          <button
            onClick={() => navigate(`/editor/${postId}`)}
            style={{
              marginBottom: '32px', padding: '7px 16px',
              borderRadius: '8px', border: '1px solid var(--border)',
              background: 'var(--surface2)', color: 'var(--text-muted)',
              fontSize: '13px', cursor: 'pointer', transition: 'all 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--text)'; e.currentTarget.style.borderColor = 'var(--accent)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.borderColor = 'var(--border)' }}
          >
            ✏️ 수정하기
          </button>
        )}

        {/* 구분선 */}
        <hr style={{ border: 'none', borderTop: '1px solid var(--border)', marginBottom: '32px' }} />

        {/* 본문 블록 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {post.blocks?.map(block => (
            <div key={block.id}>
              {block.type === 'text' ? (
                <p style={{ fontSize: '16px', lineHeight: 1.8, whiteSpace: 'pre-wrap', color: 'var(--text)' }}>
                  {block.content}
                </p>
              ) : (
                <pre style={{
                  padding: '20px 24px', borderRadius: '10px',
                  border: '1px solid var(--border)',
                  background: '#0d1117', color: '#79c0ff',
                  fontSize: '13px', lineHeight: 1.7,
                  overflowX: 'auto', fontFamily: "'JetBrains Mono', 'Fira Code', 'Consolas', monospace",
                }}>
                  <code>{block.content}</code>
                </pre>
              )}
            </div>
          ))}
        </div>

        {/* 구분선 */}
        <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '48px 0 32px' }} />

        {/* 댓글 */}
        <CommentSection
          postId={postId}
          postAuthorId={post.authorId}
          postTitle={post.title}
        />
      </div>
    </div>
  )
}