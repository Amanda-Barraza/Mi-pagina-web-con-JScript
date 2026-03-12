// SELECTORES DEL DOM DE PRESUPUESTO
const productoSelector = document.getElementById('producto')
const plazoInput = document.getElementById('plazo')

// Seleccion de todos los input de tipo checkbox con name="extras"
const extrasSeleccionados = document.querySelectorAll('input[name="optionsExtras"]');

// CONTENEDOR GENERAL DONDE APARECERA EL PRESUPUESTO
const contenedorPresupuesto = document.getElementById('presupuestoContainer')

// CONTENEDOR PARA EL PRECIO FINAL:
let precioFinal = document.getElementById('precioFinal')



function actualizarProducto() {

    localStorage.clear()

    // RECUPERAMOS EL PRODUCTO SELECCIONADO
    const productoSelec = productoSelector.options[productoSelector.selectedIndex]
    const valorProducto = productoSelec.value // Y SU VALOR



    //  SE DIVIDEN los valores de dicho producto
    const [nombreProd, precioProd] = valorProducto.split(":")

    let nombreProducto = nombreProd // PARA EL NOMBRE DEL PRODUCTO
    let precioProducto = Number(precioProd) // PARA EL PRECIO 


    // Si el valor del producto es 0 

    if (precioProducto == 0) {

        //Se oculta el contenedor del presupuesto 
        contenedorPresupuesto.classList.add('oculto')
        contenedorPresupuesto.classList.remove('visible')



        // CUANDO TENGAMOS UN VALOR VÁLIDO DEL PRODUCTO:
    } else {

        // SE MOSTRARA EL CONTENEDOR DEL PRESUPUESTO
        contenedorPresupuesto.classList.remove('oculto')
        contenedorPresupuesto.classList.add('visible')

        // Y SE GUARDARAN LOS VALORES EN EL LOCALSTORAGE
        // del nombre y del precio del producto
        localStorage.setItem("nombreProducto", nombreProducto);
        localStorage.setItem("precioProducto", precioProducto);

        // LLAMAMOS A LA FUNCION QUE SE ENCARGA DE MOSTRAR LOS DATOS DEL PRESUPUESTO
        actualizarPresupuesto()


    }

};


function actualizarPlazoEntrega() {

    //RECUPERAMOS el valor del input del plazo de entrega
    let plazoEntrega = plazoInput.value


    if(plazoEntrega >= 15) {

        // Y lo guardamos en el localStorage 
        localStorage.setItem('plazoEntrega', plazoEntrega)

        // Llamamos a la funcion que se encarga de calcular el porcentaje del descuento sobre el producto, según la fecha indicada
        calcularPorcentajeDescuento() 


    } else {

        alert('Introduce un plazo válido')

        document.getElementById('contenidoPorcentaje').textContent = ''
        document.getElementById('contenidoDescuento').textContent = ''
        document.getElementById('contenidoProductoDescuento').textContent = ''

    }



}



function calcularPorcentajeDescuento() {


    // SE RECUPERA EL VALOR DEL PLAZO DE ENTREGA desde el localstorage
    let plazoEntrega = Number(localStorage.getItem('plazoEntrega'))

    //y Segun EL PLAZO DE ENTREGA solicitado se CALCULA un porcentaje de descuento u otro
    let descuentoPorcentaje = ''

    //***CONDICION:  **/

    if (plazoEntrega >= 15 && plazoEntrega <= 60) {
        descuentoPorcentaje = 10

    } else if (plazoEntrega >= 61 && plazoEntrega <= 90) {
        descuentoPorcentaje = 20

    } else {
        descuentoPorcentaje = 30
    }


    // GUARDAMOS EN EL LOCALSTORAGE EL VALOR OBTENIDO del descuento en porcentaje
    localStorage.setItem("descuentoPorcentaje", descuentoPorcentaje)

    // LLAMAMOS A LA FUNCION QUE SE ENCARGA DE CALCULAR EL DESCUENTO TOTAL DEL PRODUCTO
    calcularDescuento()


}



