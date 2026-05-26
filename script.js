const formulario = document.getElementById('formularioRegistro');

formulario.addEventListener('submit', function (evento) {
    evento.preventDefault(); // Evita que se recargue la página

    // Capturar los valores
    const nombre = document.getElementById('nombre').value;
    const apellido = document.getElementById('apellido').value;
    const correo = document.getElementById('correo').value;
    const descripcion = document.getElementById('descripcion').value;

    // Capturar los checkboxes seleccionados
    const checkboxes = document.querySelectorAll('input[name="intereses"]:checked');
    const intereses = Array.from(checkboxes).map(cb => cb.value);

    // Mostrar los datos por consola y alerta
    const mensaje = `
¡Registro exitoso!

Nombre: ${nombre} ${apellido}
Correo: ${correo}
Descripción: ${descripcion || '(sin descripción)'}
Intereses: ${intereses.length > 0 ? intereses.join(', ') : '(ninguno seleccionado)'}
    `;

    console.log(mensaje);
    alert(mensaje);

    formulario.reset(); // Limpiar el formulario
});