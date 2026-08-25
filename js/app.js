// ========================================
// TERMOLAB OS
// HOME DASHBOARD
// CURSO COM 10 FASES
// ========================================


// ========================================
// PERFIL
// ========================================

const perfil =
JSON.parse(
    localStorage.getItem(
        "perfilTermoLab"
    )
);


if(!perfil){

    window.location.replace(
        "login.html"
    );

}



// ========================================
// DADOS DO ALUNO
// ========================================

let aluno =
JSON.parse(
    localStorage.getItem(
        "dadosAluno"
    )
);


if(!aluno){

    aluno = {

        nivel:1,

        xp:0,

        xpMaximo:100

    };


    localStorage.setItem(

        "dadosAluno",

        JSON.stringify(aluno)

    );

}



// ========================================
// PROGRESSO DO CURSO
// ========================================

let progressoCurso =
JSON.parse(
    localStorage.getItem(
        "progressoTermometria"
    )
);


if(!progressoCurso){

    progressoCurso = {

        concluidas:[],

        faseAtual:1

    };

}


if(
    !Array.isArray(
        progressoCurso.concluidas
    )
){

    progressoCurso.concluidas =
    [];

}



// ========================================
// QUESTÕES
// ========================================

let progressoQuestoes =
JSON.parse(
    localStorage.getItem(
        "progressoQuestoes"
    )
);


if(!progressoQuestoes){

    progressoQuestoes = {

        respondidas:[],

        acertos:[],

        xpObtido:0,

        simuladosConcluidos:[]

    };

}


if(
    !Array.isArray(
        progressoQuestoes.respondidas
    )
){

    progressoQuestoes.respondidas =
    [];

}


if(
    !Array.isArray(
        progressoQuestoes.acertos
    )
){

    progressoQuestoes.acertos =
    [];

}



// ========================================
// TREINO DE CONVERSÕES
// ========================================

let treinoConversoes =
JSON.parse(
    localStorage.getItem(
        "treinoConversoes"
    )
);


if(!treinoConversoes){

    treinoConversoes = {

        concluidas:[]

    };

}


if(
    !Array.isArray(
        treinoConversoes.concluidas
    )
){

    treinoConversoes.concluidas =
    [];

}



// ========================================
// FASES DO CURSO
// ========================================

const fasesCurso = [

    {
        id:1,

        titulo:
        "Temperatura e sensação térmica",

        descricao:
        "Entenda o que significa temperatura e por que nossos sentidos não são bons instrumentos de medida."
    },


    {
        id:2,

        titulo:
        "Equilíbrio térmico",

        descricao:
        "Compreenda o que acontece quando sistemas em diferentes estados térmicos entram em contato."
    },


    {
        id:3,

        titulo:
        "Termômetros e propriedades termométricas",

        descricao:
        "Descubra como diferentes propriedades físicas podem ser utilizadas para medir temperatura."
    },


    {
        id:4,

        titulo:
        "Termômetro de mercúrio",

        descricao:
        "Entenda o funcionamento histórico do termômetro de mercúrio e da coluna capilar."
    },


    {
        id:5,

        titulo:
        "Escalas Celsius, Fahrenheit e Kelvin",

        descricao:
        "Compare as três principais escalas trabalhadas na Termometria escolar."
    },


    {
        id:6,

        titulo:
        "Conversão entre escalas",

        descricao:
        "Aprenda a relacionar Celsius, Fahrenheit e Kelvin."
    },


    {
        id:7,

        titulo:
        "Variação de temperatura",

        descricao:
        "Aprenda a diferenciar temperatura de variação de temperatura."
    },


    {
        id:8,

        titulo:
        "Escalas arbitrárias e calibração",

        descricao:
        "Entenda como novas escalas podem ser construídas usando pontos de referência."
    },


    {
        id:9,

        titulo:
        "Zero absoluto e escala Kelvin",

        descricao:
        "Conheça o limite inferior da escala termodinâmica de temperatura."
    },


    {
        id:10,

        titulo:
        "Termometria moderna e revisão",

        descricao:
        "Veja como diferentes tecnologias medem temperatura e revise o conteúdo do curso."
    }

];



// ========================================
// MOSTRAR ALUNO
// ========================================

function mostrarAluno(){

    const nome =
    document.getElementById(
        "nomeAlunoHome"
    );


    if(nome){

        nome.textContent =
        perfil.nome.toUpperCase();

    }

}



// ========================================
// XP
// ========================================

function atualizarXP(){

    const nivelElemento =
    document.getElementById(
        "nivel"
    );


    const xpAtualElemento =
    document.getElementById(
        "xpAtual"
    );


    const xpMaximoElemento =
    document.getElementById(
        "xpMaximo"
    );


    const xpBarra =
    document.getElementById(
        "xpBarra"
    );


    if(nivelElemento){

        nivelElemento.textContent =

        String(
            aluno.nivel || 1
        )
        .padStart(
            2,
            "0"
        );

    }


    if(xpAtualElemento){

        xpAtualElemento.textContent =
        aluno.xp || 0;

    }


    if(xpMaximoElemento){

        xpMaximoElemento.textContent =
        aluno.xpMaximo || 100;

    }


    const xp =
    aluno.xp || 0;


    const xpMaximo =
    aluno.xpMaximo || 100;


    const porcentagemXP =

    Math.min(

        100,

        (xp / xpMaximo) * 100

    );


    if(xpBarra){

        xpBarra.style.width =
        porcentagemXP + "%";

    }

}