function calcularDescuento() {

    // RECUPERAMOS DEL LOCALSTORAGE CONVERTIENDO A NUMEROS LOS VALORES QUE VAMOS A necesitar para CALCULAR

    let precioProducto = Number(localStorage.getItem("precioProducto"))
    let descuentoPorcentaje = Number(localStorage.getItem("descuentoPorcentaje"))

    // Calculamos el descuento total:
    let descuentoTotal = precioProducto * descuentoPorcentaje / 100


    // Restamos el descuento al precio original del producto
    let precioConDescuento = precioProducto - descuentoTotal

    //GUARDAMOS LOS VALORES OBTENIDOS EN EL LOCALTORAGE
    localStorage.setItem("descuentoTotal", descuentoTotal)
    localStorage.setItem("precioConDescuento", precioConDescuento)


    //LLAMAMOS A LA FUNCION PARA ACTUALIZAR LOS DATOS DEL PRESUPUESTO
    actualizarPresupuesto()

}



// FUNCION PARA ACTUALIZAR LOS EXTRAS SELECCIONADOS

function actualizarExtras() {

    // Se borra el contenido del localstorage donde se encuentra la suma de los extras
    // cada vez que se actualice algun extra
    localStorage.removeItem('sumaExtras')

    // Guardamos el checkbox que disparó el evento
    let extraSelect = event.target
    // y su valor:
    let valorExtra = extraSelect.value

    // RECUPERAMOS EL ARRAY DEL LOCALSTORAGE o ARRAY VACIO
    let arrayExtras = JSON.parse(localStorage.getItem("extrasSeleccionados")) || []


    // SI EL CHECKBOX SELECCIONADO ESTÁ DENTRO DEL ARRAY    
    if (arrayExtras.includes(valorExtra)) {

        //Se guarda el array recuperado borrando el checkbox seleccionado
        let nuevoArray = arrayExtras.filter(valoresNuevos => valoresNuevos !== valorExtra)

        // Y se guarda en el localstorage
        localStorage.setItem("extrasSeleccionados", JSON.stringify(nuevoArray))


        // SI NO ESTABA YA DENTRO DEL ARRAY, ÉSTE SE AÑADE:        
    } else {


        // se guarda en el array 
        arrayExtras.push(valorExtra)
        // y dicho array guardamos en el localstorage     
        localStorage.setItem("extrasSeleccionados", JSON.stringify(arrayExtras))

    }

  

    //LLAMAMOS A LA FUNCIÓN ENCARGADA DE MOSTRAR EN CONTENIDO DEL PRESUPUESTO
    actualizarPresupuesto()
}


/************************************ FUNCION ENCARGADA DE MOSTRAR EL PRESUPUESTO*************************
******************************* SEGUN LOS DATOS RECOGIDOS ANTERIORMENTE****************************/


