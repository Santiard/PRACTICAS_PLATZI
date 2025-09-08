const $ = selector => document.getElementById(selector)



class Tipo{

    constructor(logo, nombre, efectivo =[], noEfectivo =[], debil=[],inmune=[]){
        this.logo=logo
        this.nombre=nombre
        this.efectivo=efectivo
        this.noEfectivo=noEfectivo
        this.debil=debil
        this.inmune=inmune
    }


}

class Ataque {

    constructor(nombre, tipo, daño, costo){
        this.nombre=nombre
        this.tipo=tipo
        this.daño=daño
        this.costo=costo
    }
}

class Pokemon {

    constructor(id, nombre,tipos=[],vida,ataques =[],foto,rareza){
        this.id=id
        this.nombre=nombre
        this.tipos=tipos
        this.vida=vida
        this.ataques=ataques
        this.foto=foto
        this.rareza=rareza

    }

}


//DECLARACION DE LOS TIPOS:

let acero = new Tipo(
  "FOTOSPRACTICAS/tipoacero.png",
  "acero",
  ["hielo", "roca", "hada"],
  ["acero", "agua", "electrico", "fuego"],
  ["tierra", "fuego", "lucha"],
  ["veneno"]
);

let volador = new Tipo(
  "FOTOSPRACTICAS/tipovolador.png",
  "volador",
  ["planta", "lucha", "bicho"],
  ["acero", "electrico", "roca"],
  ["hielo", "roca", "electrico"],
  ["tierra"]
);

let agua = new Tipo(
  "FOTOSPRACTICAS/tipoagua.png",
  "agua",
  ["tierra", "roca", "fuego"],
  ["agua", "planta", "dragon"],
  ["planta", "electrico"]
);

let hielo = new Tipo(
  "FOTOSPRACTICAS/tipohielo.png",
  "hielo",
  ["volador", "planta", "tierra", "dragon"],
  ["acero", "agua", "hielo", "fuego"],
  ["acero", "roca", "lucha", "fuego"]
);

let planta = new Tipo(
  "FOTOSPRACTICAS/tipoplanta.png",
  "planta",
  ["tierra", "roca", "agua"],
  ["acero", "volador", "planta", "bicho", "dragon", "fuego", "veneno"],
  ["volador", "hielo", "bicho", "fuego", "veneno"]
);

let bicho = new Tipo(
  "FOTOSPRACTICAS/tipobicho.jpg",
  "bicho",
  ["planta", "psiquico", "siniestro"],
  ["acero", "volador", "lucha", "fantasma", "fuego", "hada"],
  ["volador", "roca", "fuego"]
);

let electrico = new Tipo(
  "FOTOSPRACTICAS/tipoelectrico.png",
  "electrico",
  ["volador", "agua"],
  ["electrico", "planta", "dragon"],
  ["tierra"]
);

let normal = new Tipo(
  "FOTOSPRACTICAS/tiponormal.png",
  "normal",
  [],
  ["roca", "acero"],
  ["lucha"],
  ["fantasma"]
);

let roca = new Tipo(
  "FOTOSPRACTICAS/tiporoca.png",
  "roca",
  ["volador", "bicho", "hielo", "fuego"],
  ["acero", "lucha", "tierra"],
  ["acero", "agua", "planta", "lucha", "tierra"]
);

let tierra = new Tipo(
  "FOTOSPRACTICAS/tipotierra.jpg",
  "tierra",
  ["acero", "electrico", "roca", "fuego", "veneno"],
  ["bicho", "planta"],
  ["agua", "hielo", "planta"]
);

let fuego = new Tipo(
  "FOTOSPRACTICAS/tipofuego.png",
  "fuego",
  ["acero", "hielo", "bicho", "planta"],
  ["roca", "agua", "fuego", "dragon"],
  ["agua", "tierra", "roca"]
);

let lucha = new Tipo(
  "FOTOSPRACTICAS/tipolucha.jpg",
  "lucha",
  ["acero", "hielo", "roca", "normal", "siniestro"],
  ["volador", "psiquico", "bicho", "hada", "veneno"],
  ["volador", "psiquico", "hada"]
);

