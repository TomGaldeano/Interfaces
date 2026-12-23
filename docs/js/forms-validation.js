const enlaceForm = document.getElementById("formulario-enlace-online");

if (enlaceForm) {
    const nombreInput = document.getElementById("nuevo-nombre");
    const descripcionInput = document.getElementById("nueva-descripcion");
    const urlInput = document.getElementById("nueva-url");
    const estado = document.getElementById("estado-enlace-online");

    function ensureErrorElement(input) {
        if (!input) return null;
        let error = document.getElementById(`${input.id}-error`);
        if (!error) {
            error = document.createElement("p");
            error.id = `${input.id}-error`;
            error.className = "campo-error-formulario";
            error.setAttribute("role", "alert");
            input.setAttribute("aria-describedby", `${input.getAttribute("aria-describedby") || ""} ${error.id}`.trim());
            input.parentElement.appendChild(error);
        }
        return error;
    }

    function setError(input, message) {
        const error = ensureErrorElement(input);
        input.setAttribute("aria-invalid", message ? "true" : "false");
        error.textContent = message;
    }

    [nombreInput, urlInput].forEach((input) => {
        input?.addEventListener("input", () => {
            if (input.getAttribute("aria-invalid") === "true") {
                setError(input, "");
                estado.textContent = "";
            }
        });
    });

    enlaceForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const nombre = nombreInput.value.trim();
        const descripcion = descripcionInput.value.trim();
        const url = urlInput.value.trim();

        setError(nombreInput, "");
        setError(urlInput, "");
        estado.textContent = "";

        if (!nombre) {
            setError(nombreInput, "Introduce el nombre de la tienda o del sitio.");
        } else if (nombre.length < 2) {
            setError(nombreInput, "El nombre debe tener al menos 2 caracteres.");
        }

        let parsedUrl = null;
        if (!url) {
            setError(urlInput, "Introduce una URL.");
        } else {
            try {
                parsedUrl = new URL(url);
                if (!["http:", "https:"].includes(parsedUrl.protocol)) {
                    parsedUrl = null;
                    setError(urlInput, "La URL debe comenzar por http:// o https://.");
                } else if (!parsedUrl.hostname.includes(".")) {
                    parsedUrl = null;
                    setError(urlInput, "Introduce una URL válida, por ejemplo https://ejemplo.com.");
                }
            } catch {
                setError(urlInput, "Introduce una URL válida, por ejemplo https://ejemplo.com.");
            }
        }

        if (!nombre || nombre.length < 2) {
            nombreInput.focus();
            estado.textContent = "Revisa el nombre antes de añadir el enlace.";
            return;
        }

        if (!parsedUrl) {
            urlInput.focus();
            estado.textContent = "Revisa la URL antes de añadir el enlace.";
            return;
        }

        let enlaces = [];
        try {
            enlaces = JSON.parse(localStorage.getItem("banana_online_links")) || [];
        } catch {
            enlaces = [];
        }

        if (enlaces.some((enlace) => {
            try {
                return new URL(enlace.url).href === parsedUrl.href;
            } catch {
                return false;
            }
        })) {
            setError(urlInput, "Ese enlace ya está en tu lista.");
            urlInput.focus();
            estado.textContent = "No se añadió el enlace porque ya existe.";
            return;
        }

        enlaces.push({
            id: `user-${Date.now()}`,
            label: nombre,
            desc: descripcion || parsedUrl.href,
            url: parsedUrl.href,
        });
        localStorage.setItem("banana_online_links", JSON.stringify(enlaces));
        if (typeof window.refreshOnlineLinks === "function") {
            window.refreshOnlineLinks();
        }

        nombreInput.value = "";
        descripcionInput.value = "";
        urlInput.value = "";
        estado.textContent = "Enlace añadido correctamente.";
    });
}
