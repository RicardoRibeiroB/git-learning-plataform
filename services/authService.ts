import { db, auth } from '../firebase.config';
import { doc, getDoc } from 'firebase/firestore';
import { signInWithEmailAndPassword } from 'firebase/auth';

export const loginStudent = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    const docRef = doc(db, "teams", user.uid);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      throw new Error("Team not found");
    }

    return docSnap.data();

  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  } catch (e: any) {
    throw new Error(e.message || "Login failed");
  }
};