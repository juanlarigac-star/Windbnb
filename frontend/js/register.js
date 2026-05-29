async function handleRegister(email, password) {
    try {

        // Validación rápida en frontend
        if (password.length < 8) {
            alert("La contraseña debe tener mínimo 8 caracteres");
            return;
        }

        const response = await fetch('http://localhost:3000/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (data.ok) {
            alert("Usuario registrado correctamente");

            // Redirigir al login
            window.location.href = "/login.html";
        } else {
            alert(data.message);
        }

    } catch (error) {
        console.error("Error en registro:", error);
        alert("Error al registrar usuario");
    }
}

document.getElementById("registerForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    handleRegister(email, password);
});