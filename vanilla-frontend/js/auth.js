document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            try {
                const data = await window.api.auth.login({ email, password });
                localStorage.setItem('token', data.accessToken);
                localStorage.setItem('user', JSON.stringify({
                    email: data.email,
                    fullName: data.fullName,
                    role: data.role
                }));
                window.location.href = 'dashboard.html';
            } catch (err) {
                alert(err.message);
            }
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const fullName = document.getElementById('fullName').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            try {
                await window.api.auth.register({ fullName, email, password });
                alert('Registration successful! Please login.');
                window.location.href = 'login.html';
            } catch (err) {
                alert(err.message);
            }
        });
    }

    // Check if user is logged in
    const token = localStorage.getItem('token');
    const isAuthPage = window.location.pathname.includes('login.html') || window.location.pathname.includes('register.html');

    if (token && isAuthPage) {
        window.location.href = 'dashboard.html';
    }
});
