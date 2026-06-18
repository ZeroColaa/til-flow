import { create } from 'zustand'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../firebase/config'

const useAuthStore = create((set) => ({
  user: null,
  loading: true,

  initAuth: () => {
    onAuthStateChanged(auth, (user) => {
      set({ user, loading: false })
    })
  },
}))

export default useAuthStore