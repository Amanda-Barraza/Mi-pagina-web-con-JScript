// INDICO EN UNA VARIABLE LAS OPCIONES que van a ir dentro del condiconal
let options= {
    enableHighAccuracy: true, 
    timeout: 5000,
    maxinumAge: 0
}



  /**************** CONDICIONAL: para comprobar si el usuario dispone de geolocalizacion*******
   *******************Si dispone de ella, solicita la peticion de ubicacion ******************/

if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(
        succes, 
        error,
        options
    )

 //Si no las tiene, le mostramos un alerta:
}else{
    alert("Los servicios de geolocalizacion no están disponibles.");
}


 /*Si todo es correcto, vamos a crear el mapa con la ruta en el dispositivo del usuario. Para ello,
 se guardan las coordenadas de latitud y longitud en variables y seguidamente añadimos estas al mapa*/


function succes(position){
    let latitud = position.coords.latitude;
    let longitud = position.coords.longitude;

    let map = L.map('map',{
        center: [latitud, longitud],
        zoom: 12,
    })

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution:'Mi openStreetMap'}).addTo(map); //Titulo de la posicion en la que se inica la ruta
            
        /************** ICONOS PERSONALIZADOS; DIFERENTES EN CADA POSICION DE LA RUTA************** */

    //  ICONO DEL INICIO:
    let inicio = L.icon({
        iconUrl: '../assets/img/iconos-mapa/icono-mapa.png',
        iconSize: [35,40],
        iconAnchor:[22,40],
        popupAnchor: [-28, -86] 

    })

    // ICONO DEL FINAL:

    let final = L.icon({
        iconUrl: '../assets/img/iconos-mapa/icono-mapa2.png',
        iconSize: [35,40],
        iconAnchor:[15,25],
        popupAnchor: [-28, -86] 

    })


   // CALCULAR RUTA :    
    let control = L.Routing.control({
        waypoints: [
            L.latLng(latitud, longitud), //POSICION INICIAL (cliente)
            L.latLng(36.731679, -3.969980) //POSICION DE LA EMPRESA (nuestra)
        ],
        language: 'es',
        //CAMBIAR LAS MARCAS SEGUN LA POSICION, SI ES EL INICIO, EL FINAL, O A MEDIO CAMINO (PARADA)
        //y ADEMAS AÑADO POPUP CON PEQUEÑA INFORMACION
        createMarker:function(i, wp, nWps){
            switch(i){
                case 0:
                    return L.marker(wp.latLng,{icon: inicio, draggable: true}).bindPopup("Inicio");
                case nWps-1:    
                    return L.marker(wp.latLng,{icon: final, draggable: true}).bindPopup("Final");
                default :
                    return L.marker(wp.latLng,{icon: track, draggable: true}).bindPopup("Parada Intermedia");
            }


        }
    }).addTo(map); //Se añaden al mapa

}


//Si las coordenadas de la localizacion no pueden ser recuperadas por el programa, se mostrara un mapa
//  de solo imagen de nuestra empresa, sin ruta.

function error(){

    let map = L.map('map',{
        center: [36.731679, -3.969980],
        zoom: 12,
    })

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution:'Mi openStreetMap'}).addTo(map); //Con la direccion de esta como titulo.


}