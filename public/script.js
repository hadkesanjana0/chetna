// Sign Up
const regForm = document.getElementById('regForm');
if (regForm) {
    regForm.addEventListener('submit', async e => {
        e.preventDefault();
        const data = {
            name: regForm.name.value,
            email: regForm.email.value,
            password: regForm.password.value,
            phone: regForm.phone.value
        };
        const res = await fetch('/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const result = await res.json();
        document.getElementById('msg').innerText = result.message || result.error;
        if (res.ok) {
            window.location.href = 'login.html';
        }
    });
}

// Login
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async e => {
        e.preventDefault();
        const data = {
            email: loginForm.email.value,
            password: loginForm.password.value
        };
        const res = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const result = await res.json();
        document.getElementById('msg').innerText = result.message || result.error;
        if (res.ok) {
            window.location.href = 'dashboard.html';
        }
    });
}
