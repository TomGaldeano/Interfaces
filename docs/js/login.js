
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const password = document.getElementById("password").value;

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const encontrado = usuarios.find(u =>
        (u.usuario === usuario || u.email === usuario) &&
        u.password === password
    );

    if (encontrado) {
        localStorage.setItem("usuarioActual", encontrado.usuario);
        alert("Bienvenido, " + encontrado.usuario);
        window.location.href = "proyecto.html";
    } else {
        alert("Usuario o contraseña incorrectos");
    }
});