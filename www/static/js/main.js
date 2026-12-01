console.log("main.js loaded - edit me in www/static/js/main.js");

//inits
// TEAM_LIMIT = max team members, MOVE_LIMIT = max moves
const TEAM_LIMIT = 6
const MOVE_LIMIT = 4
const MAX_EVs = 510
const MAx_EVs_per_move = 252
const POKEBALL_IMG = "static/img/Pokeball.png"
// list of pokemon to add (for adding session storage)
let pokeSearchList = []
// Holds the Pokedex data and Pokemon Move data fetched from the server
let pokeData = [];
let pokeMoves = [];

// Event listener waiting for DOM content load to fetch Pokedex database entries
document.addEventListener('DOMContentLoaded', function() {
    console.log("Loaded page");
    pageLoad();
    findRandPKM()
});

document.addEventListener("load", findRandPKM(randomPokemon),{once:true});
//Creates a link to a random Pokemon page on page load
        function findRandPKM(){

            // Get a random number 
            let randomPokemon = Math.floor(Math.random()* (647-1)) 

            const randPkmList = document.getElementById('randomPokemonList')
            //Create a link to the proper page
            const randPkmButton = document.createElement('a')
            randPkmButton.setAttribute('href', `Pokemon/${randomPokemon}`)
            randPkmButton.setAttribute('class', 'randomPokemonButton')
            randPkmButton.innerHTML = "See a Random Pokemon"
            randPkmList.appendChild(randPkmButton)
        }

// ---- RESTORE SAVED TEAM ----
//checks sessionStorage and loads in 'saved' team
// Restores previously saved team selections from browser session storage on load
// Check each of the 6 slots for saved data and re-add it
async function loadTeam() {
    for (let p = 1; p <= TEAM_LIMIT*2; p++) {
        if (sessionStorage[p]){
            console.log(`loading index ${p}`)
            pokeAdd(JSON.parse(sessionStorage.getItem(p)), p)
        }   else {
            console.log(`empty session storage of index ${p}`)
        }
    }
}



// creates img DOM element given pokemon name
function image(name){
    const pokeImage = document.createElement('img')
    pokeImage.setAttribute('src', `static/img/pokemon_collection/${name}.webp`)
    pokeImage.setAttribute('alt', `${name} sprite`)
    pokeImage.setAttribute('class', 'pokeSprite')
    return pokeImage
}

// update session storage
function updateStorage(entryLocation) {
    let locationID = (entryLocation.id.at(-1))
    //console.log('locationID: ', locationID)
    if (entryLocation.id.includes('enemy')) {
        locationID = String(Number(entryLocation.id.at(-1))+6)
    }
    sessionStorage.setItem(`${locationID}`, JSON.stringify(entryLocation.entry));
                
}

// Stat Calc for hp
function hpStatCalc(baseVal, IV = 0, EV = 0, level = 50) {
    const actualVal = ((2*baseVal + IV + EV/4)*level)/100+level+10
    return actualVal
}
// Stat Calc for atk, def, spa, spd, spe
function statCalc(baseVal, IV = 0, EV = 0, level = 50, nature = 1) {
    const actualVal = (((2*baseVal + IV + EV/4)*level)/100+5) * nature
    return actualVal
}