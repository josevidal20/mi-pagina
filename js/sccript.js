// mini base 

let baseDatos = [
    {
        nombre: "Jose Vidal",
        correo: "jose@gmail.com",
        vehiculo: "Moto",
        carrera: "Ingeniería de Software",
        ingresos: [
            {fecha: "2026-03-01", hora: "07:30 AM"},
            {fecha: "2026-03-05", hora: "08:10 AM"},
            {fecha: "2026-03-10", hora: "06:50 AM"}
        ]
    },
    {
        nombre: "Maria Lopez",
        correo: "maria@gmail.com",
        vehiculo: "Moto",
        carrera: "Administración",
        ingresos: [
            {fecha: "2026-03-02", hora: "09:00 AM"}
        ]
    }
];
// modo oscuro o claro
const btnModo = document.getElementById("modo");

if(localStorage.getItem("tema") === "dark"){
    document.body.classList.add("dark");
    btnModo.textContent = "☀️";
}

btnModo.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        localStorage.setItem("tema","dark");
        btnModo.textContent = "☀️";
    }else{
        localStorage.setItem("tema","light");
        btnModo.textContent = "🌙";
    }

});

// consulta por correo 

const form = document.getElementById("formConsulta");
const resultado = document.getElementById("resultadoConsulta");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const nombre = document.getElementById("nombreInput").value;
    const correo = document.getElementById("correoInput").value;

    const usuario = baseDatos.find(u => 
        u.nombre.toLowerCase() === nombre.toLowerCase() &&
        u.correo.toLowerCase() === correo.toLowerCase()
    );

    if(usuario){

        let historialHTML = `
            <h3>Historial de Ingresos</h3>
            <p><strong>Vehículo:</strong> ${usuario.vehiculo}</p>
            <p><strong>Carrera:</strong> ${usuario.carrera}</p>
            <ul>
        `;

        usuario.ingresos.forEach(ingreso => {
            historialHTML += `
                <li> ${ingreso.fecha} ${ingreso.hora}</li>
            `;
        });

        historialHTML += "</ul>";

        resultado.innerHTML = historialHTML;

    } else {

        resultado.innerHTML = "<p>Usuario no encontrado.</p>";
    }

});
// simulacion de ingreso 

let capacidadMaxima = 20;
let cuposActuales = capacidadMaxima;
let bahiaActual = 1;

const cuposSpan = document.getElementById("cuposDisponibles");
const mensajeCupos = document.getElementById("mensajeCupos");
const btnIngresar = document.getElementById("ingresarVehiculo");
const btnSalir = document.getElementById("salirVehiculo");

btnIngresar.addEventListener("click", () => {
    if (cuposActuales > 0) {
        cuposActuales--;
        mensajeCupos.textContent = "🚗 🏍️ Bahía " + bahiaActual + " asignada";
        mensajeCupos.style.color = "blue";
        bahiaActual++;
        actualizarEstado();
    } else {
        mensajeCupos.textContent = "⚠ Parqueadero lleno";
        mensajeCupos.style.color = "red";
    }
});

btnSalir.addEventListener("click", () => {
    if (cuposActuales < capacidadMaxima) {
        cuposActuales++;
        bahiaActual--;
        actualizarEstado();
    }
});



function actualizarEstado() {
    cuposSpan.textContent = cuposActuales;

    if (cuposActuales === 0) {
        mensajeCupos.textContent = "⚠ Parqueadero lleno";
        mensajeCupos.style.color = "red";
    } 
}
