const faixasAnexoI = [
    { faixa: 1, limite: 180000, aliquota: 0.04, deducao: 0 },
    { faixa: 2, limite: 360000, aliquota: 0.073, deducao: 5940 },
    { faixa: 3, limite: 720000, aliquota: 0.095, deducao: 13860 },
    { faixa: 4, limite: 1800000, aliquota: 0.107, deducao: 22500 },
    { faixa: 5, limite: 3600000, aliquota: 0.143, deducao: 87300 },
    { faixa: 6, limite: 4800000, aliquota: 0.19, deducao: 378000 }
];

const campoRbt12 = document.querySelector("#rbt12");
const campoFaturamento = document.querySelector("#faturamento-mes");
const botaoCalcular = document.querySelector("#calcular");
const divResultado = document.querySelector("#resultado");

botaoCalcular.addEventListener("click", () => {
    const rbt12 = Number(campoRbt12.value);
    const faturamentoMes = Number(campoFaturamento.value);

    if (rbt12 <= 0) {
        divResultado.textContent = "Informe uma RBT12 maior que zero.";
        return;
    }

    if (faturamentoMes <= 0) {
        divResultado.textContent = "Informe o faturamento do mês.";
        return;
    }

    const faixa = faixasAnexoI.find((f) => rbt12 <= f.limite);

    if (!faixa) {
        divResultado.textContent = "RBT12 acima do limite do Simples Nacional (R$ 4.800.000,00).";
        return;
    }

    const aliquotaEfetiva = ((rbt12 * faixa.aliquota) - faixa.deducao) / rbt12;
    const das = faturamentoMes * aliquotaEfetiva;

    divResultado.textContent =
        `Faixa ${faixa.faixa} | Alíquota efetiva: ${(aliquotaEfetiva * 100).toFixed(2)}% | DAS: R$ ${das.toFixed(2)}`;
});