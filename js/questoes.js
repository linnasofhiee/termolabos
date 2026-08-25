// ========================================
// TERMOLAB OS
// QUESTÕES 3.1
// TREINO COM ACERTO OBRIGATÓRIO
// + MODO PROVA
// ========================================


// ========================================
// DADOS
// ========================================

let bancoQuestoes = [];

let nivelAtual = "facil";

let questoesNivel = [];

let indiceQuestao = 0;

let questaoAtualAcertada = false;


// ========================================
// PROGRESSO
// ========================================

let progresso =
JSON.parse(
    localStorage.getItem(
        "progressoQuestoes"
    )
)
||
{
    respondidas: [],
    acertos: [],
    xpObtido: 0,
    simuladosConcluidos: []
};


if(
    !Array.isArray(
        progresso.respondidas
    )
){

    progresso.respondidas = [];

}


if(
    !Array.isArray(
        progresso.acertos
    )
){

    progresso.acertos = [];

}


if(
    !Array.isArray(
        progresso.simuladosConcluidos
    )
){

    progresso.simuladosConcluidos = [];

}


// ========================================
// CONTROLE DA PROVA
// ========================================

let controleSimulado =
JSON.parse(
    localStorage.getItem(
        "controleSimulado"
    )
)
||
{
    tentativasFalhas: 0,
    bloqueadoAte: null
};


let provaQuestoes = [];

let provaIndice = 0;

let provaAcertos = 0;

let provaRespondida = false;

let intervaloBloqueio = null;


// ========================================
// ELEMENTOS
// ========================================

const areaTreino =
document.getElementById(
    "areaTreino"
);


const areaProva =
document.getElementById(
    "areaProva"
);


const modoTreino =
document.getElementById(
    "modoTreino"
);


const modoProva =
document.getElementById(
    "modoProva"
);


const filtros =
document.querySelectorAll(
    ".filtro-questao"
);


const alternativas =
document.getElementById(
    "alternativas"
);


const resolucao =
document.getElementById(
    "resolucao"
);


const botaoAnterior =
document.getElementById(
    "questaoAnterior"
);


const botaoProxima =
document.getElementById(
    "proximaQuestao"
);


// ========================================
// CARREGAR BANCO
// ========================================

async function carregarQuestoes(){

    try{

        const resposta =
        await fetch(
            "data/questoes.json"
        );


        if(!resposta.ok){

            throw new Error(
                "Erro ao carregar questoes.json"
            );

        }


        bancoQuestoes =
        await resposta.json();


        document.getElementById(
            "statBanco"
        ).textContent =
        bancoQuestoes.length;


        selecionarNivel(
            "facil"
        );


        atualizarEstatisticas();

        atualizarControleProva();

    }

    catch(erro){

        console.error(
            "Erro no banco de questões:",
            erro
        );


        document.getElementById(
            "questaoEnunciado"
        ).textContent =

        "Não foi possível carregar o banco de questões.";

    }

}


// ========================================
// TROCAR MODO
// ========================================

modoTreino.addEventListener(
    "click",
    ()=>{

        modoTreino.classList.add(
            "ativo"
        );


        modoProva.classList.remove(
            "ativo"
        );


        areaTreino.style.display =
        "block";


        areaProva.classList.remove(
            "ativa"
        );

    }
);


modoProva.addEventListener(
    "click",
    ()=>{

        modoProva.classList.add(
            "ativo"
        );


        modoTreino.classList.remove(
            "ativo"
        );


        areaTreino.style.display =
        "none";


        areaProva.classList.add(
            "ativa"
        );


        voltarInicioProva();

        atualizarControleProva();

    }
);


// ========================================
// FILTROS DE NÍVEL
// ========================================

filtros.forEach(
    botao =>{

        botao.addEventListener(
            "click",
            ()=>{

                selecionarNivel(
                    botao.dataset.nivel
                );

            }
        );

    }
);


