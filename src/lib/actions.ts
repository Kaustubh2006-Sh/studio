'use server';

import { z } from 'zod';
import { createHash } from 'crypto';
import { redirect } from 'next/navigation';
import { appDb } from './db';
import type { LogEntry } from './types';
import { analyzeBatchHistory } from '@/ai/flows/analyze-batch-history';
import { getAuth } from 'firebase-admin/auth';
import { headers } from 'next/headers';
import { adminApp } from '@/firebase/admin';

async function getUserId() {
    const authorization = headers().get('Authorization');
    if (authorization?.startsWith('Bearer ')) {
        const idToken = authorization.split('Bearer ')[1];
        try {
            const decodedToken = await getAuth(adminApp).verifyIdToken(idToken);
            return decodedToken.uid;
        } catch (error) {
            console.error('Error verifying token:', error);
            return null;
        }
    }
    // Fallback for anonymous users or when no token is provided
    try {
        const anonymousUser = await getAuth(adminApp).getUserByEmail('anonymous@example.com');
        return anonymousUser.uid;
    } catch (error) {
        // For simplicity in this example, we'll return a placeholder.
        // In a real app, you'd want more robust handling.
        const auth = getAuth(adminApp);
        const currentUser = auth.app.options.credential ? await auth.listUsers(1) : null;
        if(currentUser && currentUser.users.length > 0){
            return currentUser.users[0].uid;
        }
    }
    return 'anonymous-user';
}


const FormSchema = z.object({
  cropName: z.string().min(2, { message: 'Crop name must be at least 2 characters.' }),
  farmLocation: z.string().min(2, { message: 'Farm location is required.' }),
  qualityGrade: z.string().min(1, { message: 'Please select a quality grade.' }),
});

export type State = {
  errors?: {
    cropName?: string[];
    farmLocation?: string[];
    qualityGrade?: string[];
  };
  message?: string | null;
  batchId?: string | null;
};

function sha256(data: string): string {
  return createHash('sha256').update(data, 'utf-8').digest('hex');
}

export async function createBatch(prevState: State, formData: FormData) {
  const userId = await getUserId();
  if (!userId) {
    return {
        message: 'Authentication Error: You must be logged in to create a batch.',
    }
  }

  const validatedFields = FormSchema.safeParse({
    cropName: formData.get('cropName'),
    farmLocation: formData.get('farmLocation'),
    qualityGrade: formData.get('qualityGrade'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to Create Batch.',
    };
  }

  const { cropName, farmLocation, qualityGrade } = validatedFields.data;
  const harvestDate = new Date();
  
  try {
    const firstLog: Omit<LogEntry, 'signature'> = {
      status: 'Harvested',
      timestamp: harvestDate.toISOString(),
      location: farmLocation,
    };
    
    const signature = sha256('genesis_block' + JSON.stringify(firstLog));

    const newBatch = await appDb.createBatch(userId, {
      cropName,
      harvestDate: harvestDate.toISOString(),
      farmLocation,
      qualityGrade,
      logs: [{ ...firstLog, signature }],
    });

    redirect(`/?batchId=${newBatch.id}`);

  } catch (error) {
    console.error(error);
    return {
      message: 'Database Error: Failed to Create Batch.',
    };
  }
}

export async function getBatch(batchId: string) {
    if (!batchId) return null;
    try {
        const batch = await appDb.getBatch(batchId);
        return batch;
    } catch (error) {
        console.error('Database Error:', error);
        return null;
    }
}


export async function getAiAnalysis(batchHistory: LogEntry[]) {
  try {
    const analysis = await analyzeBatchHistory({
      batchHistory: batchHistory.map(log => ({
        status: log.status,
        timestamp: log.timestamp,
        location: log.location,
        signature: log.signature
      }))
    });
    return analysis.insights;
  } catch (error) {
    console.error("AI analysis failed:", error);
    return "Could not retrieve AI analysis at this time.";
  }
}