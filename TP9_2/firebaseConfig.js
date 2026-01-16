import { initializeApp } from "firebase/app"; 
import { getAuth } from "firebase/auth"; 
import { getFirestore } from "firebase/firestore"; 
const firebaseConfig = { 
apiKey: "TA_CLE_API", 
authDomain: "ton-projet.firebaseapp.com", 
projectId: "ton-projet", 
storageBucket: "ton-projet.appspot.com", 
messagingSenderId: "123456789", 
appId: "1:123456789:web:abcdefg" 
}; 
const app = initializeApp(firebaseConfig); 
export const auth = getAuth(app); 
export const db = getFirestore(app); 