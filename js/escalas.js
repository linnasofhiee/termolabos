// ========================================
// TERMOLAB OS
// CONVERSOR 4.0
// C / F / K / ESCALA X
// ========================================


// ========================================
// ELEMENTOS
// ========================================

const escalaOrigem =
document.getElementById("escalaOrigem");

const escalaDestino =
document.getElementById("escalaDestino");

const valorTemperatura =
document.getElementById("valorTemperatura");

const botaoConverter =
document.getElementById("converterTemperatura");

const erroConversao =
document.getElementById("erroConversao");

const opcaoOrigemX =
document.getElementById("opcaoOrigemX");

const opcaoDestinoX =
document.getElementById("opcaoDestinoX");


// ========================================
// ESCALA X SALVA
// ========================================

let escalaX =
JSON.parse(
    localStorage.getItem("escalaXTermoLab")
)
||
null;


// ========================================
// DIREÇÕES DO MINI TREINO
// ========================================

const direcoes = [

    {
        id:"C-F",
        origem:"C",
        destino:"F",
        nome:"CELSIUS → FAHRENHEIT"
    },

    {
        id:"F-C",
        origem:"F",
        destino:"C",
        nome:"FAHRENHEIT → CELSIUS"
    },

    {
        id:"C-K",
        origem:"C",
        destino:"K",
        nome:"CELSIUS → KELVIN"
    },

    {
        id:"K-C",
        origem:"K",
        destino:"C",
        nome:"KELVIN → CELSIUS"
    },

    {
        id:"F-K",
        origem:"F",
        destino:"K",
        nome:"FAHRENHEIT → KELVIN"
    },

    {
        id:"K-F",
        origem:"K",
        destino:"F",
        nome:"KELVIN → FAHRENHEIT"
    }

];


// ========================================
// PROGRESSO DO TREINO
// ========================================

let treinoConversoes =
JSON.parse(
    localStorage.getItem("treinoConversoes")
)
||
{
    concluidas:[]
};


if(
    !Array.isArray(
        treinoConversoes.concluidas
    )
){

    treinoConversoes.concluidas = [];

}


// ========================================
// FORMATAR NÚMEROS
// ========================================

function formatar(
    numero,
    casas = 2
){

    if(!Number.isFinite(numero)){

        return "--";

    }


    if(
        Math.abs(
            numero - Math.round(numero)
        )
        <
        0.000001
    ){

        return String(
            Math.round(numero)
        );

    }


    return Number(numero)
    .toFixed(casas)
    .replace(".",",");

}


// ========================================
// FORMATAÇÃO PARA EQUAÇÕES
// ========================================

function formatarEquacao(
    numero
){

    if(
        Math.abs(numero)
        <
        0.0000001
    ){

        return "0";

    }


    return formatar(
        numero,
        4
    );

}


// ========================================
// SÍMBOLO
// ========================================

function simbolo(
    escala
){

    if(escala === "C"){

        return "°C";

    }


    if(escala === "F"){

        return "°F";

    }


    if(escala === "K"){

        return "K";

    }


    return "°X";

}


// ========================================
// NOME
// ========================================

function nomeEscala(
    escala
){

    if(escala === "C"){

        return "Celsius";

    }


    if(escala === "F"){

        return "Fahrenheit";

    }


    if(escala === "K"){

        return "Kelvin";

    }


    return "Escala X";

}


// ========================================
// PARA CELSIUS
// ========================================

function paraCelsius(
    valor,
    escala
){

    if(escala === "C"){

        return valor;

    }


    if(escala === "F"){

        return (
            (valor - 32)
            *
            5
            /
            9
        );

    }


    if(escala === "K"){

        return valor - 273.15;

    }


    if(escala === "X"){

        if(!escalaX){

            return NaN;

        }


        return (
            valor - escalaX.b
        )
        /
        escalaX.a;

    }

}


// ========================================
// DE CELSIUS
// ========================================

