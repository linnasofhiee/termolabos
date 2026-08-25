// ========================================
// TERMOLAB OS
// PERFIL
// CURSO COM 10 FASES
// ========================================


// ========================================
// PERFIL
// ========================================

let perfil =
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
// COMPATIBILIDADE
// ========================================

if(!perfil.personagem){

    perfil.personagem = {};

}


if(!perfil.personagem.cor){

    perfil.personagem.cor =
    "#6c55ff";

}


if(!perfil.personagem.pele){

    perfil.personagem.pele =
    "#e7bd9c";

}


if(!perfil.personagem.cabelo){

    perfil.personagem.cabelo =
    "curto";

}



// ========================================
// DADOS
// ========================================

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



let progressoCurso =
JSON.parse(
    localStorage.getItem(
        "progressoTermometria"
    )
)
||
{
    concluidas:[],
    faseAtual:1
};



let progressoQuestoes =
JSON.parse(
    localStorage.getItem(
        "progressoQuestoes"
    )
)
||
{
    respondidas:[],
    acertos:[],
    xpObtido:0
};



let treinoConversoes =
JSON.parse(
    localStorage.getItem(
        "treinoConversoes"
    )
)
||
{
    concluidas:[]
};



// ========================================
// GARANTIR ARRAYS
// ========================================

if(
    !Array.isArray(
        progressoCurso.concluidas
    )
){

    progressoCurso.concluidas = [];

}


if(
    !Array.isArray(
        progressoQuestoes.respondidas
    )
){

    progressoQuestoes.respondidas = [];

}


if(
    !Array.isArray(
        progressoQuestoes.acertos
    )
){

    progressoQuestoes.acertos = [];

}


if(
    !Array.isArray(
        treinoConversoes.concluidas
    )
){

    treinoConversoes.concluidas = [];

}



// ========================================
// CURSO
// ========================================

const TOTAL_FASES =
10;



// ========================================
// VARIÁVEIS DE EDIÇÃO
// ========================================

let corEditada =
perfil.personagem.cor;


let peleEditada =
perfil.personagem.pele;


let cabeloEditado =
perfil.personagem.cabelo;



// ========================================
// ELEMENTOS
// ========================================

const personagemPerfil =
document.getElementById(
    "personagemPerfil"
);


const cabeloTras =
document.getElementById(
    "perfilCabeloTras"
);


const cabeloFrente =
document.getElementById(
    "perfilCabeloFrente"
);


const editarNome =
document.getElementById(
    "editarNome"
);


const feedbackPerfil =
document.getElementById(
    "feedbackPerfil"
);



// ========================================
// CARREGAR PERFIL
// ========================================

function carregarPerfil(){

    document.getElementById(
        "nomePerfil"
    ).textContent =
    perfil.nome;


    document.getElementById(
        "saudacaoPerfil"
    ).textContent =
    `Olá, ${perfil.nome}!`;


    editarNome.value =
    perfil.nome;


    atualizarPersonagem();

    atualizarEstatisticas();

    marcarOpcoesAtuais();

}



// ========================================
// PERSONAGEM
// ========================================

function atualizarPersonagem(){

    personagemPerfil.style.setProperty(

        "--personagem-cor",

        corEditada

    );


    personagemPerfil.style.setProperty(

        "--personagem-pele",

        peleEditada

    );


    cabeloTras.className =
    "cabelo-tras";


    cabeloFrente.className =
    "cabelo-frente";


    cabeloTras.classList.add(

        `cabelo-tras-${cabeloEditado}`

    );


    cabeloFrente.classList.add(

        `cabelo-frente-${cabeloEditado}`

    );

}



// ========================================
// MARCAR OPÇÕES
// ========================================

