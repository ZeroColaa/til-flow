import { useEffect, useState } from 'react'
import { getPublicPosts } from '../firebase/posts'
import PostCard from '../components/post/PostCard'

const TAGS = ['React', 'JavaScript', '자료구조', 'Java', 'Python', 'CS', 'TypeScript', 'Next.js']

export default function ExplorePage() {
  const [posts, setPosts] = useState([])
  const [activeTag, setActiveTag] = useState(null)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    getPublicPosts(activeTag).then(data => {
      setPosts(data)
      setLoading(false)
    })
  }, [activeTag])

  const filtered = posts.filter(p =>
    p.title?.toLowerCase().includes(search.toLowerCase()) ||
    p.tags?.some(t => t.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div style={{ paddingTop: '56px', minHeight: '100vh' }}>
      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '32px 24px 80px' }}>

        <h1 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px' }}>탐색</h1>

        {/* 검색 + 태그 */}
        <div style={{ marginBottom: '28px' }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="🔍  제목 또는 태그 검색..."
            style={{
              width: '100%', padding: '10px 16px',
              borderRadius: '10px', border: '1px solid var(--border)',
              background: 'var(--surface)', color: 'var(--text)',
              fontSize: '14px', outline: 'none', marginBottom: '14px',
              transition: 'border-color 0.15s',
            }}
            onFocus={e => e.target.style.borderColor = 'var(--accent)'}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          />
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setActiveTag(null)}
              style={{
                fontSize: '12px', fontWeight: 600,
                padding: '4px 12px', borderRadius: '20px',
                border: '1px solid var(--border)', cursor: 'pointer',
                background: !activeTag ? 'var(--accent)' : 'transparent',
                color: !activeTag ? '#fff' : 'var(--text-muted)',
                transition: 'all 0.15s',
              }}
            >
              전체
            </button>
            {TAGS.map(tag => (
              <button
                key={tag}
                onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                style={{
                  fontSize: '12px', fontWeight: 600,
                  padding: '4px 12px', borderRadius: '20px',
                  border: `1px solid ${activeTag === tag ? 'var(--accent)' : 'var(--border)'}`,
                  cursor: 'pointer',
                  background: activeTag === tag ? 'rgba(88,166,255,0.12)' : 'transparent',
                  color: activeTag === tag ? 'var(--accent)' : 'var(--text-muted)',
                  transition: 'all 0.15s',
                }}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>

        {/* 결과 */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
            불러오는 중...
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
            <p style={{ fontSize: '32px', marginBottom: '12px' }}>🔍</p>
            <p>게시글이 없어요.</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '16px',
          }}>
            {filtered.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}