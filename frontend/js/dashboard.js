// Cargar datos del dashboard al iniciar
async function loadDashboard() {
    try {
        const response = await fetch("http://localhost:3000/api/dashboard", {
            headers: {
                "x-token": localStorage.getItem("token")  // ✅ Aquí está tu código
            }
        });

        const data = await response.json();

        if (response.ok) {
            // Mostrar los datos en la página
            mostrarDatosDashboard(data);
        } else if (response.status === 401) {
            // Token inválido o expirado
            localStorage.removeItem("token");
            window.location.href = "/login.html";
        }
    } catch (error) {
        console.error("Error:", error);
    }
}

function mostrarDatosDashboard(data) {
    // Aquí actualizas el HTML con los datos
    document.getElementById("contenido").innerHTML = `
        <h1>Bienvenido</h1>
        <p>${data.mensaje}</p>
    `;
}

// Ejecutar al cargar la página
document.addEventListener("DOMContentLoaded", () => {
    // Verificar si hay token
    if (!localStorage.getItem("token")) {
        window.location.href = "/login.html";
        return;
    }
    loadDashboard();
});