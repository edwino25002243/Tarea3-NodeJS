/**
 * Tarea #2 — Aplicación y Análisis de Funciones en JavaScript (Node.js)
 * Autor: Edwin Ortiz
 * Para ejecutar:  node tarea3.js
 */

//Ejercicio 1
//Funcion Basica - Calculo de impuestos

const calcularTotalCompra = (precios) => {
  if (!Array.isArray(precios)) { //Validación si se recibe un conjunto de números
    throw new Error("Unicamente se admiten numeros."); // Error si se recibe un dato no númerico
  }

  const ivaPorcentaje = 0.12; // Se indica la cantidad fija de IVA en 12%
  const subtotal = precios.reduce((acum, precio) => acum + precio, 0); // el resultado al sumar el array se mantiene como el unico elemento
  const iva = subtotal * ivaPorcentaje; // Calcula el IVA multiplicando el subtotal por el porcentaje de IVA
  const total = subtotal + iva; // calcula el resultado final

  return { subtotal, iva, total };
};

// Funcionamiento
console.log(calcularTotalCompra([100, 50, 25]));


//---------------------------------------

//Ejercicio 2

// Función anónima asignada a una variable
const convertirDistancias = function(distanciasEnMetros) {
  return distanciasEnMetros.map(distancia => (distancia * 0.001) + " KM");
};

// Constante vacía
const distancias = [];

// Ejemplo de uso pasando directamente el arreglo y mostrando mensaje
console.log("Distancias en Kilómetros:", convertirDistancias([500, 1500, 3000, 750]).join(", "));

//-------------------------------------------

//Ejercicio 3

// Función flecha para calcular el precio final con descuento
const precioFinal = (precio, descuento = 0.15) => {
  // Si el precio es mayor a Q1000, aplica 20% de descuento
  if (precio > 1000) {
    descuento = 0.20;
  }

  const precioConDescuento = precio - (precio * descuento); // Obtiene el total con descuento aplicado

  console.log(`Precio original: Q${precio}`); // Muestra el numero ingresado sin descuento
  console.log(`Descuento aplicado: ${descuento * 100}%`); // muestra el descuento a aplicar
  console.log(`Precio final: Q${precioConDescuento}`); // Muestra el total con el descuento

  return precioConDescuento;
};

// Ejemplos de uso:
precioFinal(800);    // Aplica 15%
precioFinal(1500);   // Aplica 20%

// Ejercicio 4

// Función con parámetros predeterminados
function enviarCorreo(destinatario = "soporte@empresa.com", mensaje = "Consulta general") {
    //imprimir la simulacion en la consola con los distintos mensajes a desplegar
  console.log("Enviando correo...");
  console.log("Destinatario: " + destinatario);
  console.log("Mensaje: " + mensaje);
  console.log("Correo enviado exitosamente.");
}

// Ejemplos de uso:
enviarCorreo(); // Usa valores predeterminados

//--------------------------------------------------

// Ejercicio 5

// Función con parámetros rest
function calcularPromedio(...valores) {
  // Validar que todos los valores sean numéricos
  for (const valor of valores) {
    if (typeof valor !== "number") {
      throw new Error("Todos los elementos deben ser números"); // devuelve mensaje de error si das valores no numericos
    }
  }

  // Calcular la suma
  const suma = valores.reduce((acum, val) => acum + val, 0);

  // Calcular el promedio
  const promedio = suma / valores.length;

  // Retornar con dos decimales usando el metodo toFixed
  return promedio.toFixed(2);
}

// Ejemplo de uso:
console.log(calcularPromedio(10, 20, 30, 40)); // 25.00
console.log(calcularPromedio(5.5, 10.2, 3.3)); // 6.33

//---------------------------------------

//Ejercicio 6

function ejecutarTransaccion(monto, tipoOperacion) {
  // Determinar porcentaje según tipo de operación
  const porcentaje = tipoOperacion === "transferencia" ? 0.05 : 0.02; // se usa un operador ternario para hacer la validacion IF 

  const comision = monto * porcentaje; // Se calcula la comision
  const montoFinal = monto - comision; // Se calcula la cantidad final

  console.log("Tipo de operación: " + (tipoOperacion === "transferencia" ? "Transferencia" : "Pago de servicio")); // da mensaje dependiendo el tipo de operacion
  console.log("Comisión aplicada: Q" + comision.toFixed(2)); // Da el total de la comision aplicada
  console.log("Monto final: Q" + montoFinal.toFixed(2)); // Da el total ya con comision aplicada
}

// Ejemplos de uso:
ejecutarTransaccion(1000, "transferencia");
ejecutarTransaccion(1000, "pagoServicio");