let hada = new Tipo(
  "FOTOSPRACTICAS/tipohada.png",
  "hada",
  ["lucha", "dragon", "siniestro"],
  ["acero", "fuego", "veneno"],
  ["acero", "veneno"]
);

let psiquico = new Tipo(
  "FOTOSPRACTICAS/tipopsiquico.png",
  "psíquico",
  ["lucha", "veneno"],
  ["acero", "psiquico"],
  ["bicho", "fantasma", "siniestro"]
);

let veneno = new Tipo(
  "FOTOSPRACTICAS/tipoveneno.png",
  "veneno",
  ["planta", "hada"],
  ["roca", "tierra", "fantasma", "veneno"],
  ["tierra", "psiquico"]
);

let dragon = new Tipo(
  "FOTOSPRACTICAS/tipodragon.png",
  "dragón",
  ["dragón"],
  ["acero"],
  ["hielo", "hada", "dragon"]
);

let fantasma = new Tipo(
  "FOTOSPRACTICAS/tipofantasma.png",
  "fantasma",
  ["psiquico", "fantasma"],
  ["siniestro"],
  ["fantasma", "siniestro"],
  ["normal", "lucha"]
);

let siniestro = new Tipo(
  "FOTOSPRACTICAS/tiposiniestro.png",
  "siniestro",
  ["psiquico", "fantasma"],
  ["lucha", "hada", "siniestro"],
  ["bicho", "lucha", "hada"]
);

const tipos =[acero,volador, agua, hielo, planta,bicho,electrico,normal, roca,tierra, fuego, lucha, hada, psiquico, veneno,dragon, fantasma, siniestro]


let pasarTurno = new Ataque("Pasar Turno","N/A", -15, 0)

let ataqueFuego1 = new Ataque("Lanzallamas","Fuego",30 ,2)
let ataqueFuego2 = new Ataque("Anillo Igneo","Fuego",90 ,4)
let ataqueFuego3 = new Ataque("Garra Dragón","Dragón",15 ,1)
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
let ataqueCaca = new Ataque("Cacota con Diarrea","Agua",80 ,3)
let ataquesBlastoise = [ataqueAgua1, ataqueAgua2, ataqueAgua3, ataqueAgua4, pasarTurno];


let ataqueAgua5 = new Ataque("Hidrobomba","Agua",80,4);
let ataqueAgua6 = new Ataque("Esfera Aural","Lucha",60,2);
let ataqueAgua7 = new Ataque("Corte Vacío","Dragón",50,3);
let ataqueAgua8 = new Ataque("Distorsión Espacial","Psíquico",30,1);
let ataquesPalkia = [ataqueAgua5,ataqueAgua6,ataqueAgua7,ataqueAgua8,pasarTurno];

let ataqueFantasma1 = new Ataque("Garra Umbría","Fantasma",40,2);
let ataqueFantasma2 = new Ataque("Sombra Vil","Fantasma",70,3);
let ataqueFantasma3 = new Ataque("Pulso Dragón","Dragón",60,3);
let ataqueFantasma4 = new Ataque("Mundo Distorsión","Oscuro",95,5);
let ataquesGiratina = [ataqueFantasma1,ataqueFantasma2,ataqueFantasma3,ataqueFantasma4,pasarTurno];

let ataqueAcero1 = new Ataque("Foco Resplandor","Acero",60,2);
let ataqueAcero2 = new Ataque("Metaláser","Acero",85,4);
let ataqueAcero3 = new Ataque("Corte del Tiempo","Dragón",50,2);
let ataqueAcero4 = new Ataque("Rugido de Tiempo","Dragón",100,5);
let ataquesDialga = [ataqueAcero1,ataqueAcero2,ataqueAcero3,ataqueAcero4,pasarTurno];

