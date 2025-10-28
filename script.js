// --------- INTERACTIVIDAD "VER MÁS" ----------
const botones = document.querySelectorAll('.btn-vermas');

botones.forEach(boton => {
    boton.addEventListener('click', () => {
        const extra = boton.previousElementSibling.querySelector('.extra');
        extra.classList.toggle('oculto');
        boton.textContent = extra.classList.contains('oculto') ? 'Ver más' : 'Ver menos';
    });
});

// --------- FORMULARIO DE CONTACTO ----------
const form = document.getElementById('contactForm');
const confirmacion = document.getElementById('confirmacion');

form.addEventListener('submit', (event) => {
    event.preventDefault();
    confirmacion.classList.remove('oculto');
    confirmacion.classList.add('mostrar');
    form.reset();

    // Oculta el mensaje después de 4 segundos
    setTimeout(() => {
        confirmacion.classList.remove('mostrar');
        confirmacion.classList.add('oculto');
    }, 4000);
});