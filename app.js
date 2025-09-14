import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBAYf94M6T-mpCqiizA7libFTIlsS2b0EQ",
  authDomain: "darb-756da.firebaseapp.com",
  projectId: "darb-756da",
  storageBucket: "darb-756da.firebasestorage.app",
  messagingSenderId: "581645699172",
  appId: "1:581645699172:web:a9c32b42a441cfbec07771",
  measurementId: "G-Q7S4L5N76X"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

console.log("Firebase initialized successfully!");
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

// زر إنشاء حساب
document.getElementById('signupBtn').addEventListener('click', async () => {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    alert('تم إنشاء الحساب بنجاح!');
    console.log(userCredential.user);
  } catch (error) {
    alert(error.message);
  }
});

// زر تسجيل دخول
document.getElementById('loginBtn').addEventListener('click', async () => {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    alert('تم تسجيل الدخول بنجاح!');
    console.log(userCredential.user);
  } catch (error) {
    alert(error.message);
  }
});
