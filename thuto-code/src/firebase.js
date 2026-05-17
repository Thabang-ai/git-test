import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyCMRPz8guZbq4bRe_rJeACWr3UVpFfrRiQ',
  authDomain: 'thutocode.firebaseapp.com',
  projectId: 'thutocode',
  storageBucket: 'thutocode.firebasestorage.app',
  messagingSenderId: '112503465568',
  appId: '1:112503465568:web:1c8860903a31bb11db8505',
  measurementId: 'G-LWRCDD6EZ6',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
