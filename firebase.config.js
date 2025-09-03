// Importações
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, isSupported } from "firebase/analytics";

// Configuração do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCkHpKfu4MKTVGUf3d2dXtUs3GisJUhLTA",
  authDomain: "git-learning-platform.firebaseapp.com",
  projectId: "git-learning-platform",
  storageBucket: "git-learning-platform.firebasestorage.app",
  messagingSenderId: "728332785980",
  appId: "1:728332785980:web:bfae9e5a88fe1cc7dee639",
  measurementId: "G-JPQH1CLJJD",
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar Analytics só no cliente
let analytics;
if (typeof window !== "undefined") {
  isSupported().then((yes) => {
    if (yes) {
      analytics = getAnalytics(app);
    }
  });
}

export const auth = getAuth(app);
export const db = getFirestore(app);
export { analytics };
export default app;
