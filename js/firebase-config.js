// ✅ Firebase configuration file for your Career Guidance project

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-analytics.js";



// ✅ Your web app's Firebase configuration
export const firebaseConfig = {
  apiKey: "AIzaSyBv4TEqUkUgxPa3UEc2t3Mx2h3jk4cYyng",
  authDomain: "carrer-guidence-23e9d.firebaseapp.com",
  projectId: "carrer-guidence-23e9d",
  storageBucket: "carrer-guidence-23e9d.firebasestorage.app",
  messagingSenderId: "701870028809",
  appId: "1:701870028809:web:4699a7546b28bdfbb2a0d8",
  measurementId: "G-KM8X8R0Q07"
};


// ✅ Initialize Firebase and its services
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const analytics = getAnalytics(app);

// ✅ Export only once
export { app, auth, db, analytics };

console.log("✅ Firebase connected successfully!");
