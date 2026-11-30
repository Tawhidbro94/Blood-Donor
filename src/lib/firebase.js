import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Keys come from the .env file (see .env.example)
const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// auth is null until the keys are added, so the app never crashes
export const auth = config.apiKey ? getAuth(initializeApp(config)) : null;
