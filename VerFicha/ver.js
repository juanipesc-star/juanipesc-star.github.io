document.addEventListener('DOMContentLoaded', function () {
  const contenedor = document.getElementById('contenedorFichas');
  const busqueda = document.getElementById('busqueda');
  const campoBusqueda = document.getElementById('campoBusqueda');
  const mensajeVacio = document.getElementById('mensajeVacio');

  function cargarFichas() {
    const fichas = JSON.parse(localStorage.getItem('fichasClientes')) || [];
    contenedor.innerHTML = '';

    if (fichas.length === 0) {
      mensajeVacio.style.display = 'block';
      return;
    }

    mensajeVacio.style.display = 'none';

    fichas.forEach((ficha, index) => {
      if (!ficha.nombre || !ficha.dni) return;

      const card = document.createElement('div');
      card.className = 'ficha-card';
      card.innerHTML = `
        <div class="ficha-header">
          <strong>${ficha.nombre} ${ficha.apellido}</strong>
          <div class="acciones">
            <button class="editar" data-index="${index}">✏️</button>
            <button class="eliminar" data-index="${index}">🗑️</button>
          </div>
        </div>
        <div class="ficha-detalle">
          <p class="campo-fecha"><strong>Fecha de nacimiento:</strong> ${ficha.fechaNacimiento}</p>
          <p class="campo-edad"><strong>Edad:</strong> ${ficha.edad}</p>
          <p class="campo-dni"><strong>DNI:</strong> ${ficha.dni}</p>
          <p class="campo-obra"><strong>Obra Social:</strong> ${ficha.obraSocial}</p>
          <p class="campo-plan"><strong>Plan:</strong> ${ficha.planObraSocial}</p>
          <p class="campo-afiliado"><strong>N° Afiliado:</strong> ${ficha.nroAfiliado}</p>
          <p class="campo-email"><strong>Email:</strong> ${ficha.email}</p>
          <p class="campo-telefono"><strong>Teléfono:</strong> ${ficha.telefono}</p>
          <p class="campo-descripcion"><strong>Descripción:</strong><br>${ficha.descripcion}</p>
        </div>
      `;
      contenedor.appendChild(card);
    });

document.querySelectorAll('.eliminar').forEach(btn => {
  btn.addEventListener('click', function () {
    const i = this.dataset.index;
    const ficha = JSON.parse(localStorage.getItem('fichasClientes'))[i];
    const nombre = ficha?.nombre || 'esta ficha';

    const seguro = confirm(`¿Estás seguro de que querés eliminar la ficha de ${nombre}?`);

    if (seguro) {
      const fichas = JSON.parse(localStorage.getItem('fichasClientes')) || [];
      fichas.splice(i, 1);
      localStorage.setItem('fichasClientes', JSON.stringify(fichas));
      cargarFichas();
    }
  });
});


contenedor.addEventListener('click', function (e) {
  if (e.target.classList.contains('editar')) {
    const i = e.target.dataset.index;
    const card = e.target.closest('.ficha-card');
    const ficha = JSON.parse(localStorage.getItem('fichasClientes'))[i];

    if (e.target.textContent === '💾') {
      const inputs = card.querySelectorAll('input');
      const textarea = card.querySelector('textarea');

      const fichas = JSON.parse(localStorage.getItem('fichasClientes')) || [];

      fichas[i] = {
        nombre: inputs[0].value,
        apellido: inputs[1].value,
        obraSocial: inputs[2].value,
        edad: inputs[3].value,
        fechaNacimiento: inputs[4].value,
        dni: inputs[5].value,
        planObraSocial: inputs[6].value,
        nroAfiliado: inputs[7].value,
        email: inputs[8].value,
        telefono: inputs[9].value,
        descripcion: textarea.value
      };

      localStorage.setItem('fichasClientes', JSON.stringify(fichas));
      cargarFichas();
      return;
    }

    // Modo edición
    const header = card.querySelector('.ficha-header');
    header.innerHTML = `
      <input type="text" value="${ficha.nombre}" style="width:45%; margin-right:5px;" />
      <input type="text" value="${ficha.apellido}" style="width:45%;" />
      <input type="text" value="${ficha.obraSocial}" style="width:100%; margin-top:5px;" />
      <div class="acciones">
        <button class="editar" data-index="${i}">💾</button>
        <button class="eliminar" data-index="${i}">🗑️</button>
      </div>
    `;

    const detalle = card.querySelector('.ficha-detalle');
    detalle.innerHTML = `
      <p><input type="text" value="${ficha.edad}" /></p>
      <p><input type="text" value="${ficha.fechaNacimiento}" /></p>
      <p><input type="text" value="${ficha.dni}" /></p>
      <p><input type="text" value="${ficha.planObraSocial}" /></p>
      <p><input type="text" value="${ficha.nroAfiliado}" /></p>
      <p><input type="text" value="${ficha.email}" /></p>
      <p><input type="text" value="${ficha.telefono}" /></p>
      <p><textarea rows="3">${ficha.descripcion}</textarea></p>
    `;

    e.target.textContent = '💾';
  }
});

  }

  function filtrarFichas() {
    const texto = busqueda.value.toLowerCase();
    const campo = campoBusqueda.value;
    const tarjetas = contenedor.querySelectorAll('.ficha-card');

    tarjetas.forEach(card => {
      const contenido = card.textContent.toLowerCase();
      let campoTexto = contenido;

      if (campo !== 'todos') {
        const map = {
          nombre: card.querySelector('.ficha-header').textContent.toLowerCase(),
          apellido: card.querySelector('.ficha-header').textContent.toLowerCase(),
          dni: card.querySelector('.ficha-detalle').textContent.toLowerCase(),
          obraSocial: card.querySelector('.ficha-header').textContent.toLowerCase()
        };
        campoTexto = map[campo] || contenido;
      }

      card.style.display = campoTexto.includes(texto) ? '' : 'none';
    });
  }

  busqueda.addEventListener('input', filtrarFichas);
  campoBusqueda.addEventListener('change', filtrarFichas);

  cargarFichas();
});
