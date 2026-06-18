import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  where,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from './config'

// 게시글 생성 (Create)
export async function createPost({ title, blocks, tags, isPublic, authorId, authorName, authorPhoto }) {
  const ref = await addDoc(collection(db, 'posts'), {
    title,
    blocks,       // 블록 에디터 배열
    tags,
    isPublic,
    authorId,
    authorName,
    authorPhoto,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
  return ref.id
}

// 내 게시글 목록 (Read)
export async function getMyPosts(uid) {
  const q = query(
    collection(db, 'posts'),
    where('authorId', '==', uid),
    orderBy('createdAt', 'desc')
  )
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

// 전체 공개 게시글 (Read - Explore)
export async function getPublicPosts(tag = null) {
  let q
  if (tag) {
    q = query(
      collection(db, 'posts'),
      where('isPublic', '==', true),
      where('tags', 'array-contains', tag),
      orderBy('createdAt', 'desc')
    )
  } else {
    q = query(
      collection(db, 'posts'),
      where('isPublic', '==', true),
      orderBy('createdAt', 'desc')
    )
  }
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

// 게시글 단건 조회
export async function getPost(postId) {
  const snap = await getDoc(doc(db, 'posts', postId))
  if (!snap.exists()) return null
  return { id: snap.id, ...snap.data() }
}

// 게시글 수정 (Update)
export async function updatePost(postId, { title, blocks, tags, isPublic }) {
  await updateDoc(doc(db, 'posts', postId), {
    title,
    blocks,
    tags,
    isPublic,
    updatedAt: serverTimestamp(),
  })
}

// 게시글 삭제 (Delete)
export async function deletePost(postId) {
  await deleteDoc(doc(db, 'posts', postId))
}