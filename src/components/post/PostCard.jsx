import { Link } from 'react-router-dom'

export default function PostCard({ post, isOwner, onEdit, onDelete }) {
  const date = post.createdAt?.toDate?.()?.toLocaleDateString('ko-KR', {
    year: 'numeric', month: 'long', day: 'numeric',
  }) || ''

  const preview = post.blocks
    ?.filter(b => b.type === 'text' && b.content.trim())
    .map(b => b.content)
    .join(' ')
    .slice(0, 120) || ''

  return (
    <div style={{
      borderRadius: '12px',
      border: '1px solid var(--border)',
      background: 'var(--surface)',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: 'var(--card-shadow)',
      transition: 'transform 0.15s, box-shadow 0.15s',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-2px)'
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.4)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'var(--card-shadow)'
      }}
    >
      <Link to={`/post/${post.id}`} style={{ padding: '20px', flexGrow: 1 }}>
        <h3 style={{
          fontSize: '16px', fontWeight: 700,
          marginBottom: '8px', lineHeight: '1.4',
          color: 'var(--text)',
          overflow: 'hidden',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
        }}>
          {post.title || '제목 없음'}
        </h3>

        {preview && (
          <p style={{
            fontSize: '13px', color: 'var(--text-muted)',
            lineHeight: '1.6', marginBottom: '12px',
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
          }}>
            {preview}
          </p>
        )}

        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {post.tags?.map(tag => (
            <span key={tag} style={{
              fontSize: '11px', fontWeight: 600,
              padding: '2px 8px', borderRadius: '20px',
              background: 'rgba(88,166,255,0.12)',
              color: 'var(--accent)',
              border: '1px solid rgba(88,166,255,0.2)',
            }}>
              #{tag}
            </span>
          ))}
        </div>
      </Link>

      <div style={{
        padding: '12px 20px',
        borderTop: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'var(--surface2)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <img
            src={post.authorPhoto || `https://ui-avatars.com/api/?name=${encodeURIComponent(post.authorName || 'U')}&background=58a6ff&color=fff&size=32`}
            style={{ width: '20px', height: '20px', borderRadius: '50%' }}
          />
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            {post.authorName} · {date}
          </span>
        </div>

        {isOwner && (
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={e => { e.preventDefault(); onEdit() }}
              style={{
                fontSize: '11px', padding: '3px 10px', borderRadius: '6px',
                border: '1px solid var(--border)', background: 'transparent',
                color: 'var(--text-muted)', cursor: 'pointer', transition: 'all 0.1s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface)'; e.currentTarget.style.color = 'var(--text)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)' }}
            >
              수정
            </button>
            <button
              onClick={e => { e.preventDefault(); onDelete() }}
              style={{
                fontSize: '11px', padding: '3px 10px', borderRadius: '6px',
                border: '1px solid rgba(248,81,73,0.3)', background: 'transparent',
                color: 'var(--red)', cursor: 'pointer', transition: 'all 0.1s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(248,81,73,0.08)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              삭제
            </button>
          </div>
        )}
      </div>
    </div>
  )
}