function deCelsius(
    celsius,
    escala
){

    if(escala === "C"){

        return celsius;

    }


    if(escala === "F"){

        return (
            celsius
            *
            9
            /
            5
        )
        +
        32;

    }


    if(escala === "K"){

        return celsius + 273.15;

    }


    if(escala === "X"){

        if(!escalaX){

            return NaN;

        }


        return (
            escalaX.a
            *
            celsius
        )
        +
        escalaX.b;

    }

}


// ========================================
// CONVERSÃO UNIVERSAL
// ========================================

function converter(
    valor,
    origem,
    destino
){

    const celsius =
    paraCelsius(
        valor,
        origem
    );


    return deCelsius(
        celsius,
        destino
    );

}


// ========================================
// ZERO ABSOLUTO
// ========================================

function temperaturaValida(
    valor,
    escala
){

    const celsius =
    paraCelsius(
        valor,
        escala
    );


    if(!Number.isFinite(celsius)){

        return false;

    }


    return celsius >= -273.15;

}


// ========================================
// CRIAR ESCALA X
// ========================================

document
.getElementById("criarEscalaX")
.addEventListener(
    "click",
    criarEscalaX
);


function criarEscalaX(){

    const c1 =
    Number(
        document
        .getElementById("celsiusA")
        .value
    );


    const x1 =
    Number(
        document
        .getElementById("valorXA")
        .value
    );


    const c2 =
    Number(
        document
        .getElementById("celsiusB")
        .value
    );


    const x2 =
    Number(
        document
        .getElementById("valorXB")
        .value
    );


    const erro =
    document.getElementById("erroX");


    erro.textContent = "";


    const valores =
    [c1,x1,c2,x2];


    if(
        valores.some(
            valor =>
            !Number.isFinite(valor)
        )
    ){

        erro.textContent =
        "Preencha corretamente os quatro valores.";

        return;

    }


    if(c1 === c2){

        erro.textContent =
        "Os dois pontos em Celsius precisam representar temperaturas diferentes.";

        return;

    }


    if(x1 === x2){

        erro.textContent =
        "Os dois valores da escala X precisam ser diferentes para formar uma escala válida.";

        return;

    }


    if(
        c1 < -273.15
        ||
        c2 < -273.15
    ){

        erro.textContent =
        "Os pontos de calibração não podem ficar abaixo do zero absoluto.";

        return;

    }


    /*
        X = aC + b

        a = (X2 - X1) / (C2 - C1)

        b = X1 - aC1
    */


    const a =
    (x2 - x1)
    /
    (c2 - c1);


    const b =
    x1 - (a * c1);


    if(
        !Number.isFinite(a)
        ||
        a === 0
    ){

        erro.textContent =
        "Não foi possível construir uma função termométrica válida.";

        return;

    }


    escalaX = {

        c1:c1,
        x1:x1,

        c2:c2,
        x2:x2,

        a:a,
        b:b

    };


    localStorage.setItem(

        "escalaXTermoLab",

        JSON.stringify(
            escalaX
        )

    );


    ativarEscalaX();

    mostrarEscalaX();

    executarConversao();

}


// ========================================
// ATIVAR X NOS SELECTS
// ========================================

function ativarEscalaX(){

    if(!escalaX){

        opcaoOrigemX.disabled =
        true;

        opcaoDestinoX.disabled =
        true;

        return;

    }


    opcaoOrigemX.disabled =
    false;


    opcaoDestinoX.disabled =
    false;


    opcaoOrigemX.textContent =
    "Escala personalizada — °X";


    opcaoDestinoX.textContent =
    "Escala personalizada — °X";

}


// ========================================
// MOSTRAR ESCALA X
// ========================================

