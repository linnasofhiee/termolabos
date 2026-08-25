// ========================================
// TERMOLAB OS
// CURSO DE TERMOMETRIA
// teoria.js
// ========================================


// ========================================
// VARIÁVEIS
// ========================================

let fases = [];

let faseAtual = null;

let acertouCheck = false;


// ========================================
// CARREGAR PROGRESSO
// ========================================

let progresso =
    JSON.parse(
        localStorage.getItem("progressoTermometria")
    );


if (!progresso) {

    progresso = {
        concluidas: [],
        faseAtual: 1
    };

}


if (!Array.isArray(progresso.concluidas)) {

    progresso.concluidas = [];

}


// ========================================
// ELEMENTOS DO HTML
// ========================================

const mapaFases =
    document.getElementById("mapaFases");

const faseConteudo =
    document.getElementById("faseConteudo");

const conteudoTeorico =
    document.getElementById("conteudoTeorico");

const resumoFase =
    document.getElementById("resumoFase");

const checkAlternativas =
    document.getElementById("checkAlternativas");

const checkFeedback =
    document.getElementById("checkFeedback");

const concluirFase =
    document.getElementById("concluirFase");


// ========================================
// CARREGAR O teoria.json
// ========================================

async function carregarCurso() {

    try {

        const resposta =
            await fetch("data/teoria.json");


        if (!resposta.ok) {

            throw new Error(
                "Não foi possível carregar data/teoria.json"
            );

        }


        fases =
            await resposta.json();


        if (!Array.isArray(fases)) {

            throw new Error(
                "O arquivo teoria.json não contém uma lista de fases."
            );

        }


        renderizarMapa();

        atualizarProgresso();

    }

    catch (erro) {

        console.error(
            "Erro ao carregar o curso:",
            erro
        );


        if (mapaFases) {

            mapaFases.innerHTML = `

                <div class="erro-teoria">

                    <strong>
                        COURSE_ERROR_
                    </strong>

                    <p>
                        Não foi possível carregar
                        as fases do curso.
                    </p>

                    <p>
                        Abra o Console do navegador
                        para verificar o erro.
                    </p>

                </div>

            `;

        }

    }

}


// ========================================
// MAPA DAS FASES
// ========================================

function renderizarMapa() {

    if (!mapaFases) {

        console.error(
            "Elemento #mapaFases não encontrado."
        );

        return;

    }


    mapaFases.innerHTML = "";


    fases.forEach((fase) => {

        const card =
            document.createElement("article");


        card.classList.add("fase-card");


        const concluida =
            progresso.concluidas.includes(
                fase.id
            );


        if (concluida) {

            card.classList.add(
                "concluida"
            );

        }


        const numero =
            String(fase.id).padStart(
                2,
                "0"
            );


        card.innerHTML = `

            <span class="numero-fase">
                ${numero}
            </span>

            <h2>
                ${fase.titulo}
            </h2>

            <p>
                ${fase.descricao}
            </p>

            <button type="button">

                ${
                    concluida
                        ? "REVISAR"
                        : "INICIAR"
                }

            </button>

        `;


        const botao =
            card.querySelector(
                "button"
            );


        botao.addEventListener(
            "click",
            () => {

                abrirFase(
                    fase.id
                );

            }
        );


        mapaFases.appendChild(
            card
        );

    });

}


// ========================================
// ABRIR UMA FASE
// ========================================