function selecionarNivel(
    nivel
){

    nivelAtual =
    nivel;


    filtros.forEach(
        botao =>{

            botao.classList.toggle(

                "ativo",

                botao.dataset.nivel
                ===
                nivelAtual

            );

        }
    );


    questoesNivel =
    bancoQuestoes.filter(

        questao =>
        questao.nivel === nivelAtual

    );


    /*
       Embaralha a ordem das questões
       quando entra no nível.
    */

    questoesNivel =
    embaralhar(
        [...questoesNivel]
    );


    indiceQuestao = 0;

    questaoAtualAcertada = false;


    document.getElementById(
        "nivelSelecionado"
    ).textContent =
    nomeNivel(
        nivelAtual
    );


    document.getElementById(
        "quantidadeNivel"
    ).textContent =
    questoesNivel.length;


    mostrarQuestao();

}


// ========================================
// NOME DO NÍVEL
// ========================================

function nomeNivel(
    nivel
){

    if(nivel === "facil"){
        return "FÁCIL";
    }


    if(nivel === "medio"){
        return "MÉDIO";
    }


    if(nivel === "dificil"){
        return "DIFÍCIL";
    }


    return "VESTIBULAR";

}


// ========================================
// MOSTRAR QUESTÃO
// ========================================

function mostrarQuestao(){

    const questao =
    questoesNivel[
        indiceQuestao
    ];


    if(!questao){

        return;

    }


    /*
       Sempre começa bloqueada.
       Só libera a próxima
       depois de acertar.
    */

    questaoAtualAcertada =
    false;


    botaoProxima.disabled =
    true;


    botaoProxima.classList.add(
        "bloqueado"
    );


    resolucao.classList.remove(
        "ativa"
    );


    document.getElementById(
        "resultadoResposta"
    ).textContent =
    "";


    document.getElementById(
        "explicacaoResposta"
    ).textContent =
    "";


    document.getElementById(
        "questaoNumero"
    ).textContent =

    `QUESTÃO ${String(indiceQuestao + 1).padStart(2,"0")} / ${questoesNivel.length}`;


    document.getElementById(
        "questaoTema"
    ).textContent =
    questao.tema.toUpperCase();


    document.getElementById(
        "questaoOrigem"
    ).textContent =
    questao.origem;


    document.getElementById(
        "questaoEnunciado"
    ).textContent =
    questao.enunciado;


    alternativas.innerHTML =
    "";


    questao.alternativas.forEach(
        (texto,index)=>{


            const botao =
            document.createElement(
                "button"
            );


            botao.type =
            "button";


            botao.className =
            "alternativa-btn";


            botao.textContent =

            `${String.fromCharCode(65 + index)}) ${texto}`;


            botao.addEventListener(
                "click",
                ()=>{

                    responderTreino(

                        questao,
                        index,
                        botao

                    );

                }
            );


            alternativas.appendChild(
                botao
            );

        }
    );


    botaoAnterior.disabled =
    indiceQuestao === 0;


    if(
        indiceQuestao
        ===
        questoesNivel.length - 1
    ){

        botaoProxima.textContent =
        "FINALIZAR NÍVEL";

    }

    else{

        botaoProxima.textContent =
        "PRÓXIMA →";

    }

}


// ========================================
// RESPONDER QUESTÃO DE TREINO
// ========================================

