import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { initializeFirestore, doc, getDocFromServer } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

// Ensure we have a resilient Firebase setup
let firebaseApp;
let firestoreDb: any = null;
let firebaseAuth: any = null;
let isRealFirebase = false;

try {
  firebaseApp = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
  // CRITICAL: Support both custom default databases and workspace-specified database IDs
  const dbId = (firebaseConfig as any).firestoreDatabaseId;
  const settings = {
    experimentalForceLongPolling: true,
    ignoreUndefinedProperties: true,
  };
  
  firestoreDb = (dbId && dbId !== '(default)' && dbId !== 'default' && dbId !== '')
    ? initializeFirestore(firebaseApp, settings, dbId)
    : initializeFirestore(firebaseApp, settings);
    
  firebaseAuth = getAuth(firebaseApp);
  isRealFirebase = true;
  console.log('Firebase services initialized successfully from config with long polling enabled.');
} catch (err) {
  console.warn('Failed to initialize real Firebase:', err);
}

export const db = firestoreDb;
export const auth = firebaseAuth;
export const isFirebaseActive = isRealFirebase;

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

/**
 * Handle Firestore errors robustly without crashing the application or throwing fatal uncaught exceptions.
 */
export function handleFirestoreError(error: unknown, operationType: OperationType = OperationType.WRITE, path: string | null = null): void {
  const errMessage = error instanceof Error ? error.message : String(error);
  const isOffline = errMessage.includes('offline') || 
                    errMessage.includes('Could not reach') || 
                    errMessage.includes('Backend didn\'t respond') ||
                    errMessage.includes('unreachable');
  
  const errInfo: FirestoreErrorInfo = {
    error: errMessage,
    authInfo: {
      userId: auth?.currentUser?.uid || null,
      email: auth?.currentUser?.email || null,
      emailVerified: auth?.currentUser?.emailVerified || null,
      isAnonymous: auth?.currentUser?.isAnonymous || null,
      tenantId: auth?.currentUser?.tenantId || null,
      providerInfo: auth?.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  
  if (isOffline) {
    console.warn('[Firestore Offline Mode]: Operating gracefully in local fallback mode.', JSON.stringify(errInfo));
  } else {
    console.warn('[Firestore Non-Fatal Error]:', JSON.stringify(errInfo));
  }
}

// Validate Connection to Firestore on startup
async function testConnection() {
  if (!isRealFirebase || !db) return;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    console.log('Connection to Firestore confirmed.');
  } catch (error: any) {
    if (error instanceof Error && (error.message.includes('the client is offline') || error.message.includes('Could not reach'))) {
      console.warn("Please check your Firebase configuration: Client is offline (operating in local fallback mode).");
    } else {
      console.log("Firestore connection check on startup:", error?.message);
    }
  }
}
testConnection();