function abrirFase(id) {

    faseAtual =
        fases.find(
            fase =>
                fase.id === id
        );


    if (!faseAtual) {

        console.error(
            "Fase não encontrada:",
            id
        );

        return;

    }


    acertouCheck = false;


    const arquivoFase =
        document.getElementById(
            "arquivoFase"
        );


    const faseIndicador =
        document.getElementById(
            "faseIndicador"
        );


    const faseTitulo =
        document.getElementById(
            "faseTitulo"
        );


    const faseIntroducao =
        document.getElementById(
            "faseIntroducao"
        );


    if (arquivoFase) {

        arquivoFase.textContent =
            `LESSON_${String(id).padStart(2, "0")}.TXT`;

    }


    if (faseIndicador) {

        faseIndicador.textContent =
            `FASE ${String(id).padStart(2, "0")}`;

    }


    if (faseTitulo) {

        faseTitulo.textContent =
            faseAtual.titulo;

    }


    if (faseIntroducao) {

        faseIntroducao.textContent =
            faseAtual.introducao;

    }


    renderizarConteudo();

    renderizarResumo();

    renderizarCheck();


    const concluida =
        progresso.concluidas.includes(
            faseAtual.id
        );


    if (concluirFase) {

        concluirFase.textContent =
            concluida
                ? "FASE CONCLUÍDA"
                : "CONCLUIR FASE";

    }


    if (faseConteudo) {

        faseConteudo.classList.add(
            "aberta"
        );


        setTimeout(() => {

            faseConteudo.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        }, 80);

    }

}


// ========================================
// RENDERIZAR CONTEÚDO
// ========================================

function renderizarConteudo() {

    if (!conteudoTeorico) {

        console.error(
            "Elemento #conteudoTeorico não encontrado."
        );

        return;

    }


    conteudoTeorico.innerHTML = "";


    if (!Array.isArray(faseAtual.blocos)) {

        return;

    }


    faseAtual.blocos.forEach(
        bloco => {

            switch (bloco.tipo) {

                case "texto":

                    criarTexto(
                        bloco
                    );

                    break;


                case "formula":

                    criarFormula(
                        bloco
                    );

                    break;


                case "exemplo":

                    criarExemplo(
                        bloco
                    );

                    break;


                case "nota":

                    criarNota(
                        bloco
                    );

                    break;


                case "imagem":

                    criarImagem(
                        bloco
                    );

                    break;


                default:

                    console.warn(
                        "Tipo de bloco desconhecido:",
                        bloco.tipo
                    );

            }

        }
    );

}


// ========================================
// BLOCO DE TEXTO
// ========================================

function criarTexto(bloco) {

    const artigo =
        document.createElement(
            "article"
        );


    artigo.classList.add(
        "bloco-teoria"
    );


    let paragrafos = "";


    if (Array.isArray(bloco.paragrafos)) {

        paragrafos =
            bloco.paragrafos
                .map(
                    texto =>
                        `<p>${texto}</p>`
                )
                .join("");

    }


    artigo.innerHTML = `

        <h3>
            ${bloco.titulo || ""}
        </h3>

        ${paragrafos}

    `;


    conteudoTeorico.appendChild(
        artigo
    );

}


// ========================================
// BLOCO DE FÓRMULA
// ========================================

function criarFormula(bloco) {

    const caixa =
        document.createElement(
            "div"
        );


    caixa.classList.add(
        "formula-teoria"
    );


    caixa.innerHTML = `

        <span>
            ${bloco.titulo || "FÓRMULA"}
        </span>

        <strong>
            ${bloco.formula || ""}
        </strong>

    `;


    conteudoTeorico.appendChild(
        caixa
    );

}


// ========================================
// BLOCO DE EXEMPLO
// ========================================

function criarExemplo(bloco) {

    const caixa =
        document.createElement(
            "div"
        );


    caixa.classList.add(
        "exemplo-cotidiano"
    );


    caixa.innerHTML = `

        <span>
            ${bloco.titulo || "EXEMPLO"}
        </span>

        <p>
            ${bloco.texto || ""}
        </p>

    `;


    conteudoTeorico.appendChild(
        caixa
    );

}


// ========================================
// BLOCO DE NOTA
// ========================================

function criarNota(bloco) {

    const caixa =
        document.createElement(
            "div"
        );


    caixa.classList.add(
        "nota-cientifica"
    );


    caixa.innerHTML = `

        <strong>
            ${bloco.titulo || "NOTA"}
        </strong>

        <p>
            ${bloco.texto || ""}
        </p>

    `;


    conteudoTeorico.appendChild(
        caixa
    );

}


// ========================================
// IMAGENS
// ========================================