function mostrarEscalaX(){

    if(!escalaX){

        return;

    }


    const {
        c1,
        x1,
        c2,
        x2,
        a,
        b
    }
    =
    escalaX;


    document
    .getElementById("escalaXResultado")
    .classList.add("ativa");


    document
    .getElementById("deducaoX")
    .classList.add("ativa");


    document
    .getElementById("referenciaX")
    .classList.add("ativa");


    document
    .getElementById("comparacaoXCard")
    .classList.add("ativa");


    // FUNÇÃO DIRETA

    document.getElementById(
        "funcaoX"
    ).textContent =
    criarTextoFuncaoX(
        a,
        b
    );


    // FUNÇÃO INVERSA

    document.getElementById(
        "funcaoXInversa"
    ).textContent =
    criarTextoFuncaoInversa(
        a,
        b
    );


    document.getElementById(
        "coeficienteA"
    ).textContent =
    formatarEquacao(a);


    document.getElementById(
        "coeficienteB"
    ).textContent =
    formatarEquacao(b);


    document.getElementById(
        "intervaloX"
    ).textContent =

    `${formatar(x1)} → ${formatar(x2)}`;


    document.getElementById(
        "divisoesX"
    ).textContent =

    `${formatar(Math.abs(x2 - x1))} divisões entre os pontos escolhidos`;


    // PASSOS

    const passos = [

        `Ponto A: ${formatar(c1)} °C corresponde a ${formatar(x1)} °X.`,

        `Ponto B: ${formatar(c2)} °C corresponde a ${formatar(x2)} °X.`,

        `Usamos uma função linear: X = aC + b.`,

        `Calculamos a inclinação: a = (${formatar(x2)} - ${formatar(x1)}) / (${formatar(c2)} - ${formatar(c1)}).`,

        `Assim, a = ${formatarEquacao(a)}.`,

        `Agora usamos b = X₁ - aC₁.`,

        `b = ${formatar(x1)} - (${formatarEquacao(a)} × ${formatar(c1)}).`,

        `Portanto, b = ${formatarEquacao(b)}.`,

        `Função encontrada: ${criarTextoFuncaoX(a,b)}.`

    ];


    const container =
    document.getElementById("passosX");


    container.innerHTML = "";


    passos.forEach(
        (texto,index)=>{

            const div =
            document.createElement("div");


            div.className =
            "passo-x";


            div.innerHTML = `

                <span class="passo-x-numero">
                    ${index + 1}
                </span>

                <p>
                    ${texto}
                </p>

            `;


            container.appendChild(div);

        }
    );


    // RECUPERA CAMPOS

    document.getElementById(
        "celsiusA"
    ).value =
    c1;


    document.getElementById(
        "valorXA"
    ).value =
    x1;


    document.getElementById(
        "celsiusB"
    ).value =
    c2;


    document.getElementById(
        "valorXB"
    ).value =
    x2;


    atualizarComparacao(
        Number(valorTemperatura.value) || 25,
        escalaOrigem.value
    );

}


// ========================================
// TEXTO X = aC + b
// ========================================

function criarTextoFuncaoX(
    a,
    b
){

    let texto =
    `X = ${formatarEquacao(a)}C`;


    if(b > 0){

        texto +=
        ` + ${formatarEquacao(b)}`;

    }


    else if(b < 0){

        texto +=
        ` - ${formatarEquacao(Math.abs(b))}`;

    }


    return texto;

}


// ========================================
// TEXTO FUNÇÃO INVERSA
// ========================================

function criarTextoFuncaoInversa(
    a,
    b
){

    if(
        Math.abs(b)
        <
        0.0000001
    ){

        return `C = X / ${formatarEquacao(a)}`;

    }


    if(b > 0){

        return `C = (X - ${formatarEquacao(b)}) / ${formatarEquacao(a)}`;

    }


    return `C = (X + ${formatarEquacao(Math.abs(b))}) / ${formatarEquacao(a)}`;

}


// ========================================
// EXECUTAR CONVERSÃO
// ========================================

function executarConversao(){

    const origem =
    escalaOrigem.value;


    const destino =
    escalaDestino.value;


    const valor =
    Number(
        valorTemperatura.value
    );


    erroConversao.textContent = "";


    if(
        valorTemperatura.value.trim()
        ===
        ""
        ||
        Number.isNaN(valor)
    ){

        erroConversao.textContent =
        "Digite uma temperatura válida.";

        return;

    }


    if(origem === destino){

        erroConversao.textContent =
        "Escolha duas escalas diferentes.";

        return;

    }


    if(
        (origem === "X" || destino === "X")
        &&
        !escalaX
    ){

        erroConversao.textContent =
        "Crie primeiro uma escala X.";

        return;

    }


    if(
        !temperaturaValida(
            valor,
            origem
        )
    ){

        erroConversao.textContent =
        "Essa temperatura estaria abaixo do zero absoluto.";

        return;

    }


    const resultado =
    converter(
        valor,
        origem,
        destino
    );


    atualizarResultado(
        valor,
        resultado,
        origem,
        destino
    );


    atualizarFormula(
        valor,
        resultado,
        origem,
        destino
    );


    atualizarComparacao(
        valor,
        origem
    );

}


