import type { Batch, LogEntry, Farmer } from './types';
import {
    getFirestore,
    doc,
    getDoc,
    setDoc,
    addDoc,
    collection,
    updateDoc,
    deleteDoc,
} from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';

let db: any;
if (process.env.NODE_ENV !== 'test') {
    const { firestore } = initializeFirebase();
    db = firestore;
}


// In a real application, you would replace this with Firestore calls.
const localDb: { batches: Record<string, Batch>, farmers: Record<string, Farmer> } = {
  batches: {},
  farmers: {},
};


const useFirebase = process.env.NODE_ENV !== 'test';

export const appDb = {
  getBatch: async (id: string): Promise<Batch | null> => {
    if (!useFirebase) {
        await new Promise(resolve => setTimeout(resolve, 50));
        return localDb.batches[id] || null;
    }
    const docRef = doc(db, 'batches', id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? (docSnap.data() as Batch) : null;
  },

  createBatch: async (farmerId: string, data: Omit<Batch, 'id' | 'farmerId'>): Promise<Batch> => {
     const newBatchData = { ...data, farmerId };
    if (!useFirebase) {
        await new Promise(resolve => setTimeout(resolve, 50));
        const id = `BID-${Date.now()}`;
        const newBatch = { ...newBatchData, id };
        localDb.batches[id] = newBatch;
        return newBatch;
    }
    const batchesCollection = collection(db, 'farmers', farmerId, 'batches');
    const docRef = await addDoc(batchesCollection, newBatchData);
    return { ...newBatchData, id: docRef.id };
  },

  addLogToBatch: async (farmerId: string, batchId: string, log: LogEntry): Promise<Batch | null> => {
    if (!useFirebase) {
        await new Promise(resolve => setTimeout(resolve, 50));
        const batch = localDb.batches[batchId];
        if (batch) {
        batch.logs.push(log);
        return batch;
        }
        return null;
    }
    const docRef = doc(db, 'farmers', farmerId, 'batches', batchId);
    const batch = (await getDoc(docRef)).data() as Batch | undefined;
    if (batch) {
        const updatedLogs = [...batch.logs, log];
        await updateDoc(docRef, { logs: updatedLogs });
        return { ...batch, logs: updatedLogs };
    }
    return null;
  },

  createFarmer: async (farmer: Farmer): Promise<void> => {
    if (!useFirebase) {
        await new Promise(resolve => setTimeout(resolve, 50));
        localDb.farmers[farmer.id] = farmer;
        return;
    }
    const docRef = doc(db, 'farmers', farmer.id);
    await setDoc(docRef, farmer);
  },

  getFarmer: async(id: string): Promise<Farmer | null> => {
    if (!useFirebase) {
      await new Promise(resolve => setTimeout(resolve, 50));
      return localDb.farmers[id] || null;
    }
    const docRef = doc(db, 'farmers', id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? (docSnap.data() as Farmer) : null;
  }
};
