const registroForm = document.getElementById("registroForm");

function setRegisterError(inputId, message) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(`${inputId}-error`);
    input.setAttribute("aria-invalid", message ? "true" : "false");
    error.textContent = message;
}

["usuario", "email", "password", "confirmar"].forEach((inputId) => {
    document.getElementById(inputId).addEventListener("input", () => {
        setRegisterError(inputId, "");
        document.getElementById("estado-registro").textContent = "";
    });
});

registroForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const usuarioInput = document.getElementById("usuario");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const confirmarInput = document.getElementById("confirmar");
    const estado = document.getElementById("estado-registro");
    const usuario = usuarioInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmar = confirmarInput.value;

    let usuarioError = "";
    let emailError = "";
    let passwordError = "";
    let confirmarError = "";

    if (!usuario) {
        usuarioError = "Introduce un nombre de usuario.";
    } else if (usuario.length < 3) {
        usuarioError = "El usuario debe tener al menos 3 caracteres.";
    }

    if (!email) {
        emailError = "Introduce tu correo electrónico.";
    } else if (!emailInput.validity.valid) {
        emailError = "Introduce un correo válido, por ejemplo nombre@correo.com.";
    }

    if (!password) {
        passwordError = "Introduce una contraseña.";
    } else if (password.length < 8) {
        passwordError = "La contraseña debe tener al menos 8 caracteres.";
    }

    if (!confirmar) {
        confirmarError = "Confirma la contraseña.";
    } else if (password !== confirmar) {
        confirmarError = "Las contraseñas no coinciden.";
    }

    setRegisterError("usuario", usuarioError);
    setRegisterError("email", emailError);
    setRegisterError("password", passwordError);
    setRegisterError("confirmar", confirmarError);
    estado.textContent = "";

    const firstError = [
        [usuarioError, usuarioInput],
        [emailError, emailInput],
        [passwordError, passwordInput],
        [confirmarError, confirmarInput],
    ].find(([error]) => error);

    if (firstError) {
        firstError[1].focus();
        estado.textContent = "Revisa los campos marcados antes de continuar.";
        return;
    }

    let usuarios = [];
    try {
        usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    } catch {
        usuarios = [];
    }

    if (usuarios.some((usuarioGuardado) =>
        usuarioGuardado.usuario === usuario || usuarioGuardado.email === email
    )) {
        setRegisterError("usuario", "El usuario o el correo ya están registrados.");
        usuarioInput.focus();
        estado.textContent = "No se pudo completar el registro.";
        return;
    }

    usuarios.push({ usuario, email, password });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    estado.textContent = "Registro completado. Redirigiendo...";
    window.setTimeout(() => {
        window.location.href = "proyecto.html";
    }, 300);
});