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

const campo_nombre = document.querySelector("input");


function BuscarPokemon(){

    console.log(campo_nombre.value);

    fetch("https://pokeapi.co/api/v2/pokemon/"+ campo_nombre.value +"").then( (recurso) => recurso.json() ).then(pokemon =>{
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
            tipo_pokemon.innerHTML = "<div style='float:left;'>Tipo: </div><div class='tipo tipo_"+pokemon.types[0].type.name+"'>" + pokemon.types[0].type.name + "</div><div style='float:left;'> y </div><div class='tipo tipo_"+pokemon.types[1].type.name+"'>" + pokemon.types[1].type.name + "</div>";
        }else{
            tipo_pokemon.innerHTML = "<div style='float:left;'>Tipo: </div><div class='tipo tipo_"+ pokemon.types[0].type.name +"'>" + pokemon.types[0].type.name + "</div>";
        }

        var sonido_pokemon = document.querySelector("audio");
        sonido_pokemon.src = pokemon.cries.legacy;
        });
}