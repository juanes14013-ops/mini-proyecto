
const formulario = document.querySelector("#formularioRegistro");
const registros = document.querySelector("#registros");

let visitantes = JSON.parse(localStorage.getItem("visitantes")) || [];

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let datos = new FormData(formulario);
    let visitante = {};
    let vacio = false;

    datos.forEach(function(valor, campo) {

        if (valor.trim() === "") {
            vacio = true;
        }

        visitante[campo] = valor.trim();

    });

    if (vacio) {
        alert("Todos los campos son obligatorios");
        return;
    }

    if (Number(visitante.cantidad) <= 0) {
        alert("La cantidad debe ser mayor a cero");
        return;
    }

    visitantes.push(visitante);

    localStorage.setItem("visitantes", JSON.stringify(visitantes));

    alert("Registro guardado correctamente");

    formulario.reset();

    mostrarRegistros();
});


function mostrarRegistros() {

    registros.innerHTML = "";

    visitantes.forEach(function(visitante, indice) {

        registros.innerHTML += `
            <div>
                <h3>Visitante ${indice + 1}</h3>
                <p>Nombres: ${visitante.nombres}</p>
                <p>Apellidos: ${visitante.apellidos}</p>
                <p>Documento: ${visitante.documento}</p>
                <p>Correo: ${visitante.correo}</p>
                <p>Teléfono: ${visitante.telefono}</p>
                <p>Ciudad: ${visitante.ciudad}</p>
                <p>Fecha de visita: ${visitante.fechaVisita}</p>
                <p>Cantidad: ${visitante.cantidad}</p>
                <p>Tipo de entrada: ${visitante.tipoEntrada}</p>
                <p>Atracción favorita: ${visitante.atraccion}</p>
                <hr>
            </div>
        `;

    });

}

mostrarRegistros();
