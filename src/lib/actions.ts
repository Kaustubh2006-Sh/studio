'use server';

import { z } from 'zod';
import { createHash } from 'crypto';
import { redirect } from 'next/navigation';
import { appDb } from './db';
import type { LogEntry, Farmer, PlantDiagnosis } from './types';
import { analyzeBatchHistory } from '@/ai/flows/analyze-batch-history';
import { diagnosePlant } from '@/ai/flows/diagnose-plant-flow';
import { getAuth } from 'firebase-admin/auth';
import { adminApp } from '@/firebase/admin';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';

async function getUserIdFromSessionCookie(): Promise<string | null> {
    const sessionCookie = cookies().get('__session')?.value;
    if (!sessionCookie) {
        return null;
    }
    try {
        const decodedToken = await getAuth(adminApp).verifySessionCookie(sessionCookie, true);
        return decodedToken.uid;
    } catch (error) {
        console.error('Error verifying session cookie:', error);
        return null;
    }
}

async function getUserId() {
    const uid = await getUserIdFromSessionCookie();
    if (uid) return uid;

    // Fallback for local development or if auth fails
    if (process.env.NODE_ENV !== 'production') {
        try {
            const auth = getAuth(adminApp);
            const userList = await auth.listUsers(1);
            if (userList.users.length > 0) {
                return userList.users[0].uid;
            }
            const anonUser = await auth.createUser({});
            return anonUser.uid;
        } catch (error) {
            console.error("Failed to get user:", error);
            return 'local-dev-user';
        }
    }
    return null;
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
        // This is not scalable, as it queries all farmers' batches.
        // For a real multi-tenant app, this should be a direct lookup or have farmer context.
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

export async function uploadImage(formData: FormData) {
  const image = formData.get('image') as File;
  const batchId = formData.get('batchId') as string;
  const userId = await getUserId();

  if (!image || !batchId || !userId) {
    return { error: 'Missing required fields.' };
  }

  // In a real app, you would upload this to a storage service (e.g., Firebase Storage)
  // and get a public URL. For this example, we'll just simulate it.
  console.log(`Simulating upload for image: ${image.name} for batch ${batchId}`);
  
  // We'll use a placeholder image service.
  const imageUrl = `https://placehold.co/600x400?text=Crop+Photo\\nBatch:${batchId.substring(0, 6)}`;
  
  try {
    await appDb.updateBatchImage(userId, batchId, imageUrl);
    revalidatePath(`/trace/${batchId}`);
    return { success: true, imageUrl };
  } catch (error) {
    console.error('Failed to update batch image:', error);
    return { error: 'Failed to save image URL to database.' };
  }
}

export async function getCurrentFarmer(): Promise<Farmer | null> {
    const userId = await getUserId();
    if (!userId) {
        return null;
    }
    try {
        const farmer = await appDb.getFarmer(userId);
        return farmer;
    } catch (error) {
        console.error('Failed to get current farmer:', error);
        return null;
    }
}

export async function getPlantDiagnosis(
  photoDataUri: string
): Promise<{ diagnosis?: PlantDiagnosis | null; error?: string }> {
  if (!photoDataUri) {
    return { error: 'No photo provided.' };
  }

  try {
    const result = await diagnosePlant({
      photoDataUri,
      description: 'A photo of a plant that may have a disease.',
    });
    return { diagnosis: result };
  } catch (error: any) {
    console.error('Error getting plant diagnosis:', error);
    return { error: error.message || 'Failed to get diagnosis from AI.' };
  }
}
