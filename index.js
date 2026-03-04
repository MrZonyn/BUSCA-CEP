// Fetch API

// O Fetch API é uma interface JavaScript que permite fazer requisições HTTP de forma simples e eficiente. Ele é baseado em Promises, o que facilita o tratamento de respostas assíncronas. Com o Fetch API, você pode buscar recursos da web, como dados de APIs, arquivos ou qualquer outro recurso acessível via URL.

// Exemplo de uso do Fetch API para buscar dados de uma API pública:

async function CEP(cep) {
  // se nenhum CEP for passado como argumento, lê o valor do campo de texto
  if (!cep) {
    const input = document.querySelector(".cep-search-input");
    cep = input ? input.value.trim() : "";
  }

  const resultSection = document.getElementById("result");

  if (!cep || !/^\d{5}-?\d{3}$/.test(cep)) {
    resultSection.style.display = "none";

    window.alert("Digite um CEP válido antes de buscar.");
    console.warn("Digite um CEP válido antes de buscar.");
    return;
  }

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await response.json();
    console.log(data);

    document.getElementById("cep").textContent = data.cep || "N/A";
    document.getElementById("logradouro").textContent =
      data.logradouro || "N/A";
    document.getElementById("bairro").textContent = data.bairro || "N/A";
    document.getElementById("cidade").textContent = data.localidade || "N/A";
    document.getElementById("estado").textContent = data.uf || "N/A";

    // exibe a seção de resultados agora que há dados
    if (resultSection) {
      resultSection.style.display = "flex";
    }
  } catch (error) {
    console.error("Erro ao buscar CEP:", error);
    // esconde a seção caso já estiver visível
    const resultSection = document.getElementById("result");
    if (resultSection) resultSection.style.display = "none";
  }
}

// removido chamada automática; será invocada pelo botão ou pelo form

// Neste exemplo, a função `CEP` faz uma requisição para a API ViaCEP, que retorna informações sobre um CEP específico. A resposta é convertida para JSON e os dados são exibidos no console. Caso ocorra algum erro durante a requisição, ele será capturado e exibido no console.
