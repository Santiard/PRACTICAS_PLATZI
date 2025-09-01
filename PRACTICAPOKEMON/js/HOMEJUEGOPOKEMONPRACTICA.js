
const $ = selector => document.getElementById(selector)

let pokemonSeleccionado = null; 

let vidaEntrenador = null;

class Ataque {
    constructor(nombre, tipo, daño, costo){

    this.nombre = nombre
    this.tipo = tipo
    this.daño = daño
    this.costo = costo

    }



}

class Pokemon {
  constructor(id, nombre, tipo, vida, energia, ataques = []) {
    this.id = id
    this.nombre = nombre
    this.tipo = tipo
    this.vida = vida
    this.energia = energia
    this.ataques = ataques 
  }

  atacar(indice) {
    if (this.ataques[indice]) {
      let ataque = this.ataques[indice]
      if(this.energia>=ataque.costo){
        this.energia= this.energia-ataque.costo;
        vidaMewTwo=vidaMewTwo- ataque.daño;
        crearMensajes(this.nombre,ataque.nombre,ataque.costo,vidaMewTwo);
        
      }else{
        alert('No tienes suficiente energia para usar '+ataque.nombre);
      }
    }
  }
}


class Tipo{

  constructor(id, nombre, debilidades = []){

    this.id =id
    this.nombre= nombre
    this.debilidades = debilidades
  }


}

let pasarTurno = new Ataque("Pasar Turno","N/A", -15, 0)

let ataqueFuego1 = new Ataque("Lanzallamas","Fuego",30 ,2)
let ataqueFuego2 = new Ataque("Anillo Igneo","Fuego",90 ,4)
let ataqueFuego3 = new Ataque("Garra Dragón","Dragon",15 ,1)
let ataqueFuego4 = new Ataque("Tajo dragon","Fuego",40 ,3)

let ataquesCharizard = [ataqueFuego1,ataqueFuego2,ataqueFuego3,ataqueFuego4,pasarTurno];


let ataquePlanta1 = new Ataque("Hoja Afilada","Planta",15 ,1)
let ataquePlanta2 = new Ataque("Latigo Cepa","Planta",40 ,2)
let ataquePlanta3 = new Ataque("Bomba Lodo","Veneno",60 ,3)
let ataquePlanta4 = new Ataque("Rayo Solar","Planta",120 ,5)

let ataquesVenusaur = [ataquePlanta1,ataquePlanta2,ataquePlanta3,ataquePlanta4,pasarTurno];

let ataqueAgua1 = new Ataque("Pistola Agua","Agua",10 ,0.5)
let ataqueAgua2 = new Ataque("Mordisco","Normal",10 ,1)
let ataqueAgua3 = new Ataque("Rayo Hielo","Agua",40 ,2)
let ataqueAgua4 = new Ataque("Hidrocañon","Agua",80 ,3)

let ataquesBlastoise = [ataqueAgua1, ataqueAgua2, ataqueAgua3, ataqueAgua4, pasarTurno];

let ataqueMewTwo1 = new Ataque("Confusion","Psiquico",15 ,1)
let ataqueMewTwo2 = new Ataque("Psicocorte","Normal",18 ,1)
let ataqueMewTwo3 = new Ataque("Rayo Hielo","Agua",40 ,2)
let ataqueMewTwo4 = new Ataque("Bola Sombra","Agua",80 ,3)

let ataquesMewTwo = [ataqueMewTwo1,ataqueMewTwo2,ataqueMewTwo3,ataqueMewTwo4,pasarTurno];




let charizard = new Pokemon(1, "Charizard", "Fuego Volador", 140,200, ataquesCharizard)
let venusaur = new Pokemon (2, "Venusaur", "Planta Veneno" ,165,2, ataquesVenusaur )
let blastoise = new Pokemon(3, "Blastoise", "Aguar", 150,2, ataquesBlastoise)
let mewtwo = new Pokemon (4, "Mewtwo","Psiquico", 170,2, ataquesMewTwo )


let vidaMewTwo = mewtwo.vida;

