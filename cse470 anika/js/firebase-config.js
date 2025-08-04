// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCCgNJ3xn_33-u9KdXK7TNPq-mX9pL3kkw",
  authDomain: "work-roots.firebaseapp.com",
  projectId: "work-roots",
  storageBucket: "work-roots.appspot.com",
  messagingSenderId: "356811885555",
  appId: "1:356811885555:web:6d25ad7529cf584471e086"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// Enable offline persistence (optional)
db.enablePersistence()
  .catch((err) => {
      console.log("Firestore persistence error:", err);
  });