function criarImagem(bloco) {

    const figura =
        document.createElement(
            "figure"
        );


    figura.classList.add(
        "figura-teoria"
    );


    const imagem =
        document.createElement(
            "img"
        );


    imagem.src =
        bloco.src;


    imagem.alt =
        bloco.alt || "Imagem da aula";


    imagem.loading =
        "lazy";


    const legenda =
        document.createElement(
            "figcaption"
        );


    legenda.textContent =
        bloco.legenda || "";


    imagem.addEventListener(
        "load",
        () => {

            figura.classList.add(
                "imagem-carregada"
            );

        }
    );


    imagem.addEventListener(
        "error",
        () => {

            figura.classList.add(
                "imagem-erro"
            );


            figura.innerHTML = `

                <div class="aviso-imagem">

                    <strong>
                        IMAGE_FILE_NOT_FOUND_
                    </strong>

                    <p>
                        Não foi possível carregar:
                    </p>

                    <code>
                        ${bloco.src}
                    </code>

                </div>

            `;

        }
    );


    figura.appendChild(
        imagem
    );


    if (bloco.legenda) {

        figura.appendChild(
            legenda
        );

    }


    conteudoTeorico.appendChild(
        figura
    );

}


// ========================================
// RESUMO DA FASE
// ========================================

function renderizarResumo() {

    if (!resumoFase) {

        return;

    }


    resumoFase.innerHTML = "";


    if (!Array.isArray(faseAtual.resumo)) {

        return;

    }


    faseAtual.resumo.forEach(
        item => {

            const li =
                document.createElement(
                    "li"
                );


            li.textContent =
                item;


            resumoFase.appendChild(
                li
            );

        }
    );

}


// ========================================
// QUICK CHECK
// ========================================

function renderizarCheck() {

    if (!faseAtual.check) {

        return;

    }


    const check =
        faseAtual.check;


    const checkPergunta =
        document.getElementById(
            "checkPergunta"
        );


    if (checkPergunta) {

        checkPergunta.textContent =
            check.pergunta;

    }


    if (!checkAlternativas) {

        return;

    }


    checkAlternativas.innerHTML = "";


    if (checkFeedback) {

        checkFeedback.textContent = "";

    }


    acertouCheck = false;


    check.alternativas.forEach(
        (texto, index) => {

            const botao =
                document.createElement(
                    "button"
                );


            botao.type =
                "button";


            botao.classList.add(
                "check-alternativa"
            );


            botao.textContent =
                `${String.fromCharCode(65 + index)}) ${texto}`;


            botao.addEventListener(
                "click",
                () => {

                    verificarCheck(
                        index,
                        botao
                    );

                }
            );


            checkAlternativas.appendChild(
                botao
            );

        }
    );

}


// ========================================
// VERIFICAR QUICK CHECK
// ========================================

function verificarCheck(
    resposta,
    botaoSelecionado
) {

    const correta =
        faseAtual.check.correta;


    const botoes =
        checkAlternativas.querySelectorAll(
            ".check-alternativa"
        );


    botoes.forEach(
        botao => {

            botao.disabled =
                true;

        }
    );


    if (resposta === correta) {

        botaoSelecionado
            .classList
            .add(
                "correta"
            );


        if (checkFeedback) {

            checkFeedback.textContent =
                "Resposta correta. Você pode concluir a fase.";

        }


        acertouCheck =
            true;

    }

    else {

        botaoSelecionado
            .classList
            .add(
                "errada"
            );


        if (botoes[correta]) {

            botoes[correta]
                .classList
                .add(
                    "correta"
                );

        }


        if (checkFeedback) {

            checkFeedback.textContent =
                "Resposta incorreta. Revise a aula e tente novamente.";

        }


        acertouCheck =
            false;


        // Permite tentar novamente depois
        setTimeout(() => {

            botoes.forEach(
                botao => {

                    botao.disabled =
                        false;

                    botao.classList.remove(
                        "correta",
                        "errada"
                    );

                }
            );


            if (checkFeedback) {

                checkFeedback.textContent =
                    "Tente novamente.";

            }

        }, 1200);

    }

}


