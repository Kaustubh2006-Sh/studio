'use server';
import { initializeApp, getApp, App, cert } from 'firebase-admin/app';

const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY)
  : undefined;

function getAdminApp(): App {
  try {
    return getApp();
  } catch {
    if (serviceAccount) {
      // If you are running this locally, you need to download the service account key
      // and set the FIREBASE_SERVICE_ACCOUNT_KEY environment variable.
      return initializeApp({
        credential: cert(serviceAccount),
      });
    } else {
      // In a hosted environment like Cloud Run, the SDK will automatically
      // detect the service account.
      return initializeApp();
    }
  }
}

export const adminApp = getAdminApp();
