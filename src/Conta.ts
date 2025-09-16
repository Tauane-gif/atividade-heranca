abstract class Conta {
  private _titular: string;
  private _saldo: number;

  constructor(_titular: string, _saldoInicial: number) {
    this._titular = _titular;
    this._saldo = _saldoInicial;
  }

  public getTitular(): string {
    return this._titular;
  }
  public setTitular(_novoTitular: string) {
    this._titular = _novoTitular;
  }
  public getSaldo(): number {
    return this.saldo;
  }
  public setSaldo(_valor: number): void {
    this.saldo = _valor;
  }

  public depositar(_valor: number): void {
    this.saldo += _valor;
  }

  public sacar(_valor: number): void {
    if (_valor > this.saldo) {
    } else {
      this._saldo -= _valor;
    }
  }

  public get saldo(): number {
    return this._saldo;
  }
  public set saldo(_novoSaldo: number) {
    if (_novoSaldo >= 0) {
      this._saldo = _novoSaldo;
    } else {
    }
  }
}

export default Conta; 