import { useEffect, useState } from 'react'
import useAuthStore from '../../store/authStore'
import { listenComments, createComment, updateComment, deleteComment } from '../../firebase/comments'

export default function CommentSection({ postId, postAuthorId, postTitle }) {
  const { user } = useAuthStore()
  const [comments, setComments] = useState([])
  const [input, setInput] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editContent, setEditContent] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = listenComments(postId, (data) => {
      setComments(data)
      setLoading(false)
    })
    return () => unsub()
  }, [postId])

  async function handleSubmit() {
    if (!input.trim() || !user) return
    await createComment(postId, {
      content: input,
      authorId: user.uid,
      authorName: user.displayName,
      authorPhoto: user.photoURL,
      postAuthorId,
      postTitle,
    })
    setInput('')
  }

  async function handleUpdate(commentId) {
    if (!editContent.trim()) return
    await updateComment(postId, commentId, editContent)
    setEditingId(null)
  }

  async function handleDelete(commentId) {
    if (!confirm('댓글을 삭제할까요?')) return
    await deleteComment(postId, commentId)
  }

  const avatarUrl = (name, photo) =>
    photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'U')}&background=3b82f6&color=fff`

  return (
    <div className="mt-10">
      <h3 className="font-semibold mb-6 text-lg">댓글 {comments.length}개</h3>

      {user ? (
        <div className="flex gap-3 mb-8">
          <img src={avatarUrl(user.displayName, user.photoURL)} className="w-9 h-9 rounded-full mt-1 flex-shrink-0" />
          <div className="flex-1 flex gap-2">
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && e.metaKey) handleSubmit() }}
              placeholder="리뷰를 작성하세요... (Cmd+Enter 등록)"
              rows={3}
              className="flex-1 resize-none rounded-xl p-3 text-sm outline-none focus:ring-1 ring-blue-500"
              style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}
            />
            <button
              onClick={handleSubmit}
              className="self-end px-4 py-2 rounded-xl text-sm font-semibold"
              style={{ background: 'var(--accent)' }}
            >
              등록
            </button>
          </div>
        </div>
      ) : (
        <div
          className="rounded-xl p-4 mb-6 text-sm text-center"
          style={{ background: 'var(--surface2)', color: 'var(--text-muted)' }}
        >
          댓글을 작성하려면 로그인하세요.
        </div>
      )}

      {loading ? (
        <p style={{ color: 'var(--text-muted)' }}>불러오는 중...</p>
      ) : comments.length === 0 ? (
        <p className="text-sm text-center py-8" style={{ color: 'var(--text-muted)' }}>
          아직 댓글이 없어요. 첫 리뷰를 남겨보세요!
        </p>
      ) : (
        <div className="flex flex-col gap-6">
          {comments.map(comment => (
            <div key={comment.id} className="flex gap-3">
              <img
                src={avatarUrl(comment.authorName, comment.authorPhoto)}
                className="w-9 h-9 rounded-full flex-shrink-0 mt-0.5"
              />
              <div className="flex-1">
                <div
                  className="rounded-xl p-4"
                  style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold">{comment.authorName}</span>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {comment.createdAt?.toDate?.()?.toLocaleDateString('ko-KR') || '방금'}
                    </span>
                  </div>

                  {editingId === comment.id ? (
                    <div className="flex gap-2">
                      <textarea
                        value={editContent}
                        onChange={e => setEditContent(e.target.value)}
                        rows={2}
                        className="flex-1 resize-none rounded-lg p-2 text-sm outline-none"
                        style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
                      />
                      <div className="flex flex-col gap-1">
                        <button onClick={() => handleUpdate(comment.id)} className="text-xs px-3 py-1 rounded-lg" style={{ background: 'var(--accent)' }}>저장</button>
                        <button onClick={() => setEditingId(null)} className="text-xs px-3 py-1 rounded-lg" style={{ background: 'var(--surface)' }}>취소</button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm leading-relaxed">{comment.content}</p>
                  )}
                </div>

                {user?.uid === comment.authorId && editingId !== comment.id && (
                  <div className="flex gap-3 mt-1 px-1">
                    <button onClick={() => { setEditingId(comment.id); setEditContent(comment.content) }} className="text-xs" style={{ color: 'var(--text-muted)' }}>수정</button>
                    <button onClick={() => handleDelete(comment.id)} className="text-xs" style={{ color: '#f87171' }}>삭제</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}