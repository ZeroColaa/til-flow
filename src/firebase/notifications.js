import {
  collection, addDoc, getDocs, doc, updateDoc,
  query, where, orderBy, onSnapshot, serverTimestamp,
} from 'firebase/firestore'
import { db } from './config'

export async function createNotification({
  toUserId, fromUserId, fromUserName, fromUserPhoto,
  postId, postTitle, type,
}) {
  if (toUserId === fromUserId) return
  await addDoc(collection(db, 'notifications'), {
    toUserId, fromUserId, fromUserName, fromUserPhoto,
    postId, postTitle, type,
    read: false,
    createdAt: serverTimestamp(),
  })
}

export function listenNotifications(userId, callback) {
  const q = query(
    collection(db, 'notifications'),
    where('toUserId', '==', userId),
    orderBy('createdAt', 'desc')
  )
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() })))
  })
}

export async function markAsRead(notifId) {
  await updateDoc(doc(db, 'notifications', notifId), { read: true })
}

export async function markAllAsRead(userId) {
  const q = query(
    collection(db, 'notifications'),
    where('toUserId', '==', userId),
    where('read', '==', false)
  )
  const snap = await getDocs(q)
  await Promise.all(snap.docs.map(d => updateDoc(d.ref, { read: true })))
}