// ► Crear una página que tenga 2 elementos de lista, cada uno será un link a otra página (como
// se había creado en los primeros ejercicios, tipo menú)

// ► El primer link debe mostrar la página que lista los datos de un socio de cooperativa, por
// ejemplo, nro de cuenta, tipo de cuenta, nro socio, nombre socio, saldo de cuenta.


// ► Los tipos de cuenta pueden ser: ahorro programado, ahorro a la vista, préstamo, tarjeta de
// crédito

// ► Al final de la lista debe haber un botón, el cual debe tener un action listener registrado
// para el evento click, el cual, al ser presionado debe mostrar la otra página, en la cual debe
// haber un formulario para ingesar los valores.

// ► La página con formulario debe contener los campos para los datos mencionados, para el
// tipo de cuenta debe ser una lista de valores, además debe tener un botón que al ser
// presionado debe agregar un objeto JSON en formato string en un array llamado cuentas
// dentro del local storage.

// ► Agregar elementos a la lista en el localStorage y luego ir a la página que muestra la lista de
// cuentas, deberán mostrarse los objetos agregados.


document.addEventListener("DOMContentLoaded", () => {
    const notificacion = document.querySelector(".notificacion")
    const formulario = document.querySelector(".formulario");
    const spanNotifications = document.querySelectorAll(".span-notification")

    function mostrarMensaje(ocularElemento) {
        ocularElemento.style.display = "none";
        notificacion.style.display = "grid";
        setTimeout(() => {
            location.reload()
        }, 2000)
    }

    let socios = JSON.parse(localStorage.getItem("socios")) || { cuentas: [] }

    const containerSocios = document.querySelector(".container-socios");

    if (containerSocios) {
        console.log("containerSocios existe");
        const ul = document.querySelector(".ul-socios");
        socios.cuentas.forEach((socio) => {
            const li = document.createElement("li");
            li.classList.add("li-socio");
            li.innerHTML = `
            <strong>Cuenta:</strong> ${socio.cuenta} <br>
            <strong>Tipo de Cuenta:</strong> ${socio.cuentaTipo} <br>
            <strong>N° de Socio:</strong> ${socio.nroSocio} <br>
            <strong>Nombre:</strong> ${socio.nombreSocio} <br>
            <strong>Saldo:</strong> ${socio.saldo}`;
            ul.appendChild(li);
        })

    }

    const btn = document.querySelector(".btnRedireccionar");
    if (btn) {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            window.location.href = "formulario.html";
        })
    }

    const btnAgregar = document.querySelector(".btnAgregar");
    if (btnAgregar) {
        btnAgregar.addEventListener("click", (e) => {
            e.preventDefault();
            let cuenta = document.querySelector("#inputCuenta").value;
            let cuentaTipo = document.querySelector("#selectTipo").value;
            let nroSocio = document.querySelector("#inputNroSocio").value;
            let nombreSocio = document.querySelector("#inputNombreSocio").value;
            let saldo = document.querySelector("#inputSaldo").value;

            if (validarCampos(cuenta, cuentaTipo, nroSocio, nombreSocio, saldo)) {
                const nuevSocio = {
                    cuenta: `${cuenta}`,
                    cuentaTipo: `${cuentaTipo}`,
                    nroSocio: `${nroSocio}`,
                    nombreSocio: `${nombreSocio}`,
                    saldo: `${saldo}`,
                }

                socios.cuentas.push(nuevSocio)
                localStorage.setItem("socios", JSON.stringify(socios))

                mostrarMensaje(formulario)
            } else {
                console.log("Hay errores en el formulario");
            }


        });
    };

    const btnBorrar = document.querySelector(".btn-borrar");
    if (btnBorrar) {
        btnBorrar.addEventListener("click", (e) => {
            e.preventDefault();
            const container = document.querySelector(".container-socios");
            localStorage.clear();
            mostrarMensaje(container);
        })
    }

    function mostrarSpan(n) {
        spanNotifications[n].style.display = "grid";
    }
    function ocultarSpan(n) {
        spanNotifications[n].style.display = "none";
    }


    function validarCampos(cuenta, cuentaTipo, nroSocio, nombreSocio, saldo) {
        let hayError = false;
        cuenta = cuenta.trim();
        nroSocio = nroSocio.trim();
        nombreSocio = nombreSocio.trim();
        saldo = saldo.trim();
        (Number(cuenta) < 0 || isNaN(Number(cuenta)) || cuenta === "") ? (hayError = true, mostrarSpan(0)) : ocultarSpan(0);
        (cuentaTipo == "") ? (hayError = true, mostrarSpan(1)) : ocultarSpan(1);
        (Number(nroSocio) < 0 || isNaN(Number(nroSocio)) || nroSocio == "") ? (hayError = true, mostrarSpan(2)) : ocultarSpan(2);
        nombreSocio == "" ? (hayError = true, mostrarSpan(3)) : ocultarSpan(3);
        (Number(saldo) < 0 || isNaN(Number(saldo)) || saldo === "") ? (hayError = true, mostrarSpan(4)) : ocultarSpan(4);

        return !hayError;
    }
});