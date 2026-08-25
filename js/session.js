// ========================================
// TERMOLAB OS
// SESSION MANAGER
// ========================================


const perfilTermoLab =
JSON.parse(
    localStorage.getItem(
        "perfilTermoLab"
    )
);


const usuarioAtivo =
localStorage.getItem(
    "usuarioTermoLabAtivo"
);


// ========================================
// SEM CONTA
// ========================================

if(!perfilTermoLab){

    window.location.replace(
        "login.html"
    );

}


// ========================================
// CONTA EXISTE, MAS ESTÁ DESLOGADA
// ========================================

else if(usuarioAtivo !== "true"){

    window.location.replace(
        "login.html"
    );

}