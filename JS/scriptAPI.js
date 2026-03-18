var filtroContainer = document.getElementById("filterContainer");
var btnToggleFiltro = document.getElementById("BtnToggleFiltroContainer");
var divContentFiltro = document.getElementById("divContentFiltro");
var main = document.getElementById("main");


/*

Variaveis Globais

*/

var key = "1c5335d6c3b04f68b534fd0d0f078375";
var conteudoJogos;
var filtroAtivo;
var page_size = 20;
var modal = document.createElement("div");
var aberto = false;

/*

Controle Botão Filtro

*/ 

btnToggleFiltro.addEventListener("click", () => {
    if(!aberto){
        abrirMenuFiltro()
        return
    }
    fecharMenuFiltro()
})

function abrirMenuFiltro(){
    filtroContainer.classList.remove("fecharMenu");
    filtroContainer.classList.add("abrirMenu");
    divContentFiltro.classList.remove("visibilityFalse")

    btnToggleFiltro.classList.add("redButtonVariant");
    btnToggleFiltro.classList.remove("blueButtonVariant");

    btnToggleFiltro.innerHTML = "";
    let newIcon = document.createElement("span");
    newIcon.classList.add("material-symbols-outlined");
    newIcon.innerText = "filter_alt_off";
    btnToggleFiltro.appendChild(newIcon);

    aberto = true
}

/*function toggleFiltro(){

}*/

function fecharMenuFiltro(){
    filtroContainer.classList.add("fecharMenu");
    filtroContainer.classList.remove("abrirMenu");
    divContentFiltro.classList.add("visibilityFalse")

    btnToggleFiltro.classList.add("blueButtonVariant");
    btnToggleFiltro.classList.remove("redButtonVariant");

    btnToggleFiltro.innerHTML = "";
    let newIcon = document.createElement("span");
    newIcon.classList.add("material-symbols-outlined");
    newIcon.innerText = "filter_alt";
    btnToggleFiltro.appendChild(newIcon);

    aberto = false
}

/*

Controle dos Loadings

*/ 

function LoadingOn(){
    const loading = document.createElement("p");
    loading.id = "loading"
    loading.innerText = "Carregando..."
    main.appendChild(loading);
}

function LoadingOff(){
    const loading = document.getElementById("loading");
    main.removeChild(loading);
}

function filtrar(){
    filtroAtivo = document.getElementById("valorFiltro").value;
    page_size = 20;
    consumirAPI()
}

function aumentarCards(){
    page_size = page_size+20;
    console.log(page_size)
    consumirAPI();
}

/*

Criando Componentes dos Cards e Prateleiras

*/ 

function construirPrateleira(){
    let divPrateleira = document.createElement("div");
    divPrateleira.classList.add("divPrateleira");
    divPrateleira.addEventListener("click", (e) => {
        const cardSelec = e.target.closest(".containerJogo");

        if(!cardSelec){
            return;
        }

        const idJogo = cardSelec.dataset.id;

        console.log("Jogo Clicado: ", idJogo);

        abrirModal(idJogo);
    })
    return divPrateleira
}

function construirSuporte(){
    let suportes = document.createElement("div");
    suportes.classList.add("suportes");

    let leftSuporte = document.createElement("div");
    leftSuporte.classList.add("suporte", "leftSuporte");
    let rightSuporte = document.createElement("div");
    rightSuporte.classList.add("suporte", "rightSuporte");

    suportes.append(leftSuporte, rightSuporte);

    return suportes
}

function construirBase(){
    let baseMadeira = document.createElement("div");
    baseMadeira.classList.add("baseMadeira");

    return baseMadeira; 
}

function construirCard(idJogo, nome, gen, date, metaRate, imgUrl, plataformas){

    let divContainer = document.createElement("div");
    divContainer.classList.add("containerJogo");
    divContainer.dataset.id = idJogo;
    console.log(divContainer.dataset.id);

    let divPlataformas = document.createElement("div");
    divPlataformas.classList.add("divPlataformas");

    plataformas.forEach(p => {
       switch (p){
        case "PC":
            let newPCImg = document.createElement("img");
            newPCImg.classList.add("imgPlataforma");
            newPCImg.src = "./ASSETS/steam.jpg";
            divPlataformas.appendChild(newPCImg);
            break;
        case "Xbox":
            let newXboxImg = document.createElement("img");
            newXboxImg.classList.add("imgPlataforma");
            newXboxImg.src = "./ASSETS/xbox.jpg";
            divPlataformas.appendChild(newXboxImg);
            break;
        case "PlayStation":
            let newPlayImg = document.createElement("img");
            newPlayImg.classList.add("imgPlataforma");
            newPlayImg.src = "./ASSETS/play.jpg";
            divPlataformas.appendChild(newPlayImg);
            break;
        case "Nintendo":
            let newNinImg = document.createElement("img");
            newNinImg.classList.add("imgPlataforma");
            newNinImg.src = "./ASSETS/nintendo.jpg";
            divPlataformas.appendChild(newNinImg);
            break;
       }
       console.log(1)
    });

    let imgJogo = document.createElement("img");
    imgJogo.classList.add("imgJogo");
    imgJogo.src = imgUrl

    let divAnuncio = document.createElement("div");
    divAnuncio.classList.add("anuncioJogo");

    let divCol = document.createElement("div");
    divCol.classList.add("anuncio-info-col");

    let para1 = document.createElement("p");
    para1.classList.add("title-nome");
    para1.textContent = nome;

    let para2 = document.createElement("p");
    para2.textContent = gen;

    divCol.append(para1, para2)

    let divRow = document.createElement("h2");
    divRow.classList.add("anuncio-info-row");

    let para3 = document.createElement("p");
    para3.textContent = date.slice(0, 4);

    let para4 = document.createElement("p");
    para4.textContent = metaRate;

    divRow.append(para3, para4)

    divAnuncio.append(divCol, divRow);
    divContainer.append(divPlataformas, imgJogo, divAnuncio);

    return divContainer
}