let ataqueDragon1 = new Ataque("Pulso Dragón","Dragón",70,3);
let ataqueDragon2 = new Ataque("Ascenso Draco","Volador",90,4);
let ataqueDragon3 = new Ataque("Hiperrayo","Normal",80,4);
let ataqueDragon4 = new Ataque("Velocidad Extrema","Normal",30,1);
let ataquesRayquaza = [ataqueDragon1,ataqueDragon2,ataqueDragon3,ataqueDragon4,pasarTurno];

let ataqueAgua9 = new Ataque("Pulso Primigenio","Agua",95,4);
let ataqueAgua10 = new Ataque("Hidrocañón","Agua",85,3);
let ataqueAgua11 = new Ataque("Rayo Hielo","Hielo",60,2);
let ataqueAgua12 = new Ataque("Salmuera","Agua",40,1);
let ataquesKyogre = [ataqueAgua9,ataqueAgua10,ataqueAgua11,ataqueAgua12,pasarTurno];

let ataqueTierra1 = new Ataque("Filo del Abismo","Tierra",95,4);
let ataqueTierra2 = new Ataque("Terremoto","Tierra",80,3);
let ataqueTierra3 = new Ataque("Puño Fuego","Fuego",50,2);
let ataqueTierra4 = new Ataque("Llamarada","Fuego",70,3);
let ataquesGroudon = [ataqueTierra1,ataqueTierra2,ataqueTierra3,ataqueTierra4,pasarTurno];

let ataques =[ataqueCaca,ataqueAgua1, ataqueAgua2, ataqueAgua3, ataqueAgua4, pasarTurno,ataquePlanta1,ataquePlanta2,ataquePlanta3,ataquePlanta4,ataqueFuego1,ataqueFuego2,ataqueFuego3,ataqueFuego4, ataqueAgua5,ataqueAgua6,ataqueAgua7,ataqueAgua8,ataqueFantasma1,ataqueFantasma2,ataqueFantasma3,ataqueFantasma4,ataqueAcero1,ataqueAcero2,ataqueAcero3,ataqueAcero4,ataqueDragon1,ataqueDragon2,ataqueDragon3,ataqueDragon4,ataqueAgua9,ataqueAgua10,ataqueAgua11,ataqueAgua12,ataqueTierra1,ataqueTierra2,ataqueTierra3,ataqueTierra4]

let charizard = new Pokemon(
  1, 
  "CHARIZARD",
  ["Fuego", "Volador"], 
  140, 
  ataquesCharizard,
  "FOTOSPRACTICAS/001.png",
  "comun"
);

let venusaur = new Pokemon(
  2, 
  "VENUSAUR", 
  ["Planta", "Veneno"], 
  165, 
  ataquesVenusaur,
  "FOTOSPRACTICAS/003.png",
  "comun"
);

let blastoise = new Pokemon(
  3, 
  "BLASTOISE", 
  ["Agua"], 
  150, 
  ataquesBlastoise,
  "FOTOSPRACTICAS/002.png",
  "comun"
);
let palkia = new Pokemon(
  4, 
  "PALKIA",
  ["Agua", "Dragon"], 
  140, 
  ataquesPalkia,
  "FOTOSPRACTICAS/009.png",
  "legendario"
);
let giratina = new Pokemon(
  5, 
  "GIRATINA",
  ["Fantasma", "Dragon"], 
  140, 
  ataquesGiratina,
  "FOTOSPRACTICAS/011.png",
  "legendario"
);
let dialga = new Pokemon(
  6, 
  "DIALGA",
  ["Acero", "Dragon"], 
  140, 
  ataquesDialga,
  "FOTOSPRACTICAS/010.png",
  "legendario"
);
let rayquaza  = new Pokemon(
  7, 
  "RAYQUAZA",
  ["Dragon", "Volador"], 
  140, 
  ataquesRayquaza,
  "FOTOSPRACTICAS/008.png",
  "legendario"
);
let kyogre  = new Pokemon(
  8, 
  "KYOGRE",
  ["Agua"], 
  140, 
  ataquesKyogre,
  "FOTOSPRACTICAS/007.png",
  "legendario"
);
let groudon  = new Pokemon(
  9, 
  "GROUDON",
  ["Tierra"], 
  140, 
  ataquesGroudon,
  "FOTOSPRACTICAS/006.png",
  "legendario"
);

