import {
  signInWithPopup,
  GoogleAuthProvider,
  GithubAuthProvider,
  signOut,
} from 'firebase/auth'
import { doc, setDoc, getDoc } from 'firebase/firestore'
import { auth, db } from './config'

const googleProvider = new GoogleAuthProvider()
const githubProvider = new GithubAuthProvider()

// 로그인 후 users 컬렉션에 유저 정보 저장 (없으면 생성)
async function saveUserToFirestore(user) {
  const ref = doc(db, 'users', user.uid)
  const snap = await getDoc(ref)
  if (!snap.exists()) {
    await setDoc(ref, {
      uid: user.uid,
      displayName: user.displayName || '익명',
      email: user.email,
      photoURL: user.photoURL || '',
      githubId: '',
      createdAt: new Date(),
    })
  }
}

export async function loginWithGoogle() {
  const result = await signInWithPopup(auth, googleProvider)
  await saveUserToFirestore(result.user)
  return result.user
}

export async function loginWithGithub() {
  const result = await signInWithPopup(auth, githubProvider)
  await saveUserToFirestore(result.user)
  return result.user
}

export async function logout() {
  await signOut(auth)
}