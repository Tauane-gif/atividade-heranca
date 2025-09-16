import Conta from "./Conta.js";
class Corrente extends Conta {
    taxaManutencao;
    constructor(_titular, _saldoInicial, _taxaManutencao) {
        super(_titular, _saldoInicial);
        this.taxaManutencao = _taxaManutencao;
    }
    getTaxaManutencao() {
        return this.taxaManutencao;
    }
    setTaxaManutencao(_novaTaxa) {
        this.taxaManutencao = _novaTaxa;
    }
    cobrarTaxa() {
        let valorTaxa = this.saldo * this.taxaManutencao;
        this.saldo -= valorTaxa;
        console.log(`Você não tem saldo suficente`);
    }
}
export default Corrente;
//# sourceMappingURL=Contacorrente.js.map