//-------------------------------------

// Ejercicio 7

const buscarArchivo = (carpeta, nombreArchivo, ruta = "") => { // se crea la funcion que permite el buscar primero la carpeta, luego archivo y la ruta
  for (const clave in carpeta) { // se hace una iteracion para la busqueda 
    const nuevaRuta = ruta ? ruta + "/" + clave : clave;

    if (clave === nombreArchivo) { // se realiza nueva iteracion
      console.log("Archivo encontrado en ruta: " + nuevaRuta);
      return true;
    }

    if (typeof carpeta[clave] === "object" && carpeta[clave] !== null) { // valida si se encontro la carpeta
      if (buscarArchivo(carpeta[clave], nombreArchivo, nuevaRuta)) return true;
    }
  }

  // Si estamos en la llamada inicial y no se encontró el archivo
  if (ruta === "") {
    console.log("Archivo no encontrado en la ruta especificada.");
  }

  return false;
};

//simulacion de carpetas
const sistemaArchivos = {
  "Documentos": {
    "Trabajo": {
      "informe.docx": null,
      "resumen.pdf": null
    },
    "Personal": {
      "cv.pdf": null
    }
  },
  "Fotos": {
    "Vacaciones": {
      "playa.jpg": null,
      "montaña.png": null
    }
  },
  "Videos": {}
};

//se valida el funcionamiento
buscarArchivo(sistemaArchivos, "cv.pdf");       // Encontrado
buscarArchivo(sistemaArchivos, "playa.jpg");    // Encontrado
buscarArchivo(sistemaArchivos, "video.mp4");    // No encontrado


/** Ejericicio 8 Closures
a. Crear una función llamada crearSesion(usuario) que retorne una función capaz de
registrar las acciones realizadas por dicho usuario.
b. Cada llamada deberá mostrar en consola cuántas acciones lleva realizadas.  */

function crearSesion(usuario) {
  let acciones = [];

  return function registrarAccion(accion) {
    const registro = `${usuario} realizó la acción: ${accion}`;
    acciones.push(registro);
    
    console.log(registro);
    console.log(`Total de acciones realizadas: ${acciones.length}`);
    
    return acciones; // opcional, por si quieres ver la lista completa
  };
}

// Ejemplo de uso
const sesionEdwin = crearSesion("Edwin");

sesionEdwin("inició sesión");
// Edwin realizó la acción: inició sesión
// Total de acciones realizadas: 1

sesionEdwin("subió un archivo");
// Edwin realizó la acción: subió un archivo
// Total de acciones realizadas: 2

sesionEdwin("cerró sesión");
// Edwin realizó la acción: cerró sesión
// Total de acciones realizadas: 3


/* Ejercicio 9 Método dentro de objeto
a. Crear un objeto usuario con las propiedades nombre, edad y los métodos
presentarse() y cumplirAños().
b. El método presentarse() debe mostrar los datos actuales y cumplirAños() debe
incrementar la edad en uno.
*/

const usuario = {
  nombre: "Francisco",
  edad: 34,

  presentarse() {
    console.log(`Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años.`);
  },

  cumplirAños() {
    this.edad += 1;
    console.log(`🎉 ¡Feliz cumpleaños ${this.nombre}! Ahora tienes ${this.edad} años.`);
  }
};

// Ejemplo de uso:
usuario.presentarse();
// Hola, mi nombre es Francisco y tengo 34 años.

usuario.cumplirAños();
// 🎉 ¡Feliz cumpleaños Francisco! Ahora tienes 35 años.

usuario.presentarse();
// Hola, mi nombre es Francisco y tengo 35 años.


/* Ejercicio 10
Función constructora — Modelado de en@dades
a. Construir la función Producto(nombre, precio) con un método
aplicarDescuento(porcentaje) que modifique el precio según el porcentaje
proporcionado.
b. Crear tres instancias y mostrar sus precios antes y después del descuento. */

// Se crea la función constructora
function Producto(nombre, precio) {
  this.nombre = nombre;
  this.precio = precio;

  this.aplicarDescuento = function(porcentaje) {
    const descuento = (this.precio * porcentaje) / 100;
    this.precio -= descuento;
    console.log(`Descuento aplicado del ${porcentaje}%. Nuevo precio: $${this.precio.toFixed(2)}`);
  };
}

// Creación de instancias
const producto1 = new Producto("Audífonos", 50);
const producto2 = new Producto("Mouse", 30);
const producto3 = new Producto("Teclado", 80);

// Mostrar precios antes del descuento
console.log("Precios originales:");
console.log(`${producto1.nombre}: $${producto1.precio}`);
console.log(`${producto2.nombre}: $${producto2.precio}`);
console.log(`${producto3.nombre}: $${producto3.precio}`);

