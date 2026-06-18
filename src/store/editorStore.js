import { create } from 'zustand'

// 블록 타입: { id, type: 'text'|'code', content }
const useEditorStore = create((set) => ({
  blocks: [
    { id: crypto.randomUUID(), type: 'text', content: '' },
  ],
  title: '',

  setTitle: (title) => set({ title }),

  addBlock: (afterId, type = 'text') => set((state) => {
    const idx = state.blocks.findIndex(b => b.id === afterId)
    const newBlock = { id: crypto.randomUUID(), type, content: '' }
    const next = [...state.blocks]
    next.splice(idx + 1, 0, newBlock)
    return { blocks: next }
  }),

  updateBlock: (id, content) => set((state) => ({
    blocks: state.blocks.map(b => b.id === id ? { ...b, content } : b),
  })),

  deleteBlock: (id) => set((state) => ({
    blocks: state.blocks.filter(b => b.id !== id),
  })),

  reorderBlocks: (newBlocks) => set({ blocks: newBlocks }),

  changeBlockType: (id, type) => set((state) => ({
    blocks: state.blocks.map(b => b.id === id ? { ...b, type } : b),
  })),

  loadBlocks: (blocks, title) => set({ blocks, title }),

  resetEditor: () => set({
    blocks: [{ id: crypto.randomUUID(), type: 'text', content: '' }],
    title: '',
  }),
}))

export default useEditorStore