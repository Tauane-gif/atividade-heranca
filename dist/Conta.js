class Conta {
    _titular;
    _saldo;
    constructor(_titular, _saldoInicial) {
        this._titular = _titular;
        this._saldo = _saldoInicial;
    }
    getTitular() {
        return this._titular;
    }
    setTitular(_novoTitular) {
        this._titular = _novoTitular;
    }
    getSaldo() {
        return this.saldo;
    }
    setSaldo(_valor) {
        this.saldo = _valor;
    }
    depositar(_valor) {
        this.saldo += _valor;
    }
    sacar(_valor) {
        if (_valor > this.saldo) {
        }
        else {
            this._saldo -= _valor;
        }
    }
    get saldo() {
        return this._saldo;
    }
    set saldo(_novoSaldo) {
        if (_novoSaldo >= 0) {
            this._saldo = _novoSaldo;
        }
        else {
        }
    }
}
export default Conta;
//# sourceMappingURL=Conta.js.map