// ========================================
// CONCLUIR FASE
// ========================================

if (concluirFase) {

    concluirFase.addEventListener(
        "click",
        () => {

            if (!faseAtual) {

                return;

            }


            const jaConcluida =
                progresso.concluidas.includes(
                    faseAtual.id
                );


            if (jaConcluida) {

                if (checkFeedback) {

                    checkFeedback.textContent =
                        "Esta fase já foi concluída.";

                }

                return;

            }


            if (!acertouCheck) {

                if (checkFeedback) {

                    checkFeedback.textContent =
                        "Acerte o Quick Check antes de concluir a fase.";

                }

                return;

            }


            progresso.concluidas.push(
                faseAtual.id
            );


            const proximaId =
                faseAtual.id + 1;


            progresso.faseAtual =
                Math.min(
                    proximaId,
                    fases.length
                );


            salvarProgresso();


            adicionarXP(
                20
            );


            concluirFase.textContent =
                "FASE CONCLUÍDA";


            if (checkFeedback) {

                checkFeedback.textContent =
                    "Fase concluída! +20 XP";

            }


            atualizarProgresso();

            renderizarMapa();


            // ==================================
            // PASSAR AUTOMATICAMENTE
            // PARA A PRÓXIMA FASE
            // ==================================

            if (proximaId <= fases.length) {

                setTimeout(
                    () => {

                        abrirFase(
                            proximaId
                        );

                    },
                    1000
                );

            }

            else {

                setTimeout(
                    () => {

                        if (checkFeedback) {

                            checkFeedback.textContent =
                                "Curso de Termometria concluído!";

                        }

                    },
                    800
                );

            }

        }
    );

}


// ========================================
// SALVAR PROGRESSO
// ========================================

function salvarProgresso() {

    localStorage.setItem(

        "progressoTermometria",

        JSON.stringify(
            progresso
        )

    );

}


// ========================================
// XP DO ALUNO
// ========================================

function adicionarXP(valor) {

    let aluno =
        JSON.parse(
            localStorage.getItem(
                "dadosAluno"
            )
        );


    if (!aluno) {

        aluno = {

            nivel: 1,

            xp: 0,

            xpMaximo: 100

        };

    }


    if (
        typeof aluno.xp !==
        "number"
    ) {

        aluno.xp = 0;

    }


    if (
        typeof aluno.nivel !==
        "number"
    ) {

        aluno.nivel = 1;

    }


    if (
        typeof aluno.xpMaximo !==
        "number"
    ) {

        aluno.xpMaximo = 100;

    }


    aluno.xp +=
        valor;


    while (
        aluno.xp >=
        aluno.xpMaximo
    ) {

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
// ATUALIZAR PROGRESSO VISUAL
// ========================================

function atualizarProgresso() {

    const total =
        fases.length || 10;


    const concluidas =
        progresso.concluidas.length;


    const porcentagem =
        Math.round(
            (concluidas / total) * 100
        );


    const fasesConcluidas =
        document.getElementById(
            "fasesConcluidas"
        );


    const porcentagemCurso =
        document.getElementById(
            "porcentagemCurso"
        );


    const barraCurso =
        document.getElementById(
            "barraCurso"
        );


    if (fasesConcluidas) {

        fasesConcluidas.textContent =
            `${concluidas} / ${total}`;

    }


    if (porcentagemCurso) {

        porcentagemCurso.textContent =
            `${porcentagem}%`;

    }


    if (barraCurso) {

        barraCurso.style.width =
            `${porcentagem}%`;

    }

}


// ========================================
// FECHAR AULA
// ========================================

const fecharFase =
    document.getElementById(
        "fecharFase"
    );


if (fecharFase) {

    fecharFase.addEventListener(
        "click",
        () => {

            if (faseConteudo) {

                faseConteudo.classList.remove(
                    "aberta"
                );

            }


            if (mapaFases) {

                mapaFases.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

            }

        }
    );

}


// ========================================
// INICIAR TERMOLAB
// ========================================

carregarCurso();