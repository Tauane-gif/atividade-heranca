import Conta from "./Conta.js";
class Poupanca extends Conta {
    taxaRendimento;
    constructor(_titular, _saldoInicial, _taxaRendimento) {
        super(_titular, _saldoInicial);
        this.taxaRendimento = _taxaRendimento;
    }
    renderJuros() {
        let juros = this.saldo * this.taxaRendimento;
        this.saldo = this.saldo + juros;
    }
}
export default Poupanca;
//# sourceMappingURL=Contapoupanca.js.map