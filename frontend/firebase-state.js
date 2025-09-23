document.addEventListener('DOMContentLoaded', function () {
    const auth = firebase.auth();

    // Find all login/signup links (desktop and mobile)
    const authLinks = document.querySelectorAll('a[data-i18n="loginSignup"]');

    auth.onAuthStateChanged(user => {
        if (user) {
            // User is signed in.
            console.log('User is logged in:', user);
            authLinks.forEach(link => {
                link.textContent = 'Logout';
                link.href = '#'; // Prevent navigation
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    auth.signOut().then(() => {
                        console.log('User signed out.');
                        // Optional: Redirect to login page after logout
                        window.location.href = 'auth.html';
                    });
                });
            });
        } else {
            // User is signed out.
            console.log('User is logged out.');
            authLinks.forEach(link => {
                link.textContent = 'Login/Signup';
                link.href = 'auth.html';
            });
        }
    });
});