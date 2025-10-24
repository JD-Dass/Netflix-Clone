import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore/lite";
import { toast } from "react-toastify";


const firebaseConfig = {
  apiKey: "AIzaSyCKDkYmz6GfpnrwhyQ4S9CMziMM7twheQI",
  authDomain: "netflix-clone-8acdd.firebaseapp.com",
  projectId: "netflix-clone-8acdd",
  storageBucket: "netflix-clone-8acdd.firebasestorage.app",
  messagingSenderId: "428155884717",
  appId: "1:428155884717:web:5ab89ecdf0d52343312224",
  measurementId: "G-ZBWXZZSK1E",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
    try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;
        await addDoc(collection(db, "user"), {
            uid: user.uid,
            name,
            authProvider: "local",
            email,
        })
    }
    catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }
}

const login = async (email, password) => {
    try {
        await signInWithEmailAndPassword(auth, email, password)
    } catch (error) {
        console.log(error)
        toast.error(error.code.split("/")[1].split("-").join(" "));
    }
}

const logout = async () => {
    try {
        await signOut(auth)
    } catch (error) {
        console.log(error.message)
    }
}

export{auth,db,login,logout,signup}