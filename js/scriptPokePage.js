
let pokemonList = [];

const containerSearchPokemon = document.getElementById("containerTxtButton")
const containerList = document.getElementById("containerListPokemon");
const favtoriteSection = document.getElementById("favoritesSection");

//Se crea div para mostrar la lista
const createContainerList = document.createElement("div");
createContainerList.className = "containerList";
createContainerList.id = "showList";

//Se crea container para mostrar el pokemon de la busqueda
const createContainerSearch = document.createElement("div");
createContainerSearch.className = "containerSearch";
createContainerSearch.id = "containerSearchId";

//Container donde se van agregando los favoritos
const containerFavorites = document.createElement("div");
containerFavorites.classList.add("favoritesActive");
//Titulo de la seccion
const titleContainerFavorites = document.createElement("h3");
titleContainerFavorites.innerText = "Favorites";
titleContainerFavorites.classList.add("favoritesTitle");
titleContainerFavorites.style.width = "80%";
titleContainerFavorites.style.borderRadius = "10px";
titleContainerFavorites.style.color = "yellow";
titleContainerFavorites.style.fontSize = "30px"
titleContainerFavorites.style.textAlign = "center";
titleContainerFavorites.style.backgroundColor = "rgba(255, 255, 255, 0.281)"

//Container donde se van mostrar los pokemon seleccionados de la lista

const containerShowMore = document.createElement("div");
containerShowMore.classList.add("containerShowMore");


//Se crea el boton de borrar todo
const clearAllButton = document.getElementById("clearButton");
let counter = 0;

async function searchPokemon() {
    let inputText = document.getElementById("inputText");

    console.log(inputText);

    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${inputText.value.toLowerCase().trim()}`);

    inputText.value = "";


    //Este if no se va a leer si lo coloco despues de la declaracion de data
    if (response.status === 404) {
        alert("Looks like the pokemon name is wrong! Try again");
        return;
    }
    counter++;
    console.log("contador", counter);

    //si el pokemon es encontrado se convierte la data en un JSON
    const data = await response.json();
    console.log("esta es la data: ", data);
    console.log("Name saved:", data.name);
    //Validar si trajo la imagen
    console.log(data.sprites.front_default);

    //Se crea otro container dentro del container de createContainerSearch para poder darle un orden diferente a los resultados de busqueda. 
    //Se crea por dentro porque necesito que se cree un container para cada pokemon
    const containerPokemonCard = document.createElement("div");
    containerPokemonCard.id = "pokemonCard" + counter;
    containerPokemonCard.classList.add("pokemonCard");

    //Boton favoritos
    const buttonFavorites = document.createElement("button");
    buttonFavorites.type = "button";
    buttonFavorites.id = "addToFavorites";
    buttonFavorites.innerText = "⭐";



    //Boton borrar

    const buttonDelete = document.createElement("button");
    buttonDelete.type = "button";
    buttonDelete.id = "deletePokemon";
    buttonDelete.innerHTML = "❌";

    const containerButtonsCard = document.createElement("div");
    containerButtonsCard.id = "buttonsCard";



    //Si todo sale bien se crea una etiqueta p y se agrega al container containerPokemonCard
    const createP = document.createElement("p");
    createP.innerText = data.name;
    createP.style.marginBottom = "5px"



    //Se agrega tambien la imagen
    const createImg = document.createElement("img");
    createImg.id = "pokemonImg";
    createImg.src = data.sprites.front_default;

    //Se agrega el contenido al container tarjeta del pokemon
    containerPokemonCard.appendChild(createP);
    containerPokemonCard.appendChild(createImg);

    //Agrego los botones al container containerButtonsCard
    containerButtonsCard.appendChild(buttonFavorites);
    containerButtonsCard.appendChild(buttonDelete);

    //Se agrega el container de botones al tarjeta del pokemon  
    containerPokemonCard.appendChild(containerButtonsCard)

    //Se agrega la tarjeta del pokemon al container containerPokemonCard
    createContainerSearch.appendChild(containerPokemonCard);

    //Aca se agrega a la seccion de la busqueda de pokemones
    containerSearchPokemon.appendChild(createContainerSearch);

    //Logica de botones de la tarjetapokemon
    buttonDelete.addEventListener('click', removePokemonCard);
    buttonFavorites.addEventListener('click', addToFavorites);


}


//Funcion asincrona que va a traer la lista de los primeros 2 pokemones 
async function getPokemonList() {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=50");
    const data = await response.json();


    console.log("esta es la resultado de la data: ", data.results);

    for (let i = 0; i < data.results.length; i++) {
        pokemonList.push(data.results[i].name)
        console.log(data.results[i].name);
    }

    //Pruebas
    console.log(data.results[4].name);
    console.log("Pokemon List: \n", pokemonList);
    localStorage.setItem("PokemonList", pokemonList)

    for (let i = 0; i < pokemonList.length; i++) {
        const createP = document.createElement("p");
        createP.innerHTML = pokemonList[i];
        createP.style.margin = "5px";
        createP.style.cursor = "pointer";
        createP.style.fontWeight = "hover"
        createContainerList.appendChild(createP);
        createP.addEventListener('click', showMore);
    }

    containerList.appendChild(createContainerList);

    function showMore(e) {
        let name = e.target;
        console.log(name.innerHTML);
        //Se crea el container tipo div para mostrar la infomacion del pokemon
        const containerPokemonCard = document.createElement("div");
        containerPokemonCard.id = "cardShowMore";
        //Se crea un elemento tipo p para mostrar el nombre del pokemon
        const titleName = document.createElement("p");
        titleName.innerText = name.innerHTML;
        containerPokemonCard.append(titleName);
        //Se le agrega al container la tarjeta del pokemon
        containerShowMore.append(containerPokemonCard);
        //Se agrega el container a la seccion 
        favtoriteSection.appendChild(containerShowMore)
    }

}



//Evento para borrar el logal storage

clearAllButton.addEventListener('click', clearAll);

function clearAll(e) {
    //busco un elemento especifico 
    const elementFavorites = document.querySelector(".favoritesActive");
    const elementList = document.querySelector(".containerList");
    if (elementFavorites) elementFavorites.remove();
    if (elementList) elementList.remove();


    localStorage.clear("PokemonList");
    pokemonList = [];
    console.log(pokemonList);
    alert("All data was deleted");

}



function removePokemonCard(e) {
    let button = e.target.parentNode.parentNode;
    button.remove();
}

function addToFavorites(e) {
    //El primer parentNode es el div donde se encuentra el boton favoritos y el segundo parentNode es el div que contiene toda a info del pokemon
    let buttonFavorite = e.target.parentNode.parentNode;

    favtoriteSection.append(containerFavorites)

    containerFavorites.append(titleContainerFavorites);
    containerFavorites.append(buttonFavorite);
}

