import Conta from "./Conta.js";
declare class Corrente extends Conta {
    private taxaManutencao;
    constructor(_titular: string, _saldoInicial: number, _taxaManutencao: number);
    getTaxaManutencao(): number;
    setTaxaManutencao(_novaTaxa: number): void;
    cobrarTaxa(): void;
}
export default Corrente;
//# sourceMappingURL=Contacorrente.d.ts.map