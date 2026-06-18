import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import useEditorStore from '../../store/editorStore'

// 단일 블록 컴포넌트
function Block({ block, index }) {
  const { updateBlock, deleteBlock, addBlock, changeBlockType, blocks } = useEditorStore()

  return (
    <Draggable draggableId={block.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className="group flex gap-2 items-start"
        >
          {/* 드래그 핸들 */}
          <div
            {...provided.dragHandleProps}
            className="mt-2 opacity-0 group-hover:opacity-40 cursor-grab active:cursor-grabbing text-lg select-none"
          >
            ⠿
          </div>

          {/* 블록 본체 */}
          <div className="flex-1">
            {/* 타입 선택 버튼 */}
            <div className="flex gap-2 mb-1 opacity-0 group-hover:opacity-100 transition">
              <button
                onClick={() => changeBlockType(block.id, 'text')}
                className={`text-xs px-2 py-0.5 rounded ${block.type === 'text' ? 'bg-blue-500' : 'bg-white/10'}`}
              >
                텍스트
              </button>
              <button
                onClick={() => changeBlockType(block.id, 'code')}
                className={`text-xs px-2 py-0.5 rounded ${block.type === 'code' ? 'bg-blue-500' : 'bg-white/10'}`}
              >
                코드
              </button>
              {blocks.length > 1 && (
                <button
                  onClick={() => deleteBlock(block.id)}
                  className="text-xs px-2 py-0.5 rounded bg-red-500/20 text-red-400 ml-auto"
                >
                  삭제
                </button>
              )}
            </div>

            {/* 입력 영역 */}
            {block.type === 'text' ? (
              <textarea
                value={block.content}
                onChange={e => updateBlock(block.id, e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    addBlock(block.id, 'text')
                  }
                }}
                placeholder="내용을 입력하세요... (Enter: 새 블록)"
                rows={3}
                className="w-full resize-none rounded-xl p-3 text-sm outline-none focus:ring-1 ring-blue-500"
                style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}
              />
            ) : (
              <textarea
                value={block.content}
                onChange={e => updateBlock(block.id, e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && e.metaKey) {
                    e.preventDefault()
                    addBlock(block.id, 'code')
                  }
                }}
                placeholder="// 코드를 입력하세요... (Cmd+Enter: 새 블록)"
                rows={5}
                className="w-full resize-none rounded-xl p-3 text-sm outline-none focus:ring-1 ring-blue-500 font-mono"
                style={{
                  background: '#0d1117',
                  border: '1px solid var(--border)',
                  color: '#79c0ff',
                }}
              />
            )}
          </div>
        </div>
      )}
    </Draggable>
  )
}

// 블록 에디터 전체
export default function BlockEditor() {
  const { blocks, reorderBlocks, addBlock } = useEditorStore()

  function onDragEnd(result) {
    if (!result.destination) return
    const arr = [...blocks]
    const [moved] = arr.splice(result.source.index, 1)
    arr.splice(result.destination.index, 0, moved)
    reorderBlocks(arr)
  }

  return (
    <div className="flex flex-col gap-3">
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="editor-blocks">
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className="flex flex-col gap-3"
            >
              {blocks.map((block, i) => (
                <Block key={block.id} block={block} index={i} />
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      {/* 블록 추가 버튼 */}
      <div className="flex gap-2 mt-2">
        <button
          onClick={() => addBlock(blocks[blocks.length - 1].id, 'text')}
          className="text-sm px-4 py-2 rounded-xl hover:opacity-80 transition"
          style={{ background: 'var(--surface2)', color: 'var(--text-muted)' }}
        >
          + 텍스트 블록
        </button>
        <button
          onClick={() => addBlock(blocks[blocks.length - 1].id, 'code')}
          className="text-sm px-4 py-2 rounded-xl hover:opacity-80 transition"
          style={{ background: 'var(--surface2)', color: 'var(--text-muted)' }}
        >
          + 코드 블록
        </button>
      </div>
    </div>
  )
}