function iniciarJuego (){   
    let seccion_combatir = $('banner_datos');
    seccion_combatir.style.display='none'

    let sectionCombatir= $('seccion_combatir');
    sectionCombatir.style.display ='none'
    let sectionMensajes = $('mensajes');
    sectionMensajes.style.display='none'
    let sectionSeleccionAtaques = $('seleccion_ataques'); 
    sectionSeleccionAtaques.style.display='none'
    let sectionFinalizado = $('section_finalizado');
    sectionFinalizado.style.display='none'

    let botonSeleccionPokemon =$('boton_seleccionar')
    botonSeleccionPokemon.addEventListener('click',seleccionarPokemon)

    let botonLuchar = $('boton_luchar')
    botonLuchar.addEventListener('click',iniciarCombate)


    
    
}

function atacarMewTwo(){
  n = Math.floor(Math.random() * 5);
  if(mewtwo.ataques[n]){

    let ataque =mewtwo.ataques[n]
    vidaEntrenador=vidaEntrenador-ataque.daño;
    crearMensajesMewtwo(mewtwo.nombre, ataque.nombre,vidaEntrenador);


  }


}

function crearMensajesMewtwo(nombrePokemon,nombreAtaque,vidaEntrenador){

  let sectionMensajes = $('mensajes');

  let parrafo = document.createElement('p')

  if(vidaEntrenador>=0){
    parrafo.innerHTML =nombrePokemon + " atacó con "+  nombreAtaque+ " y la salud de tu pokemon ahora es de "+ vidaEntrenador+" ps"

    sectionMensajes.appendChild(parrafo)
  }else {

    parrafo.innerHTML = nombrePokemon + " usó "+  nombreAtaque+" y elimino a tu pokemon "

    sectionMensajes.appendChild(parrafo)
  }

}


function  seleccionarAtaque(indice){

    if(pokemonSeleccionado==1){
      charizard.atacar(indice)
      atacarMewTwo()

     
  }else if(pokemonSeleccionado==2){
      venusaur.atacar(indice,vidaMewTwo)
      atacarMewTwo()


  }else {
      blastoise.atacar(indice,vidaMewTwo)
      atacarMewTwo()
  }



}

function crearMensajes(nombrePokemon,nombreAtaque,energiaGastada,saludMewTwo){

  let sectionMensajes = $('mensajes');

  let parrafo = document.createElement('p')

  if(saludMewTwo>=0){
    parrafo.innerHTML ="Tu "+ nombrePokemon + " atacó con "+  nombreAtaque+", gastó " + energiaGastada +" energias y la salud de MewTwo ahora es de "+ saludMewTwo+" ps"

    sectionMensajes.appendChild(parrafo)
  }else {

    parrafo.innerHTML ="Tu "+ nombrePokemon + " usó "+  nombreAtaque+" y elimino a MewTwo "

    sectionMensajes.appendChild(parrafo)
  }

  
}

function manejarAtaque(indice) {
    seleccionarAtaque(indice); 

    let botonReiniciar=$('boton_reiniciar')
    if (vidaMewTwo <= 0) {
      alert('¡Mewtwo murió!');
      deshabilitarBotones();


    } else if(vidaEntrenador<=0){
      alert('Tu pokemon murió!');
      deshabilitarBotones();


    }
  }

  function deshabilitarBotones() {
    botonAtaque1.disabled = true;
    botonAtaque2.disabled = true;
    botonAtaque3.disabled = true;
    botonAtaque4.disabled = true;
    botonAtaque5.disabled = true;
  }



function iniciarCombate(){

  let sectionSeleccionAtaques = $('seleccion_ataques'); 
  sectionSeleccionAtaques.style.display='block'

  let sectionMensajes = $('mensajes');
    sectionMensajes.style.display='block'

  let saludInicial = mewtwo.vida;

  let botonAtaque1 = $('boton_ataque1')
  let botonAtaque2 = $('boton_ataque2')
  let botonAtaque3 = $('boton_ataque3')
  let botonAtaque4 = $('boton_ataque4')
  let botonAtaque5 = $('boton_ataque5')

  alert('mewtwo inicia con '+saludInicial + ' puntos de vida')

  
  

  botonAtaque1.addEventListener('click', function() { manejarAtaque(0); });
  botonAtaque2.addEventListener('click', function() { manejarAtaque(1); });
  botonAtaque3.addEventListener('click', function() { manejarAtaque(2); });
  botonAtaque4.addEventListener('click', function() { manejarAtaque(3); });
  botonAtaque5.addEventListener('click', function() { manejarAtaque(4); });


}




