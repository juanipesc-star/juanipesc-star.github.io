document.addEventListener('DOMContentLoaded', () => {
  const abrirModal = document.getElementById('abrirModal');
  const modalNuevo = document.getElementById('modalNuevo');
  const cerrarNuevo = document.getElementById('cerrarNuevo');
  const formNuevo = document.getElementById('formNuevo');

  const modalEditar = document.getElementById('modalEditar');
  const cerrarEditar = document.getElementById('cerrarEditar');
  const formEditar = document.getElementById('formEditar');

  const lista = document.getElementById('listaProductos');
  const inputBusqueda = document.getElementById('busqueda');

  let productos = JSON.parse(localStorage.getItem('stockProductos')) || [];
  let indiceEditando = null;
  let seleccionActiva = false;

  let imagenBase64 = '';
  let imagenBase64Editar = '';

  // Abrir modal nuevo
  abrirModal.addEventListener('click', () => {
    modalNuevo.classList.remove('oculto');
  });

  // Cerrar modal nuevo
  cerrarNuevo.addEventListener('click', () => {
    modalNuevo.classList.add('oculto');
    formNuevo.reset();
    imagenBase64 = '';
    previewFoto.src = '';
    previewFoto.style.display = 'none';
  });

  // Agregar producto
  formNuevo.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('nuevoNombre').value.trim();
    const id = document.getElementById('nuevoID').value.trim();
    const foto = imagenBase64 || '';

    if (!nombre || !id) return;

    productos.push({ nombre, id, foto, cantidad: 1});
    localStorage.setItem('stockProductos', JSON.stringify(productos));
    renderProductos();
    modalNuevo.classList.add('oculto');
    formNuevo.reset();
    imagenBase64 = '';
    previewFoto.src = '';
    previewFoto.style.display = 'none';
  });

  // Cerrar modal editar
  cerrarEditar.addEventListener('click', () => {
    modalEditar.classList.add('oculto');
    formEditar.reset();
    imagenBase64Editar = '';
    previewEditar.src = '';
    previewEditar.style.display = 'none';
  });

  // Guardar edición
  formEditar.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('editarNombre').value.trim();
    const id = document.getElementById('editarID').value.trim();
    const foto = imagenBase64Editar || '';

    if (!nombre || !id || indiceEditando === null) return;

    productos[indiceEditando] = { nombre, id, foto };
    localStorage.setItem('stockProductos', JSON.stringify(productos));
    renderProductos();
    modalEditar.classList.add('oculto');
    formEditar.reset();
    imagenBase64Editar = '';
    previewEditar.src = '';
    previewEditar.style.display = 'none';
  });

  // Renderizar productos
  function renderProductos(filtro = '') {
    lista.innerHTML = '';
    const texto = filtro.toLowerCase();

    productos.forEach((prod, i) => {
      if (
        !texto ||
        prod.nombre.toLowerCase().includes(texto) ||
        prod.id.toLowerCase().includes(texto)
      ) {
        const card = document.createElement('div');
        card.className = 'producto-card';
        card.innerHTML = `
        <img src="${prod.foto || 'https://via.placeholder.com/220x140?text=' + encodeURIComponent(prod.nombre)}" alt="${prod.nombre}" />
        <h3>${prod.nombre}</h3>
        <p><strong>ID:</strong> ${prod.id}</p>
        <div class="contador">
          <button class="restar" data-index="${i}">➖</button>
          <span class="cantidad">${prod.cantidad || 0}</span>
          <button class="sumar" data-index="${i}">➕</button>
        </div>
        <button class="editar" data-index="${i}">✏️ Editar</button>
        ${seleccionActiva ? `<input type="checkbox" data-index="${i}" />` : ''}
`;

card.querySelector('.sumar').addEventListener('click', function () {
  const index = parseInt(this.dataset.index);
  productos[index].cantidad = (productos[index].cantidad || 0) + 1;
  localStorage.setItem('stockProductos', JSON.stringify(productos));
  renderProductos(inputBusqueda.value);
});

card.querySelector('.restar').addEventListener('click', function () {
  const index = parseInt(this.dataset.index);
  productos[index].cantidad = Math.max(0, (productos[index].cantidad || 0) - 1);
  localStorage.setItem('stockProductos', JSON.stringify(productos));
  renderProductos(inputBusqueda.value);
});



        card.querySelector('.editar').addEventListener('click', function () {
          indiceEditando = parseInt(this.dataset.index);
          const prodEdit = productos[indiceEditando];
          document.getElementById('editarNombre').value = prodEdit.nombre;
          document.getElementById('editarID').value = prodEdit.id;
          imagenBase64Editar = prodEdit.foto || '';
          previewEditar.src = imagenBase64Editar;
          previewEditar.style.display = imagenBase64Editar ? 'block' : 'none';
          modalEditar.classList.remove('oculto');
        });

        lista.appendChild(card);
      }
    });
  }

  // Buscador
  inputBusqueda.addEventListener('input', () => {
    renderProductos(inputBusqueda.value);
  });

  // Modo selección
  const modoSeleccion = document.getElementById('modoSeleccion');
  const eliminarSeleccionados = document.getElementById('eliminarSeleccionados');

  modoSeleccion.addEventListener('click', () => {
    seleccionActiva = !seleccionActiva;
    modoSeleccion.textContent = seleccionActiva ? '❌ Cancelar selección' : '🟩 Seleccionar productos';
    eliminarSeleccionados.classList.toggle('oculto', !seleccionActiva);
    renderProductos(inputBusqueda.value);
  });

  eliminarSeleccionados.addEventListener('click', () => {
    const seleccionados = document.querySelectorAll('.producto-card input[type="checkbox"]:checked');
    if (seleccionados.length === 0) return;

    const confirmar = confirm(`¿Eliminar ${seleccionados.length} producto(s) seleccionados?`);
    if (!confirmar) return;

    const indices = Array.from(seleccionados).map(cb => parseInt(cb.dataset.index));
    productos = productos.filter((_, i) => !indices.includes(i));
    localStorage.setItem('stockProductos', JSON.stringify(productos));
    renderProductos(inputBusqueda.value);
  });

  // Drag & drop nuevo
  const dropArea = document.getElementById('dropArea');
  const inputFoto = document.getElementById('nuevoFoto');
  const previewFoto = document.getElementById('previewFoto');

  dropArea.addEventListener('click', () => inputFoto.click());
  dropArea.addEventListener('dragover', e => { e.preventDefault(); dropArea.classList.add('hover'); });
  dropArea.addEventListener('dragleave', () => dropArea.classList.remove('hover'));
  dropArea.addEventListener('drop', e => {
    e.preventDefault();
    dropArea.classList.remove('hover');
    const file = e.dataTransfer.files[0];
    if (file) convertirA64(file);
  });
  inputFoto.addEventListener('change', () => {
    const file = inputFoto.files[0];
    if (file) convertirA64(file);
  });
  function convertirA64(file) {
    const reader = new FileReader();
    reader.onload = () => {
      imagenBase64 = reader.result;
      previewFoto.src = imagenBase64;
      previewFoto.style.display = 'block';
    };
    reader.readAsDataURL(file);
  }

  // Drag & drop editar
  const dropAreaEditar = document.getElementById('dropAreaEditar');
  const inputEditarFoto = document.getElementById('editarFoto');
  const previewEditar = document.getElementById('previewEditar');

  dropAreaEditar.addEventListener('click', () => inputEditarFoto.click());
  dropAreaEditar.addEventListener('dragover', e => { e.preventDefault(); dropAreaEditar.classList.add('hover'); });
  dropAreaEditar.addEventListener('dragleave', () => dropAreaEditar.classList.remove('hover'));
  dropAreaEditar.addEventListener('drop', e => {
    e.preventDefault();
    dropAreaEditar.classList.remove('hover');
    const file = e.dataTransfer.files[0];
    if (file) convertirA64Editar(file);
  });
  inputEditarFoto.addEventListener('change', () => {
    const file = inputEditarFoto.files[0];
    if (file) convertirA64Editar(file);
  });
  function convertirA64Editar(file) {
    const reader = new FileReader();
    reader.onload = () => {
      imagenBase64Editar = reader.result;
      previewEditar.src = imagenBase64Editar;
      previewEditar.style.display = 'block';
    };
    reader.readAsDataURL(file);
  }

  // Inicial
  renderProductos();
});
