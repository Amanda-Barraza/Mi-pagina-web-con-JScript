
// TODOS LOS ELEMENTOS QUE VAN A TENER ANIMACIONES CON EL SCROLL

const elementosScroll = document.querySelectorAll('.tituloTop, .containerServicio, .right, .left, .scale')


function scrollElementos() {

    const altura = window.innerHeight * 0.8

    elementosScroll.forEach(elemento => {
        
        const elementTop = elemento.getBoundingClientRect().top

        if (elementTop < altura){
            elemento.classList.add('scroll')
        }else{
            elemento.classList.remove('scroll')
        }

    })

}

window.addEventListener('scroll', scrollElementos)