// ========================================
// RESULTADO
// ========================================

function atualizarResultado(
    valor,
    resultado,
    origem,
    destino
){

    document.getElementById(
        "resultadoOrigem"
    ).textContent =

    `${formatar(valor)} ${simbolo(origem)}`;


    document.getElementById(
        "resultadoDestino"
    ).textContent =

    `${formatar(resultado)} ${simbolo(destino)}`;

}


// ========================================
// FÓRMULA
// ========================================

function atualizarFormula(
    valor,
    resultado,
    origem,
    destino
){

    let dados;


    if(
        origem === "X"
        ||
        destino === "X"
    ){

        dados =
        dadosFormulaX(
            valor,
            resultado,
            origem,
            destino
        );

    }

    else{

        dados =
        dadosFormulaNormal(
            origem + "-" + destino,
            valor,
            resultado
        );

    }


    if(!dados){

        return;

    }


    document.getElementById(
        "formulaNome"
    ).textContent =
    dados.nome;


    document.getElementById(
        "formulaAtual"
    ).textContent =
    dados.formula;


    document.getElementById(
        "explicacaoFormula"
    ).textContent =
    dados.explicacao;


    document.getElementById(
        "metodoCompleto"
    ).textContent =
    dados.completo;


    document.getElementById(
        "metodoResumido"
    ).textContent =
    dados.resumido;


    const container =
    document.getElementById(
        "passosCalculo"
    );


    container.innerHTML = "";


    dados.passos.forEach(
        (passo,index)=>{

            const div =
            document.createElement("div");


            div.className =
            "passo-calculo";


            div.innerHTML = `

                <span class="passo-numero">
                    ${index + 1}
                </span>

                <strong>
                    ${passo}
                </strong>

            `;


            container.appendChild(div);

        }
    );

}


// ========================================
// FÓRMULAS NORMAIS
// ========================================