function responderTreino(
    questao,
    resposta,
    botaoSelecionado
){

    /*
       Se já acertou, não permite
       responder novamente.
    */

    if(questaoAtualAcertada){

        return;

    }


    const botoes =
    alternativas.querySelectorAll(
        ".alternativa-btn"
    );


    /*
       Bloqueamos enquanto mostramos
       o resultado.
    */

    botoes.forEach(
        botao =>{

            botao.disabled =
            true;

        }
    );


    const acertou =
    resposta === questao.correta;


    registrarTentativa(
        questao
    );


    if(acertou){

        // ===============================
        // ACERTO
        // ===============================

        questaoAtualAcertada =
        true;


        botaoSelecionado.classList.add(
            "correta"
        );


        document.getElementById(
            "resultadoResposta"
        ).textContent =
        "RESPOSTA CORRETA";


        document.getElementById(
            "explicacaoResposta"
        ).textContent =
        questao.explicacao;


        resolucao.classList.add(
            "ativa"
        );


        /*
           Registra acerto e XP
           apenas uma vez.
        */

        registrarAcerto(
            questao
        );


        /*
           Agora pode passar.
        */

        botaoProxima.disabled =
        false;


        botaoProxima.classList.remove(
            "bloqueado"
        );


        atualizarEstatisticas();

    }

    else{

        // ===============================
        // ERRO
        // ===============================

        botaoSelecionado.classList.add(
            "errada"
        );


        /*
           NÃO mostramos a alternativa
           correta colorida.

           Assim o estudante lê
           a explicação e tenta
           novamente.
        */


        document.getElementById(
            "resultadoResposta"
        ).textContent =
        "RESPOSTA INCORRETA";


        document.getElementById(
            "explicacaoResposta"
        ).textContent =

        questao.explicacao
        +
        " Leia a explicação e tente novamente.";


        resolucao.classList.add(
            "ativa"
        );


        /*
           Continua proibido avançar.
        */

        botaoProxima.disabled =
        true;


        botaoProxima.classList.add(
            "bloqueado"
        );


        atualizarEstatisticas();


        /*
           Depois de um pequeno tempo,
           libera nova tentativa.
        */

        setTimeout(
            ()=>{

                if(
                    questaoAtualAcertada
                ){

                    return;

                }


                botoes.forEach(
                    botao =>{

                        botao.disabled =
                        false;


                        botao.classList.remove(
                            "errada",
                            "correta"
                        );

                    }
                );


                document.getElementById(
                    "resultadoResposta"
                ).textContent =
                "TENTE NOVAMENTE";


                document.getElementById(
                    "explicacaoResposta"
                ).textContent =

                questao.explicacao;

            },
            1200
        );

    }

}


// ========================================
// REGISTRAR QUE TENTOU
// ========================================

function registrarTentativa(
    questao
){

    const chave =
    String(
        questao.id
    );


    /*
       Respondidas conta questões únicas,
       não quantidade de cliques.
    */

    if(
        !progresso.respondidas.includes(
            chave
        )
    ){

        progresso.respondidas.push(
            chave
        );

    }


    salvarProgressoQuestoes();

}


// ========================================
// REGISTRAR ACERTO
// ========================================

function registrarAcerto(
    questao
){

    const chave =
    String(
        questao.id
    );


    /*
       XP somente no primeiro acerto
       dessa questão.
    */

    if(
        progresso.acertos.includes(
            chave
        )
    ){

        return;

    }


    progresso.acertos.push(
        chave
    );


    const xp =
    xpPorNivel(
        questao.nivel
    );


    progresso.xpObtido +=
    xp;


    adicionarXP(
        xp
    );


    salvarProgressoQuestoes();

}


// ========================================
// SALVAR PROGRESSO
// ========================================

function salvarProgressoQuestoes(){

    localStorage.setItem(

        "progressoQuestoes",

        JSON.stringify(
            progresso
        )

    );

}


// ========================================
// XP POR NÍVEL
// ========================================

function xpPorNivel(
    nivel
){

    if(nivel === "facil"){

        return 5;

    }


    if(nivel === "medio"){

        return 8;

    }


    if(nivel === "dificil"){

        return 12;

    }


    return 15;

}


// ========================================
// ADICIONAR XP
// ========================================

function adicionarXP(
    valor
){

    let aluno =
    JSON.parse(
        localStorage.getItem(
            "dadosAluno"
        )
    )
    ||
    {
        nivel:1,
        xp:0,
        xpMaximo:100
    };


    aluno.xp +=
    valor;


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

        JSON.stringify(
            aluno
        )

    );

}


// ========================================
// QUESTÃO ANTERIOR
// ========================================

botaoAnterior.addEventListener(
    "click",
    ()=>{

        if(
            indiceQuestao > 0
        ){

            indiceQuestao--;

            mostrarQuestao();

        }

    }
);


// ========================================
// PRÓXIMA QUESTÃO
// ========================================

botaoProxima.addEventListener(
    "click",
    ()=>{

        /*
           TRAVA PRINCIPAL:

           não passa sem acertar.
        */

        if(
            !questaoAtualAcertada
        ){

            return;

        }


        if(
            indiceQuestao
            <
            questoesNivel.length - 1
        ){

            indiceQuestao++;

            mostrarQuestao();

        }

        else{

            finalizarNivel();

        }

    }
);


// ========================================
// FINALIZAR NÍVEL
// ========================================

