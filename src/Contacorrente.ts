import Conta from "./Conta.js";

class Corrente extends Conta {
  private taxaManutencao: number;

  constructor(
    _titular: string,
    _saldoInicial: number,
    _taxaManutencao: number
  ) {
    super(_titular, _saldoInicial);
    this.taxaManutencao = _taxaManutencao;
  }
  public getTaxaManutencao(): number {
    return this.taxaManutencao;
  }
  public setTaxaManutencao(_novaTaxa: number): void {
    this.taxaManutencao = _novaTaxa;
  }

  public cobrarTaxa(): void {
    let valorTaxa = this.saldo * this.taxaManutencao;
    this.saldo -= valorTaxa;
    console.log(`Você não tem saldo suficente`);
  }
}

export default Corrente;