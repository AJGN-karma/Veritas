import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import appletConfig from "../firebase-applet-config.json";

const env = (import.meta as any).env || {};

const firebaseConfig = {
  apiKey: (env.VITE_FIREBASE_API_KEY as string) || appletConfig.apiKey,
  authDomain: (env.VITE_FIREBASE_AUTH_DOMAIN as string) || appletConfig.authDomain,
  projectId: (env.VITE_FIREBASE_PROJECT_ID as string) || appletConfig.projectId,
  storageBucket: (env.VITE_FIREBASE_STORAGE_BUCKET as string) || appletConfig.storageBucket,
  messagingSenderId: (env.VITE_FIREBASE_MESSAGING_SENDER_ID as string) || appletConfig.messagingSenderId,
  appId: (env.VITE_FIREBASE_APP_ID as string) || appletConfig.appId,
  measurementId: (env.VITE_FIREBASE_MEASUREMENT_ID as string) || appletConfig.measurementId
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, env.VITE_FIREBASE_PROJECT_ID ? undefined : (appletConfig as any).firestoreDatabaseId); /* CRITICAL */
export const auth = getAuth(app);