function finalizarNivel(){

    const nivel =
    nomeNivel(
        nivelAtual
    );


    document.getElementById(
        "questaoEnunciado"
    ).textContent =

    `${nivel} CONCLUÍDO`;


    document.getElementById(
        "questaoTema"
    ).textContent =
    "LEVEL COMPLETE";


    document.getElementById(
        "questaoOrigem"
    ).textContent =
    "TERMOLAB OS";


    alternativas.innerHTML = `

        <div class="nivel-concluido">

            <span>
                LEVEL CLEAR_
            </span>

            <strong>
                ${questoesNivel.length}
                QUESTÕES CONCLUÍDAS
            </strong>

            <p>
                Você acertou todas as questões
                necessárias para concluir este nível.
            </p>

        </div>

    `;


    resolucao.classList.remove(
        "ativa"
    );


    botaoProxima.disabled =
    false;


    botaoProxima.classList.remove(
        "bloqueado"
    );


    botaoProxima.textContent =
    "RECOMEÇAR NÍVEL";


    questaoAtualAcertada =
    true;


    /*
       O próximo clique reinicia.
    */

    botaoProxima.onclick =
    ()=>{

        botaoProxima.onclick =
        null;


        questoesNivel =
        embaralhar(
            [...questoesNivel]
        );


        indiceQuestao = 0;

        mostrarQuestao();

    };

}


// ========================================
// ESTATÍSTICAS
// ========================================

function atualizarEstatisticas(){

    const respondidas =
    progresso.respondidas.length;


    const acertos =
    progresso.acertos.length;


    const precisao =

    respondidas > 0

    ?

    Math.round(

        (
            acertos
            /
            respondidas
        )

        * 100

    )

    :

    0;


    document.getElementById(
        "statRespondidas"
    ).textContent =
    respondidas;


    document.getElementById(
        "statAcertos"
    ).textContent =
    acertos;


    document.getElementById(
        "statPrecisao"
    ).textContent =
    precisao + "%";

}


// ========================================
// EMBARALHAR ARRAY
// ========================================

function embaralhar(
    array
){

    for(
        let i =
        array.length - 1;

        i > 0;

        i--
    ){

        const j =
        Math.floor(

            Math.random()
            *
            (i + 1)

        );


        [
            array[i],
            array[j]
        ]
        =
        [
            array[j],
            array[i]
        ];

    }


    return array;

}


// ========================================
// PREPARAR ALTERNATIVAS DA PROVA
// ========================================

function prepararQuestaoProva(
    questao
){

    const opcoes =
    questao.alternativas.map(
        (texto,index)=>({

            texto:texto,

            correta:
            index === questao.correta

        })
    );


    return {

        ...questao,

        alternativasProva:
        embaralhar(
            opcoes
        )

    };

}


// ========================================
// INICIAR PROVA
// ========================================

document.getElementById(
    "iniciarProva"
)
.addEventListener(
    "click",
    iniciarProva
);


function iniciarProva(){

    if(
        estaBloqueado()
    ){

        atualizarControleProva();

        return;

    }


    /*
       Cada prova recebe 10 questões
       aleatórias das 80.
    */

    provaQuestoes =

    embaralhar(
        [...bancoQuestoes]
    )
    .slice(
        0,
        10
    )
    .map(
        prepararQuestaoProva
    );


    provaIndice =
    0;


    provaAcertos =
    0;


    provaRespondida =
    false;


    document.getElementById(
        "provaIntro"
    ).style.display =
    "none";


    document.getElementById(
        "resultadoProva"
    ).classList.remove(
        "ativa"
    );


    document.getElementById(
        "provaExecucao"
    ).classList.add(
        "ativa"
    );


    mostrarQuestaoProva();

}


// ========================================
// MOSTRAR QUESTÃO DA PROVA
// ========================================

