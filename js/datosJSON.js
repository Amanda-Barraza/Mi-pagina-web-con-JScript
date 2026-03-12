const contenedorProgramadores = document.getElementById('contenedor-programadores')



    fetch('data/equipo.json')
    .then( response => response.json())
    .then ( data => {


        let contenido = ''

        data.forEach( profesionales => {

            contenido += `
                <div>
                    <h3> Profesionales del ${profesionales.managers}</h3>         
                </div>
            
                    
        
            `

            profesionales.users.forEach( user => {
                contenido += `

                    <div>
                        <h4>${user.name} ${user.surnames.join(', ')} </h4>
                        <p> Sus principales cualidades son "${user.specialties.join(', ')}" </p>
                    </div>    

                `
            })
        })
        
        contenedorProgramadores.innerHTML = contenido
        
        
    })





