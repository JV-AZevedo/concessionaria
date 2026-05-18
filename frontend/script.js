const form = document.getElementById("formCarros");
const mensagem = document.getElementById("mensagem");
const listaCarros = document.getElementById("listaCarros");

const API_URL = "http://127.0.0.1:8000/concessionaria";
form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const promocao = {
        modelo: document.getElementById("modelo").value,
        valorI: parseFloat(document.getElementById("valorI").value),
        valor: parseFloat(document.getElementById("valor").value)
    };

    try {
        const resposta = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(promocao)
        });

        const dados = await resposta.json();

        mensagem.textContent = dados.mensagem;
        mensagem.style.color = "green";

        form.reset();

        carregarPromocoes();

    } catch (erro) {
        mensagem.textContent = "Erro ao cadastrar promoção.";
        mensagem.style.color = "red";

        console.error(erro);
    }
});
async function carregarPromocoes() {
    try {
        const resposta = await fetch(API_URL);
        const promocao = await resposta.json();

        listaCarros.innerHTML = "";

        promocao.forEach(promocao => {
            const linha = `
                <tr>
                    <td>${promocao.id}</td>
                    <td>${promocao.modelo}</td>
                    <td>R$ ${Number(promocao.valorI).toFixed(2)}</td>
                    <td>R$ ${Number(promocao.valor).toFixed(2)}</td>
                </tr>
            `;

            listaCarros.innerHTML += linha;
        });

    } catch (erro) {
        console.error("Erro ao carregar promoção:", erro);
    }
}
carregarPromocoes();
