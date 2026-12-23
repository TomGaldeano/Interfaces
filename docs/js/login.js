
const loginForm = document.getElementById("loginForm");

function setLoginError(inputId, message) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(`${inputId}-error`);
    input.setAttribute("aria-invalid", message ? "true" : "false");
    error.textContent = message;
}

["usuario", "password"].forEach((inputId) => {
    document.getElementById(inputId).addEventListener("input", () => {
        setLoginError(inputId, "");
        document.getElementById("estado-login").textContent = "";
    });
});

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const usuarioInput = document.getElementById("usuario");
    const passwordInput = document.getElementById("password");
    const estado = document.getElementById("estado-login");
    const usuario = usuarioInput.value.trim();
    const password = passwordInput.value;

    setLoginError("usuario", usuario ? "" : "Introduce tu usuario o correo electrónico.");
    setLoginError("password", password ? "" : "Introduce tu contraseña.");
    estado.textContent = "";

    if (!usuario || !password) {
        (!usuario ? usuarioInput : passwordInput).focus();
        estado.textContent = "Revisa los campos marcados antes de continuar.";
        return;
    }

    let usuarios = [];
    try {
        usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    } catch {
        usuarios = [];
    }

    const encontrado = usuarios.find((usuarioGuardado) =>
        (usuarioGuardado.usuario === usuario || usuarioGuardado.email === usuario) &&
        usuarioGuardado.password === password
    );

    if (!encontrado) {
        setLoginError("password", "El usuario o la contraseña no son correctos.");
        passwordInput.focus();
        estado.textContent = "No se pudo iniciar sesión.";
        return;
    }

    localStorage.setItem("usuarioActual", encontrado.usuario);
    estado.textContent = `Bienvenido, ${encontrado.usuario}.`;
    window.setTimeout(() => {
        window.location.href = "proyecto.html";
    }, 300);
});