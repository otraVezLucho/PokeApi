
const pokemonList = [];


const containerList = document.getElementById("containerListPokemon");
//Se crea div para mostrar la lista
const createContainerList = document.createElement("div")
createContainerList.className = "containerList";
createContainerList.id = "showList";

//Estoy creando esta funcion
async function searchPokemon() {
    let inputText = document.getElementById("inputText").value;
    console.log(inputText);
    
    inputText.value = "";
    const response = await fetch("https://pokeapi.co/api/v2/pokemon");
    const data = await response.json();
    
}

async function getPokemonList() {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon");
    const data = await response.json();


    console.log(data.results);

    for (let i = 0; i < data.results.length; i++) {
        pokemonList.push(data.results[i].name)
        console.log(data.results[i].name);
        }

    console.log(data.results[4].name);
    console.log("Pokemon List: \n", pokemonList);
    localStorage.setItem("PokemonList", pokemonList)

    for(let i = 0; i < pokemonList.length;i++){
        const createP = document.createElement("p");
        createP.innerHTML = pokemonList[i];
        createContainerList.appendChild(createP); 
    }
    
    containerList.appendChild(createContainerList);
    
}