function dadosFormulaNormal(
    chave,
    valor,
    resultado
){

    const v =
    formatar(valor);


    const r =
    formatar(resultado);


    switch(chave){


        case "C-F":

            return {

                nome:
                "CELSIUS → FAHRENHEIT",

                formula:
                "F = (9C / 5) + 32",

                explicacao:
                "Celsius possui 100 divisões entre seus pontos de referência, enquanto Fahrenheit possui 180. A razão entre esses intervalos simplifica para 5/9, e existe ainda um deslocamento de 32 entre as origens.",

                completo:
                "C / 5 = (F - 32) / 9",

                resumido:
                "F = (9C / 5) + 32",

                passos:[

                    "Começamos com F = (9C / 5) + 32.",

                    `Substituímos C por ${v}.`,

                    `F = (9 × ${v} / 5) + 32.`,

                    "Efetuamos a multiplicação e a divisão.",

                    "Somamos 32.",

                    `Resultado: ${r} °F.`

                ]

            };


        case "F-C":

            return {

                nome:
                "FAHRENHEIT → CELSIUS",

                formula:
                "C = 5(F - 32) / 9",

                explicacao:
                "Primeiro retiramos o deslocamento de 32 da escala Fahrenheit. Depois ajustamos a diferença entre o tamanho das divisões usando a razão 5/9.",

                completo:
                "C / 5 = (F - 32) / 9",

                resumido:
                "C = 5(F - 32) / 9",

                passos:[

                    "Começamos com C = 5(F - 32) / 9.",

                    `Substituímos F por ${v}.`,

                    `Calculamos ${v} - 32.`,

                    "Multiplicamos por 5.",

                    "Dividimos por 9.",

                    `Resultado: ${r} °C.`

                ]

            };


        case "C-K":

            return {

                nome:
                "CELSIUS → KELVIN",

                formula:
                "K = C + 273,15",

                explicacao:
                "Celsius e Kelvin possuem divisões de mesmo tamanho. O que muda é a origem das escalas: 0 °C corresponde a 273,15 K.",

                completo:
                "C / 5 = (K - 273,15) / 5",

                resumido:
                "K = C + 273,15",

                passos:[

                    "Começamos com K = C + 273,15.",

                    `Substituímos C por ${v}.`,

                    `K = ${v} + 273,15.`,

                    `Resultado: ${r} K.`

                ]

            };


        case "K-C":

            return {

                nome:
                "KELVIN → CELSIUS",

                formula:
                "C = K - 273,15",

                explicacao:
                "Kelvin e Celsius possuem o mesmo tamanho de intervalo. Para encontrar Celsius, removemos o deslocamento entre as origens.",

                completo:
                "C / 5 = (K - 273,15) / 5",

                resumido:
                "C = K - 273,15",

                passos:[

                    "Começamos com C = K - 273,15.",

                    `Substituímos K por ${v}.`,

                    `C = ${v} - 273,15.`,

                    `Resultado: ${r} °C.`

                ]

            };


        case "F-K":

            return {

                nome:
                "FAHRENHEIT → KELVIN",

                formula:
                "K = 5(F - 32) / 9 + 273,15",

                explicacao:
                "Podemos converter Fahrenheit para Celsius e depois Celsius para Kelvin. A expressão resumida combina essas duas etapas.",

                completo:
                "(F - 32) / 9 = (K - 273,15) / 5",

                resumido:
                "K = 5(F - 32) / 9 + 273,15",

                passos:[

                    "Primeiro transformamos Fahrenheit em Celsius.",

                    `C = 5(${v} - 32) / 9.`,

                    "Depois usamos K = C + 273,15.",

                    `Resultado final: ${r} K.`

                ]

            };


        case "K-F":

            return {

                nome:
                "KELVIN → FAHRENHEIT",

                formula:
                "F = 9(K - 273,15) / 5 + 32",

                explicacao:
                "Primeiro convertemos Kelvin para Celsius e depois Celsius para Fahrenheit. A fórmula resumida reúne as duas operações.",

                completo:
                "(K - 273,15) / 5 = (F - 32) / 9",

                resumido:
                "F = 9(K - 273,15) / 5 + 32",

                passos:[

                    `Primeiro calculamos C = ${v} - 273,15.`,

                    "Depois usamos F = 9C / 5 + 32.",

                    "Multiplicamos por 9/5.",

                    "Somamos 32.",

                    `Resultado final: ${r} °F.`

                ]

            };

    }

}


// ========================================
// FÓRMULAS COM ESCALA X
// ========================================