let pokemones = [charizard,venusaur,blastoise,palkia,giratina,dialga,rayquaza,kyogre,groudon];


function createAtaque(nombre, tipo, daño, costo){

    let ataque = new Ataque (nombre,tipo,daño,costo);

    return ataque;

}

function addAtaque(ataques=[],ataque){

    const existe = ataques.some(a => a.nombre === ataque.nombre);

    if (existe) {
        alert('Este Pokémon ya tiene este ataque');
    } else {
        ataques.push(ataque);
    }
}

function removeAtaque (ataques=[],ataqueremover){

    const existe = ataques.some(a=>a.nombre ===ataqueremover);

    if (!existe){
        alert('El ataque no lo tiene tu pokemon')
        return ataques;
    }else{
        return ataques.filter(a => a.nombre !==ataqueremover);
    }
}

function eliminarAtaqueDesdeInput(){

    const nombreAtaque = $('nuevoAtaque').value.trim();
    if (nombreAtaque){
      checkAtaque(nombreAtaque); 
      $("nuevoAtaque").value = "";
      
    }else{
      alert("Debes escribir el nombre de un ataque para eliminarlo.");
    }
}

//para chekear q ningun poke lo tenga y se puede eliminar
function checkAtaque(ataqueEliminar) {

  const confirmado = confirm(`¿Seguro que quieres eliminar el ataque ${ataqueEliminar}`)

  if(confirmado){
  const enUso = pokemones.some(pokemon =>
    pokemon.ataques.some(ataque => ataque.nombre === ataqueEliminar)
  );

  if (enUso) {
    alert("No se puede eliminar el ataque porque un Pokémon lo tiene asignado");
  } else {
    eliminarAtaque(ataqueEliminar);
  }}else{alert('Accion cancelada')}
}

function eliminarAtaque(ataqueEliminar){

  const index = ataques.findIndex(a => a.nombre === ataqueEliminar);

  if (index !== -1){
    ataques.splice(index,1);
    renderListaAtaquesGestion(ataques);
    alert(` El ataque " ${ataqueEliminar} "fue eliminado `);


  }

}

function listAtaquesTexto(ataques = []) {
    if (ataques.length === 0) {
        return "Este Pokémon no tiene ataques.";
    }

    return ataques
        .map((a, i) => `${i + 1}. ${a.nombre} Tipo: ${a.Tipo} (Daño: ${a.daño}) Costo: ${a.costoS}`)
        .join("\n");
}

function validarFormularioPokemon() {
  const nombre = document.getElementById("nombre-pokemon").value.trim();
  const tipos = document.getElementById("tipos").selectedOptions;
  const ataques = document.getElementById("ataques").selectedOptions;
  const vida = document.getElementById("vida-pokemon").value.trim();
  const imagen = document.getElementById("inputImagen").files;

  let mensajesError = [];

  if (!nombre) {
    mensajesError.push("El nombre del Pokémon es obligatorio.");
  }
  if (tipos.length === 0) {
    mensajesError.push("Debes seleccionar al menos un tipo.");
  }
  if (ataques.length === 0) {
    mensajesError.push("Debes seleccionar al menos un ataque.");
  }
  if (!vida || isNaN(vida) || Number(vida) <= 0) {
    mensajesError.push("La vida debe ser un número mayor que 0.");
  }
  if (imagen.length === 0) {
    mensajesError.push("Debes subir una imagen del Pokémon.");
  }

  if (mensajesError.length > 0) {
    alert(mensajesError.join("\n"));
    return false;
  }

  return true;
}

function limpiarFormularioPokemon() {
  document.getElementById("nombre-pokemon").value = "";
  document.getElementById("tipos").selectedIndex = -1; 
  document.getElementById("ataques").selectedIndex = -1;
  document.getElementById("vida-pokemon").value = "";
  document.getElementById("inputImagen").value = ""; 
  document.getElementById('rareza-pokemon').value="";
}

