// ========================================
// TERMOLAB OS
// LOGIN + CHARACTER CREATOR
// ========================================


// ========================================
// PERFIL EXISTENTE
// ========================================

let perfilExistente =
JSON.parse(
    localStorage.getItem(
        "perfilTermoLab"
    )
);


let corSelecionada =
"#6c55ff";


let peleSelecionada =
"#e7bd9c";


let cabeloSelecionado =
"curto";



// ========================================
// ELEMENTOS
// ========================================

const nomeAluno =
document.getElementById(
    "nomeAluno"
);


const nomePreview =
document.getElementById(
    "nomePreview"
);


const personagem =
document.getElementById(
    "personagemPreview"
);


const cabeloTras =
document.getElementById(
    "cabeloTras"
);


const cabeloFrente =
document.getElementById(
    "cabeloFrente"
);


const botoesCor =
document.querySelectorAll(
    ".cor-personagem"
);


const botoesPele =
document.querySelectorAll(
    ".pele-personagem"
);


const botoesCabelo =
document.querySelectorAll(
    ".cabelo-btn"
);


const botaoEntrar =
document.getElementById(
    "entrarTermolab"
);


const erroLogin =
document.getElementById(
    "erroLogin"
);



// ========================================
// CARREGAR PERFIL EXISTENTE
// ========================================

function verificarPerfilExistente(){


    if(!perfilExistente){

        return;

    }


    // NOME

    nomeAluno.value =
    perfilExistente.nome;


    nomePreview.textContent =
    perfilExistente.nome
    .toUpperCase();



    // PERSONAGEM

    if(perfilExistente.personagem){


        corSelecionada =

        perfilExistente
        .personagem
        .cor
        ||
        "#6c55ff";


        peleSelecionada =

        perfilExistente
        .personagem
        .pele
        ||
        "#e7bd9c";


        cabeloSelecionado =

        perfilExistente
        .personagem
        .cabelo
        ||
        "curto";

    }


    /*
       Como já existe conta,
       o botão agora é de LOGIN.
    */

    botaoEntrar.textContent =
    "ENTRAR NO TERMOLAB";


    nomeAluno.disabled =
    true;


    atualizarPersonagem();

    atualizarCabelo();

    marcarOpcoes();


    /*
       Também travamos a edição
       da aparência na tela de login.

       Edição será feita no PERFIL.
    */

    botoesCor.forEach(
        botao =>
        botao.disabled = true
    );


    botoesPele.forEach(
        botao =>
        botao.disabled = true
    );


    botoesCabelo.forEach(
        botao =>
        botao.disabled = true
    );

}



// ========================================
// NOME
// ========================================

nomeAluno.addEventListener(
    "input",
    ()=>{


        const nome =
        nomeAluno.value.trim();


        nomePreview.textContent =

        nome === ""

        ?

        "PLAYER_01"

        :

        nome.toUpperCase();

    }
);



// ========================================
// COR
// ========================================

botoesCor.forEach((botao)=>{


    botao.addEventListener(
        "click",
        ()=>{


            if(perfilExistente){
                return;
            }


            corSelecionada =
            botao.dataset.cor;


            atualizarPersonagem();

            marcarOpcoes();

        }
    );

});



// ========================================
// PELE
// ========================================

botoesPele.forEach((botao)=>{


    botao.addEventListener(
        "click",
        ()=>{


            if(perfilExistente){
                return;
            }


            peleSelecionada =
            botao.dataset.pele;


            atualizarPersonagem();

            marcarOpcoes();

        }
    );

});



// ========================================
// CABELO
// ========================================

botoesCabelo.forEach((botao)=>{


    botao.addEventListener(
        "click",
        ()=>{


            if(perfilExistente){
                return;
            }


            cabeloSelecionado =
            botao.dataset.cabelo;


            atualizarCabelo();

            marcarOpcoes();

        }
    );

});



// ========================================
// PERSONAGEM
// ========================================

function atualizarPersonagem(){


    personagem.style.setProperty(

        "--personagem-cor",

        corSelecionada

    );


    personagem.style.setProperty(

        "--personagem-pele",

        peleSelecionada

    );

}



// ========================================
// CABELO
// ========================================

function atualizarCabelo(){


    cabeloTras.className =
    "cabelo-tras";


    cabeloFrente.className =
    "cabelo-frente";


    cabeloTras.classList.add(

        `cabelo-tras-${cabeloSelecionado}`

    );


    cabeloFrente.classList.add(

        `cabelo-frente-${cabeloSelecionado}`

    );

}



// ========================================
// MARCAR OPÇÕES
// ========================================

function marcarOpcoes(){


    botoesCor.forEach(
        botao =>{

            botao.classList.toggle(

                "ativa",

                botao.dataset.cor
                ===
                corSelecionada

            );

        }
    );


    botoesPele.forEach(
        botao =>{

            botao.classList.toggle(

                "ativa",

                botao.dataset.pele
                ===
                peleSelecionada

            );

        }
    );


    botoesCabelo.forEach(
        botao =>{

            botao.classList.toggle(

                "ativo",

                botao.dataset.cabelo
                ===
                cabeloSelecionado

            );

        }
    );

}



// ========================================
// ENTRAR / CRIAR
// ========================================

botaoEntrar.addEventListener(
    "click",
    entrarOuCriar
);


function entrarOuCriar(){


    // ====================================
    // LOGIN EXISTENTE
    // ====================================

    if(perfilExistente){


        localStorage.setItem(

            "usuarioTermoLabAtivo",

            "true"

        );


        window.location.replace(
            "index.html"
        );


        return;

    }



    // ====================================
    // NOVO PERFIL
    // ====================================

    const nome =
    nomeAluno.value.trim();


    if(nome.length < 2){

        erroLogin.textContent =
        "Digite um nome com pelo menos 2 caracteres.";

        nomeAluno.focus();

        return;

    }


    erroLogin.textContent = "";


    const perfil = {

        nome:nome,

        personagem:{

            cor:
            corSelecionada,

            pele:
            peleSelecionada,

            cabelo:
            cabeloSelecionado

        },

        criadoEm:
        Date.now(),

        atualizadoEm:
        Date.now()

    };


    localStorage.setItem(

        "perfilTermoLab",

        JSON.stringify(perfil)

    );


    localStorage.setItem(

        "usuarioTermoLabAtivo",

        "true"

    );



    // XP

    localStorage.setItem(

        "dadosAluno",

        JSON.stringify({

            nivel:1,

            xp:0,

            xpMaximo:100

        })

    );



    // CURSO

    localStorage.setItem(

        "progressoTermometria",

        JSON.stringify({

            concluidas:[],

            faseAtual:1

        })

    );



    // QUESTÕES

    localStorage.setItem(

        "progressoQuestoes",

        JSON.stringify({

            respondidas:[],

            acertos:[],

            xpObtido:0,

            simuladosConcluidos:[]

        })

    );



    // CONVERSÕES

    localStorage.setItem(

        "treinoConversoes",

        JSON.stringify({

            concluidas:[]

        })

    );


    window.location.replace(
        "index.html"
    );

}



// ========================================
// ENTER
// ========================================

nomeAluno.addEventListener(
    "keydown",
    (evento)=>{


        if(evento.key === "Enter"){

            entrarOuCriar();

        }

    }
);



// ========================================
// INICIAR
// ========================================

atualizarPersonagem();

atualizarCabelo();

verificarPerfilExistente();