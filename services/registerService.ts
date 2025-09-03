import { auth, db } from "../firebase.config";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { setDoc, doc } from "firebase/firestore";

export interface TeamProps {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export const registerStudent = async (studentData: TeamProps) => {
  try {
    // Cria o usuário no Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      studentData.email,
      studentData.password
    );
    const user = userCredential.user;

    // Salva os dados do usuário no Firestore
    await setDoc(doc(db, "users", user.uid), {
      firstName: studentData.firstName,
      lastName: studentData.lastName,
      email: studentData.email,
      createdAt: new Date(),
    });

    return { uid: user.uid, email: studentData.email };

  } catch (error: any) {
    throw new Error(error.message || "Error registering user");
  }
};