function AddPokemon(){

  const nombre = document.getElementById("nombre-pokemon").value.trim();
  const tiposSelect  = document.getElementById("tipos").selectedOptions;
  const ataquesSelect   = document.getElementById("ataques").selectedOptions;
  const vida = document.getElementById("vida-pokemon").value.trim();
  const archivoImagen = document.getElementById("inputImagen").files[0];
  let fotoUrl = archivoImagen ? URL.createObjectURL(archivoImagen) : "";
  const rareza =document.getElementById('rareza-pokemon').value.trim();

  let id=pokemones.length+1;
  if (!validarFormularioPokemon()) {
    return; 
  }

  const tipos = Array.from(tiposSelect).map(opt => opt.value);
  const ataques = Array.from(ataquesSelect).map(opt => opt.value);

  const nuevoPokemon = createPokemon(id, nombre, tipos, vida, ataques, fotoUrl, rareza);

  pokemones.push(nuevoPokemon);
  console.log(pokemones)
  alert(`${nombre} fue agregado exitosamente.`)
  limpiarFormularioPokemon();
  let seccionAgregarPokemon = document.getElementById('secion-agregar-pokemon');
  seccionAgregarPokemon.style.display= 'none';

  let listaAtaques = document.getElementById('section_ataques');
  listaAtaques.style.display= 'none';
  

  let sectionDetalles = document.getElementById('section_detalles_pokemon');
  sectionDetalles.style.display= 'none';

  let seccionBusqueda = document.getElementById('section-buscar-pokemon');
  seccionBusqueda.style.display= 'none';

  let listaPokemones = document.getElementById('section_lista_pokemones');
  listaPokemones.style.display= 'flex';
  
  let sectionBuscarPokemon = document.getElementById('section-buscar-pokemon');
  sectionBuscarPokemon.style.display= 'flex';

  renderListaPokemones(pokemones);

}

function createPokemon (id, nombre,tipos=[],vida,ataques =[],foto,rareza){

      return new Pokemon(id, nombre, tipos, vida, ataques, foto, rareza);
}

function eliminarPokemon(texto){
  
  const index = pokemones.findIndex(pokemon =>
    pokemon.nombre.toLowerCase()===texto.toLowerCase()
  );

  if(index !== -1){

    const eliminado = pokemones.splice(index,1)[0];
    alert(` ${eliminado.nombre} fue eliminado exitosamente.`)

    iniciarJuego();
  }
}


function checkPokemon(texto){
  const confirmado = confirm(`¿Seguro que quieres eliminar a ${texto}`)

  if(confirmado){

    const existe = pokemones.some(pokemon =>
      pokemon.nombre.toLowerCase() === texto.toLowerCase()
    );

    if(existe){
      eliminarPokemon(texto)
    }else {
      alert('No puedes borrar un pokemon que no existe')
    }
  }else{alert('Accion cancelada')}
}

function eliminarPokemonDesdeInput(){

  const texto = document.getElementById("nombre-borrar-pokemon").value.trim();

  if (texto){
    checkPokemon(texto);
    document.getElementById("nombre-borrar-pokemon").value = "";
  }else{
    alert("Debes escribir el nombre de un pokemon para borrarlo");
  }

}

function mostrarPokemon(pokemon) {
  const detalle = document.getElementById("detallePokemon");

  const ataquesTexto = pokemon.ataques.map(a => 
    `${a.nombre} (Tipo: ${a.tipo}, Daño: ${a.daño}, Costo: ${a.costoS})`
  ).join("<br>");

  detalle.innerHTML = `
    <img  class="btn-cerrar" src="FOTOSPRACTICAS/close.png" alt="close button"  onclick="closeDetalles()" width="400">
    <h3 class="titulo-pokemon">${pokemon.nombre}</h3>
    <p class="tipos"><strong>Tipos:</strong> ${pokemon.tipos.join(", ")}</p>
    <img class="imagen-pokemon" src="${pokemon.foto}" alt="${pokemon.nombre}" width="150">
    <p class="vida" ><strong>Vida: </strong> ${pokemon.vida}</p>
    <p class="ataques"><strong>Ataques: </strong> ${ataquesTexto}</p>
  `;
}

