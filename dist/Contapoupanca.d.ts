import Conta from "./Conta.js";
declare class Poupanca extends Conta {
    private taxaRendimento;
    constructor(_titular: string, _saldoInicial: number, _taxaRendimento: number);
    renderJuros(): void;
}
export default Poupanca;
//# sourceMappingURL=Contapoupanca.d.ts.map