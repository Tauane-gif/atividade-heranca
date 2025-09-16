import Conta from "./Conta.js";

class Poupanca extends Conta {
  private taxaRendimento: number;

  constructor(
    _titular: string,
    _saldoInicial: number,
    _taxaRendimento: number
  ) {
    super(_titular, _saldoInicial);
    this.taxaRendimento = _taxaRendimento;
  }
  public renderJuros(): void {
    let juros = this.saldo * this.taxaRendimento;
    this.saldo = this.saldo + juros;
  }
}

export default Poupanca;