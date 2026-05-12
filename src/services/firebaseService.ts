import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, doc, setDoc, getDoc, collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, (firebaseConfig as any).firestoreDatabaseId);
export const auth = getAuth();

export const saveUserProfile = async (userId: string, data: any) => {
  if (userId.startsWith('demo-')) {
    localStorage.setItem(`profile_${userId}`, JSON.stringify(data));
    return;
  }
  await setDoc(doc(db, 'users', userId), {
    ...data,
    updatedAt: new Date().toISOString()
  }, { merge: true });
};

export const getUserProfile = async (userId: string) => {
  if (userId.startsWith('demo-')) {
    const local = localStorage.getItem(`profile_${userId}`);
    return local ? JSON.parse(local) : null;
  }
  const snap = await getDoc(doc(db, 'users', userId));
  return snap.exists() ? snap.data() : null;
};

export const saveDailyLog = async (userId: string, date: string, data: any) => {
  if (userId.startsWith('demo-')) {
    const existing = localStorage.getItem(`logs_${userId}`) || '[]';
    const logs = JSON.parse(existing);
    const index = logs.findIndex((l: any) => l.date === date);
    if (index > -1) logs[index] = data;
    else logs.push(data);
    localStorage.setItem(`logs_${userId}`, JSON.stringify(logs));
    return;
  }
  await setDoc(doc(db, 'users', userId, 'dailyLogs', date), data);
};

export const getDailyLogs = async (userId: string) => {
  if (userId.startsWith('demo-')) {
    const local = localStorage.getItem(`logs_${userId}`);
    return local ? JSON.parse(local) : [];
  }
  const q = query(collection(db, 'users', userId, 'dailyLogs'), orderBy('date', 'desc'), limit(15));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ ...d.data(), id: d.id }));
};

export const deleteDailyLog = async (userId: string, date: string) => {
  if (userId.startsWith('demo-')) {
    const existing = localStorage.getItem(`logs_${userId}`) || '[]';
    const logs = JSON.parse(existing);
    const updated = logs.filter((l: any) => l.date !== date);
    localStorage.setItem(`logs_${userId}`, JSON.stringify(updated));
    return;
  }
  // The date is used as the document ID in saveDailyLog: await setDoc(doc(db, 'users', userId, 'dailyLogs', date), data);
  const { deleteDoc } = await import('firebase/firestore');
  await deleteDoc(doc(db, 'users', userId, 'dailyLogs', date));
};