function closeDetalles(){

  let sectionDetalles = document.getElementById('section_detalles_pokemon');
  sectionDetalles.style.display= 'none';
}

function renderListaTipos(tipos){
  
  const lista = $('tipos');
  lista.innerHTML="";

  tipos.forEach((tipo) => {

    const opcion = document.createElement("option");
    opcion.value = tipo.nombre;
    opcion.textContent = tipo.nombre;

    opcion.innerHTML = `<img src="${tipo.logo}" 
                              alt="${tipo.nombre}" 
                              style="width:20px; height:20px; vertical-align:middle; margin-right:5px;">
                        ${tipo.nombre}`;

    lista.appendChild(opcion);
    
  })

}

function filtrarAtaque(event){

  const texto = event.target.value.toLowerCase(); 
  const resultado = pokemones.filter(p => 
    p.nombre.toLowerCase().includes(texto)
  );
  renderListaAtaquesGestion(resultado); 

}

function renderListaAtaques(ataques=[]){

  const lista = $("ataques");
  lista.innerHTML="";

  ataques.forEach((ataque => {



    const item = document.createElement("option");
    item.dataset.value= ataque.nombre;
    item.textContent= ataque.nombre;

    tipos.forEach((tipo => {

      if (tipo.nombre==ataque.tipo.toLowerCase()){

        item.innerHTML = `<img src="${tipo.logo}" 
                              alt="${tipo.nombre}" 
                              style="width:20px; height:20px; vertical-align:middle; margin-right:5px;">
                        ${ataque.nombre}`;

      }


    }))

    lista.appendChild(item);



  }))

}

function renderListaAtaquesGestion(ataques){

  const lista = $("listaAtaques");
  lista.innerHTML="";

  ataques.forEach((ataque) => {

    const item = document.createElement("li");

    const opcion = document.createElement("p");
    opcion.textContent= ataque.nombre;


    item.appendChild(opcion);

    item.addEventListener("click", () => {
      setearAtaque(ataque);
    });

    lista.appendChild(item);

  });

}

function setearAtaque(ataque){
  let espacioNombre = $('nuevoAtaque');
  espacioNombre.value=ataque.nombre;
}

function renderListaPokemones(listaPokemones) {
  const lista = document.getElementById("listaPokemones");
  lista.innerHTML = ""; 

  listaPokemones.forEach((pokemon) => {
    const item = document.createElement("li");

    // Nombre
    const nombre = document.createElement("p");
    nombre.textContent = pokemon.nombre;

    // Imagen
    const imagen = document.createElement("img");
    imagen.src = pokemon.foto;
    imagen.alt = pokemon.nombre;

    // Tipos
    const tipos = document.createElement("p");
    tipos.textContent = "Tipos: " + pokemon.tipos.join(", ");

    // Agregar al item
    item.appendChild(nombre);
    item.appendChild(imagen);
    item.appendChild(tipos);

    // Acción al hacer click
    item.addEventListener("click", () => {
      mostrarPokemon(pokemon);
      let sectionDetalles = document.getElementById('section_detalles_pokemon');
      sectionDetalles.style.display= 'block';
    });

    lista.appendChild(item);
  });
}

function configurarBuscadorAtaques() {
  const buscador = document.getElementById("buscador-ataque");
  buscador.addEventListener("input", () => {
    const texto = buscador.value.toLowerCase();

    const ataquesFiltrados = ataques.filter(p =>
      p.nombre.toLowerCase().includes(texto)
    );

    renderListaAtaquesGestion(ataquesFiltrados);
  });
}

