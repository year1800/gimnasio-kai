// -----------------------------------------
// Cargar clientes desde localStorage
// -----------------------------------------
function cargarClientes() {
    const data = localStorage.getItem("clientes");
    return data ? JSON.parse(data) : [];
}

// Lista en memoria
const listaClientes = cargarClientes();

// Elementos del DOM
const listaUI = document.getElementById("listaClientes");
const form = document.getElementById("clienteForm");

const buscador = document.getElementById("buscador");

// -----------------------------------------
// Guardar clientes en localStorage
// -----------------------------------------
function guardarClientes() {
    localStorage.setItem("clientes", JSON.stringify(listaClientes));
}

// -----------------------------------------
// Mostrar lista con botón ELIMINAR
// -----------------------------------------
function actualizarListaUI(filtro = "") {
    listaUI.innerHTML = ""; 

    // Filtrar clientes según el texto del buscador
    const clientesFiltrados = listaClientes.filter(cliente =>
        cliente.nombre.toLowerCase().includes(filtro.toLowerCase())
    );

    clientesFiltrados.forEach((cliente) => {

        const tarjeta = document.createElement("div");
        tarjeta.classList.add("cliente-card");

        const info = document.createElement("div");
        info.classList.add("cliente-info");
        info.innerHTML = `
            <strong>${cliente.nombre}</strong>
            <span>${cliente.edad} años</span>
            <span>Membresía: ${cliente.membresia}</span>
        `;

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.classList.add("btn-eliminar");

        btnEliminar.addEventListener("click", () => {
            // Obtener índice real del cliente
            const realIndex = listaClientes.indexOf(cliente);
            listaClientes.splice(realIndex, 1);
            guardarClientes();
            actualizarListaUI(filtro);
        });

        tarjeta.appendChild(info);
        tarjeta.appendChild(btnEliminar);

        listaUI.appendChild(tarjeta);
    });
}



// Mostrar clientes guardados al cargar la página
actualizarListaUI();

// -----------------------------------------
// Registrar un cliente (con validaciones)
// -----------------------------------------
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const edad = parseInt(document.getElementById("edad").value);
    const membresia = document.getElementById("membresia").value;

    // Validaciones
    if (nombre === "") {
        alert("Por favor ingresa un nombre válido");
        return;
    }

    if (isNaN(edad) || edad < 1) {
        alert("La edad debe ser un número mayor a 0.");
        return;
    }

    if (membresia === "") {
        alert("Selecciona una membresía.");
        return;
    }

    // Crear cliente
    const cliente = { nombre, edad, membresia };

    // Guardar
    listaClientes.push(cliente);
    guardarClientes();
    actualizarListaUI();
    form.reset();
});


buscador.addEventListener("input", () =>{
    actualizarListaUI(buscador.value);
})