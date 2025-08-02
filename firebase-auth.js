const firebaseConfig = {
  apiKey: "AIzaSyAo_XS0hl1LvVkCQemPjKFxT7bBaxAFOZc",
  authDomain: "workroots-6ffd1.firebaseapp.com",
  databaseURL: "https://workroots-6ffd1-default-rtdb.firebaseio.com",
  projectId: "workroots-6ffd1",
  storageBucket: "workroots-6ffd1.firebasestorage.app",
  messagingSenderId: "693046638938",
  appId: "1:693046638938:web:50b82b5869a8ba5635db63"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

function signUp() {
  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;
  const role = document.getElementById("user-role").value;

  if (!role) {
    alert("Please select a role.");
    return;
  }

  auth.createUserWithEmailAndPassword(email, password)
    .then((userCredential) => {
      const uid = userCredential.user.uid;
      return db.collection("users").doc(uid).set({
        email: email,
        role: role
      }).then(() => {
        localStorage.setItem("userRole", role);
        alert("Signup successful!");
        window.location.href = "index.html";
      });
    })
    .catch((error) => {
      alert(error.message);
    });
}

function login() {
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  auth.signInWithEmailAndPassword(email, password)
    .then((userCredential) => {
      const uid = userCredential.user.uid;
      db.collection("users").doc(uid).get()
        .then((doc) => {
          if (doc.exists) {
            const role = doc.data().role;
            localStorage.setItem("userRole", role);
            alert("Login successful!");
            window.location.href = "index.html";
          } else {
            alert("No user data found!");
          }
        });
    })
    .catch((error) => {
      alert(error.message);
    });
}

function logout() {
  firebase.auth().signOut().then(() => {
    localStorage.removeItem("userRole");
    alert("Logged out successfully!");
    window.location.href = "index.html";
  }).catch((error) => {
    alert("Error logging out: " + error.message);
  });
}