function configurarBuscador() {
  const buscador = document.getElementById("buscador");
  buscador.addEventListener("input", () => {
    const texto = buscador.value.toLowerCase();

    const pokemonesFiltrados = pokemones.filter(p =>
      p.nombre.toLowerCase().includes(texto)
    );

    renderListaPokemones(pokemonesFiltrados);
  });
}

function filtrarPokemones(event) {
  const texto = event.target.value.toLowerCase(); 
  const resultado = pokemones.filter(p => 
    p.nombre.toLowerCase().includes(texto)
  );
  renderLista(resultado); 
}



function iniciarJuego(){
  renderListaPokemones(pokemones);
  renderListaTipos(tipos);
  renderListaAtaques(ataques);
  renderListaAtaquesGestion(ataques);
  
}

function gestionarPokemones(){

  let sectionBuscarPokemon = document.getElementById('section-buscar-pokemon');
  sectionBuscarPokemon.style.display= 'none';

  let listaPokemones = document.getElementById('section_lista_pokemones');
  listaPokemones.style.display= 'none';

  let listaAtaques = document.getElementById('section_ataques');
  listaAtaques.style.display= 'none';

  let sectionDetalles = document.getElementById('section_detalles_pokemon');
  sectionDetalles.style.display= 'none';

  let seccionAgregarPokemon = document.getElementById('secion-agregar-pokemon');
  seccionAgregarPokemon.style.display= 'flex';

  let seccionEliminarPokemon = document.getElementById('seccion-eliminar-pokemon');
  seccionEliminarPokemon.style.display= 'flex';

}

function gestionarAtaques(){
  let sectionBuscarPokemon = document.getElementById('section-buscar-pokemon');
  sectionBuscarPokemon.style.display= 'none';

  let listaPokemones = document.getElementById('section_lista_pokemones');
  listaPokemones.style.display= 'none';

  let listaAtaques = document.getElementById('section_ataques');
  listaAtaques.style.display= 'none';

  let sectionDetalles = document.getElementById('section_detalles_pokemon');
  sectionDetalles.style.display= 'none';

  let seccionAtaques = document.getElementById('section_ataques');
  seccionAtaques.style.display= 'block';
}

function back(){
  let sectionBuscarPokemon = document.getElementById('section-buscar-pokemon');
  sectionBuscarPokemon.style.display= 'flex';

  let listaPokemones = document.getElementById('section_lista_pokemones');
  listaPokemones.style.display= 'flex';

  let listaAtaques = document.getElementById('section_ataques');
  listaAtaques.style.display= 'none';

  let sectionDetalles = document.getElementById('section_detalles_pokemon');
  sectionDetalles.style.display= 'none';

  let seccionAgregarPokemon = document.getElementById('secion-agregar-pokemon');
  seccionAgregarPokemon.style.display= 'none';

  let seccionEliminarPokemon = document.getElementById('seccion-eliminar-pokemon');
  seccionEliminarPokemon.style.display= 'none';
  
}


window.onload = () => {
  renderListaPokemones(pokemones);
  renderListaTipos(tipos);
  renderListaAtaques(ataques);
  renderListaAtaquesGestion(ataques);
  configurarBuscador();
  configurarBuscadorAtaques()
  

  let sectionEliminarPokemon = document.getElementById('seccion-eliminar-pokemon');
  sectionEliminarPokemon.style.display= 'none';


  let sectionAgregarPokemon = document.getElementById('secion-agregar-pokemon');
  sectionAgregarPokemon.style.display= 'none';

  let sectionBuscarPokemon = document.getElementById('section-buscar-pokemon');
  sectionBuscarPokemon.style.display= 'flex';

  let listaPokemones = document.getElementById('section_lista_pokemones');
  listaPokemones.style.display= 'flex';

  let listaAtaques = document.getElementById('section_ataques');
  listaAtaques.style.display= 'none';

  let sectionDetalles = document.getElementById('section_detalles_pokemon');
  sectionDetalles.style.display= 'none';

  let seccionAtaques = document.getElementById('section_ataques');
  seccionAtaques.style.display= 'none';
};



window.addEventListener('load',iniciarJuego)