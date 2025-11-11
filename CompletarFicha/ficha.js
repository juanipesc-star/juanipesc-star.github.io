


/* FECHA DE NACIMIENTO DIVI*/

document.addEventListener('DOMContentLoaded', function () {
  const fechaInput = document.getElementById('fecha_nacimiento');

  if (fechaInput) {
    fechaInput.addEventListener('input', function (e) {
      let valor = e.target.value.replace(/\D/g, ''); // solo números

      if (valor.length > 2 && valor.length <= 4) {
        valor = valor.slice(0, 2) + '/' + valor.slice(2);
      } else if (valor.length > 4) {
        valor = valor.slice(0, 2) + '/' + valor.slice(2, 4) + '/' + valor.slice(4, 8);
      }

      e.target.value = valor.slice(0, 10); // máximo 10 caracteres
    });
  }
});

/* TELEFONO DIVI*/

document.addEventListener('DOMContentLoaded', function () {
  const telefonoInput = document.getElementById('Telefono');
  const tipoLabel = document.getElementById('tipoTelefono');

  telefonoInput.addEventListener('input', function (e) {
    let valor = e.target.value.replace(/\D/g, '').slice(0, 13); // solo números, máx 13 dígitos
    let formateado = valor;
    let tipo = 'Formato desconocido';

    // Detectar tipo
    if (/^549\d{10}$/.test(valor)) {
      tipo = 'Celular argentino';
      formateado = '+54 9 ' + valor.slice(3, 5) + ' ' + valor.slice(5, 9) + ' ' + valor.slice(9);
    } else if (/^54\d{8,10}$/.test(valor)) {
      tipo = 'Teléfono fijo argentino';
      formateado = '+54 ' + valor.slice(2, 6) + ' ' + valor.slice(6);
    } else if (/^\d{3,5}$/.test(valor)) {
      tipo = 'Número interno';
      formateado = valor;
    } else if (/^\d{11,13}$/.test(valor)) {
      tipo = 'Internacional';
      formateado = '+' + valor;
    }

    telefonoInput.value = formateado;
    tipoLabel.textContent = tipo;
  });
});

/*submit*/

document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('plantilla-formulario');

  form.addEventListener('submit', function (e) {
    e.preventDefault(); // evita que se recargue la página

    const ficha = {
      nombre: document.getElementById('nombre').value,
      apellido: document.getElementById('apellido').value,
      dni: document.getElementById('dni').value,
      telefono: document.getElementById('telefono').value,
      obraSocial: document.getElementById('obra_Social_Cliente').value
    };

    let fichas = JSON.parse(localStorage.getItem('fichasClientes')) || [];
    fichas.push(ficha);
    localStorage.setItem('fichasClientes', JSON.stringify(fichas));

    alert('Ficha guardada ✅');
    form.reset();
  });
});


/* Mostrar mensaje de guardado */

document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('plantilla-formulario');
  const mensaje = document.getElementById('mensajeGuardado');

  // Ocultar el mensaje al cargar
  mensaje.style.display = 'none';

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const ficha = {
      nombre: document.getElementById('nombre_Cliente').value,
      apellido: document.getElementById('apellido_Cliente').value,
      edad: document.getElementById('edad').value,
      fechaNacimiento: document.getElementById('fecha_nacimiento').value,
      dni: document.getElementById('dni').value,
      obraSocial: document.getElementById('obra_Social_Cliente').value,
      planObraSocial: document.getElementById('Plan_Obra_Social').value,
      nroAfiliado: document.getElementById('nro_afiliado').value,
      email: document.getElementById('E-mail').value,
      telefono: document.getElementById('Telefono').value,
      descripcion: document.getElementById('descripcion').value
    };

    let fichas = JSON.parse(localStorage.getItem('fichasClientes')) || [];
    fichas.push(ficha);
    localStorage.setItem('fichasClientes', JSON.stringify(fichas));

    // Mostrar mensaje de confirmación
    mensaje.textContent = '✅ Ficha guardada correctamente';
    mensaje.style.display = 'block';
    mensaje.alingn = 'center';

    setTimeout(() => {
      mensaje.style.display = 'none';
    }, 3000);

    form.reset();
  });
});


document.addEventListener('DOMContentLoaded', function () {
  const fechaNacimiento = document.getElementById('fecha_nacimiento');
  const edad = document.getElementById('edad');

  fechaNacimiento.addEventListener('input', function () {
    const valor = this.value.trim();
    const partes = valor.split('/');

    if (partes.length !== 3) {
      edad.value = '';
      return;
    }

    const dia = parseInt(partes[0], 10);
    const mes = parseInt(partes[1], 10) - 1; // JS cuenta meses desde 0
    const año = parseInt(partes[2], 10);

    if (isNaN(dia) || isNaN(mes) || isNaN(año)) {
      edad.value = '';
      return;
    }

    const nacimiento = new Date(año, mes, dia);
    const hoy = new Date();

    let años = hoy.getFullYear() - nacimiento.getFullYear();
    const cumpleEsteAño = new Date(hoy.getFullYear(), mes, dia);

    if (hoy < cumpleEsteAño) {
      años--;
    }

    edad.value = años >= 0 ? años : '';
  });
});