function dadosFormulaX(
    valor,
    resultado,
    origem,
    destino
){

    if(!escalaX){

        return null;

    }


    const a =
    escalaX.a;


    const b =
    escalaX.b;


    const v =
    formatar(valor);


    const r =
    formatar(resultado);


    const funcao =
    criarTextoFuncaoX(a,b);


    const inversa =
    criarTextoFuncaoInversa(a,b);


    // C → X

    if(
        origem === "C"
        &&
        destino === "X"
    ){

        return {

            nome:
                "CELSIUS → ESCALA X",

            formula:
                funcao,

            explicacao:
                "A escala X foi construída a partir dos dois pontos de calibração escolhidos. A relação entre Celsius e X é linear e possui a forma X = aC + b.",

            completo:
                `(X - ${formatar(escalaX.x1)}) / (${formatar(escalaX.x2)} - ${formatar(escalaX.x1)}) = (C - ${formatar(escalaX.c1)}) / (${formatar(escalaX.c2)} - ${formatar(escalaX.c1)})`,

            resumido:
                funcao,

            passos:[

                `Usamos ${funcao}.`,

                `Substituímos C por ${v}.`,

                `Aplicamos a = ${formatarEquacao(a)} e b = ${formatarEquacao(b)}.`,

                `Resultado: ${r} °X.`

            ]

        };

    }


    // X → C

    if(
        origem === "X"
        &&
        destino === "C"
    ){

        return {

            nome:
                "ESCALA X → CELSIUS",

            formula:
                inversa,

            explicacao:
                "Para voltar da escala X para Celsius, utilizamos a função inversa da escala personalizada criada pelo aluno.",

            completo:
                `(X - ${formatar(escalaX.x1)}) / (${formatar(escalaX.x2)} - ${formatar(escalaX.x1)}) = (C - ${formatar(escalaX.c1)}) / (${formatar(escalaX.c2)} - ${formatar(escalaX.c1)})`,

            resumido:
                inversa,

            passos:[

                `Usamos ${inversa}.`,

                `Substituímos X por ${v}.`,

                `Calculamos o valor equivalente em Celsius.`,

                `Resultado: ${r} °C.`

            ]

        };

    }


    // F → X

    if(
        origem === "F"
        &&
        destino === "X"
    ){

        const c =
        paraCelsius(valor,"F");


        return {

            nome:
                "FAHRENHEIT → ESCALA X",

            formula:
                "F → C → X",

            explicacao:
                "Como a escala X foi definida em relação a Celsius, primeiro convertemos Fahrenheit para Celsius e depois aplicamos a função personalizada X = aC + b.",

            completo:
                "C = 5(F - 32) / 9  →  X = aC + b",

            resumido:
                `X = ${formatarEquacao(a)} × [5(F - 32) / 9] ${b >= 0 ? "+" : "-"} ${formatarEquacao(Math.abs(b))}`,

            passos:[

                `Convertemos ${v} °F para Celsius.`,

                `C = ${formatar(c)} °C.`,

                `Aplicamos ${funcao}.`,

                `Resultado: ${r} °X.`

            ]

        };

    }


    // X → F

    if(
        origem === "X"
        &&
        destino === "F"
    ){

        const c =
        paraCelsius(valor,"X");


        return {

            nome:
                "ESCALA X → FAHRENHEIT",

            formula:
                "X → C → F",

            explicacao:
                "Primeiro usamos a função inversa da escala X para encontrar Celsius. Depois aplicamos a conversão Celsius para Fahrenheit.",

            completo:
                "C = (X - b) / a  →  F = 9C / 5 + 32",

            resumido:
                `F = 9[(${inversa.replace("C = ","")})] / 5 + 32`,

            passos:[

                `Convertemos ${v} °X para Celsius.`,

                `C = ${formatar(c)} °C.`,

                "Agora usamos F = 9C / 5 + 32.",

                `Resultado: ${r} °F.`

            ]

        };

    }


    // K → X

    if(
        origem === "K"
        &&
        destino === "X"
    ){

        const c =
        paraCelsius(valor,"K");


        return {

            nome:
                "KELVIN → ESCALA X",

            formula:
                "K → C → X",

            explicacao:
                "A temperatura Kelvin é convertida para Celsius e, em seguida, inserida na função da escala X.",

            completo:
                "C = K - 273,15  →  X = aC + b",

            resumido:
                `X = ${formatarEquacao(a)}(K - 273,15) ${b >= 0 ? "+" : "-"} ${formatarEquacao(Math.abs(b))}`,

            passos:[

                `C = ${v} - 273,15.`,

                `C = ${formatar(c)} °C.`,

                `Aplicamos ${funcao}.`,

                `Resultado: ${r} °X.`

            ]

        };

    }


    // X → K

    if(
        origem === "X"
        &&
        destino === "K"
    ){

        const c =
        paraCelsius(valor,"X");


        return {

            nome:
                "ESCALA X → KELVIN",

            formula:
                "X → C → K",

            explicacao:
                "Primeiro utilizamos a função inversa da escala X. Depois adicionamos 273,15 para obter a temperatura Kelvin.",

            completo:
                "C = (X - b) / a  →  K = C + 273,15",

            resumido:
                `K = (${inversa.replace("C = ","")}) + 273,15`,

            passos:[

                `Convertemos ${v} °X para Celsius.`,

                `C = ${formatar(c)} °C.`,

                "Depois usamos K = C + 273,15.",

                `Resultado: ${r} K.`

            ]

        };

    }

}


// ========================================
// COMPARAÇÃO DAS ESCALAS
// ========================================