function marcarOpcoesAtuais(){

    document
    .querySelectorAll(
        ".perfil-cor"
    )
    .forEach(
        botao =>{

            botao.classList.toggle(

                "ativo",

                botao.dataset.cor
                ===
                corEditada

            );

        }
    );


    document
    .querySelectorAll(
        ".perfil-pele"
    )
    .forEach(
        botao =>{

            botao.classList.toggle(

                "ativo",

                botao.dataset.pele
                ===
                peleEditada

            );

        }
    );


    document
    .querySelectorAll(
        ".perfil-cabelo"
    )
    .forEach(
        botao =>{

            botao.classList.toggle(

                "ativo",

                botao.dataset.cabelo
                ===
                cabeloEditado

            );

        }
    );

}



// ========================================
// EDITAR COR
// ========================================

document
.querySelectorAll(
    ".perfil-cor"
)
.forEach(
    botao =>{

        botao.addEventListener(
            "click",
            ()=>{

                corEditada =
                botao.dataset.cor;

                atualizarPersonagem();

                marcarOpcoesAtuais();

            }
        );

    }
);



// ========================================
// EDITAR PELE
// ========================================

document
.querySelectorAll(
    ".perfil-pele"
)
.forEach(
    botao =>{

        botao.addEventListener(
            "click",
            ()=>{

                peleEditada =
                botao.dataset.pele;

                atualizarPersonagem();

                marcarOpcoesAtuais();

            }
        );

    }
);



// ========================================
// EDITAR CABELO
// ========================================

document
.querySelectorAll(
    ".perfil-cabelo"
)
.forEach(
    botao =>{

        botao.addEventListener(
            "click",
            ()=>{

                cabeloEditado =
                botao.dataset.cabelo;

                atualizarPersonagem();

                marcarOpcoesAtuais();

            }
        );

    }
);



// ========================================
// SALVAR PERSONAGEM
// ========================================

document
.getElementById(
    "salvarPersonagem"
)
.addEventListener(
    "click",
    ()=>{

        const novoNome =
        editarNome
        .value
        .trim();


        if(novoNome.length < 2){

            feedbackPerfil.textContent =
            "Digite um nome válido.";

            feedbackPerfil.style.color =
            "#a63350";

            return;

        }


        perfil.nome =
        novoNome;


        perfil.personagem = {

            cor:
            corEditada,

            pele:
            peleEditada,

            cabelo:
            cabeloEditado

        };


        perfil.atualizadoEm =
        Date.now();


        localStorage.setItem(

            "perfilTermoLab",

            JSON.stringify(perfil)

        );


        document.getElementById(
            "nomePerfil"
        ).textContent =
        perfil.nome;


        document.getElementById(
            "saudacaoPerfil"
        ).textContent =
        `Olá, ${perfil.nome}!`;


        feedbackPerfil.textContent =
        "Alterações salvas com sucesso.";


        feedbackPerfil.style.color =
        "#347e66";

    }
);



// ========================================
// ESTATÍSTICAS
// ========================================

function atualizarEstatisticas(){

    const nivel =
    aluno.nivel || 1;


    const xp =
    aluno.xp || 0;


    const xpMaximo =
    aluno.xpMaximo || 100;



    // NÍVEL

    document.getElementById(
        "perfilNivel"
    ).textContent =

    String(nivel)
    .padStart(
        2,
        "0"
    );



    // XP

    document.getElementById(
        "perfilXP"
    ).textContent =

    `${xp} / ${xpMaximo}`;


    document.getElementById(
        "perfilXpTexto"
    ).textContent =

    `${xp} / ${xpMaximo} XP`;



    const porcentagemXP =

    Math.min(

        100,

        (xp / xpMaximo) * 100

    );


    document.getElementById(
        "perfilXpBarra"
    ).style.width =

    porcentagemXP + "%";



    // ====================================
    // CURSO — AGORA 10 FASES
    // ====================================

    progressoCurso.concluidas =

    progressoCurso.concluidas.filter(

        id =>
        Number.isInteger(id)
        &&
        id >= 1
        &&
        id <= TOTAL_FASES

    );


    const fasesConcluidas =
    progressoCurso
    .concluidas
    .length;


    document.getElementById(
        "perfilFases"
    ).textContent =

    `${fasesConcluidas} / ${TOTAL_FASES}`;



    const percentualCurso =

    Math.round(

        (
            fasesConcluidas
            /
            TOTAL_FASES
        )

        * 100

    );


    document.getElementById(
        "desempenhoCurso"
    ).textContent =

    percentualCurso + "%";



    // ====================================
    // QUESTÕES
    // ====================================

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


    document.getElementById(
        "perfilPrecisao"
    ).textContent =
    precisao + "%";


    document.getElementById(
        "desempenhoQuestoes"
    ).textContent =
    respondidas;


    document.getElementById(
        "desempenhoAcertos"
    ).textContent =
    acertos;



    // ====================================
    // CONVERSÕES
    // ====================================

    const conversoes =

    treinoConversoes
    .concluidas
    .length;


    document.getElementById(
        "desempenhoConversoes"
    ).textContent =

    `${conversoes} / 6`;



    // SALVAR MIGRAÇÃO

    localStorage.setItem(

        "progressoTermometria",

        JSON.stringify(
            progressoCurso
        )

    );

}



