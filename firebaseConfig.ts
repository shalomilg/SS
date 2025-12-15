// Configuration Firebase (v9 modular)
import { getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

type FirebaseEnv = {
  apiKey: string;
  authDomain?: string;
  projectId: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId: string;
};

let env: Partial<FirebaseEnv> = {};

// Essayer de charger un fichier firebase_env.js non commité (optionnel)
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const cfg = require('./firebase_env');
  env = cfg;
} catch (e) {
  // fallback to process.env
  env = {
    apiKey: process.env.FIREBASE_API_KEY,
    authDomain: process.env.FIREBASE_AUTH_DOMAIN,
    projectId: process.env.FIREBASE_PROJECT_ID,
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.FIREBASE_APP_ID,
  };
}

if (!env.apiKey || !env.projectId || !env.appId) {
  // Provide a clear runtime error if configuration is missing
  // This file intentionally doesn't throw at import time to avoid breaking some tooling.
  // Consumers should call `ensureFirebaseConfig()` at startup if they want a hard check.
  // eslint-disable-next-line no-console
  console.warn('Firebase configuration incomplete. Set FIREBASE_... env vars or add firebase_env.js.');
}

const firebaseConfig = {
  apiKey: env.apiKey,
  authDomain: env.authDomain,
  projectId: env.projectId,
  storageBucket: env.storageBucket,
  messagingSenderId: env.messagingSenderId,
  appId: env.appId,
};

let app = null as any;
if (!getApps().length) {
  app = initializeApp(firebaseConfig as any);
} else {
  app = getApps()[0];
}

export const auth = getAuth(app);
export const db = getFirestore(app);

export function ensureFirebaseConfig(): void {
  if (!firebaseConfig.apiKey || !firebaseConfig.projectId || !firebaseConfig.appId) {
    throw new Error('Firebase config missing. Add firebase_env.js or set FIREBASE_... env vars.');
  }
}
