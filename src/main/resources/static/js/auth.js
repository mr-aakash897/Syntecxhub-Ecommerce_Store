const API_AUTH = "/api/auth";

// --- Token Helpers ---
const saveToken = (token) => localStorage.setItem("jwt_token", token);
const getToken = () => localStorage.getItem("jwt_token");
const logout = () => {
    localStorage.removeItem("jwt_token");
    window.location.href = "login.html";
};

// --- Secure Fetch Wrapper ---
async function authorizedFetch(url, options = {}) {
    const token = getToken();
    const headers = { 'Content-Type': 'application/json', ...options.headers };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const response = await fetch(url, { ...options, headers });
    if (response.status === 401 || response.status === 403) {
        console.warn("Session expired or Unauthorized.");
    }
    return response;
}

// --- Dynamic Navbar & Role Check ---
document.addEventListener('DOMContentLoaded', async () => {
    const authNavBtn = document.getElementById('auth-nav-btn');
    const navLinks = document.getElementById('nav-links');
    const token = getToken();

    if (!token) return;

    try {
        const res = await authorizedFetch(`${API_AUTH}/me`);
        if (res.ok) {
            const user = await res.json();

            // 1. Update Login button to User Name
            if (authNavBtn) {
                authNavBtn.innerText = `Hi, ${user.username}`;
                authNavBtn.href = "#";
                authNavBtn.onclick = (e) => {
                    e.preventDefault();
                    if(confirm("Sign out of the hub?")) logout();
                };
            }

            // 2. Inject Admin Hub link if user is ADMIN
            if (user.roles.includes('ROLE_ADMIN') && navLinks) {
                const adminLink = document.createElement('a');
                adminLink.href = 'admin.html';
                adminLink.innerText = 'Admin Hub';
                adminLink.style.color = 'var(--accent)';
                adminLink.style.fontWeight = '700';
                navLinks.insertBefore(adminLink, authNavBtn);
            }
        }
    } catch (err) {
        console.error("Identity check failed.");
    }
});

// --- Login Handler ---
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const res = await fetch(`${API_AUTH}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: document.getElementById('username').value,
                password: document.getElementById('password').value
            })
        });

        if (res.ok) {
            const data = await res.json();
            saveToken(data.token);
            window.location.href = "index.html";
        } else {
            alert("Invalid credentials. Try again.");
        }
    });
}

// --- Register Handler ---
const regForm = document.getElementById('register-form');
if (regForm) {
    regForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const res = await fetch(`${API_AUTH}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: document.getElementById('reg-username').value,
                email: document.getElementById('reg-email').value,
                password: document.getElementById('reg-password').value
            })
        });

        if (res.ok) {
            alert("Vibes secured! Now login.");
            window.location.href = "login.html";
        } else {
            alert("Registration failed. User might already exist.");
        }
    });
}