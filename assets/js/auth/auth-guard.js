import { auth } from '../../config/firebase-init.js';
import { onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { updateUserProfileUI } from '../core/ui-updater.js'; // <-- IMPORT THE NEW UI UPDATER

// Function to resolve paths correctly from any depth
function resolvePath(path) {
    const currentPath = window.location.pathname;
    const depth = currentPath.split('/').length - 3; // Adjust based on base structure
    return '../'.repeat(depth) + path;
}

onAuthStateChanged(auth, (user) => {
    const path = window.location.pathname;
    
    const loginPage = resolvePath('auth/login.html');
    const indexPage = resolvePath('index.html');

    const isAuthPage = path.endsWith('login.html') || path.endsWith('register.html');
    const isProtectedPage = !isAuthPage;

    // Always update the UI with the current user state
    updateUserProfileUI(user);

    // Dispatch the event for other scripts that might need it
    document.dispatchEvent(new CustomEvent('user-state-changed', { detail: { user } }));

    if (user) {
        // User is logged in
        if (isAuthPage) {
            // If user is on login/register page, redirect to home
            window.location.href = indexPage;
        }
    } else {
        // User is not logged in
        if (isProtectedPage) {
            // If user is on a protected page, redirect to login
            window.location.href = loginPage;
        }
    }
});