function mostrarQuestaoProva(){

    const questao =
    provaQuestoes[
        provaIndice
    ];


    provaRespondida =
    false;


    const avancar =
    document.getElementById(
        "provaAvancar"
    );


    avancar.disabled =
    true;


    avancar.textContent =

    provaIndice === 9

    ?

    "FINALIZAR PROVA"

    :

    "PRÓXIMA QUESTÃO";


    document.getElementById(
        "provaNumero"
    ).textContent =

    `QUESTÃO ${String(provaIndice + 1).padStart(2,"0")} / 10`;


    document.getElementById(
        "provaBarraPreenchimento"
    ).style.width =

    `${((provaIndice + 1) / 10) * 100}%`;


    document.getElementById(
        "provaOrigem"
    ).textContent =
    questao.origem;


    document.getElementById(
        "provaEnunciado"
    ).textContent =
    questao.enunciado;


    const container =
    document.getElementById(
        "provaAlternativas"
    );


    container.innerHTML =
    "";


    questao.alternativasProva.forEach(
        (alternativa,index)=>{


            const botao =
            document.createElement(
                "button"
            );


            botao.type =
            "button";


            botao.className =
            "alternativa-btn";


            botao.textContent =

            `${String.fromCharCode(65 + index)}) ${alternativa.texto}`;


            botao.addEventListener(
                "click",
                ()=>{

                    responderProva(
                        alternativa,
                        botao
                    );

                }
            );


            container.appendChild(
                botao
            );

        }
    );

}


// ========================================
// RESPONDER PROVA
// ========================================

function responderProva(
    alternativa,
    botaoSelecionado
){

    if(
        provaRespondida
    ){

        return;

    }


    provaRespondida =
    true;


    const botoes =
    document
    .getElementById(
        "provaAlternativas"
    )
    .querySelectorAll(
        ".alternativa-btn"
    );


    botoes.forEach(
        botao =>{

            botao.disabled =
            true;

        }
    );


    /*
       NO MODO PROVA:

       não mostramos se acertou,
       não mostramos resposta,
       não mostramos explicação.
    */


    botaoSelecionado.classList.add(
        "selecionada"
    );


    if(
        alternativa.correta
    ){

        provaAcertos++;

    }


    document.getElementById(
        "provaAvancar"
    ).disabled =
    false;

}


// ========================================
// AVANÇAR NA PROVA
// ========================================

document.getElementById(
    "provaAvancar"
)
.addEventListener(
    "click",
    ()=>{

        if(
            !provaRespondida
        ){

            return;

        }


        if(
            provaIndice < 9
        ){

            provaIndice++;

            mostrarQuestaoProva();

        }

        else{

            finalizarProva();

        }

    }
);


// ========================================
// FINALIZAR PROVA
// ========================================

function finalizarProva(){

    const porcentagem =
    provaAcertos * 10;


    const aprovado =
    porcentagem >= 60;


    let xpRecebido =
    0;


    if(
        aprovado
    ){

        /*
           Passou:
           zera o contador
           de falhas.
        */

        controleSimulado
        .tentativasFalhas =
        0;


        controleSimulado
        .bloqueadoAte =
        null;


        xpRecebido =
        50;


        adicionarXP(
            50
        );

    }

    else{

        controleSimulado
        .tentativasFalhas++;


        /*
           Terceira nota abaixo
           de 60%.
        */

        if(
            controleSimulado
            .tentativasFalhas
            >= 3
        ){

            controleSimulado
            .bloqueadoAte =

            Date.now()

            +

            (
                15
                *
                60
                *
                1000
            );

        }

    }


    progresso
    .simuladosConcluidos
    .push({

        data:
        Date.now(),

        nota:
        porcentagem,

        acertos:
        provaAcertos

    });


    salvarControle();

    salvarProgressoQuestoes();


    mostrarResultadoProva(

        porcentagem,
        aprovado,
        xpRecebido

    );

}


// ========================================
// RESULTADO DA PROVA
// ========================================