// ========================================
// MODAL
// ========================================

const modal =
document.getElementById(
    "modalConta"
);


const modalTitulo =
document.getElementById(
    "modalTitulo"
);


const modalTexto =
document.getElementById(
    "modalTexto"
);


const confirmarModal =
document.getElementById(
    "confirmarModal"
);


let acaoModal =
null;



function abrirModal(
    titulo,
    texto,
    acao
){

    modalTitulo.textContent =
    titulo;


    modalTexto.textContent =
    texto;


    acaoModal =
    acao;


    modal.classList.add(
        "ativo"
    );

}



function fecharModal(){

    modal.classList.remove(
        "ativo"
    );


    acaoModal =
    null;

}



document
.getElementById(
    "cancelarModal"
)
.addEventListener(
    "click",
    fecharModal
);



confirmarModal.addEventListener(
    "click",
    ()=>{

        if(acaoModal){

            acaoModal();

        }

    }
);



// ========================================
// SAIR
// ========================================

document
.getElementById(
    "sairConta"
)
.addEventListener(
    "click",
    ()=>{

        abrirModal(

            "Sair da conta",

            "Seu perfil, XP e progresso continuarão salvos neste dispositivo. Deseja encerrar a sessão?",

            ()=>{

                localStorage.removeItem(
                    "usuarioTermoLabAtivo"
                );


                window.location.replace(
                    "login.html"
                );

            }

        );

    }
);



// ========================================
// NOVA CONTA
// ========================================

document
.getElementById(
    "novaConta"
)
.addEventListener(
    "click",
    ()=>{

        abrirModal(

            "Criar nova conta",

            "A versão atual mantém um perfil por navegador. O perfil e o progresso atuais serão removidos para iniciar outro estudante.",

            ()=>{

                apagarDadosAluno();


                window.location.replace(
                    "login.html"
                );

            }

        );

    }
);



// ========================================
// APAGAR CONTA
// ========================================

document
.getElementById(
    "apagarConta"
)
.addEventListener(
    "click",
    ()=>{

        abrirModal(

            "Apagar conta",

            "Esta ação removerá permanentemente perfil, XP, progresso das 10 fases, questões, conversões e simulados deste navegador.",

            ()=>{

                apagarDadosAluno();


                window.location.replace(
                    "login.html"
                );

            }

        );

    }
);



// ========================================
// APAGAR DADOS
// ========================================

function apagarDadosAluno(){

    const chaves = [

        "perfilTermoLab",

        "usuarioTermoLabAtivo",

        "dadosAluno",

        "progressoTermometria",

        "progressoQuestoes",

        "treinoConversoes",

        "controleSimulado"

    ];


    chaves.forEach(
        chave =>{

            localStorage.removeItem(
                chave
            );

        }
    );

}



// ========================================
// INICIAR
// ========================================

carregarPerfil();