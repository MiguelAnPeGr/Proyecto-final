const contenedor = document.getElementById("pokemon");
const botonBuscar = document.getElementById("buscarBtn");
const input = document.getElementById("inputPokemon");


botonBuscar.addEventListener("click", () => {

    let pokemon = input.value.toLowerCase();

    if(pokemon != ""){

        buscarPokemon(pokemon);

    }

});


input.addEventListener("keypress", (e) => {

    if(e.key === "Enter"){

        buscarPokemon(input.value.toLowerCase());

    }

});


async function buscarPokemon(nombre){

    contenedor.innerHTML = `
    
        <h2 style="color:white;">
            Cargando...
        </h2>
    
    `;

    try{


        const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);

        const datos = await respuesta.json();


        let nombrePokemon = datos.name;

        let pesoPokemon = datos.weight;

        let alturaPokemon = datos.height;

        let imagenPokemon = datos.sprites.other["official-artwork"].front_default;


        let tipos = "";

        for(let i = 0; i < datos.types.length; i++){

            tipos += datos.types[i].type.name + " ";

        }

        const especie = await fetch(datos.species.url);

        const especieDatos = await especie.json();

        const evolucion = await fetch(especieDatos.evolution_chain.url);

        const evolucionDatos = await evolucion.json();

        let evoluciones = [];

        evoluciones.push(
            evolucionDatos.chain.species.name
        );

        if(evolucionDatos.chain.evolves_to.length > 0){

            evoluciones.push(
                evolucionDatos.chain.evolves_to[0].species.name
            );

        }

        if(
            evolucionDatos.chain.evolves_to.length > 0 &&
            evolucionDatos.chain.evolves_to[0].evolves_to.length > 0
        ){

            evoluciones.push(
                evolucionDatos.chain.evolves_to[0].evolves_to[0].species.name
            );

        }


        let botonesEvolucion = "";

        for(let i = 0; i < evoluciones.length; i++){

            botonesEvolucion += `
            
                <button
                    class="evolucionBtn"
                    onclick="buscarPokemon('${evoluciones[i]}')"
                >
                    ${evoluciones[i]}
                </button>

            `;

        }


        contenedor.innerHTML = `

            <div class="cardPokemon">

                <div class="imagenPokemon">

                    <img src="${imagenPokemon}">

                </div>

                <div class="infoPokemon">

                    <h2 class="nombrePokemon">
                        ${nombrePokemon.toUpperCase()}
                    </h2>

                    <details open>

                        <summary>Información</summary>

                        <p><b>Nombre:</b> ${nombrePokemon}</p>

                        <p><b>Peso:</b> ${pesoPokemon}</p>

                        <p><b>Altura:</b> ${alturaPokemon}</p>

                    </details>

                    <details>

                        <summary>Tipos</summary>

                        <p>${tipos}</p>

                    </details>

                    <details>

                        <summary>Evoluciones</summary>

                        <div class="evoluciones">

                            ${botonesEvolucion}

                        </div>

                    </details>

                </div>

            </div>

        `;

    }catch(error){

        contenedor.innerHTML = `
        
            <h2 style="color:white;">
                Pokemon no encontrado
            </h2>
        
        `;

        console.log(error);

    }

}