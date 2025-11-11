//1. Serie de Fibonacci para varios términos 
//Entrada: 
//n_valores = [5, 8, 10] 
//Proceso: 
//• Para cada n, generar la serie. 
//• Usar un ciclo que sume los dos anteriores. 
//Salida: 
//Fibonacci(5): 0, 1, 1, 2, 3   
//Fibonacci(8): 0, 1, 1, 2, 3, 5, 8, 13   
//Fibonacci(10): 0, 1, 1, 2, 3, 5, 8, 13, 21, 34
function fiboArreglo() {
  let n_valores = [5, 8, 10];
  for (let i = 0; i < n_valores.length; i++) {
    let n = n_valores[i];
    console.log("Fibonacci de " + n + ":");

    let a = 0, b = 1, c = 0;

    if (n >= 1) console.log(a);
    if (n >= 2) console.log(b);

    for (let j = 3; j <= n; j++) {
      c = a + b;
      console.log(c);
      a = b;
      b = c;
    }
  }
}
fiboArreglo();
//2. Divisores de varios números 
//Entrada: 
//numeros = [6, 10, 15] 
//Proceso: 
//• Recorrer cada número y calcular sus divisores. 
//Salida: 
//6 → 1, 2, 3, 6   
//10 → 1, 2, 5, 10   
//15 → 1, 3, 5, 15 
function divisoresLista() {
  let nums = [6, 10, 15];
  for (let i = 0; i < nums.length; i++) {
    let n = nums[i];
    console.log("Divisores de " + n + ":");

    for (let d = 1; d <= n; d++) {
      if (n % d === 0) {
        console.log(d);
      }
    }

    console.log("--------------");
  }
}
divisoresLista();
//3. Suma de divisores de varios números 
//Entrada: 
//numeros = [6, 12, 28] 
//Proceso: 
//• Calcular los divisores y sumarlos para cada número. 
//Salida: 
//6 → 12   
//12 → 28   
//28 → 56 
function sumaDivisoresArreglos() {
    let nums = [6, 12, 28];
        for(let i=0; i<nums.length; i++){
    let numero = nums[i];
    let suma = 0;
  for (let j = 1; j <= numero; j++) {
    if (numero % j == 0) {
      suma += j;
    }
  }
    console.log(numero + " -> Suma de divisores: " + suma);
    }
}
sumaDivisoresArreglos();
//4. Números perfectos en una lista 
//Entrada: 
//numeros = [6, 10, 28, 30] 
//Proceso: 
//• Comparar cada número con la suma de sus divisores. 
//Salida: 
//Números perfectos: 6, 28
function numeroPerfectoArreglos() {
  let nums = [6, 10, 28, 30];
    for (let i = 0; i < nums.length; i++) {
    let numero = nums[i];

    let suma = 0;
    for (let j = 1; j < numero; j++) {
    if (numero % j == 0) {
      suma += j;
     }   
    }
    if (suma === numero) {
        console.log(numero + " es un número perfecto.");
    } else {
        console.log(numero + " no es un número perfecto.");
     }
    }
}
numeroPerfectoArreglos();
//5. Números primos en una lista 
//Entrada: 
//numeros = [5, 6, 7, 8, 11] 
//Proceso: 
//• Verificar si cada número solo tiene dos divisores. 
//Salida: 
//Primos: 5, 7, 11 
function numeroPrimoArreglos() {
    let numeros = [5, 6, 7, 8, 11];
        for (let i = 0; i < numeros.length; i++) {

    let numero = numeros[i];
    let contador = 0;
        for (let j = 2; j < numero; j++) {

    if (numero % j === 0) {
      contador++;
    }
  }
    if (contador === 0) {
    console.log(numero + " es primo");
  } else {
    console.log(numero + " no es primo");
     }
    }
}
numeroPrimoArreglos();
//6. Invertir varios números 
//Entrada: 
//numeros = [123, 456, 780] 
//Proceso: 
//• Extraer los dígitos en orden inverso usando ciclos. 
//Salida: 
//123 → 321   
//456 → 654   
//780 → 87 
function invertirNumeroArreglo() {
  let numeros = [123, 456, 780];
  for (let i = 0; i < numeros.length; i++) {
    let numero = numeros[i];
    let original = numero; 
    let invertido = 0;

    while (numero > 0) {
      let digito = numero % 10;
      invertido = invertido * 10 + digito;
      numero = Math.floor(numero / 10);
    }

    console.log("Número original:", original, "-> Invertido:", invertido);
  }
}
invertirNumeroArreglo();
//7. Contar dígitos de varios números 
//Entrada: 
//numeros = [45, 678, 12345] 
//Proceso: 
//• Dividir cada número entre 10 y contar iteraciones. 
//Salida: 
//45 → 2 dígitos   
//678 → 3 dígitos   
//12345 → 5 dígitos 
function contarDigitosArreglo() {
    let numeros = [45, 678, 12345];

  for (let i = 0; i < numeros.length; i++) {
    let numero = numeros[i] + ""; // Convertimos a string
    let contador = 0;

    for (let j = 0; j < numero.length; j++) {
      contador++;  
    }

    console.log("Cantidad de dígitos de", numeros[i], ":", contador);
  }
}
contarDigitosArreglo();
//8. Factorial de varios números 
//Entrada: 
//numeros = [3, 4, 5] 
//Proceso: 
//• Multiplicar valores consecutivos hasta n. 
//Ejemplo: 
//5! = 5 × 4 × 3 × 2 × 1 = 120 
//Salida: 
//3! = 6   
//4! = 24   
//5! = 120
function factorialNumeros() {
  let nums = [3, 4, 5];
  for (let i = 0; i < nums.length; i++) {
    let n = nums[i];
    let factorial = 1;

  for (let cont = 1; cont <= n; cont++) {
    factorial *= cont;
  }

  console.log("El factorial de", n, "es:", factorial);
    }
}
factorialNumeros();
//9. Sumas sucesivas en una lista 
//Entrada: 
//numeros = [2, 3, 4] 
//veces = 4 
//Proceso: 
//• Repetir la suma de cada número veces veces. 
//Salida: 
//2 × 4 = 8   
//3 × 4 = 12   
//4 × 4 = 16 
function sumasSucesivasArreglos() {
  let numeros = [2, 3, 4];
  let veces = 4;
  for (let i = 0; i < numeros.length; i++) {
    let numero = numeros[i];
    let suma = 0;

    for (let j = 1; j <= veces; j++) {
      suma = suma + numero;
    }
    console.log("Número:", numero, "-> Resultado =", suma);
  }
}
sumasSucesivasArreglos();

//10. Restas sucesivas en una lista 
//Entrada: 
//numeros = [15, 22, 30] 
//valor_resta = 4 
//Proceso: 
//• Restar repetidamente hasta que el resultado sea menor que el valor restado. 
//Salida: 
//15 → 3   
//22 → 2   
//30 → 2 
function restasSucesivasArreglos() {
  let numeros = [15, 20, 10];
  let valor = 4;
  for (let i = 0; i < numeros.length; i++) {
    let numero = numeros[i];

    for (let j = 1; j <= 3; j++) { 
      numero = numero - valor;
    }

    console.log("Resultado final de la resta:", numero);
  }
}
restasSucesivasArreglos();
