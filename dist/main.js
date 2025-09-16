import Corrente from "./Contacorrente.js";
import Poupanca from "./Contapoupanca.js";
import Conta from "./Conta.js";
//Cenário 1 
console.log(`Cenário 1`);
let c1 = new Corrente("Tauane Souza", 1000, 0.08);
c1.depositar(200);
c1.cobrarTaxa();
c1.sacar(2000);
console.log(`O saldo do cliente ${c1.getTitular()} é de R$${(c1.saldo).toFixed(2)}`);
// Cenário 2 
console.log(`Cenário 2 `);
let c2 = new Poupanca("Larissa dos Santos", 200, 0.06);
c2.depositar(75.12);
c2.renderJuros();
c2.sacar(100);
console.log(`O saldo do cliente ${c2.getTitular()} é de R$${(c2.saldo).toFixed(2)}`);
//# sourceMappingURL=main.js.map