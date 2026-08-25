// ========================================
// TERMOLAB OS
// LABORATÓRIO Hg
// ========================================


// ========================================
// ELEMENTOS
// ========================================

const sliderHg =
document.getElementById(
    "sliderHg"
);


const temperaturaHg =
document.getElementById(
    "temperaturaHg"
);


const colunaHg =
document.getElementById(
    "colunaHg"
);


const valorCelsius =
document.getElementById(
    "valorCelsius"
);


const valorKelvin =
document.getElementById(
    "valorKelvin"
);


const valorFahrenheit =
document.getElementById(
    "valorFahrenheit"
);


const estadoHg =
document.getElementById(
    "estadoHg"
);


const tituloAnaliseHg =
document.getElementById(
    "tituloAnaliseHg"
);


const textoAnaliseHg =
document.getElementById(
    "textoAnaliseHg"
);


const atomos =
document.querySelectorAll(
    ".atomo-hg"
);


const presets =
document.querySelectorAll(
    ".preset-hg"
);



// ========================================
// ELEMENTOS DETALHES
// ========================================

const presetDetalheTitulo =
document.getElementById(
    "presetDetalheTitulo"
);


const presetDetalheTexto =
document.getElementById(
    "presetDetalheTexto"
);


const presetDetalheTemperatura =
document.getElementById(
    "presetDetalheTemperatura"
);


const presetC =
document.getElementById(
    "presetC"
);


const presetF =
document.getElementById(
    "presetF"
);


const presetK =
document.getElementById(
    "presetK"
);



// ========================================
// FORMATAR
// ========================================

function formatar(
    numero,
    casas = 1
){

    return Number(numero)
    .toFixed(casas)
    .replace(".",",");

}



// ========================================
// FORMATAR TEMPERATURA PRINCIPAL
// ========================================

function formatarTemperaturaPrincipal(
    valor
){

    if(
        Number.isInteger(valor)
    ){

        return valor;

    }


    return String(valor)
    .replace(".",",");

}



// ========================================
// ATUALIZAR LABORATÓRIO
// ========================================

function atualizarLaboratorio(){

    const celsius =
    Number(
        sliderHg.value
    );


    const kelvin =
    celsius + 273.15;


    const fahrenheit =
    (celsius * 9 / 5)
    + 32;


    temperaturaHg.textContent =
    formatarTemperaturaPrincipal(
        celsius
    );


    valorCelsius.textContent =
    `${formatar(celsius,1)} °C`;


    valorKelvin.textContent =
    `${formatar(kelvin,2)} K`;


    valorFahrenheit.textContent =
    `${formatar(fahrenheit,1)} °F`;


    atualizarColuna(
        celsius
    );


    atualizarAtomos(
        celsius
    );


    atualizarAnalise(
        celsius
    );


    marcarPreset(
        celsius
    );

}



// ========================================
// COLUNA
// ========================================

function atualizarColuna(
    celsius
){

    const minimo =
    -50;


    const maximo =
    100;


    let porcentagem =

    (
        (celsius - minimo)
        /
        (maximo - minimo)
    )

    * 100;


    porcentagem =
    Math.max(
        4,
        Math.min(
            100,
            porcentagem
        )
    );


    colunaHg.style.height =
    porcentagem + "%";

}



// ========================================
// ÁTOMOS
// ========================================

function atualizarAtomos(
    celsius
){

    let duracao;


    if(celsius <= 0){

        duracao =
        4.6;


        estadoHg.textContent =
        "AGITAÇÃO BAIXA";

    }


    else if(celsius <= 30){

        duracao =
        3;


        estadoHg.textContent =
        "AGITAÇÃO MODERADA";

    }


    else if(celsius <= 60){

        duracao =
        1.8;


        estadoHg.textContent =
        "AGITAÇÃO ELEVADA";

    }


    else{

        duracao =
        .95;


        estadoHg.textContent =
        "AGITAÇÃO MUITO ELEVADA";

    }


    atomos.forEach(
        (atomo,index)=>{

            atomo.style.animation =

            `
            moverHg
            ${duracao + index * .05}s
            infinite
            alternate
            ease-in-out
            `;

        }
    );

}



// ========================================
// ANÁLISE
// ========================================

function atualizarAnalise(
    celsius
){

    if(celsius < 0){

        tituloAnaliseHg.textContent =
        "Temperatura baixa";


        textoAnaliseHg.textContent =

        "A temperatura está abaixo de 0 °C. Nesta representação didática, os átomos de Hg aparecem com menor agitação térmica e a coluna do termômetro permanece mais baixa.";

    }


    else if(celsius <= 30){

        tituloAnaliseHg.textContent =
        "Temperatura moderada";


        textoAnaliseHg.textContent =

        "A temperatura está em uma faixa comum do cotidiano. A coluna de mercúrio assume uma altura intermediária e o mesmo estado térmico pode ser expresso em Celsius, Kelvin e Fahrenheit.";

    }


    else if(celsius <= 60){

        tituloAnaliseHg.textContent =
        "Temperatura elevada";


        textoAnaliseHg.textContent =

        "Com o aumento da temperatura, a simulação representa maior agitação térmica. A variação do volume do mercúrio produz uma elevação da coluna no tubo capilar.";

    }


    else{

        tituloAnaliseHg.textContent =
        "Temperatura muito elevada";


        textoAnaliseHg.textContent =

        "A temperatura está próxima do limite superior deste simulador. A coluna do mercúrio aparece elevada e a animação representa maior agitação térmica dos átomos.";

    }

}



// ========================================
// SLIDER
// ========================================

sliderHg.addEventListener(
    "input",
    atualizarLaboratorio
);



// ========================================
// PRESETS
// ========================================

presets.forEach(
    botao =>{


        botao.addEventListener(
            "click",
            ()=>{


                const temperatura =
                Number(
                    botao.dataset.temp
                );


                sliderHg.value =
                temperatura;


                atualizarLaboratorio();


                atualizarDetalhePreset(
                    botao
                );

            }
        );

    }
);



// ========================================
// MARCAR PRESET
// ========================================

function marcarPreset(
    temperatura
){

    presets.forEach(
        botao =>{


            const valor =
            Number(
                botao.dataset.temp
            );


            botao.classList.toggle(

                "ativo",

                Math.abs(
                    valor
                    -
                    temperatura
                )
                <
                0.01

            );

        }
    );

}



// ========================================
// ATUALIZAR DETALHES DO PRESET
// ========================================

function atualizarDetalhePreset(
    botao
){

    if(!botao){
        return;
    }


    const celsius =
    Number(
        botao.dataset.temp
    );


    const fahrenheit =
    (celsius * 9 / 5)
    + 32;


    const kelvin =
    celsius + 273.15;


    presetDetalheTitulo.textContent =
    botao.dataset.titulo;


    presetDetalheTexto.textContent =
    botao.dataset.descricao;


    presetDetalheTemperatura.textContent =
    `${formatar(celsius,1)} °C`;


    presetC.textContent =
    `${formatar(celsius,1)} °C`;


    presetF.textContent =
    `${formatar(fahrenheit,1)} °F`;


    presetK.textContent =
    `${formatar(kelvin,2)} K`;

}



// ========================================
// INICIAR
// ========================================

function iniciarLaboratorio(){

    atualizarLaboratorio();


    /*
        Ambiente fica selecionado
        inicialmente.
    */

    const presetInicial =
    document.querySelector(
        '.preset-hg[data-temp="25"]'
    );


    if(presetInicial){

        atualizarDetalhePreset(
            presetInicial
        );

    }

}


iniciarLaboratorio();