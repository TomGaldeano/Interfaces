document.getElementById("registroForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    if (usuarios.some(u => u.usuario === usuario || u.email === email)) {
        alert("El usuario o correo ya existe");
        return;
    }

    usuarios.push({ usuario, email, password });

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("Registro completado");
    window.location.href = "proyecto.html";
});