// ========================================
// CURSO
// ========================================

function atualizarCurso(){

    const total =
    fasesCurso.length;


    /*
       Alguns usuários podem ter
       progresso antigo.

       Removemos IDs inválidos.
    */

    progressoCurso.concluidas =

    progressoCurso.concluidas.filter(

        id =>
        fasesCurso.some(
            fase => fase.id === id
        )

    );


    const concluidas =
    progressoCurso.concluidas.length;


    const porcentagem =

    Math.round(

        (
            concluidas
            /
            total
        )

        * 100

    );


    const aulasElemento =
    document.getElementById(
        "homeAulas"
    );


    if(aulasElemento){

        aulasElemento.textContent =

        `${concluidas} / ${total}`;

    }


    const porcentagemElemento =
    document.getElementById(
        "homeCoursePercentage"
    );


    if(porcentagemElemento){

        porcentagemElemento.textContent =
        porcentagem + "%";

    }


    const liquido =
    document.getElementById(
        "homeThermometerLiquid"
    );


    if(liquido){

        /*
           5% mínimo apenas para
           o líquido ficar visível.
        */

        liquido.style.height =

        Math.max(
            5,
            porcentagem
        )

        + "%";

    }


    atualizarProximaFase();

}



// ========================================
// PRÓXIMA FASE
// ========================================

function atualizarProximaFase(){

    const numeroElemento =
    document.getElementById(
        "proximaFaseNumero"
    );


    const tituloElemento =
    document.getElementById(
        "proximaFaseTitulo"
    );


    const descricaoElemento =
    document.getElementById(
        "proximaFaseDescricao"
    );


    if(
        !numeroElemento
        ||
        !tituloElemento
        ||
        !descricaoElemento
    ){

        return;

    }


    const todasConcluidas =

    progressoCurso
    .concluidas
    .length

    >=

    fasesCurso.length;


    if(todasConcluidas){

        numeroElemento.textContent =
        "10";


        tituloElemento.textContent =
        "Curso concluído";


        descricaoElemento.textContent =

        "Você concluiu as 10 fases de Termometria. Continue praticando no Laboratório, Conversor e Banco de Questões.";


        return;

    }



    /*
       Procura a primeira fase
       que ainda não foi concluída.
    */

    let proximaFase =

    fasesCurso.find(

        fase =>

        !progressoCurso
        .concluidas
        .includes(
            fase.id
        )

    );


    if(!proximaFase){

        proximaFase =
        fasesCurso[0];

    }


    numeroElemento.textContent =

    String(
        proximaFase.id
    )
    .padStart(
        2,
        "0"
    );


    tituloElemento.textContent =
    proximaFase.titulo;


    descricaoElemento.textContent =
    proximaFase.descricao;

}



// ========================================
// QUESTÕES
// ========================================

function atualizarQuestoes(){

    const respondidas =

    progressoQuestoes
    .respondidas
    .length;


    const acertos =

    progressoQuestoes
    .acertos
    .length;


    let precisao = 0;


    if(respondidas > 0){

        precisao =

        Math.round(

            (
                acertos
                /
                respondidas
            )

            * 100

        );

    }


    const precisaoElemento =
    document.getElementById(
        "homePrecisao"
    );


    const questoesElemento =
    document.getElementById(
        "homeQuestoes"
    );


    const acertosElemento =
    document.getElementById(
        "homeAcertos"
    );


    if(precisaoElemento){

        precisaoElemento.textContent =
        precisao + "%";

    }


    if(questoesElemento){

        questoesElemento.textContent =
        respondidas;

    }


    if(acertosElemento){

        acertosElemento.textContent =
        acertos;

    }

}



// ========================================
// CONVERSÕES
// ========================================

function atualizarConversoes(){

    const concluidas =

    treinoConversoes
    .concluidas
    .length;


    const elemento =
    document.getElementById(
        "homeConversoes"
    );


    if(elemento){

        elemento.textContent =

        `${concluidas} / 6`;

    }

}



// ========================================
// SALVAR POSSÍVEL MIGRAÇÃO
// ========================================

function salvarCompatibilidade(){

    localStorage.setItem(

        "progressoTermometria",

        JSON.stringify(
            progressoCurso
        )

    );

}



// ========================================
// INICIAR
// ========================================

function iniciarHome(){

    salvarCompatibilidade();

    mostrarAluno();

    atualizarXP();

    atualizarCurso();

    atualizarQuestoes();

    atualizarConversoes();

}


iniciarHome();