import type { Batch, LogEntry } from './types';

// This is a mock database to simulate Firestore.
// In a real application, you would replace this with Firestore calls.
const db: { batches: Record<string, Batch> } = {
  batches: {},
};

export const mockDb = {
  getBatch: async (id: string): Promise<Batch | null> => {
    await new Promise(resolve => setTimeout(resolve, 50)); // Simulate network delay
    return db.batches[id] || null;
  },
  createBatch: async (id: string, data: Omit<Batch, 'id'>): Promise<Batch> => {
    await new Promise(resolve => setTimeout(resolve, 50)); // Simulate network delay
    const newBatch = { id, ...data };
    db.batches[id] = newBatch;
    return newBatch;
  },
  addLogToBatch: async (id: string, log: LogEntry): Promise<Batch | null> => {
    await new Promise(resolve => setTimeout(resolve, 50)); // Simulate network delay
    const batch = db.batches[id];
    if (batch) {
      batch.logs.push(log);
      return batch;
    }
    return null;
  },
};
