import { auth } from './firebase.js';
import { 
    signInWithEmailAndPassword, 
    createUserWithEmailAndPassword, 
    signOut, 
    onAuthStateChanged 
} from "firebase/auth";

export function setupAuth(onAuthChange) {
    onAuthStateChanged(auth, (user) => {
        onAuthChange(user);
    });
}

export async function loginAsTeacher(email, password) {
    return await signInWithEmailAndPassword(auth, email, password);
}

export async function signupAsStudent(email, password) {
    return await createUserWithEmailAndPassword(auth, email, password);
}

export async function logout() {
    return await signOut(auth);
}
