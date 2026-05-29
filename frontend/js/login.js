// Función para manejar el login
async function handleLogin(email, password) {
    try {
        const response = await fetch('http://localhost:3000/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (data.ok) {
            // ✅ Aquí guardas el token
            localStorage.setItem("token", data.token);
            
            // Opcional: Guardar datos del usuario
            localStorage.setItem("userEmail", email);
            
            // Redirigir al dashboard o página principal
            window.location.href = "/dashboard.html";
        } else {
            alert(data.message);
        }
    } catch (error) {
        console.error("Error en login:", error);
        alert("Error al iniciar sesión");
    }
}

// Escuchar el evento del formulario
document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    handleLogin(email, password);
});
