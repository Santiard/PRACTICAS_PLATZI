
//check que la pagina cargo
function iniciarJuego (){    
    let botonLogin = document.getElementById('boton_login')
    botonLogin.addEventListener('click',ingresarNombreEntrenador)

    let botonSeleccionPokemon =document.getElementById('boton_seleccionar_pokemon')
    botonSeleccionPokemon.addEventListener('click',seleccionarPokemon())

}

function seleccionarPokemon(){

if(document.getElementById('charizard').checked){
    alert('seleccionaste charizars')

}else if(document.getElementById('venusaur')){
    alert('seleccionaste venasaur')

}else if(document.getElementById('blastoise')){
    alert('seleccionaste vamosa camarlos')

}
alert('entre pero no se a q')
}


function ingresarNombreEntrenador(){

    alert ("seleccione un jugador")

}


//evento que avisa si el html ya cargo
window.addEventListener('load',iniciarJuego)
