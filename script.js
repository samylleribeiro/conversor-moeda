// 1. VERIFICA SE TEM HISTÓRICO SALVO ASSIM QUE A PÁGINA CARREGA
let conversaoMoedasSalva = localStorage.getItem("ultimaConversaoMoedas");
if (conversaoMoedasSalva) {
    document.getElementById("resultado").innerHTML = conversaoMoedasSalva;
    document.querySelector('.container-resultado').style.display = 'block';
}

let modoSalvo = localStorage.getItem("modoEscuro");
if (modoSalvo === "ativado") {
    document.body.classList.add("dark-mode");
    document.getElementById("btn-noturno").innerText = "☀️";
}

// Força a interface a se ajustar ao modo padrão assim que abre a página
atualizarInterface();

// Verifica o que estava salvo no texto para reaplicar o estilo visual 
if (conversaoMoedasSalva) {
    if (conversaoMoedasSalva.includes("❌")) {
        estiloErro();
    } 
}

// 2. FUNÇÃO PARA ATUALIZAR A INTERFACE DE ACORDO COM A CONVERSÃO SELECIONADA
function atualizarInterface() {
    // pega o id do select
    let select = document.getElementById("select-conversao").value;
    // pega o id da label
    let label = document.getElementById("label-valor");
    // pega o id do input
    let input = document.getElementById("valor-converter");
    // verifica qual conversão escolhida e atualiza a interface
    if (select === "BRL-EUR") {
        label.innerText = "Reais (R$) para Euros (€) :";
        input.placeholder = "Converter quantos R$?";
    } else if (select === "EUR-BRL") {
        label.innerText = "Euros (€) para Reais (R$) :";
        input.placeholder = "Converter quantos €?";
    } else if (select === "BRL-USD") {
        label.innerText = "Reais (R$) para Dólares (US$) :";
        input.placeholder = "Converter quantos R$?";
    } else if (select === "USD-BRL") {
        label.innerText = "Dólares (US$) para Reais (R$) :";
        input.placeholder = "Converter quantos US$?";
    } else if (select === "BRL-GBP") {
        label.innerText = "Reais (R$) para Libras Esterlinas (£) :";
        input.placeholder = "Converter quantos R$?";
    } else if (select === "GBP-BRL") {
        label.innerText = "Libras Esterlinas (£) para Reais (R$) :";
        input.placeholder = "Converter quantos £?";
    } else if (select === "BRL-JPY") {
        label.innerText = "Reais (R$) para Ienes Japoneses (¥) :";
        input.placeholder = "Converter quantos R$?";
    } else if (select === "JPY-BRL") {
        label.innerText = "Ienes Japoneses (¥) para Reais (R$) :";
        input.placeholder = "Converter quantos ¥?";
    } else if (select === "BRL-ARS") {
        label.innerText = "Reais (R$) para Pesos Argentinos (ARS) :";
        input.placeholder = "Converter quantos R$?";
    } else if (select === "ARS-BRL") {
        label.innerText = "Pesos Argentinos (ARS) para Reais (R$) :";
        input.placeholder = "Converter quantos ARS?";
    }
}
// 3. FUNÇÃO PARA REALIZAR A CONVERSÃO E EXIBIR O RESULTADO
function converter() {
    // Pega o valor digitado no input
    let valorDigitado = document.getElementById("valor-converter").value.trim();
    // Pega a conversão escolhida (guardando certinho na variável 'conversao')
    let conversao = document.getElementById("select-conversao").value;
    let resultado = document.getElementById("resultado");
    let containerResultado = document.querySelector('.container-resultado');
    
    // Transforma o valor do input em número
    let numero = Number(valorDigitado);

    // Valida se é número ou se está vazio
    if (valorDigitado === "" || isNaN(numero) || numero < 0) {
        resultado.innerHTML = "Por favor, insira um número válido para fazer a conversão! ❌";
        estiloErro();
        return;
    }

    // Limpa estilo de erro antigo
    document.body.style.backgroundColor = "";
    resultado.style.color = "";
    
    // Avisa que está buscando na internet
    containerResultado.style.display = 'block';
    resultado.innerHTML = "Buscando cotação atualizada... ⏳";
    // Descobre qual moeda buscar (EUR OU USD) de acordo com a conversão selecionada no select
    let moedaEstrangeira = "";
    if (conversao === "BRL-EUR" || conversao === "EUR-BRL") {
        moedaEstrangeira = "EUR";
    } else if (conversao === "BRL-USD" || conversao === "USD-BRL") {
        moedaEstrangeira = "USD";
    } else if (conversao === "BRL-GBP" || conversao === "GBP-BRL") {
        moedaEstrangeira = "GBP";
    } else if (conversao === "BRL-JPY" || conversao === "JPY-BRL") {
        moedaEstrangeira = "JPY";
    } else if (conversao === "BRL-ARS" || conversao === "ARS-BRL") {
        moedaEstrangeira = "ARS";
    }
   
    // link da API de cotação de moedas
    let url = `https://economia.awesomeapi.com.br/json/last/${moedaEstrangeira}-BRL`;

    fetch(url)
        .then(resposta => resposta.json())
        .then(dados => {
            let chave = `${moedaEstrangeira}BRL`;
            let valorAtualMoeda = parseFloat(dados[chave].bid);
            // Faz a conversão de acordo com a escolha do usuário
            let valorConvertido;
            if (conversao === "BRL-EUR") {
                valorConvertido = numero / valorAtualMoeda;
                resultado.innerHTML = `${numero.toFixed(2)} R$ equivalem a ${valorConvertido.toFixed(2)} € (cotação: ${valorAtualMoeda.toFixed(2)} R$/€) ✅`;
            } else if (conversao === "EUR-BRL") {
                valorConvertido = numero * valorAtualMoeda;
                resultado.innerHTML = `${numero.toFixed(2)} € equivalem a ${valorConvertido.toFixed(2)} R$ (cotação: ${valorAtualMoeda.toFixed(2)} R$/€) ✅`;
            } else if (conversao === "BRL-USD") {
                valorConvertido = numero / valorAtualMoeda;
                resultado.innerHTML = `${numero.toFixed(2)} R$ equivalem a ${valorConvertido.toFixed(2)} US$ (cotação: ${valorAtualMoeda.toFixed(2)} R$/US$) ✅`;
            } else if (conversao === "USD-BRL") {
                valorConvertido = numero * valorAtualMoeda;
                resultado.innerHTML = `${numero.toFixed(2)} US$ equivalem a ${valorConvertido.toFixed(2)} R$ (cotação: ${valorAtualMoeda.toFixed(2)} R$/US$) ✅`;
            } else if (conversao === "BRL-GBP") {
                valorConvertido = numero / valorAtualMoeda;
                resultado.innerHTML = `${numero.toFixed(2)} R$ equivalem a ${valorConvertido.toFixed(2)} £ (cotação: ${valorAtualMoeda.toFixed(2)} R$/£) ✅`;
            } else if (conversao === "GBP-BRL") {
                valorConvertido = numero * valorAtualMoeda;
                resultado.innerHTML = `${numero.toFixed(2)} £ equivalem a ${valorConvertido.toFixed(2)} R$ (cotação: ${valorAtualMoeda.toFixed(2)} R$/£) ✅`;
            } else if (conversao === "BRL-JPY") {
                valorConvertido = numero / valorAtualMoeda;
                resultado.innerHTML = `${numero.toFixed(2)} R$ equivalem a ${valorConvertido.toFixed(0)} ¥ (cotação: ${valorAtualMoeda.toFixed(4)} R$/¥) ✅`;
            } else if (conversao === "JPY-BRL") {
                valorConvertido = numero * valorAtualMoeda;
                resultado.innerHTML = `${numero.toFixed(2)} ¥ equivalem a ${valorConvertido.toFixed(2)} R$ (cotação: ${valorAtualMoeda.toFixed(4)} R$/¥) ✅`;
            } else if (conversao === "BRL-ARS") {
                valorConvertido = numero / valorAtualMoeda;
                resultado.innerHTML = `${numero.toFixed(2)} R$ equivalem a ${valorConvertido.toFixed(2)} ARS (cotação: ${valorAtualMoeda.toFixed(4)} R$/ARS) ✅`;
            } else if (conversao === "ARS-BRL") {
                valorConvertido = numero * valorAtualMoeda;
                resultado.innerHTML = `${numero.toFixed(2)} ARS equivalem a ${valorConvertido.toFixed(2)} R$ (cotação: ${valorAtualMoeda.toFixed(4)} R$/ARS) ✅`;
            }
              // Salva o resultado no localStorage e mostra a caixinha branca de sucesso
            localStorage.setItem("ultimaConversaoMoedas", resultado.innerHTML);
            document.querySelector('.container-resultado').style.display = 'block';
        })
        .catch(erro => {
            resultado.innerHTML = "Erro ao buscar a cotação. Por favor, tente novamente mais tarde! ❌";
            estiloErro();
        });
}
// funcão auxiliar para o estilo de erro
function estiloErro() {
    let resultado = document.getElementById("resultado");
    if (document.body.classList.contains("dark-mode")) {
        document.body.style.backgroundColor = "#2d1a1a"; 
        resultado.style.color = "#ff8a80"; 
    } else {
        document.body.style.backgroundColor = "#ffebee"; 
        resultado.style.color = "#c62828"; 
    } 
    document.querySelector('.container-resultado').style.display = 'block'; 
    document.getElementById('select-conversao').focus();
}
// 4. FUNÇÃO PARA LIMPAR OS CAMPOS E O RESULTADO
function limpar() {
    // Captura o elemento do resultado para limpar tudo
    let resultado = document.getElementById("resultado");

    document.getElementById("valor-converter").value = "";
    document.getElementById("select-conversao").value = "BRL-EUR"; // Volta para o padrão
    atualizarInterface(); //  Atualiza o label e placeholder de volta para euros!

    resultado.innerHTML = "";
    document.body.style.backgroundColor = "";
    document.getElementById("resultado").style.color = "";

    document.querySelector('.container-resultado').style.display = 'none';
    
    // Limpa o resultado salvos no localStorage
    localStorage.removeItem("ultimaConversaoMoedas");  
    // Foca no primeiro campo para facilitar a digitação
    document.getElementById("select-conversao").focus();
}
// 5. FUNÇÃO PARA TOGGLE DO MODO NOTURNO
function toggleDarkMode() {
    document.body.classList.add("com-transicao");
    document.body.classList.toggle("dark-mode");
    
    let botao = document.getElementById("btn-noturno");   
    let resultado = document.getElementById("resultado");

    if (document.body.classList.contains("dark-mode")) {
        botao.innerText = "☀️"; 
        localStorage.setItem("modoEscuro", "ativado");
        
        if (resultado.innerText.includes("❌")) {
            document.body.style.backgroundColor = "#2d1a1a"; 
            resultado.style.color = "#ff8a80"; 
        } 
    } else {
        botao.innerText = "🌙"; 
        localStorage.setItem("modoEscuro", "desativado");
        
        if (resultado.innerText.includes("❌")) {
            document.body.style.backgroundColor = "#ffebee"; 
            resultado.style.color = "#c62828";            
        } 
    }
}