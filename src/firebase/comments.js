import {
  collection, addDoc, doc, updateDoc, deleteDoc,
  query, orderBy, onSnapshot, serverTimestamp,
} from 'firebase/firestore'
import { db } from './config'
import { createNotification } from './notifications'

export async function createComment(postId, {
  content, authorId, authorName, authorPhoto,
  postAuthorId, postTitle,
}) {
  await addDoc(collection(db, 'posts', postId, 'comments'), {
    content, authorId, authorName, authorPhoto,
    createdAt: serverTimestamp(),
  })
  if (postAuthorId) {
    await createNotification({
      toUserId: postAuthorId,
      fromUserId: authorId,
      fromUserName: authorName,
      fromUserPhoto: authorPhoto,
      postId,
      postTitle: postTitle || '게시글',
      type: 'comment',
    })
  }
}

// 실시간 리스너
export function listenComments(postId, callback) {
  const q = query(
    collection(db, 'posts', postId, 'comments'),
    orderBy('createdAt', 'asc')
  )
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() })))
  })
}

export async function updateComment(postId, commentId, content) {
  await updateDoc(doc(db, 'posts', postId, 'comments', commentId), {
    content, updatedAt: serverTimestamp(),
  })
}

export async function deleteComment(postId, commentId) {
  await deleteDoc(doc(db, 'posts', postId, 'comments', commentId))
}