declare abstract class Conta {
    private _titular;
    private _saldo;
    constructor(_titular: string, _saldoInicial: number);
    getTitular(): string;
    setTitular(_novoTitular: string): void;
    getSaldo(): number;
    setSaldo(_valor: number): void;
    depositar(_valor: number): void;
    sacar(_valor: number): void;
    get saldo(): number;
    set saldo(_novoSaldo: number);
}
export default Conta;
//# sourceMappingURL=Conta.d.ts.map