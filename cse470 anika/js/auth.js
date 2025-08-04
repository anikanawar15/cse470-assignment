// Authentication functions
function login() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const messageElement = document.getElementById('login-message');
    
    auth.signInWithEmailAndPassword(email, password)
        .then((userCredential) => {
            // Signed in
            const user = userCredential.user;
            showMessage(messageElement, `Welcome back, ${user.email}!`, 'success');
            // Redirect to dashboard after 1 second
            setTimeout(() => {
                window.location.href = 'pages/profile.html';
            }, 1000);
        })
        .catch((error) => {
            showMessage(messageElement, error.message, 'error');
        });
}

function signup() {
    console.log("Signup function triggered"); // Debug
    
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;
    const messageElement = document.getElementById('signup-message');
    
    console.log("Form values:", {name, email, password, confirmPassword});
    
    // Basic validation
    if (!name || !email || !password || !confirmPassword) {
        showMessage(messageElement, 'Please fill all fields', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showMessage(messageElement, 'Passwords do not match!', 'error');
        return;
    }
    
    if (password.length < 6) {
        showMessage(messageElement, 'Password must be at least 6 characters', 'error');
        return;
    }
    
    console.log("Attempting to create user..."); // Debug
    
    auth.createUserWithEmailAndPassword(email, password)
        .then((userCredential) => {
            console.log("User created, UID:", userCredential.user.uid); // Debug
            const user = userCredential.user;
            
            // Save additional user data to Firestore
            return db.collection('users').doc(user.uid).set({
                name: name,
                email: email,
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                role: 'user',
                phone: '',
                address: '',
                bio: ''
            });
        })
        .then(() => {
            console.log("User document created in Firestore"); // Debug
            showMessage(messageElement, 'Account created successfully!', 'success');
            
            // Redirect after 1 second
            setTimeout(() => {
                window.location.href = 'pages/profile.html';
            }, 1000);
        })
        .catch((error) => {
            console.error("Signup error:", error); // Debug
            
            let errorMessage = error.message;
            if (error.code === 'auth/email-already-in-use') {
                errorMessage = 'Email is already in use';
            } else if (error.code === 'auth/invalid-email') {
                errorMessage = 'Invalid email address';
            } else if (error.code === 'auth/weak-password') {
                errorMessage = 'Password should be at least 6 characters';
            }
            
            showMessage(messageElement, errorMessage, 'error');
        });
}

function logout() {
    auth.signOut().then(() => {
        window.location.href = '../index.html';
    }).catch((error) => {
        console.error('Logout error:', error);
    });
}

function showMessage(element, message, type) {
    element.textContent = message;
    element.style.display = 'block';
    element.className = `auth-message ${type}`;
    
    // Hide message after 5 seconds
    setTimeout(() => {
        element.style.display = 'none';
    }, 5000);
}

// Check auth state on page load
auth.onAuthStateChanged((user) => {
    if (user) {
        // User is signed in
        console.log('User is signed in:', user.email);
        
        // If we're on the login/signup page, redirect to profile
        if (window.location.pathname.endsWith('index.html')) {
            window.location.href = 'pages/profile.html';
        }
    } else {
        // User is signed out
        console.log('User is signed out');
        
        // If we're on any protected page, redirect to login
        if (!window.location.pathname.endsWith('index.html')) {
            window.location.href = '../index.html';
        }
    }
});

