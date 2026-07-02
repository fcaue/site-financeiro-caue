let receitas = 0;
let despesas = 0;
let producaoTotal = 0;

// =========================
// NAVEGAÇÃO ENTRE SEÇÕES
// =========================

const links = document.querySelectorAll(".sidebar ul li");
const paginas = document.querySelectorAll(".pagina");

links.forEach((item, index) => {
    item.addEventListener("click", () => {

        links.forEach(l => l.classList.remove("active"));
        item.classList.add("active");

        paginas.forEach(p => p.style.display = "none");
        paginas[index].style.display = "block";

    });
});

// =========================
// INICIALIZAÇÃO
// =========================

function iniciarSistema() {

    paginas.forEach((p, i) => {
        p.style.display = i === 0 ? "block" : "none";
    });

    atualizarDashboard();
}

document.addEventListener("DOMContentLoaded", iniciarSistema);

// =========================
// ATUALIZAR DASHBOARD
// =========================

function atualizarDashboard() {

    document.getElementById("receitaTotal").innerText =
        "R$ " + receitas.toFixed(2);

    document.getElementById("despesaTotal").innerText =
        "R$ " + despesas.toFixed(2);

    let lucro = receitas - despesas - producaoTotal;

    document.getElementById("lucroLiquido").innerText =
        "R$ " + lucro.toFixed(2);

    document.getElementById("custoProducao").innerText =
        "R$ " + producaoTotal.toFixed(2);

    document.getElementById("relReceita").innerText =
        "R$ " + receitas.toFixed(2);

    document.getElementById("relDespesa").innerText =
        "R$ " + despesas.toFixed(2);

    document.getElementById("relLucro").innerText =
        "R$ " + lucro.toFixed(2);

    document.getElementById("relProducao").innerText =
        "R$ " + producaoTotal.toFixed(2);
}

// =========================
// LOCALSTORAGE (BASE)
// =========================

function salvarDados() {
    localStorage.setItem("receitas", receitas);
    localStorage.setItem("despesas", despesas);
    localStorage.setItem("producaoTotal", producaoTotal);
}

function carregarDados() {

    receitas = Number(localStorage.getItem("receitas")) || 0;
    despesas = Number(localStorage.getItem("despesas")) || 0;
    producaoTotal = Number(localStorage.getItem("producaoTotal")) || 0;

}

// =========================
// CONTAS A RECEBER
// =========================

const tabelaReceber = document.getElementById("tabelaReceber");

document.getElementById("btnReceber").addEventListener("click", () => {

    let cliente = document.getElementById("cliente").value;
    let produto = document.getElementById("produto").value;
    let valor = Number(document.getElementById("valorReceber").value);
    let data = document.getElementById("dataReceber").value;
    let forma = document.getElementById("formaPagamento").value;
    let status = document.getElementById("statusReceber").value;

    if (!cliente || !valor) return;

    receitas += valor;

    tabelaReceber.innerHTML += `
        <tr>
            <td>${cliente}</td>
            <td>${produto}</td>
            <td>R$ ${valor.toFixed(2)}</td>
            <td>${data}</td>
            <td>${forma}</td>
            <td class="${status === "Recebido" ? "status-pago" : "status-pendente"}">${status}</td>
            <td>--</td>
        </tr>
    `;

    salvarDados();
    atualizarDashboard();

    document.getElementById("cliente").value = "";
    document.getElementById("produto").value = "";
    document.getElementById("valorReceber").value = "";

});

// =========================
// CONTAS A PAGAR
// =========================

const tabelaPagar = document.getElementById("tabelaPagar");

document.getElementById("btnPagar").addEventListener("click", () => {

    let fornecedor = document.getElementById("fornecedor").value;
    let categoria = document.getElementById("categoria").value;
    let descricao = document.getElementById("descricao").value;
    let valor = Number(document.getElementById("valorPagar").value);
    let vencimento = document.getElementById("vencimento").value;
    let status = document.getElementById("statusPagar").value;

    if (!fornecedor || !valor) return;

    despesas += valor;

    tabelaPagar.innerHTML += `
        <tr>
            <td>${fornecedor}</td>
            <td>${categoria}</td>
            <td>${descricao}</td>
            <td>R$ ${valor.toFixed(2)}</td>
            <td>${vencimento}</td>
            <td class="${status === "Pago" ? "status-pago" : "status-pendente"}">${status}</td>
            <td>--</td>
        </tr>
    `;

    salvarDados();
    atualizarDashboard();

    document.getElementById("fornecedor").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("valorPagar").value = "";

});

// =========================
// INICIALIZA DADOS SALVOS
// =========================

