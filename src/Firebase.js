import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
apiKey: "AIzaSyDj4nEgdidrxHaH9inq3MJ1sQPgyLdu6M8",
authDomain: "noverproject.firebaseapp.com",
projectId: "noverproject",
storageBucket: "noverproject.firebasestorage.app",
messagingSenderId: "996429449309",
appId: "1:996429449309:web:baf07d7232c8faf37f25b4"
};

const app = initializeApp(firebaseConfig);
export const db=getFirestore(app);
export const auth=getAuth(app);
export default app;