function atualizarComparacao(
    valor,
    origem
){

    const c =
    paraCelsius(
        valor,
        origem
    );


    if(!Number.isFinite(c)){

        return;

    }


    const f =
    deCelsius(c,"F");


    const k =
    deCelsius(c,"K");


    document.getElementById(
        "comparacaoC"
    ).textContent =
    `${formatar(c)} °C`;


    document.getElementById(
        "comparacaoF"
    ).textContent =
    `${formatar(f)} °F`;


    document.getElementById(
        "comparacaoK"
    ).textContent =
    `${formatar(k)} K`;


    if(escalaX){

        const x =
        deCelsius(c,"X");


        document.getElementById(
            "comparacaoX"
        ).textContent =
        `${formatar(x)} °X`;


        document
        .getElementById("comparacaoXCard")
        .classList.add("ativa");

    }

}


// ========================================
// BOTÃO CONVERTER
// ========================================

botaoConverter.addEventListener(
    "click",
    executarConversao
);


valorTemperatura.addEventListener(
    "keydown",
    event=>{

        if(event.key === "Enter"){

            executarConversao();

        }

    }
);


// ========================================
// REFERÊNCIAS REAIS
// ========================================

document
.querySelectorAll(".referencia-btn")
.forEach(
    botao=>{

        botao.addEventListener(
            "click",
            ()=>{

                escalaOrigem.value =
                "C";


                if(
                    escalaDestino.value
                    ===
                    "C"
                ){

                    escalaDestino.value =
                    "F";

                }


                valorTemperatura.value =
                botao.dataset.temp;


                executarConversao();


                document
                .querySelector(".conversor-principal")
                .scrollIntoView({

                    behavior:"smooth",
                    block:"start"

                });

            }
        );

    }
);


// ========================================
// MINI TREINO
// ========================================

let desafioAtual =
null;


const treinoResposta =
document.getElementById("treinoResposta");


const feedbackTreino =
document.getElementById("feedbackTreino");


// ========================================
// GERAR DESAFIO
// ========================================

function gerarDesafio(){

    const direcao =

    direcoes[
        Math.floor(
            Math.random()
            *
            direcoes.length
        )
    ];


    let valor;


    if(direcao.origem === "C"){

        const valores =
        [
            -20,
            0,
            10,
            20,
            25,
            30,
            40,
            50,
            100
        ];


        valor =
        valores[
            Math.floor(
                Math.random()
                *
                valores.length
            )
        ];

    }


    else if(direcao.origem === "F"){

        const valores =
        [
            -4,
            32,
            50,
            68,
            77,
            86,
            104,
            122,
            212
        ];


        valor =
        valores[
            Math.floor(
                Math.random()
                *
                valores.length
            )
        ];

    }


    else{

        const valores =
        [
            253.15,
            273.15,
            283.15,
            293.15,
            298.15,
            303.15,
            313.15,
            323.15,
            373.15
        ];


        valor =
        valores[
            Math.floor(
                Math.random()
                *
                valores.length
            )
        ];

    }


    desafioAtual = {

        ...direcao,

        valor:valor,

        resposta:
        converter(
            valor,
            direcao.origem,
            direcao.destino
        )

    };


    document.getElementById(
        "treinoDirecao"
    ).textContent =
    direcao.nome;


    document.getElementById(
        "treinoPergunta"
    ).textContent =

    `Converta ${formatar(valor)} ${simbolo(direcao.origem)} para ${nomeEscala(direcao.destino)}.`;


    document.getElementById(
        "treinoUnidade"
    ).textContent =
    simbolo(direcao.destino);


    treinoResposta.value = "";


    feedbackTreino.textContent = "";


    treinoResposta.disabled =
    false;


    document.getElementById(
        "verificarTreino"
    ).disabled =
    false;

}


// ========================================
// VERIFICAR TREINO
// ========================================

document
.getElementById("verificarTreino")
.addEventListener(
    "click",
    verificarTreino
);


