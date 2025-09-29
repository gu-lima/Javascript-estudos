//10 Função e If e Else para saber se um número é primo//

function ehPrimo(n) {
  if (n <= 1) return false;
  for (let i = 2; i < n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}
console.log(ehPrimo(7));  // verdadeiro
console.log(ehPrimo(10)); // falso


// cd "C:\Users\Aluno\Desktop\JavaScript\exercicos-js" //
// dir //
//node ex010.js//