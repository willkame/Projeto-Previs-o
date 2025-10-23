// ATENÇÃO: Cole sua chave da API do OpenWeatherMap aqui
const apiKey = "f0de9ef7f3039c35452a3ce2d2daa52d"; 

// --- Seleção dos Elementos do HTML ---

// Elementos da caixa de busca
const inputCidade = document.querySelector("#input-cidade");
const botaoBuscar = document.querySelector("#botao-buscar");

// Elementos da caixa de resultado
const caixaResultado = document.querySelector("#caixa-resultado");
const cidadeNome = document.querySelector("#cidade-nome");
const temperatura = document.querySelector("#temperatura");
const iconeClima = document.querySelector("#icone-clima");
const descricaoClima = document.querySelector("#descricao-clima");
const umidade = document.querySelector("#umidade");

// --- Funções ---

/**
 * Busca os dados do clima na API.
 * Esta é uma função 'async' pois ela precisa "esperar" a resposta da internet (API).
 */
const buscarClima = async () => {
    // 1. Pega o nome da cidade que o usuário digitou
    const cidade = inputCidade.value.trim(); // .trim() remove espaços em branco antes e depois

    // 2. Verifica se o usuário digitou algo
    if (cidade === "") {
        alert("Por favor, digite o nome de uma cidade.");
        return; // Para a execução da função
    }

    // 3. Monta a URL da API
    // Usamos 'q=' para buscar por nome da cidade
    // 'units=metric' para vir em Celsius
    // 'lang=pt_br' para a descrição vir em português
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${apiKey}&units=metric&lang=pt_br`;

    try {
        // 4. Faz a "chamada" para a API e espera a resposta
        const resposta = await fetch(apiUrl);

        // 5. Verifica se a cidade foi encontrada (código 404 significa 'Não Encontrado')
        if (resposta.status === 404) {
            alert("Cidade não encontrada. Verifique o nome e tente novamente.");
            caixaResultado.style.display = "none"; // Esconde a caixa de resultado
            return;
        }

        // 6. Converte a resposta (que vem em formato JSON) para um objeto JavaScript
        const dados = await resposta.json();

        // 7. Envia os dados para a função que atualiza a tela
        atualizarUI(dados);

    } catch (erro) {
        // 8. Se der qualquer outro erro (ex: sem internet), avisa o usuário
        console.error("Erro ao buscar dados do clima:", erro);
        alert("Ocorreu um erro ao buscar os dados do clima. Tente novamente mais tarde.");
        caixaResultado.style.display = "none";
    }
};

/**
 * Atualiza a interface do usuário (UI) com os dados recebidos da API.
 */
const atualizarUI = (dados) => {
    // Pega os dados do objeto e coloca nos elementos HTML
    cidadeNome.textContent = `Tempo em ${dados.name}`;
    
    // Mostra a temperatura com 2 casas decimais, como no seu modelo
    temperatura.textContent = `${dados.main.temp.toFixed(2)} °C`; 
    
    descricaoClima.textContent = dados.weather[0].description;
    umidade.textContent = `Umidade: ${dados.main.humidity}%`;

    // Atualiza o ícone do clima
    // O 'dados.weather[0].icon' é um código (ex: "04d"). 
    // Usamos ele para montar a URL da imagem.
    iconeClima.src = `https://openweathermap.org/img/wn/${dados.weather[0].icon}@2x.png`;
    iconeClima.alt = dados.weather[0].description; // Texto alternativo para acessibilidade

    // Finalmente, exibe a caixa de resultado
    caixaResultado.style.display = "block";
};

// --- Adicionar Eventos ---

// 1. Quando o botão "Buscar" for clicado, chama a função 'buscarClima'
botaoBuscar.addEventListener("click", buscarClima);

// 2. (Bônus) Quando o usuário apertar "Enter" no teclado, também chama a função 'buscarClima'
inputCidade.addEventListener("keyup", (evento) => {
    if (evento.key === "Enter") {
        buscarClima();
    }
});