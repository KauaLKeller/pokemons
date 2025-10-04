
function getPokemon(){
    
    const infos = JSON.parse(localStorage.getItem("pokemon"))
    console.log(infos, "pokemon")
    const div = document.querySelector("div")
    const p = document.createElement("p")
    p.innerText = infos.name
    const pokemonType = document.createElement("p")
    pokemonType.innerText = "Tipo: " + infos.types[0].type.name
    const experience = document.createElement("p")
    experience.innerText = "Experiência básica: " + infos.base_experience
    const abilities = document.createElement("div")
    const abilityTitle = document.createElement("p")
    abilityTitle.innerText = "Habilidades : " + infos.abilities.length + " habilidades"
    abilities.append(abilityTitle)
    const image = document.createElement("img")
    image.src = infos.sprites.front_default
    if (infos.types[0].type.name == "grass"){
        document.body.style.color = "white"
        document.body.style.backgroundColor = "#0a630d"
    };
    if (infos.types[0].type.name == "fire"){
        document.body.style.color = "black"
        document.body.style.backgroundColor = "#b01212"
    };
    if (infos.types[0].type.name == "water"){
        document.body.style.color = "white"
        document.body.style.backgroundColor = "#438ccc"
    };
    if (infos.types[0].type.name == "normal"){
        document.body.style.color = "black"
        document.body.style.backgroundColor = "#a8a878"
    };
    if (infos.types[0].type.name == "bug"){
        document.body.style.color = "black"
        document.body.style.backgroundColor = "#4a3100d6"
    };
    div.append(p,image,pokemonType,experience,abilities,abilityTitle)
}
getPokemon()