console.log("main.js loaded - edit me in www/static/js/main.js");

//inits
// TEAM_LIMIT = max team members, MOVE_LIMIT = max moves
const TEAM_LIMIT = 6
const STAT_NUMBER = 6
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
    findRandPKM();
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

// Asynchronous function to fetch Pokedex data from server endpoint
async function getPokeData() {
    // Request the /Pokedex route from Flask and store the JSON result
    console.log('getting PokeData')
    const promise = await fetch('/Pokedex');
    pokeData = await promise.json();
};
async function getPokeMoves() {
    // Request the /PokeMoves route from Flask and store the JSON result
    console.log('getting Pokemon Move List')
    const promise = await fetch('/PokeMoves');
    pokeMoves = await promise.json();
};
async function getMoves() {
    // Request the /MoveList route from Flask and store the JSON result
    console.log('getting Move List')
    const promise = await fetch('/MoveList');
    moveList = await promise.json();
};

// ---- RESTORE SAVED TEAM ----
//checks sessionStorage and loads in 'saved' team
// Restores previously saved team selections from browser session storage on load
// Check each of the 6 slots for saved data and re-add it
async function loadTeam() {
    for (let p = 1; p <= TEAM_LIMIT*2; p++) {
        if (sessionStorage[p]){
            console.log(`loading index ${p}`);
            pokeAdd(JSON.parse(sessionStorage.getItem(p)), p);
        }   else {
            console.log(`empty session storage of index ${p}`);
        };
    };
};



// creates img DOM element given pokemon name
function image(name, tag = ''){
    //console.log('image generating')
    const pokeImage = document.createElement('img');
    pokeImage.setAttribute('src', `${tag}static/img/pokemon_collection/${name}.webp`);
    pokeImage.setAttribute('alt', `${name} sprite`);
    pokeImage.setAttribute('class', 'pokeSprite');
    //console.log(pokeImage)
    return pokeImage;
};

// update session storage
function updateStorage(entryLocation) {
    let locationID = (entryLocation.id.at(-1));
    //console.log('locationID: ', locationID)
    if (entryLocation.id.includes('enemy')) {
        locationID = String(Number(entryLocation.id.at(-1))+6);
    };
    sessionStorage.setItem(`${locationID}`, JSON.stringify(entryLocation.entry));
};

// Stat Calc for hp
function hpStatCalc(baseVal, IV = 0, EV = 0, level = 50) {
    const actualVal = ((2*baseVal + IV + EV/4)*level)/100+level+10;
    return actualVal;
};
// Stat Calc for atk, def, spa, spd, spe
function statCalc(baseVal, IV = 0, EV = 0, level = 50, nature = 1) {
    const actualVal = (((2*baseVal + IV + EV/4)*level)/100+5) * nature;
    return actualVal;
};

function damageCalc (power, attackStat, defStat, level = 50, STAB = 1) {
    //console.log('rand: ', (Math.random() * (1 - 0.85) + 0.85))
    const damage = (((((2 * level) + 2) * power * (attackStat/defStat))/50)+2) * (Math.random() * (1 - 0.85) + 0.85) * STAB
    return damage;
}

function callTeam(team) {

    const selectionBox = document.createElement('div');
    selectionBox.id = `${team}SelectionBox`;
    const teamContainer = document.createElement('div');
    teamContainer.className = teamContainer;
    for (i = 1; i<=TEAM_LIMIT; i++) {
        const entry = document.createElement('div')
        entry.id = `${team}${i}`;
        entry.className = 'entry';
        // entry.popovertarget="pokemonPopup";
        // entry.popovertargetaction="show";
        teamContainer.appendChild(entry);
    }
    selectionBox.appendChild(teamContainer)
    
    const loc = document.querySelector('#pokemonPopup')
    loc.appendChild(selectionBox)
}

function highlight(DOMelement) {
    try{
    const previous = document.querySelector('.highlighted')
    previous.classList.toggle('highlighted', false)
    } catch(error) {
        console.log('no previous selected', error)
        console.log(DOMelement)
    }
    DOMelement.classList.toggle('highlighted', true)
}

document.addEventListener("load", startingHP(),{once:true});

function startingHP(){
    const HPBar = document.getElementById('HPRemaining')

    //ally health
    const allyHealth = document.createElement('li')
    allyHealth.setAttribute('class', `allyHealthBar`)
    allyHealth.innerHTML = "Ally Health"
    HPBar.appendChild(allyHealth)


    //enemy health
    const enemyHealth = document.createElement('li')
    enemyHealth.setAttribute('class', `enemyHealthBar`)
    enemyHealth.innerHTML = "Enemy Health"
    HPBar.appendChild(enemyHealth)

}

function remainingHP(){

}