function verificarTreino(){

    if(!desafioAtual){

        return;

    }


    const respostaUsuario =
    Number(
        treinoResposta.value
    );


    if(
        treinoResposta.value.trim()
        ===
        ""
        ||
        Number.isNaN(respostaUsuario)
    ){

        feedbackTreino.textContent =
        "Digite uma resposta antes de verificar.";

        return;

    }


    const acertou =

    Math.abs(
        respostaUsuario
        -
        desafioAtual.resposta
    )

    <=

    0.15;


    if(acertou){

        feedbackTreino.textContent =

        `Correto. ${formatar(desafioAtual.resposta)} ${simbolo(desafioAtual.destino)}. +10 XP`;


        concluirDirecao(
            desafioAtual.id
        );


        treinoResposta.disabled =
        true;


        document.getElementById(
            "verificarTreino"
        ).disabled =
        true;

    }

    else{

        feedbackTreino.textContent =

        "Ainda não. Revise a fórmula e tente novamente.";

    }

}


// ========================================
// CONCLUIR DIREÇÃO
// ========================================

function concluirDirecao(
    id
){

    const jaConcluida =

    treinoConversoes
    .concluidas
    .includes(id);


    if(!jaConcluida){

        treinoConversoes
        .concluidas
        .push(id);


        adicionarXP(10);


        localStorage.setItem(

            "treinoConversoes",

            JSON.stringify(
                treinoConversoes
            )

        );

    }


    atualizarProgressoTreino();

}


// ========================================
// XP
// ========================================

function adicionarXP(
    valor
){

    let aluno =

    JSON.parse(
        localStorage.getItem("dadosAluno")
    )
    ||
    {
        nivel:1,
        xp:0,
        xpMaximo:100
    };


    aluno.xp += valor;


    while(
        aluno.xp
        >=
        aluno.xpMaximo
    ){

        aluno.xp -=
        aluno.xpMaximo;


        aluno.nivel++;


        aluno.xpMaximo +=
        50;

    }


    localStorage.setItem(

        "dadosAluno",

        JSON.stringify(aluno)

    );

}


// ========================================
// PROGRESSO
// ========================================

function atualizarProgressoTreino(){

    document.getElementById(
        "treinoProgresso"
    ).textContent =

    `${treinoConversoes.concluidas.length} / 6`;


    const container =
    document.getElementById(
        "direcoesConversao"
    );


    container.innerHTML = "";


    direcoes.forEach(
        direcao=>{

            const concluida =

            treinoConversoes
            .concluidas
            .includes(direcao.id);


            const card =
            document.createElement("div");


            card.className =
            "direcao-card";


            if(concluida){

                card.classList.add(
                    "concluida"
                );

            }


            card.innerHTML = `

                <span>
                    ${
                        concluida
                        ?
                        "CONCLUÍDA"
                        :
                        "PENDENTE"
                    }
                </span>

                <strong>
                    ${direcao.nome}
                </strong>

            `;


            container.appendChild(card);

        }
    );

}


// ========================================
// NOVO DESAFIO
// ========================================

document
.getElementById("proximoDesafio")
.addEventListener(
    "click",
    gerarDesafio
);


// ========================================
// EVITAR ESCALAS IGUAIS
// ========================================

function encontrarOutraEscala(
    atual
){

    const escalas =
    escalaX
    ?
    ["C","F","K","X"]
    :
    ["C","F","K"];


    return escalas.find(
        escala =>
        escala !== atual
    );

}


escalaOrigem.addEventListener(
    "change",
    ()=>{

        if(
            escalaOrigem.value
            ===
            escalaDestino.value
        ){

            escalaDestino.value =
            encontrarOutraEscala(
                escalaOrigem.value
            );

        }


        executarConversao();

    }
);


escalaDestino.addEventListener(
    "change",
    ()=>{

        if(
            escalaOrigem.value
            ===
            escalaDestino.value
        ){

            escalaOrigem.value =
            encontrarOutraEscala(
                escalaDestino.value
            );

        }


        executarConversao();

    }
);


// ========================================
// INICIAR
// ========================================

function iniciarConversor(){

    ativarEscalaX();


    if(escalaX){

        mostrarEscalaX();

    }


    executarConversao();

    atualizarProgressoTreino();

    gerarDesafio();

}


iniciarConversor();