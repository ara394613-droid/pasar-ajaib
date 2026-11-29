import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import { getFunctions } from 'firebase/functions';

// CARA PAKAI:
// 1. Buka Firebase Console > Project settings > General > Your apps > SDK setup and configuration > Config.
// 2. Salin nilai dari firebaseConfig milik proyek Anda ke bagian di bawah ini.
// 3. Jangan masukkan service-account JSON / private key di sini.
// Konfigurasi Web Firebase (apiKey, authDomain, dll.) memang dipakai di browser.
const firebaseConfig = {
  apiKey: 'AIzaSyCmVx-gqTqTosYLCuKnHV9_dN3pJK_H60U',
  authDomain: 'pasar-8ccf5.firebaseapp.com',
  databaseURL: 'https://pasar-8ccf5-default-rtdb.asia-southeast1.firebasedatabase.app',
  projectId: 'pasar-8ccf5',
  appId: '1:763683765101:web:e2082143faf49b07037864',
};

const missing = Object.entries(firebaseConfig)
  .filter(([, value]) => !value || String(value).startsWith('TEMPEL_'))
  .map(([key]) => key);

if (missing.length) {
  throw new Error(`Konfigurasi Firebase belum diisi: ${missing.join(', ')}. Buka src/firebase.js dan tempel nilai dari Firebase Console.`);
}

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
// Ganti region ini jika Cloud Functions proyek Anda berada di region lain.
export const functions = getFunctions(app, 'asia-southeast1');
