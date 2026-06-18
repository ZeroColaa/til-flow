import { useState, useEffect, useRef } from 'react'

export default function AIReviewPanel({ isOpen, onClose, codeContent }) {
  const [review, setReview] = useState('')
  const [loading, setLoading] = useState(false)
  const [displayedText, setDisplayedText] = useState('')
  const intervalRef = useRef(null)

  // 타이핑 애니메이션
  useEffect(() => {
    if (!review) { setDisplayedText(''); return }
    setDisplayedText('')
    let i = 0
    intervalRef.current = setInterval(() => {
      setDisplayedText(review.slice(0, i + 1))
      i++
      if (i >= review.length) clearInterval(intervalRef.current)
    }, 15)
    return () => clearInterval(intervalRef.current)
  }, [review])

  async function handleReview() {
    const apiKey = localStorage.getItem('byok_api_key')
    if (!apiKey) {
      alert('마이페이지에서 OpenAI API Key를 먼저 설정해주세요.')
      return
    }
    if (!codeContent?.trim()) {
      alert('리뷰할 코드 블록이 없어요.')
      return
    }

    setLoading(true)
    setReview('')

    try {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: '당신은 친절한 시니어 개발자입니다. 주어진 코드를 한국어로 간결하게 리뷰해주세요. 좋은 점, 개선할 점, 제안사항을 알려주세요.',
            },
            {
              role: 'user',
              content: `다음 코드를 리뷰해주세요:\n\n\`\`\`\n${codeContent}\n\`\`\``,
            },
          ],
          max_tokens: 800,
        }),
      })

      const data = await res.json()
      if (data.error) throw new Error(data.error.message)
      setReview(data.choices[0].message.content)
    } catch (e) {
      setReview(`오류가 발생했어요: ${e.message}`)
    }
    setLoading(false)
  }

  return (
    <>
      {/* 오버레이 배경 (원본 그대로) */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40"
          onClick={onClose}
        />
      )}

      {/* 슬라이드 패널 (원본 그대로) */}
      <div
        className="fixed inset-y-0 right-0 z-50 flex flex-col"
        style={{
          width: '420px',
          background: 'var(--surface)',
          borderLeft: '1px solid var(--border)',
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: isOpen ? '-8px 0 32px rgba(0,0,0,0.4)' : 'none',
        }}
      >
        {/* 패널 헤더 */}
        <div
          className="flex items-center justify-between px-6 py-4 border-b shrink-0"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="flex items-center gap-2">
            <span className="text-lg">🤖</span>
            <span className="font-semibold">AI 코드 리뷰</span>
          </div>
          <button
            onClick={onClose}
            className="text-xl hover:opacity-60 transition"
            style={{ color: 'var(--text-muted)' }}
          >
            ✕
          </button>
        </div>

        {/* 코드 미리보기 */}
        <div className="px-6 py-4 border-b shrink-0" style={{ borderColor: 'var(--border)' }}>
          <p className="text-xs mb-2" style={{ color: 'var(--text-muted)' }}>
            리뷰할 코드 ({codeContent?.length || 0}자)
          </p>
          <pre
            className="text-xs p-3 rounded-lg overflow-auto max-h-32"
            style={{ background: '#0d1117', color: '#79c0ff' }}
          >
            {codeContent || '코드 블록이 없어요'}
          </pre>
        </div>

        {/* 리뷰 요청 버튼 */}
        <div className="px-6 py-4 shrink-0">
          <button
            onClick={handleReview}
            disabled={loading}
            className="w-full py-3 rounded-xl font-semibold text-sm disabled:opacity-50 transition"
            style={{ background: 'var(--accent)', color: 'white' }}
          >
            {loading ? '리뷰 생성 중...' : '🚀 리뷰 받기'}
          </button>
        </div>

        {/* 리뷰 결과 */}
        <div className="flex-1 overflow-y-auto px-6 pb-6">
          {loading && (
            <div className="flex items-center gap-2 py-4" style={{ color: 'var(--text-muted)' }}>
              <span className="animate-pulse">●</span>
              <span className="text-sm">AI가 코드를 분석하고 있어요...</span>
            </div>
          )}
          {displayedText && !loading && (
            <div
              className="text-sm leading-relaxed whitespace-pre-wrap p-4 rounded-xl"
              style={{ background: 'var(--surface2)', color: 'var(--text)' }}
            >
              {displayedText}
              <span className="animate-pulse">▋</span>
            </div>
          )}
        </div>
      </div>
    </>
  )
}