import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";

import { getAuth,} from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

const firebaseConfig = {
apiKey: "AIzaSyBP9jepoPssH-ZM7D4PYxCBmpDeinGx-F0",
  authDomain: "chat-app-d4317.firebaseapp.com",
  projectId: "chat-app-d4317",
  storageBucket: "chat-app-d4317.firebasestorage.app",
  messagingSenderId: "383562364625",
  appId: "1:383562364625:web:08f703c41edd15132a77f0",
  measurementId: "G-9WT59N9G6S"

};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);
