'use server';

import { z } from 'zod';
import { createHash } from 'crypto';
import { redirect } from 'next/navigation';
import { mockDb } from './db';
import type { LogEntry } from './types';
import { analyzeBatchHistory } from '@/ai/flows/analyze-batch-history';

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
  const batchId = `BID-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

  try {
    const firstLog: Omit<LogEntry, 'signature'> = {
      status: 'Harvested',
      timestamp: harvestDate.toISOString(),
      location: farmLocation,
    };
    
    const signature = sha256('genesis_block' + JSON.stringify(firstLog));

    await mockDb.createBatch(batchId, {
      id: batchId,
      cropName,
      harvestDate: harvestDate.toISOString(),
      farmLocation,
      qualityGrade,
      logs: [{ ...firstLog, signature }],
    });

  } catch (error) {
    return {
      message: 'Database Error: Failed to Create Batch.',
    };
  }

  redirect(`/?batchId=${batchId}`);
}

export async function getBatch(batchId: string) {
    if (!batchId) return null;
    try {
        const batch = await mockDb.getBatch(batchId);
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