/*

Montando e Imprimindo os cards e prateleiras

*/ 

function imprimirConteudo(){
    let contador = 0
    let prateleira;
    let suporte;
    let base;
    for(let i = 0; i < page_size; i++){
        if(i === 0){
            prateleira = construirPrateleira();
            suporte = construirSuporte();
            base = construirBase();
            prateleira.append(suporte, base);
        }
        if(contador === 4){
            main.appendChild(prateleira);
            prateleira = construirPrateleira();
            suporte = construirSuporte();
            base = construirBase();
            prateleira.append(suporte, base)
            contador = 0;
        }
        let id = conteudoJogos.results[i].id
        let nome = conteudoJogos.results[i].name
        let gen = conteudoJogos.results[i].genres[0].name || "Nenhum"
        let date = conteudoJogos.results[i].released
        let metaRate = conteudoJogos.results[i].metacritic;
        let imgUrl = conteudoJogos.results[i].background_image
        let plataformas;

        conteudoJogos.results.forEach(jogo => {
            plataformas = jogo.parent_platforms.map(p => p.platform.name);
        });

        let newCard = construirCard(id, nome, gen, date, metaRate, imgUrl, plataformas);
        suporte.appendChild(newCard);
        contador++;
    }
    console.log(conteudoJogos)
}

/*

Controle do Modal

*/ 

function abrirModal(idJogo){
    const jogoSelec = conteudoJogos.results.find(j => j.id == idJogo);

    modal.classList.add("modalJogo");

    let data = jogoSelec.released;
    let ano = data.slice(0, 4);
    let mes = data.slice(5, 7);
    let dia = data.slice(8, 10);


    modal.innerHTML = `
     <div class="cardModal" id="cardModal" onclick="fecharModal()">
            <div class="topInfo">
                <p class="nomeJogo">${jogoSelec.name}</p>
                <p class="lancJogo">${dia+"/"+mes+"/"+ano}</p>
            </div>
            <div class="mainInfo">
                <div class="mainInfoContent">
                    <div class="mainInfoContentGrid">
                        <p>Gênero:</p>
                        <p>${jogoSelec.genres[0].name || "Nenhum"}</p>
                        <p>${jogoSelec.metacritic}</p>
                        <p>${jogoSelec.rating}</p>
                        <p style="grid-column-start: 1;grid-column-end: 3;">Tags</p>
                        <p>${jogoSelec.tags[0].name}</p>
                        <p>${jogoSelec.tags[1].name}</p>
                        <p>${jogoSelec.tags[2].name}</p>
                        <p>${jogoSelec.tags[3].name}</p>

                    </div>
                </div>
                <div class="mainPrints">
                    <img src="${jogoSelec.short_screenshots[0].image}" alt="">
                    <img src="${jogoSelec.short_screenshots[1].image}" alt="">
                    <img src="${jogoSelec.short_screenshots[2].image}" alt="">
                </div>
            </div>
        </div>
    `;
    main.appendChild(modal);
}

function fecharModal(){
    main.removeChild(modal);
}

/*

Requisição Inicial

*/ 

async function onLoadTela(){
    try{
        await consumirAPI();
    }catch (e){
        console.log(e)
    }
}

/*

Função do Fetch

*/ 
    
async function consumirAPI() {
    main.innerHTML = "";
    LoadingOn()
   try{
    let apiUrl;
    if (!filtroAtivo){
    apiUrl = `https://api.rawg.io/api/games?key=${key}&page_size=${page_size}`;
    }else{
    apiUrl = `https://api.rawg.io/api/games?key=${key}&page_size=${page_size}&search=${filtroAtivo}`;
    }
    const resp = await fetch(apiUrl);
    conteudoJogos = await resp.json();
    imprimirConteudo();
   }catch (e){
    console.log("Error ", e);
   } finally {
    LoadingOff();
   }
}

/*

Chamando requisição inicial quando o documento carrega.

*/ 

document.addEventListener("DOMContentLoaded", onLoadTela)


