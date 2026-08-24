const apiUrl = 'https://pokeapi.co/api/v2/pokemon/';

const botaoBuscar = document.getElementById('buscar');
const input = document.getElementById('input');
const carta = document.getElementById('carta');
const pokemonId = document.getElementById('pokemonId');
const nome = document.getElementById('nome');
const imagem = document.getElementById('imagem');
const tipoPokemon = document.getElementById('tipoPokemon');
const altura = document.getElementById('altura');
const peso = document.getElementById('peso');
const estrelas = document.getElementById('estrelas');
const limpar = document.getElementById('btnLimpar');
const textGeral = document.getElementById('textoGeral')



botaoBuscar.addEventListener('click', function () {

    let termo = input.value;

    if (termo === "") {
        alert("Digite o nome ou o número do Pokémon");
    } else {
        const url = `${apiUrl}${termo}`;

        fetch(url)
            .then(function (resposta) {
                return resposta.json();
            })
            .then(function (dados) {
                console.log(dados);

                pokemonId.innerHTML = `#${dados.id}`;
                nome.innerHTML = dados.name;
                imagem.src = dados.sprites.front_default;
                tipoPokemon.innerHTML = `Tipo: ${dados.types[0].type.name}`;

                altura.innerHTML = `${dados.height / 10} m`;
                peso.innerHTML = `${dados.weight / 10} kg`;

                estrelas.innerHTML = `<li>HP: ${dados.stats[0].base_stat}</li>`;
                estrelas.innerHTML += `<li>Ataque: ${dados.stats[1].base_stat}</li>`;
                estrelas.innerHTML += `<li>Defesa: ${dados.stats[2].base_stat}</li>`;

                carta.style.display = "block";
            });
    }
});

limpar.addEventListener('click', function(){
    input.value = "";
    pokemonId.innerHTML = "";
    nome.innerHTML = "";
    imagem.src = "";
    tipoPokemon.innerHTML = "";
    altura.innerHTML = "";
    peso.innerHTML = "";
    estrelas.innerHTML = "";
    carta.style.display = "none";
    console.clear();
})