document.addEventListener('DOMContentLoaded', function () {
    // --- FORM AND BUTTON SELECTORS ---
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const googleLoginBtn = document.getElementById('google-login-btn');

    // --- SIGN UP WITH EMAIL AND PASSWORD ---
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('signup-email').value;
            const password = document.getElementById('signup-password').value;

            auth.createUserWithEmailAndPassword(email, password)
                .then((userCredential) => {
                    // Signed in
                    console.log('User signed up:', userCredential.user);
                    alert('Account created successfully! You are now logged in.');
                    window.location.href = '../index.html'; // Redirect to home page
                })
                .catch((error) => {
                    console.error('Signup Error:', error);
                    alert(`Error: ${error.message}`);
                });
        });
    }

    // --- LOGIN WITH EMAIL AND PASSWORD ---
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;

            auth.signInWithEmailAndPassword(email, password)
                .then((userCredential) => {
                    // Signed in
                    console.log('User logged in:', userCredential.user);
                    alert('Login successful!');
                    window.location.href = '../index.html'; // Redirect to home page
                })
                .catch((error) => {
                    console.error('Login Error:', error);
                    alert(`Error: ${error.message}`);
                });
        });
    }

    // --- LOGIN WITH GOOGLE ---
    if (googleLoginBtn) {
        googleLoginBtn.addEventListener('click', () => {
            const provider = new firebase.auth.GoogleAuthProvider();

            auth.signInWithPopup(provider)
                .then((result) => {
                    console.log('Google sign-in success:', result.user);
                    alert('Google sign-in successful!');
                    window.location.href = '../index.html'; // Redirect to home page
                }).catch((error) => {
                    console.error('Google Sign-in Error:', error);
                    alert(`Error: ${error.message}`);
                });
        });
    }
});