function actualizarPresupuesto() {


    // RECUPERAMOS LOS DATOS DEL PRODUCTO DESDE EL LOCALSTORAGE:

    let nombreProducto = localStorage.getItem("nombreProducto")
    let precioProducto = localStorage.getItem("precioProducto")


    //MOSTRAMOS EN EL HTML EL CONTENIDO RECUPERADO:

    document.getElementById('contenidoProducto').innerHTML = nombreProducto
    document.getElementById('contenidoPrecio').innerHTML = precioProducto + ` €`


    /***************************************************************************************************
    *************************** PLAZO DE ENTREGA Y VALORES DEL DESCUENTO: *****************/


    // RECUPERAMOS TODOS LOS VALORES QUE QUEREMOS MOSTRAR REFERIDOS AL PLAZO DE ENTREHA:

    let plazoEntrega = localStorage.getItem("plazoEntrega")
    let descuentoPorcentaje = localStorage.getItem("descuentoPorcentaje")
    let descuentoTotal = Number(localStorage.getItem("descuentoTotal"))
    let precioConDescuento = Number(localStorage.getItem("precioConDescuento"))


    // Si no hay plazo de entrega, 

    if (!plazoEntrega) {

        // Habrá un comentario en su contenedor y sin datos de plazo ni descuento
        document.getElementById('contenidoPlazo').innerHTML = `No ha seleccionado ningun plazo aún`

        // Cuando tengamos uN plazo de entrega:
        // agregamos TODOS los datos que debemos mostrar

    } else {

        // Plazo de entrega y porcentaje del descuento a aplicar:


        document.getElementById('contenidoPlazo').innerHTML = plazoEntrega + ` días`
        document.getElementById('contenidoPorcentaje').innerHTML = descuentoPorcentaje + ` %`

        // Datos del descuento que se le aplica 
        // y el precio final del producto con el descuento aplicado:

        document.getElementById('contenidoDescuento').innerHTML = `- ` + descuentoTotal + ` €`
        document.getElementById('contenidoProductoDescuento').innerHTML = precioConDescuento + ` €`

    }


    /***************************************************************************************************
    **************************************************************************************************
    ********************************** EXTRAS SELECCIONADOS**************************************/


    // RECUPERAMOS EL ARRAY DE LOS EXTRAS SELECCIONADOS:

    let extrasSelec = JSON.parse(localStorage.getItem("extrasSeleccionados")) || []


    // CREAMOS ARRAYS VACIOS PARA guardar los nombres y los precios de los extras seleccionados
    let nombreExtras = []
    let precioExtras = []


    //Si no hay extras seleccionados
    if (extrasSelec){

        // Por cada extra seleccionado
        // Separamos su nombre y su precio

        extrasSelec.forEach(extra => {

            const [nombreExt, precioExt] = extra.split(":")
            let nombreExtra = nombreExt
            let precioExtra = Number(precioExt)


            // AGREGAMOS CADA VALOR A SU ARRAY CORRESPONDIENTE
            nombreExtras.push(nombreExtra)
            precioExtras.push(precioExtra)

        })


    }

    // SI TENEMOS VALORES DENTRO DE LOS ARRAYS

    if (nombreExtras.length > 0) {

        let contenidoNombre = ``
        let contenidoPrecio = ``

        //** POR CADA NOMBRE RECOGIDO */
        // Se guarda  en la variable para el contenido de los nombres:

        nombreExtras.forEach(nombre => {
            contenidoNombre += `
                <div>${nombre}</div>
            `

        })


        // POR CADA PRECIO 
        // se guarda en la variable para el contenido de los precios

        precioExtras.forEach(precio => {
            contenidoPrecio += `
            <div>+ ${precio}€</div>
            `


        })


        // AGREGAMOS LOS CONTENIDO AL HTML
        document.getElementById('nombreExtras').innerHTML = contenidoNombre
        document.getElementById('precioExtras').innerHTML = contenidoPrecio

        //SUMAMOS EL ARRAY DE LOS PRECIOS DE EXTRAS SELECCIONADOS 
        let sumaExtras = precioExtras.reduce((valor, acumulador) => valor + acumulador, 0)
      
        //MOSTRAMOS LA SUMA EN EL CONTENEDOR PARA LA SUMA DE LOS EXTRAS
        document.getElementById('sumaExtras').innerHTML = `+ ` + sumaExtras + ' €' 
        //GUARDAMOS EN EL LOCALSTORAGE
        localStorage.setItem('sumaExtras', sumaExtras)   
        

        actualizarPrecioFinal()

    }else{


        
        // Y los contenedores SE QUEDAN VACÍOS
        document.getElementById('nombreExtras').innerHTML = ''
        document.getElementById('precioExtras').innerHTML = ''
        document.getElementById('sumaExtras').innerHTML = ''

        actualizarPrecioFinal()


    }



}

function actualizarPrecioFinal(){


    let precioProducto = Number(localStorage.getItem('precioProducto'))
    let descuentoProducto = Number(localStorage.getItem('descuentoTotal'))
    let sumaExtras = Number(localStorage.getItem('sumaExtras'))

    let resultado = ''

    if(!sumaExtras || sumaExtras == 0){

        resultado = precioProducto - descuentoProducto

    }else{
        let productoConDescuento = precioProducto - descuentoProducto
        let sumandoExtras = productoConDescuento + sumaExtras
        resultado = sumandoExtras
    }

    precioFinal.innerHTML = resultado + ` €`



}


//******************************************
// EVENTOS:


productoSelector.addEventListener('change', actualizarProducto)
plazoInput.addEventListener('change', actualizarPlazoEntrega)

// EVENTO A CADA UNO DE LOS CHECKBOX
document.querySelectorAll('input[name= "optionsExtras"]').forEach(extra => {
    extra.addEventListener('input', actualizarExtras);
})



