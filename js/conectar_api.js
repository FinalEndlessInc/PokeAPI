//CONECTAR A API

/*ObtenerInfo();

async function ObtenerInfo(){
    const recurso = await fetch("https://pokeapi.co/api/v2/pokemon/ditto");
    const pokemon = await recurso.json();

    console.log(pokemon);
}*/


/*
fetch("https://pokeapi.co/api/v2/pokemon/ditto").then( (recurso) => {
    recurso.json().then( (pokemon) => {
        console.log(pokemon);
    });
});
*/

fetch("https://pokeapi.co/api/v2/pokemon/515").then( (recurso) => recurso.json() ).then(pokemon =>{
    console.log(pokemon);

    var numero_pokemon = document.querySelector("#numero_pokemon");
    numero_pokemon.innerHTML = "Número: " + pokemon.id;

    var nombre_pokemon = document.querySelector("#nombre_pokemon");
    nombre_pokemon.innerHTML = pokemon.name;

    var altura_pokemon = document.querySelector("#altura_pokemon");
    altura_pokemon.innerHTML = "Altura: " + (pokemon.height / 10) + " m";

    var peso_pokemon = document.querySelector("#peso_pokemon");
    peso_pokemon.innerHTML = "Peso: " + (pokemon.weight / 10) + " kg";

    var imagen_pokemon = document.querySelector("img");
    imagen_pokemon.src = pokemon.sprites.front_default;

    var tipo_pokemon = document.querySelector("#tipo_pokemon");
    if(pokemon.types.length == 2){
        tipo_pokemon.innerHTML = "Tipo: <div class='tipo'></div>" + pokemon.types[0].type.name + " y " + pokemon.types[1].type.name;
    }else{
        tipo_pokemon.innerHTML = "Tipo: " + pokemon.types[0].type.name;
    }

    var sonido_pokemon = document.querySelector("audio");
    sonido_pokemon.src = pokemon.cries.legacy;
});