// Aplicar descuentos
producto1.aplicarDescuento(10); // 10% de descuento
producto2.aplicarDescuento(20); // 20% de descuento
producto3.aplicarDescuento(15); // 15% de descuento

// Mostrar precios después del descuento
console.log("\nPrecios después del descuento:");
console.log(`${producto1.nombre}: $${producto1.precio.toFixed(2)}`);
console.log(`${producto2.nombre}: $${producto2.precio.toFixed(2)}`);
console.log(`${producto3.nombre}: $${producto3.precio.toFixed(2)}`);

/* Ejercicio 11 
Función generadora — Secuencias controladas
a. Desarrollar func@on* generadorTickets() que asigne números consecu@vos de
atención y los imprima al invocar next(). */

// Creación de la función

function* generadorTickets() {
  let ticket = 1;
  while (true) { // ciclo infinito para seguir generando tickets
    yield `Ticket número: ${ticket}`;
    ticket++;
  }
}

// Crear una instancia del generador
const tickets = generadorTickets();

// Generar algunos tickets
console.log(tickets.next().value); // Ticket número: 1
console.log(tickets.next().value); // Ticket número: 2
console.log(tickets.next().value); // Ticket número: 3
console.log(tickets.next().value); // Ticket número: 4

/* Ejercicio 12

Función asíncrona — Manipulación de promesas
a. Implementar async func@on obtenerUsuarios() que obtenga los datos desde
hops://jsonplaceholder.typicode.com/users e imprima los nombres y correos.
b. El código deberá incluir un bloque try...catch para capturar posibles errores de red.
*/

// Función asíncrona
async function obtenerUsuarios() {
  try {
    // Realizar la petición HTTP
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/users");
    
    // Verificar si la respuesta es correcta
    if (!respuesta.ok) {
      throw new Error(`Error en la petición: ${respuesta.status}`);
    }

    // Convertir la respuesta a formato JSON
    const usuarios = await respuesta.json();

    // Imprimir nombres y correos
    console.log("Lista de usuarios:");
    usuarios.forEach(usuario => {
      console.log(`👤 ${usuario.name} | 📧 ${usuario.email}`);
    });

  } catch (error) {
    // Capturar cualquier error
    console.error("❌ Ocurrió un error al obtener los usuarios:", error.message);
  }
}

// Llamar a la función
obtenerUsuarios();

/* --------------------------------------------------
   Ejercicio Final — Integrando las funciones
   --------------------------------------------------
   En este ejercicio, se agrupan todos los tipos de funciones
   desarrolladas anteriormente dentro de una función principal main(),
   que ejecuta cada parte de forma organizada y secuencial.
-------------------------------------------------- */

async function main() {
  console.log("==========================================");
  console.log("🧮 1. CÁLCULO DE TOTAL DE COMPRA");
  console.log("==========================================");

  // i. Calcular un total de compra utilizando el Ejercicio 1
  const { subtotal, iva, total } = calcularTotalCompra([100, 50, 25]);
  console.log(`Subtotal: Q${subtotal}`);
  console.log(`IVA (12%): Q${iva}`);
  console.log(`Total: Q${total}`);
  console.log("\n");

  console.log("==========================================");
  console.log("👤 2. CREACIÓN DE SESIÓN DE USUARIO Y REGISTRO DE ACCIONES");
  console.log("==========================================");

  // ii. Crear una sesión de usuario y registrar algunas acciones (Ejercicio 8)
  const sesionUsuario = crearSesion("Jonathan");
  sesionUsuario("Inició sesión");
  sesionUsuario("Realizó una compra");
  sesionUsuario("Cerró sesión");
  console.log("\n");

  console.log("==========================================");
  console.log("🎟️ 3. GENERACIÓN DE TICKETS DE ATENCIÓN");
  console.log("==========================================");

  // iii. Generar tres tickets consecutivos (Ejercicio 11)
  const generador = generadorTickets();
  console.log(generador.next().value);
  console.log(generador.next().value);
  console.log(generador.next().value);
  console.log("\n");

  console.log("==========================================");
  console.log("🌐 4. OBTENCIÓN DE DATOS EXTERNOS");
  console.log("==========================================");

  // iv. Llamar a la función asíncrona que obtiene datos externos (Ejercicio 12)
  await obtenerUsuarios();
  console.log("\n");

  console.log("==========================================");
  console.log("✅ 5. FIN DE LA EJECUCIÓN SECUENCIAL");
  console.log("==========================================");
}

// Ejecución de la función principal
main();
