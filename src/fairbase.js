import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAU_CbRDlNRoyCS6WYgb5dSZTYBzMJzZ_E",
    authDomain: "evocabank-57246.firebaseapp.com",
    projectId: "evocabank-57246",
    storageBucket: "evocabank-57246.firebasestorage.app",
    messagingSenderId: "102420320888",
    appId: "1:102420320888:web:df3f1aee12b94242ef938d",
    measurementId: "G-GB83Q323MK"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