function mostrarResultadoProva(
    porcentagem,
    aprovado,
    xp
){

    document.getElementById(
        "provaExecucao"
    ).classList.remove(
        "ativa"
    );


    const resultado =
    document.getElementById(
        "resultadoProva"
    );


    resultado.classList.add(
        "ativa"
    );


    const status =
    document.getElementById(
        "resultadoStatus"
    );


    status.textContent =

    aprovado

    ?

    "APROVADO"

    :

    "ABAIXO DE 60%";


    status.classList.toggle(
        "reprovado",
        !aprovado
    );


    document.getElementById(
        "resultadoNota"
    ).textContent =
    porcentagem + "%";


    document.getElementById(
        "resultadoAcertos"
    ).textContent =

    `${provaAcertos} / 10`;


    document.getElementById(
        "resultadoXP"
    ).textContent =

    `+${xp} XP`;


    document.getElementById(
        "resultadoFalhas"
    ).textContent =

    `${controleSimulado.tentativasFalhas} / 3`;


    if(
        aprovado
    ){

        document.getElementById(
            "resultadoTexto"
        ).textContent =

        "Você atingiu pelo menos 60% de aproveitamento. O contador de tentativas insuficientes foi zerado.";

    }

    else if(
        controleSimulado
        .tentativasFalhas >= 3
    ){

        document.getElementById(
            "resultadoTexto"
        ).textContent =

        "Esta foi sua terceira tentativa abaixo de 60%. O modo prova ficará bloqueado por 15 minutos.";

    }

    else{

        document.getElementById(
            "resultadoTexto"
        ).textContent =

        `Você ficou abaixo de 60%. Tentativa insuficiente ${controleSimulado.tentativasFalhas} de 3.`;

    }


    atualizarEstatisticas();

}


// ========================================
// NOVA TENTATIVA
// ========================================

document.getElementById(
    "novaTentativa"
)
.addEventListener(
    "click",
    ()=>{

        voltarInicioProva();

        atualizarControleProva();

    }
);


function voltarInicioProva(){

    document.getElementById(
        "provaExecucao"
    ).classList.remove(
        "ativa"
    );


    document.getElementById(
        "resultadoProva"
    ).classList.remove(
        "ativa"
    );


    document.getElementById(
        "provaIntro"
    ).style.display =
    "block";

}


// ========================================
// VERIFICAR BLOQUEIO
// ========================================

function estaBloqueado(){

    if(
        !controleSimulado
        .bloqueadoAte
    ){

        return false;

    }


    if(
        Date.now()
        >=
        controleSimulado
        .bloqueadoAte
    ){

        /*
           Passaram 15 minutos.
        */

        controleSimulado
        .tentativasFalhas =
        0;


        controleSimulado
        .bloqueadoAte =
        null;


        salvarControle();


        return false;

    }


    return true;

}


// ========================================
// ATUALIZAR CONTROLE DA PROVA
// ========================================

function atualizarControleProva(){

    const bloqueio =
    document.getElementById(
        "provaBloqueio"
    );


    const iniciar =
    document.getElementById(
        "iniciarProva"
    );


    document.getElementById(
        "tentativasFalhas"
    ).textContent =

    `${controleSimulado.tentativasFalhas} / 3`;


    if(
        intervaloBloqueio
    ){

        clearInterval(
            intervaloBloqueio
        );

    }


    if(
        estaBloqueado()
    ){

        bloqueio.classList.add(
            "ativo"
        );


        iniciar.disabled =
        true;


        atualizarRelogioBloqueio();


        intervaloBloqueio =
        setInterval(

            atualizarRelogioBloqueio,

            1000

        );

    }

    else{

        bloqueio.classList.remove(
            "ativo"
        );


        iniciar.disabled =
        false;

    }

}


// ========================================
// CONTADOR DE 15 MIN
// ========================================

function atualizarRelogioBloqueio(){

    if(
        !estaBloqueado()
    ){

        if(
            intervaloBloqueio
        ){

            clearInterval(
                intervaloBloqueio
            );

        }


        atualizarControleProva();

        return;

    }


    const restante =

    controleSimulado
    .bloqueadoAte

    -

    Date.now();


    const minutos =
    Math.floor(
        restante
        /
        60000
    );


    const segundos =
    Math.floor(

        (
            restante
            %
            60000
        )

        /

        1000

    );


    document.getElementById(
        "tempoBloqueio"
    ).textContent =

    `${String(minutos).padStart(2,"0")}:${String(segundos).padStart(2,"0")}`;

}


// ========================================
// SALVAR CONTROLE
// ========================================

function salvarControle(){

    localStorage.setItem(

        "controleSimulado",

        JSON.stringify(
            controleSimulado
        )

    );

}


// ========================================
// LINK DIRETO VESTIBULAR
// ========================================

if(
    window.location.hash
    ===
    "#vestibulares"
){

    setTimeout(
        ()=>{

            selecionarNivel(
                "vestibular"
            );

        },
        500
    );

}


// ========================================
// INICIAR
// ========================================

carregarQuestoes();