function seleccionarPokemon(){

    let seccionTitulos = $('section_subtitulos')
    seccionTitulos.style.display="none"

    let sectionCombatir= $('seccion_combatir');
    sectionCombatir.style.display ='block'


    

    let imagenElemento = document.getElementById('imagenMostrada');
    let inputCharizard= $('charizard')
    let inputVenusaur=  $('venusaur')
    let inputBlastoise= $('blastoise')


if(inputCharizard.checked){
    alert('seleccionaste charizars');
    inputCharizard.checked= false;
    pokemonSeleccionado =1;
    imagenElemento.src = "FOTOSPRACTICAS/001.png";
    cambiarNombre(pokemonSeleccionado)
    vidaEntrenador = charizard.vida

}else if(inputVenusaur.checked){
    alert('seleccionaste venasaur');
    inputVenusaur.checked=false;
    pokemonSeleccionado =2;
    imagenElemento.src = "FOTOSPRACTICAS/003.png";
    cambiarNombre(pokemonSeleccionado)
    vidaEntrenador = venusaur.vida

}else if(inputBlastoise.checked){
    alert('seleccionaste Blastoise');
    inputBlastoise.checked=false;
    pokemonSeleccionado=3;
    imagenElemento.src = "FOTOSPRACTICAS/002.png";
    cambiarNombre(pokemonSeleccionado)
    vidaEntrenador = blastoise.vida

}else{ alert("selecciona algun pokemon")}
      
    let sectionSeleccionPokemon= $('seleccion_pokemon');
    sectionSeleccionPokemon.style.display ='none'
}


function recargar(){
  location.reload();
}


//<label><span id="nombre_ataque1">ATAQUE1</span></label>
  //      <br>
   //     <label>TIPO: <span id="tipo_ataque1">tipo</span></label>
     //   <br>
       // <label>DAÑO: <span id="daño_ataque1">daño</span></label>
        //<br>
        //<label>COSTO: <span id="costo_ataque1" >costo</span></label>
        //</button>


