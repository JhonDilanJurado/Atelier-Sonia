function toggleInfo(id) {
            const contenido = document.getElementById(id);
            contenido.classList.toggle('oculto');
        }

document.addEventListener("DOMContentLoaded", () => {
    // Selecciona todos los botones con clase acordeon (sin importar la página)
    const acordeones = document.querySelectorAll(".acordeon");

    acordeones.forEach((acordeon) => {
        acordeon.addEventListener("click", () => {
            acordeon.classList.toggle("activo");
            const panel = acordeon.nextElementSibling;
            if (panel.style.display === "block") {
                panel.style.display = "none";
            } else {
                panel.style.display = "block";
            }
        });
    });
});
document.addEventListener("DOMContentLoaded", () => {

    // Manejo formulario contacto
    const form = document.getElementById("contact-form");

    if(form) {
        form.addEventListener("submit", function(e) {
            e.preventDefault();

            // Se guardan los datos
            const nombre = form.nombre.value.trim();
            const correo = form.correo.value.trim();
            const contrasena = form.contrasena.value;
            const comentario = form.comentario.value.trim();

            // Validación simple
            if(nombre && correo && contrasena && comentario) {
                alert(`¡Gracias por tu mensaje, ${nombre}! Te responderemos pronto.`);
                form.reset();
            } else {
                alert("Por favor completa todos los campos.");
            }
        });
    }
});
