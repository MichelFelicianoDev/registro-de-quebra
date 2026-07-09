// Elementos da página
const campoProduto = document.querySelector("#produto");
const campoQuantidade = document.querySelector("#quantidade");
const campoMotivo = document.querySelector("#motivo");
const btnRegistrar = document.querySelector("#btn-registrar");
const btnExportar = document.querySelector("#btn-exportar");
const listaRegistros = document.querySelector("#lista-registros");

// Caderno de quebras (começa vazio)
let registros = JSON.parse(localStorage.getItem("registros")) || [];

btnRegistrar.addEventListener("click", () => {
    const novoRegistro = {
        produto: campoProduto.value,
        quantidade: Number(campoQuantidade.value),
        motivo: campoMotivo.value,
        data: new Date().toLocaleString("pt-BR")
    };

    registros.push(novoRegistro);
    localStorage.setItem("registros", JSON.stringify(registros));
    renderizarRegistros();

    // Limpa o formulário pro próximo registro
    campoProduto.value = "";
    campoQuantidade.value = "";
    campoMotivo.value = "";
});

btnExportar.addEventListener("click", () => {
        let texto = "📋 *RELATÓRIO DE QUEBRAS - FLV*\n\n";

        registros.forEach((registro) => {
            texto += `${registro.data} - ${registro.produto}: ${registro.quantidade}kg (${registro.motivo})\n`;
        });

        navigator.clipboard.writeText(texto);
        alert("Relatório copiado! Cola no WhatsApp.");
    });

function renderizarRegistros() {
    listaRegistros.innerHTML = "";

    registros.forEach((registro, indice) => {
        const item = document.createElement("li");
        item.textContent = `${registro.data} - ${registro.produto}: ${registro.quantidade}kg (${registro.motivo})`;

        const botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "🗑️";
        item.appendChild(botaoExcluir);
        botaoExcluir.addEventListener("click", () => {
            registros.splice(indice, 1);
            localStorage.setItem("registros", JSON.stringify(registros));
            renderizarRegistros();
        });
        listaRegistros.appendChild(item);
    });
}

renderizarRegistros();