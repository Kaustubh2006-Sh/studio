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
    query,
    where,
    getDocs,
    limit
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
    // This is not scalable, as it queries all farmers' batches.
    // A real implementation would require a global `batches` collection 
    // or knowing the farmerId beforehand.
    const allBatchesQuery = query(collection(db, 'batches'));
    const querySnapshot = await getDocs(allBatchesQuery);
    for (const docSnap of querySnapshot.docs) {
        if (docSnap.id === id) {
            return { ...docSnap.data(), id: docSnap.id } as Batch;
        }
    }

    const farmersQuery = query(collection(db, 'farmers'), limit(50));
    const farmersSnapshot = await getDocs(farmersQuery);
    for (const farmerDoc of farmersSnapshot.docs) {
        const batchDocRef = doc(db, 'farmers', farmerDoc.id, 'batches', id);
        const batchSnap = await getDoc(batchDocRef);
        if (batchSnap.exists()) {
            return { ...batchSnap.data(), id: batchSnap.id } as Batch;
        }
    }
    
    return null;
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

  updateBatchImage: async (farmerId: string, batchId: string, imageUrl: string): Promise<void> => {
    if (!useFirebase) {
      await new Promise(resolve => setTimeout(resolve, 50));
      const batch = localDb.batches[batchId];
      if (batch) {
        batch.imageUrl = imageUrl;
      }
      return;
    }
    const docRef = doc(db, 'farmers', farmerId, 'batches', batchId);
    await updateDoc(docRef, { imageUrl });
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
