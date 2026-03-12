// ************ ***************************************************************************************
// ****************************************** VALIDACION DEL FORMULARIO ***************************************
//****************************************************************************************//

// Recuperamos los elementos del DOM que vamos a necesitar

const nombreInput = document.getElementById('nombre')
const apellidosInput = document.getElementById('apellidos')
const telefonoInput = document.getElementById('telefono')
const emailInput =  document.getElementById('email')

/****************************** PRESUPUESTO PARA VALIDACION DE CAMPOS VACIOS O INCORRECTOS***** */

const producto = document.getElementById('producto')
const plazo = document.getElementById('plazo')
const extras = document.querySelectorAll('optionsExtras')

const condLegales = document.getElementById('condicionesLegales')



// FUNCION PARA VALIDAR EL NOMBRE

function validarNombre() {
    const nombre = nombreInput.value
    const nombrePattern = /^[a-zA-Z][a-zA-Z]*$/

    if (nombre.length >= 3 && nombre.length <= 15 && nombrePattern.test(nombre)){
        nombreInput.classList.add('valido')
        nombreInput.classList.remove('invalido')
        document.getElementById('nombreError').textContent = ''

    }else {
        nombreInput.classList.add('invalido')
        nombreInput.classList.remove('valido')
        document.getElementById('nombreError').textContent = 'El nombre de usuario debe contener solo letras y tendra una longitud de entre 3 y 15 letras.'
        
    }
}




// FUNCION PARA VALIDAR APELLIDOS

function validarApellidos() {
    const apellidos = apellidosInput.value
    const apellidosPattern = /^[a-zA-Z\s]+$/

    if (apellidos.length >= 6 && apellidos.length <=40 && apellidosPattern.test(apellidos)){
        apellidosInput.classList.add('valido')
        apellidosInput.classList.remove('invalido')
        document.getElementById('apellidosError').textContent = ''

    }else {
        nombreInput.classList.add('invalido')
        nombreInput.classList.remove('valido')
        document.getElementById('apellidosError').textContent = 'Los apellidos del usuario debe contener solo letras y debe tener una longitud de entre 6 y 40.'
    }
}



// FUNCION PARA VALIDAR TELEFONO

function validarTelefono() {
    const telefono = telefonoInput.value;
    const telefonoPattern = /^\d{9}$/

    if (telefono.length == 9 && telefonoPattern.test(telefono)) {
        telefonoInput.classList.add('valido')
        telefonoInput.classList.remove('invalido')
        document.getElementById('telefonoError').textContent = ''

    }else {
        telefonoInput.classList.add('invalido')
        telefonoInput.classList.remove('valido')
        document.getElementById('telefonoError').textContent = 'El  numero de telefono debe contener 9 numeros'
    }

}


//FUNCION PARA VALIDAR CORREO ELECTRONICO

function validarEmail() {
    const email = emailInput.value;
    const emailPattern = /^[^/s@]+@[^/s@]+\.[^/s@]+$/

    if (email.length >= 3 && emailPattern.test(email)) {
        emailInput.classList.add('valido')
        emailInput.classList.remove('invalido')
        document.getElementById('emailError').textContent = ''

    }else {
        emailInput.classList.add('invalido')
        emailInput.classList.remove('valido')
        document.getElementById('emailError').textContent = 'Ingrese un email electronico valido'
    }
    
}


/*************************VALIDACIONES DE PRESUPUESTO****************************************************
************************** para el envio del formulario*********************************************/

function validarProducto(){
    if(producto.value == 0){

        document.getElementById('productoError').textContent = 'Debe seleccionar un producto válido' 
        producto.classList.add('invalido')
        producto.classList.remove('valido')
        docum

    }else{
        producto.classList.remove('invalido')
        producto.classList.add('valido')
        document.getElementById('productoError').textContent = ''

    }
}



function validarPlazoEntrega(){


    if(plazo.value >= 15 && plazo.value <= 120){
        
        plazo.classList.add('valido')
        plazo.classList.remove('invalido')
        document.getElementById('errorPlazoEntrega').textContent = ''


    }else{

        plazo.classList.remove('valido')
        plazo.classList.add('invalido')
        document.getElementById('errorPlazoEntrega').textContent = 'Selecciona un plazo válido para la entrega'

    }

}




// FUNCION PARA QUE LAS CONDICIONES LEGALES DEBAN ESTAR ACEPTADAS ANTES DE ENVIAR EL FORMULARIO

function confirmarCondicionesLegales(){
    if(condLegales.checked){

        condLegales.classList.add('valido')
        condLegales.classList.remove('invalido')
        document.getElementById('errorCondiciones').textContent = ''
        

    }else{
        condLegales.classList.remove('valido')
        condLegales.classList.add('invalido')
        document.getElementById('errorCondiciones').textContent = 'Debe aceptar nuestra politica de datos para continuar'
    }
}



// EVENTOS DE TODAS LAS ETIQUETAS DEL FORMULARIO, para que se valla validando en lo que se rellena el form

nombreInput.addEventListener ('input', validarNombre)
apellidosInput.addEventListener ('input', validarApellidos)
telefonoInput.addEventListener ('input', validarTelefono)
emailInput.addEventListener ('input', validarEmail)
condLegales.addEventListener('click', confirmarCondicionesLegales)

producto.addEventListener('change', validarProducto)
plazo.addEventListener ('change', validarPlazoEntrega)




//FORMULARIO EN UNA CONSTANTE PARA AÑADIRLE LOS EVENTOS
const formulario = document.getElementById('formulario')


function resetFormulario(){


    formulario.reset()
    nombreInput.classList.remove('valido')
    apellidosInput.classList.remove('valido')
    telefonoInput.classList.remove('valido')
    emailInput.classList.remove('valido')
    producto.classList.remove('valido')
    plazo.classList.remove('valido')
    condLegales.classList.remove('valido')

}



// EVENTO PARA PODER MANDAR EL FORMULARIO, VALIDANDO ANTES DE ENVIARLO TODAS SUS CONDICIONES QUE DEBEN
// CUMPLIR, ADEMAS UNA VEZ MANDADO SALTARA LA ALERTA DE QUE SE HA ENVIADO CORRECTAMENTE Y, ADEMas,
// SE BORRARAN TODOS LOS CAMPOS DEL FORMULARIO 

formulario.addEventListener ('submit', function(event){

    event.preventDefault()
    validarNombre()
    validarApellidos()
    validarTelefono()
    validarEmail()
    validarProducto()
    validarPlazoEntrega()
    confirmarCondicionesLegales()

    

    //Si todos los campos son validos
    if (nombreInput.classList.contains('valido') && apellidosInput.classList.contains('valido')
        && telefonoInput.classList.contains('valido') && emailInput.classList.contains('valido')
        && producto.classList.contains('valido') && plazo.classList.contains('valido') 
        && condLegales.classList.contains('valido')) {

        alert('Formulario enviado correctamente')        
        resetFormulario()

    } else{

        alert('Por favor, complete el formulario correctamente antes de enviarlo')

    }

})


const btnBorrar = document.getElementById('borrarForm')

const containerPresupuesto = document.getElementById('presupuestoContainer')


// Evento para el boton de borrar formulario

btnBorrar.addEventListener('click', () => {

    
    resetFormulario()
    contenedorPresupuesto.classList.remove('visible')
    contenedorPresupuesto.classList.add('none')
    precioFinal.innerHTML = '' 


})


