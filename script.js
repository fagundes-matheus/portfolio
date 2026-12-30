/* TESTE JS

// testando
console.log("Olá, Javascript");


// Criando constantes
const nome = "Matheus";
const quantidadeProjetos = 2;
const estudanteDeEngenharia = true;

// Exibição
console.log(nome);
console.log(quantidadeProjetos);
console.log(estudanteDeEngenharia);


// IF
if(quantidadeProjetos >= 2) {
    console.log("O portfólio possui projetos cadastrados")
} else {
    console.log("Adicione projetos ao portfólio")
}

// if + boolean
if (estudanteDeEngenharia === true) {
    console.log("Matheus é estudante de Engenharia de Software.");
} else {
    console.log("Informação acadêmica não definida.");
}

*/


const formulario = document.querySelector("#formContato");



const nomeInput = document.querySelector("#nome");
const erroNome = document.querySelector("#erroNome");

const emailInput = document.querySelector("#email");
const erroEmail = document.querySelector("#erroEmail");

const telefoneInput = document.querySelector("#telefone");
const erroTelefone = document.querySelector("#erroTelefone");

const mensagemInput = document.querySelector("#mensagem");
const erroMensagem = document.querySelector("#erroMensagem");

const aceiteInput = document.querySelector("#aceite");
const erroAceite = document.querySelector("#erroAceite");

const mensagemFormulario = document.querySelector("#mensagemFormulario");

// FUNÇÕES


function validarNome() {
    
    const nome = nomeInput.value.trim();

    if (nome.length < 3) {
        erroNome.textContent = "O nome deve ter pelo menos 3 caracteres";
         nomeInput.classList.add("erro");   
         return false;

    }
    erroNome.textContent = "";
    nomeInput.classList.remove("erro");
    return true;
}

function validarEmail() {
    const email = emailInput.value.trim();

    if (email.includes("@") && email.includes(".")) {
        erroEmail.textContent = "";
        emailInput.classList.remove("erro");
        return true;
    } else {
        erroEmail.textContent = "O email deve conter o caractere '@' e o caractere '.'";
        emailInput.classList.add("erro");
        return false;
    }
}

function validarMensagem() {
    const mensagem = mensagemInput.value.trim();
    if (mensagem.length < 10) {
        erroMensagem.textContent = "A mensagem deve ter pelo menos 10 caracteres";
        mensagemInput.classList.add("erro");
        return false;
    }
    erroMensagem.textContent = "";  
    mensagemInput.classList.remove("erro");
    return true;
}

function validarAceite() {
    if (!aceiteInput.checked) {
       erroAceite.textContent = "Você deve aceitar entrar em contato.";
       aceiteInput.classList.add("erro");
        return false;
    }
    aceiteInput.classList.remove("erro");
    erroAceite.textContent = "";
        return true;
}

function verificarFormulario() {
    const nomeValido = validarNome();
    const emailValido = validarEmail();
    const mensagemValida = validarMensagem();
    const aceiteValido = validarAceite();

    if (nomeValido && emailValido && mensagemValida && aceiteValido) {
        mensagemFormulario.textContent = "";
    }
}

nomeInput.addEventListener("input", function() {
    verificarFormulario();
});

emailInput.addEventListener("input", function() {
    verificarFormulario();
});

mensagemInput.addEventListener("input", function() {
    verificarFormulario(); 
});

aceiteInput.addEventListener("change", function() {
    verificarFormulario();
});


formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nomeValido = validarNome();
    const emailValido = validarEmail();
    const mensagemValida = validarMensagem();
    const aceiteValido = validarAceite();


    



    const formularioValido =
        nomeValido &&
        emailValido &&
        mensagemValida &&
        aceiteValido;

    console.log("Formulário válido:", formularioValido);

    if (formularioValido) {

        const dados = {
            nome: nomeInput.value,
            email: emailInput.value,
            mensagem: mensagemInput.value
        };

        const dadosJSON = JSON.stringify(dados);
        console.log(dadosJSON);

        

        mensagemFormulario.textContent = "Enviando mensagem...";

        setTimeout(function(){
            mensagemFormulario.textContent = "Mensagem enviada com sucesso!";
            formulario.reset();
        }, 1500);

        
    }
    
    else{
        mensagemFormulario.textContent = "Por favor, corrija os erros no formulário antes de enviar.";
    }

});


const listaProjetos = document.querySelector("#listaProjetos");
const erroProjetos = document.querySelector("#erroProjetos");


fetch("projetos.json")
    .then(resposta => resposta.json())
    .then(projetos => {
        projetos.forEach(function(projeto) {
            const artigo = document.createElement("article");
            artigo.innerHTML = `
    <h3>${projeto.titulo}</h3>
    <p>${projeto.descricao}</p>
    <p>${projeto.tecnologia}</p>
`;

listaProjetos.appendChild(artigo);

        });
    })
    .catch(erro => {
        console.error("Erro ao carregar projetos:", erro);
        erroProjetos.textContent = "Não foi possível carregar os projetos";
    });

/*
const botao = document.querySelector("#botaoEnviar");







const mensagemInput = document.querySelector("#mensagem");


nomeInput.addEventListener("input", function() {
    console.log("Olá, " + nomeInput.value);
});


if (nomeInput.value.length <= 0) {
    console.log("O nome deve ter pelo menos 1 caractere");
}else {
    console.log("Olá, " + nomeInput.value + "! Sua mensagem foi recebida com sucesso!");
}   




if (mensagemInput.value.length <= 10) {
    console.log("A mensagem deve ter pelo menos 10 caractere");
} else {
    console.log("Mensagem válida");
}







*/