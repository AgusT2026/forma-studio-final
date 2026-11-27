'use strict';

// Filtros del portafolio
document.querySelectorAll('.filter').forEach(boton => {
  boton.addEventListener('click', () => {
    const categoria = boton.dataset.filter;

    document.querySelectorAll('.filter').forEach(b => {
      b.classList.remove('active');
    });

    boton.classList.add('active');

    document.querySelectorAll('.project').forEach(trabajo => {
      trabajo.style.display =
        categoria === 'todos' ||
        trabajo.dataset.category === categoria
          ? ''
          : 'none';
    });
  });
});

// Formulario de contacto
const formulario = document.getElementById('contact-form');
const estado = document.getElementById('form-status');

if (formulario && estado) {
  formulario.addEventListener('submit', function(evento) {
    evento.preventDefault();

    estado.textContent =
      'Gracias por tu interés en FORMA Studio.';

    formulario.reset();
  });
}