document.addEventListener("DOMContentLoaded", () => {

    carregarDados();
    atualizarDashboard();

});

// =========================
// PRODUÇÃO (JOGOS RECICLÁVEIS)
// =========================

const tabelaProdutos = document.getElementById("tabelaProdutos");

document.getElementById("btnProduto").addEventListener("click", () => {

    let nome = document.getElementById("nomeJogo").value;
    let quantidade = Number(document.getElementById("quantidade").value);

    let material = document.getElementById("material").value;
    let qtdMaterial = Number(document.getElementById("qtdMaterial").value);
    let valorMaterial = Number(document.getElementById("valorMaterial").value);

    let maoObra = Number(document.getElementById("maoObra").value);
    let energia = Number(document.getElementById("energia").value);
    let transporte = Number(document.getElementById("transporte").value);
    let embalagem = Number(document.getElementById("embalagem").value);
    let outros = Number(document.getElementById("outros").value);

    let precoVenda = Number(document.getElementById("precoVenda").value);

    if (!nome || !quantidade) return;

    // =========================
    // CÁLCULOS
    // =========================

    let custoMateriais = qtdMaterial * valorMaterial;

    let custoTotal =
        custoMateriais +
        maoObra +
        energia +
        transporte +
        embalagem +
        outros;

    let custoUnitario = custoTotal / quantidade;

    let lucroTotal = (precoVenda * quantidade) - custoTotal;

    let margemLucro = ((lucroTotal / (precoVenda * quantidade)) * 100).toFixed(2);

    producaoTotal += custoTotal;

    // =========================
    // TABELA
    // =========================

    tabelaProdutos.innerHTML += `
        <tr>
            <td>${nome}</td>
            <td>${quantidade}</td>
            <td>R$ ${custoTotal.toFixed(2)}</td>
            <td>R$ ${precoVenda.toFixed(2)}</td>
            <td>R$ ${lucroTotal.toFixed(2)}</td>
            <td>--</td>
        </tr>
    `;

    // =========================
    // ATUALIZAR PAINEL PRODUÇÃO
    // =========================

    document.getElementById("custoTotal").innerText =
        "R$ " + custoTotal.toFixed(2);

    document.getElementById("custoUnidade").innerText =
        "R$ " + custoUnitario.toFixed(2);

    document.getElementById("lucroEstimado").innerText =
        "R$ " + lucroTotal.toFixed(2);

    document.getElementById("margemLucro").innerText =
        margemLucro + "%";

    salvarDados();
    atualizarDashboard();

    // limpar campos
    document.getElementById("nomeJogo").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("material").value = "";
    document.getElementById("qtdMaterial").value = "";
    document.getElementById("valorMaterial").value = "";

});

// =========================
// RELATÓRIOS (ATUALIZAÇÃO FINAL)
// =========================

function atualizarRelatorios() {

    let lucro = receitas - despesas - producaoTotal;

    document.getElementById("relReceita").innerText =
        "R$ " + receitas.toFixed(2);

    document.getElementById("relDespesa").innerText =
        "R$ " + despesas.toFixed(2);

    document.getElementById("relProducao").innerText =
        "R$ " + producaoTotal.toFixed(2);

    document.getElementById("relLucro").innerText =
        "R$ " + lucro.toFixed(2);

}

// =========================
// ATUALIZAÇÃO GERAL DO SISTEMA
// =========================

function atualizarTudo() {

    atualizarDashboard();
    atualizarRelatorios();

}

// =========================
// CARREGAMENTO COMPLETO DO SISTEMA
// =========================

document.addEventListener("DOMContentLoaded", () => {

    carregarDados();

    atualizarTudo();

});

// =========================
// ATUALIZAÇÃO AUTOMÁTICA APÓS AÇÕES
// =========================

// sobrescreve função salvar para sempre atualizar tudo junto
function salvarDados() {

    localStorage.setItem("receitas", receitas);
    localStorage.setItem("despesas", despesas);
    localStorage.setItem("producaoTotal", producaoTotal);

    atualizarTudo();
}

// =========================
// MELHORIA FINAL DE SEGURANÇA
// =========================

// garante que nada quebra se valores forem undefined
function safeNumber(value) {
    return isNaN(value) ? 0 : Number(value);
}

// =========================
// INICIALIZAÇÃO FINAL DO SISTEMA
// =========================

function iniciarSistemaFinal() {

    receitas = safeNumber(localStorage.getItem("receitas"));
    despesas = safeNumber(localStorage.getItem("despesas"));
    producaoTotal = safeNumber(localStorage.getItem("producaoTotal"));

    atualizarTudo();
}

iniciarSistemaFinal();