function cambiarNombre(pokemonSeleccionado) {
      let spanNombrePokemon = document.getElementById("nombre_pokemon")
      let spanNombreEntrenador = document.getElementById("nombre_entrenador")
      let spanSaludPokemon = $('vida_pokemon')
      let spanNombreAtaque1 = $('nombre_ataque1')
      let spanTipoAtaque1 =$('tipo_ataque1')
      let spanDañoAtaque1=$('daño_ataque1')
      let spanCostoAtaque1=$('costo_ataque1')

      let spanNombreAtaque2 = $('nombre_ataque2')
      let spanTipoAtaque2 =$('tipo_ataque2')
      let spanDañoAtaque2=$('daño_ataque2')
      let spanCostoAtaque2=$('costo_ataque2')

      let spanNombreAtaque3 = $('nombre_ataque3')
      let spanTipoAtaque3 =$('tipo_ataque3')
      let spanDañoAtaque3=$('daño_ataque3')
      let spanCostoAtaque3=$('costo_ataque3')

      let spanNombreAtaque4 = $('nombre_ataque4')
      let spanTipoAtaque4 =$('tipo_ataque4')
      let spanDañoAtaque4=$('daño_ataque4')
      let spanCostoAtaque4=$('costo_ataque4')

      let spanNombreAtaque5 = $('nombre_ataque5')
      let spanTipoAtaque5 =$('tipo_ataque5')
      let spanDañoAtaque5=$('daño_ataque5')
      let spanCostoAtaque5=$('costo_ataque5')



      spanNombreEntrenador.innerText = "NOMBRE PROVISIONAL"
      if (pokemonSeleccionado==1){
        spanNombrePokemon.innerText= "Charizard"
        spanNombreAtaque1.innerText = charizard.ataques[0].nombre
        spanTipoAtaque1.innerText = charizard.ataques[0].tipo
        spanDañoAtaque1.innerText = charizard.ataques[0].daño
        spanCostoAtaque1.innerText = charizard.ataques[0].costo

        spanNombreAtaque2.innerText = charizard.ataques[1].nombre
        spanTipoAtaque2.innerText = charizard.ataques[1].tipo
        spanDañoAtaque2.innerText = charizard.ataques[1].daño
        spanCostoAtaque2.innerText = charizard.ataques[1].costo

        spanNombreAtaque3.innerText = charizard.ataques[2].nombre
        spanTipoAtaque3.innerText = charizard.ataques[2].tipo
        spanDañoAtaque3.innerText = charizard.ataques[2].daño
        spanCostoAtaque3.innerText = charizard.ataques[2].costo

        spanNombreAtaque4.innerText = charizard.ataques[3].nombre
        spanTipoAtaque4.innerText = charizard.ataques[3].tipo
        spanDañoAtaque4.innerText = charizard.ataques[3].daño
        spanCostoAtaque4.innerText = charizard.ataques[3].costo

        spanNombreAtaque5.innerText = charizard.ataques[4].nombre
        spanTipoAtaque5.innerText = charizard.ataques[4].tipo
        spanDañoAtaque5.innerText = charizard.ataques[4].daño
        spanCostoAtaque5.innerText = charizard.ataques[4].costo

        spanSaludPokemon.innerText = charizard.vida

      }else if(pokemonSeleccionado==2){
        spanNombrePokemon.innerText= "Venusaur"
        
        spanNombreAtaque1.innerText = venusaur.ataques[0].nombre
        spanTipoAtaque1.innerText = venusaur.ataques[0].tipo
        spanDañoAtaque1.innerText = venusaur.ataques[0].daño
        spanCostoAtaque1.innerText = venusaur.ataques[0].costo

        spanNombreAtaque2.innerText = venusaur.ataques[1].nombre
        spanTipoAtaque2.innerText = venusaur.ataques[1].tipo
        spanDañoAtaque2.innerText = venusaur.ataques[1].daño
        spanCostoAtaque2.innerText = venusaur.ataques[1].costo

        spanNombreAtaque3.innerText = venusaur.ataques[2].nombre
        spanTipoAtaque3.innerText = venusaur.ataques[2].tipo
        spanDañoAtaque3.innerText = venusaur.ataques[2].daño
        spanCostoAtaque3.innerText = venusaur.ataques[2].costo

        spanNombreAtaque4.innerText = venusaur.ataques[3].nombre
        spanTipoAtaque4.innerText = venusaur.ataques[3].tipo
        spanDañoAtaque4.innerText = venusaur.ataques[3].daño
        spanCostoAtaque4.innerText = venusaur.ataques[3].costo

        spanNombreAtaque5.innerText = venusaur.ataques[4].nombre
        spanTipoAtaque5.innerText = venusaur.ataques[4].tipo
        spanDañoAtaque5.innerText = venusaur.ataques[4].daño
        spanCostoAtaque5.innerText = venusaur.ataques[4].costo

        spanSaludPokemon.innerText = venusaur.vida
      }else{
        spanNombrePokemon.innerText= "Blastoise"
        spanNombreAtaque1.innerText = blastoise.ataques[0].nombre
        spanTipoAtaque1.innerText = blastoise.ataques[0].tipo
        spanDañoAtaque1.innerText = blastoise.ataques[0].daño
        spanCostoAtaque1.innerText = blastoise.ataques[0].costo

        spanNombreAtaque2.innerText = blastoise.ataques[1].nombre
        spanTipoAtaque2.innerText = blastoise.ataques[1].tipo
        spanDañoAtaque2.innerText = blastoise.ataques[1].daño
        spanCostoAtaque2.innerText = blastoise.ataques[1].costo

        spanNombreAtaque3.innerText = blastoise.ataques[2].nombre
        spanTipoAtaque3.innerText = blastoise.ataques[2].tipo
        spanDañoAtaque3.innerText = blastoise.ataques[2].daño
        spanCostoAtaque3.innerText = blastoise.ataques[2].costo

        spanNombreAtaque4.innerText = blastoise.ataques[3].nombre
        spanTipoAtaque4.innerText = blastoise.ataques[3].tipo
        spanDañoAtaque4.innerText = blastoise.ataques[3].daño
        spanCostoAtaque4.innerText = blastoise.ataques[3].costo

        spanNombreAtaque5.innerText = blastoise.ataques[4].nombre
        spanTipoAtaque5.innerText = blastoise.ataques[4].tipo
        spanDañoAtaque5.innerText = blastoise.ataques[4].daño
        spanCostoAtaque5.innerText = blastoise.ataques[4].costo

        spanSaludPokemon.innerText = blastoise.vida
       }
    }

window.addEventListener('load',iniciarJuego)