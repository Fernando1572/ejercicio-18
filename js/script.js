//Declaramos la funcion asincrona que se ejecutara al dar click en el boton
async function buscarEmpleado() {
    
    //Obtenemos el valor ingresado por el usuario en la caja de texto
    const clave = document.getElementById("clave").value.trim();

    //Validamos que el campo no este vacio
    if (!clave) {
        document.getElementById('demo').textContent = 'Inserte una clave';
        return; //Terminamos la funcion si no hay clave
    }

    //Creamos una promesa que realizara la solicitud al servidor
    let myPromise = new Promise(function (resolve, reject) {

        //Creamos el objeto XMLHttpRequest para enviar y recibir datos del servidor
        let req = new XMLHttpRequest();

        //Creamos la conexion con el metodo POST y la url del archivo php que recibira los datos
        req.open('POST','https://dawcampusjalpa2025.duckdns.org/ejercicio18/api/empleado.php');

        //Indicamos que enviaremos los datos en formato JSON
        req.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');

        //Evento que se ejecuta cuando el servidor responde
        req.onload = function() {
            if (req.status >= 200 && req.status < 300) {
                try {
                    resolve(JSON.parse(req.responseText));
                } catch (e) {
                    reject(new Error('La respuesta JSON no es válida'));
                }
            } else {
                reject(new Error('Error HTTP ' + req.status));
            }
        };

        //Evento que se ejecuta si hay un error de red o CORS
        req.onerror = function() {
            reject(new Error('Error de red o CORS'));
        };

        //Enviamos los datos al servidor en formato JSON con la clave del empleado
        req.send(JSON.stringify({ clave: clave }));
    });

    //Esperamos la resolución de la promesa
    try {
        const data = await myPromise;
        console.log(data);

        if (data.clave === undefined) {
            document.getElementById('respuesta').innerHTML = `<span style='color: red;'>${data.mensaje}</span>`;
        } else {
            document.getElementById('respuesta').innerHTML = `
                Clave del empleado: ${data.clave}<br>
                Nombre: ${data.nombre}<br>
                Puesto: ${data.puesto}<br>
                Salario: ${data.salario}<br>
            `;
        }
    } catch (err) {
        document.getElementById('respuesta').textContent = 'Error: ' + err.message;
    }
}
