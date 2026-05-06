// API Configuration
const API_BASE_URL = '/api/v1/users';

// Elements

const initialLoading = document.getElementById('initial-loading');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');
const toastIcon = document.getElementById('toast-icon');

// Forms
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

// State
let currentUser = null;

/**
 * Initialize the App
 */
async function init() {
    try {
        await checkAuth();
    } finally {
        // Hide initial loader
        setTimeout(() => {
            initialLoading.style.opacity = '0';
            setTimeout(() => initialLoading.classList.add('hidden'), 500);
        }, 800);
    }
}

/**
 * Check if user is already logged in
 */
async function checkAuth() {
    try {
        const response = await fetch(`${API_BASE_URL}/current-user`, {
            method: 'GET',
            credentials: 'include' // Important for cookies
        });

        const result = await response.json();

        if (response.ok && result.success) {
            currentUser = result.data;
            updateDashboardUI(currentUser);
            showView('dashboard');
        } else {
            showView('login');
        }
    } catch (error) {
        console.error('Auth Check Failed:', error);
        showView('login');
    }
}

/**
 * Switch between Login, Register, and Dashboard views
 */
function showView(viewId) {
    const views = ['login-view', 'register-view', 'dashboard-view'];
    
    views.forEach(id => {
        const el = document.getElementById(id);
        if (id === `${viewId}-view`) {
            el.classList.remove('hidden');
            el.classList.add('animate-in');
        } else {
            el.classList.add('hidden');
            el.classList.remove('animate-in');
        }
    });

    // Handle special case for auth-container
    const authContainer = document.getElementById('auth-container');
    if (viewId === 'dashboard') {
        authContainer.classList.add('hidden');
    } else {
        authContainer.classList.remove('hidden');
    }

    // Refresh icons
    lucide.createIcons();
}

/**
 * Handle Login Submission
 */
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    
    setLoading('login-form', true);

    try {
        const response = await fetch(`${API_BASE_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password }),
            credentials: 'include'
        });

        const result = await response.json();

        if (response.ok && result.success) {
            showNotification('Success', 'Welcome back!', 'check-circle');
            currentUser = result.data.user;
            updateDashboardUI(currentUser);
            showView('dashboard');
        } else {
            showNotification('Error', result.message || 'Invalid credentials', 'alert-circle');
        }
    } catch (error) {
        showNotification('Error', 'Connection error. Try again.', 'wifi-off');
    } finally {
        setLoading('login-form', false);
    }
});

/**
 * Handle Register Submission
 */
registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('register-username').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;

    setLoading('register-form', true);

    try {
        const response = await fetch(`${API_BASE_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                username, 
                email, 
                password,
                role: "ADMIN" // Required by FreeAPI
            })
        });

        const result = await response.json();

        if (response.ok && result.success) {
            showNotification('Success', 'Account created! Please log in.', 'user-check');
            showView('login');
            registerForm.reset();
        } else {
            showNotification('Error', result.message || 'Registration failed', 'alert-circle');
        }
    } catch (error) {
        showNotification('Error', 'Connection error. Try again.', 'wifi-off');
    } finally {
        setLoading('register-form', false);
    }
});

/**
 * Handle Logout
 */
async function handleLogout() {
    try {
        const response = await fetch(`${API_BASE_URL}/logout`, {
            method: 'POST',
            credentials: 'include'
        });

        if (response.ok) {
            showNotification('Info', 'Logged out successfully', 'log-out');
            currentUser = null;
            showView('login');
            loginForm.reset();
        }
    } catch (error) {
        showNotification('Error', 'Logout failed', 'alert-circle');
    }
}

/**
 * Update Dashboard with User Data
 */
function updateDashboardUI(user) {
    if (!user) return;
    
    document.getElementById('display-username').textContent = user.username;
    document.getElementById('display-email').textContent = user.email;
    document.getElementById('display-role').textContent = user.role;
    
    // Avatar
    const avatar = document.getElementById('user-avatar');
    avatar.textContent = user.username[0].toUpperCase();
}

/**
 * UI Utilities
 */
function setLoading(formId, isLoading) {
    const form = document.getElementById(formId);
    const btn = form.querySelector('button[type="submit"]');
    const btnText = btn.querySelector('.btn-text');
    const spinner = btn.querySelector('.loading-spinner');
    const icon = btn.querySelector('i');

    if (isLoading) {
        btn.disabled = true;
        btnText.style.opacity = '0.5';
        spinner.classList.remove('hidden');
        if (icon) icon.classList.add('hidden');
    } else {
        btn.disabled = false;
        btnText.style.opacity = '1';
        spinner.classList.add('hidden');
        if (icon) icon.classList.remove('hidden');
    }
}

function showNotification(type, message, iconName) {
    // Set style based on type
    const colors = {
        'Success': 'bg-green-500/10 text-green-400 border-green-500/20',
        'Error': 'bg-red-500/10 text-red-400 border-red-500/20',
        'Info': 'bg-primary-500/10 text-primary-400 border-primary-500/20'
    };

    const toastContent = document.getElementById('toast-content');
    toastContent.className = `px-6 py-3 rounded-xl border shadow-2xl backdrop-blur-xl flex items-center gap-3 ${colors[type]}`;
    
    toastMessage.textContent = message;
    toastIcon.setAttribute('data-lucide', iconName);
    lucide.createIcons();

    // Animate in
    toast.style.transform = 'translateX(0)';
    
    // Animate out
    setTimeout(() => {
        toast.style.transform = 'translateX(150%)';
    }, 4000);
}

// Start the app
init();
