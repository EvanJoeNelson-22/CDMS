document.addEventListener('DOMContentLoaded', () => {
    // Restaurant Registration
    const registerForm = document.getElementById('restaurantRegisterForm');
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(registerForm);
            const data = Object.fromEntries(formData.entries());

            // Client-side validation
            if (data.password.length < 6) {
                alert('Password must be at least 6 characters long');
                return;
            }

            try {
                const response = await fetch('/api/restaurants/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data),
                });

                if (response.ok) {
                    alert('Registration successful! Please log in.');
                    window.location.href = 'restaurant_login.html';
                } else {
                    const error = await response.text();
                    alert('Registration failed: ' + error);
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Error: ' + error.message);
            }
        });
    }

    // Restaurant Login
    const loginForm = document.getElementById('restaurantLoginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(loginForm);
            const data = Object.fromEntries(formData.entries());

            try {
                const response = await fetch('/api/restaurants/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data),
                });

                if (response.ok) {
                    const result = await response.json();
                    // Store authentication token
                    localStorage.setItem('restaurantToken', result.token);
                    localStorage.setItem('restaurantUser', JSON.stringify(result.user));
                    alert('Login successful!');
                    window.location.href = 'restaurant_dashboard.html';
                } else {
                    const error = await response.text();
                    alert('Login failed: ' + error);
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Error: ' + error.message);
            }
        });
    }
});
