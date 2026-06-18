import { useEffect, useState, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import useEditorStore from '../store/editorStore'
import BlockEditor from '../components/editor/BlockEditor'
import { createPost, getPost, updatePost } from '../firebase/posts'
import AIReviewPanel from '../components/common/AIReviewPanel'

function Preview({ blocks }) {
  return (
    <div className="h-full overflow-y-auto p-6">
      {blocks.map(block => (
        <div key={block.id} className="mb-4">
          {block.type === 'text' ? (
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{block.content}</p>
          ) : (
            <pre
              className="text-sm p-4 rounded-xl overflow-x-auto"
              style={{ background: '#0d1117', color: '#79c0ff', border: '1px solid var(--border)' }}
            >
              <code>{block.content}</code>
            </pre>
          )}
        </div>
      ))}
    </div>
  )
}

export default function EditorPage() {
  const { postId } = useParams()
  const isNew = postId === 'new'
  const { user } = useAuthStore()
  const navigate = useNavigate()

  const { blocks, title, setTitle, loadBlocks, resetEditor } = useEditorStore()

  const [tags, setTags] = useState('')
  const [isPublic, setIsPublic] = useState(true)
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState('edit')
  const [showAI, setShowAI] = useState(false)

  const editorRef = useRef(null)
  const previewRef = useRef(null)
  const isSyncing = useRef(false)

  // 코드 블록만 추출
  const codeBlocks = blocks
    .filter(b => b.type === 'code' && b.content.trim())
    .map(b => b.content)
    .join('\n\n---\n\n')

  useEffect(() => {
    if (!user) { navigate('/'); return }
    if (isNew) {
      resetEditor()
    } else {
      getPost(postId).then(post => {
        if (!post) { navigate('/dashboard'); return }
        if (post.authorId !== user.uid) { navigate('/dashboard'); return }
        loadBlocks(post.blocks, post.title)
        setTags(post.tags?.join(', ') || '')
        setIsPublic(post.isPublic ?? true)
      })
    }
  }, [postId, user])

  // 스크롤 동기화
  useEffect(() => {
    const editor = editorRef.current
    const preview = previewRef.current
    if (!editor || !preview) return

    function syncScroll(from, to) {
      return () => {
        if (isSyncing.current) return
        isSyncing.current = true
        const ratio = from.scrollTop / (from.scrollHeight - from.clientHeight)
        to.scrollTop = ratio * (to.scrollHeight - to.clientHeight)
        requestAnimationFrame(() => { isSyncing.current = false })
      }
    }

    const editorHandler = syncScroll(editor, preview)
    const previewHandler = syncScroll(preview, editor)

    editor.addEventListener('scroll', editorHandler)
    preview.addEventListener('scroll', previewHandler)

    return () => {
      editor.removeEventListener('scroll', editorHandler)
      preview.removeEventListener('scroll', previewHandler)
    }
  }, [])

  // 탭 닫기 전 경고
  useEffect(() => {
    const handler = (e) => { e.preventDefault(); e.returnValue = '' }
    window.addEventListener('beforeunload', handler)
    return () => window.removeEventListener('beforeunload', handler)
  }, [])

  async function handleSave() {
    if (!title.trim()) { alert('제목을 입력해주세요'); return }
    setSaving(true)
    const tagArray = tags.split(',').map(t => t.trim()).filter(Boolean)

    try {
      if (isNew) {
        const id = await createPost({
          title,
          blocks,
          tags: tagArray,
          isPublic,
          authorId: user.uid,
          authorName: user.displayName,
          authorPhoto: user.photoURL,
        })
        navigate(`/post/${id}`)
      } else {
        await updatePost(postId, { title, blocks, tags: tagArray, isPublic })
        navigate(`/post/${postId}`)
      }
    } catch (e) {
      alert('저장 실패: ' + e.message)
    }
    setSaving(false)
  }

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', paddingTop: '56px' }}>
      {/* 상단 툴바 */}
      <div
        className="flex items-center gap-4 px-6 py-3 border-b border-t"
        style={{ borderColor: 'var(--border)', background: 'var(--surface)', minHeight: '52px' }}
      >
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="제목을 입력하세요"
          className="flex-1 text-lg font-semibold outline-none rounded-lg px-3 py-1"
          style={{ background: 'var(--surface2)', color: 'var(--text)' }}
        />
        <input
          value={tags}
          onChange={e => setTags(e.target.value)}
          placeholder="태그 (쉼표 구분)"
          className="text-sm outline-none rounded-lg px-3 py-1 w-40"
          style={{ background: 'var(--surface2)', color: 'var(--text-muted)' }}
        />
        <label className="flex items-center gap-2 text-sm cursor-pointer whitespace-nowrap">
          <input
            type="checkbox"
            checked={isPublic}
            onChange={e => setIsPublic(e.target.checked)}
            className="accent-blue-500"
          />
          공개
        </label>
        <button
          onClick={() => setShowAI(true)}
          className="px-4 py-1.5 rounded-xl text-sm font-semibold whitespace-nowrap"
          style={{ background: '#7c3aed' }}
        >
          🤖 AI 리뷰
        </button>
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-5 py-1.5 rounded-xl text-sm font-semibold disabled:opacity-50 whitespace-nowrap"
          style={{ background: 'var(--accent)' }}
        >
          {saving ? '저장 중...' : '저장'}
        </button>
      </div>

      {/* 모바일: 탭 전환 */}
      <div
        className="flex md:hidden border-b"
        style={{ borderColor: 'var(--border)' }}
      >
        <button
          onClick={() => setActiveTab('edit')}
          className={`flex-1 py-2 text-sm ${activeTab === 'edit' ? 'text-blue-400 border-b-2 border-blue-400' : ''}`}
        >
          ✏️ 편집
        </button>
        <button
          onClick={() => setActiveTab('preview')}
          className={`flex-1 py-2 text-sm ${activeTab === 'preview' ? 'text-blue-400 border-b-2 border-blue-400' : ''}`}
        >
          👁 미리보기
        </button>
      </div>

      {/* 에디터/미리보기 영역 */}
      <div className="flex flex-1 overflow-hidden">
        {/* 에디터 */}
        <div
          ref={editorRef}
          className={`overflow-y-auto p-6 ${activeTab === 'edit' ? 'flex' : 'hidden'} md:flex flex-col w-full md:w-1/2`}
          style={{ borderRight: '1px solid var(--border)' }}
        >
          <BlockEditor />
        </div>

        {/* 미리보기 */}
        <div
          ref={previewRef}
          className={`overflow-y-auto ${activeTab === 'preview' ? 'flex' : 'hidden'} md:flex w-full md:w-1/2`}
        >
          <Preview blocks={blocks} />
        </div>
      </div>

      {/* AI 리뷰 패널 */}
      <AIReviewPanel
        isOpen={showAI}
        onClose={() => setShowAI(false)}
        codeContent={codeBlocks}
      />
    </div>
  )
}