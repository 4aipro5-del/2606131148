import { db } from './firebase.js';
import { 
    collection, 
    addDoc, 
    getDocs, 
    updateDoc, 
    deleteDoc, 
    doc,
    query,
    where
} from "firebase/firestore";

export async function getTodos(userId) {
    const q = query(collection(db, "todos"), where("userId", "==", userId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

export async function addTodo(userId, task) {
    return await addDoc(collection(db, "todos"), {
        userId,
        task,
        completed: false,
        createdAt: new Date()
    });
}

export async function updateTodo(todoId, updates) {
    const todoRef = doc(db, "todos", todoId);
    return await updateDoc(todoRef, updates);
}

export async function deleteTodo(todoId) {
    const todoRef = doc(db, "todos", todoId);
    return await deleteDoc(todoRef);
}
