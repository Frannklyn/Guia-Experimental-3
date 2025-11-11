//1. Serie de Fibonacci 
//Descripción: 
//Generar los primeros n términos de la serie de Fibonacci, donde cada término se obtiene 
//sumando los dos anteriores. 
//Proceso: 
//1. Comenzar con 0 y 1. 
//2. Cada nuevo valor se calcula: nuevo = anterior + actual. 
//3. Repetir hasta obtener n términos. 
//Entrada: 
//n = 8 
//Salida: 
//Serie: 0, 1, 1, 2, 3, 5, 8, 13
function serieFibonacci() {
  let n = 8; 
  let a = 0, b = 1, c=0;
  for (let i = 3; i <= n; i++) {
    c = a + b;
    console.log(c);
    a = b;
    b = c;
  }
}
serieFibonacci();
//2. Divisores de un número 
//Descripción: 
//Mostrar todos los números que dividen exactamente al número ingresado. 
//Proceso: 
//1. Recorrer de 1 a n. 
//2. Si n % i == 0, i es divisor. 
//Ejemplo: 
//n = 12   
//Divisores: 1, 2, 3, 4, 6, 12 
//Salida: 
//Divisores: 1, 2, 3, 4, 6, 12 
function divisoresNumero() {
  let numero = parseInt(prompt("Ingrese un número"));
  console.log("Divisores de", numero, ":");
  for (let i = 1; i < numero; i++) {
    if (numero % i === 0) {
      console.log(i);
    }
  }
}
divisoresNumero();
//3. Suma de los divisores de un número 
//Descripción: 
//Calcular la suma total de los divisores positivos de un número. 
//Proceso: 
//1. Encontrar los divisores (como en el ejercicio anterior). 
//2. Acumularlos en una variable suma. 
//Ejemplo: 
//Divisores de 12 = 1 + 2 + 3 + 4 + 6 + 12 = 28 
//Salida: 
//Suma de divisores: 28
function sumaDivisores() {
  let numero = parseInt(prompt("Ingrese un número"));
  let suma = 0;
  for (let i = 1; i <= numero; i++) {
    if (numero % i == 0) {
      suma += i;
    }
  }
    console.log("La suma de divisores es:", suma);
}
sumaDivisores();
//4. Verificar si un número es perfecto 
//Descripción: 
//Un número es perfecto si la suma de sus divisores (sin incluir él mismo) es igual al número. 
//Proceso: 
//1. Calcular los divisores hasta n - 1. 
//2. Sumar esos valores. 
//3. Comparar con n. 
//Ejemplo: 
//n = 6   
//Divisores (sin incluir 6): 1 + 2 + 3 = 6   
//→ 6 es un número perfecto. 
//Salida: 
//6 es un número perfecto.
function numeroPerfecto() {
  let numero = parseInt(prompt("Ingrese un número"));
  let suma = 0;
    for (let i = 1; i < numero; i++) {
    if (numero % i == 0) {
      suma += i;
     }   
    }
    if (suma === numero) {
        console.log(numero + " es un número perfecto.");
    } else {
        console.log(numero + " no es un número perfecto.");
    }
}
numeroPerfecto();
//5. Verificar si un número es primo 
//Descripción: 
//Un número primo solo tiene dos divisores: 1 y él mismo. 
//Proceso: 
//1. Recorrer del 2 hasta n-1. 
//2. Si n % i == 0, no es primo. 
//Ejemplo: 
//n = 11   
//Divisores: 1 y 11 → primo   
//n = 12   
//Divisores: 1, 2, 3, 4, 6, 12 → no primo 
//Salida: 
//11 es un número primo.
function numeroPrimo() {
  let numero = parseInt(prompt("Ingrese un número"));
  let contador = 0;
  for (let i = 2; i < numero; i++) {
    if (numero % i === 0) {
      contador++;
    }
  }
  if (contador === 0) {
    console.log(numero + " es primo");
  } else {
    console.log(numero + " no es primo");
  }
}
numeroPrimo();
//6. Invertir los dígitos de un número 
//Descripción: 
//Mostrar el número al revés. 
//Proceso: 
//1. Tomar el último dígito con % 10. 
//2. Agregarlo al nuevo número multiplicando por 10 cada vez. 
//3. Dividir el número original entre 10 hasta llegar a 0. 
//Ejemplo: 
//n = 1234   
//Paso 1: tomar 4 → 4   
//Paso 2: tomar 3 → 43   
//Paso 3: tomar 2 → 432   
//Paso 4: tomar 1 → 4321 
//Salida: 
//Número invertido: 4321 
function invertirNumero() {
  let numero = parseInt(prompt("Ingrese un número"));
  let invertido = 0;

  while (numero > 0) {
    let digito = numero % 10;
    invertido = invertido * 10 + digito;
    numero = Math.floor(numero / 10);
  }

  console.log("Número invertido:", invertido);
}
invertirNumero();
//7. Contar dígitos de un número 
//Descripción: 
//Determinar cuántos dígitos tiene un número entero. 
//Proceso: 
//1. Mientras n > 0, dividir entre 10 y aumentar un contador. 
//Ejemplo: 
//n = 9876   
//Iteraciones: 9876 → 987 → 98 → 9 → 0   
//→ Cantidad de dígitos: 4 
//Salida: //Cantidad de dígitos: 4 
function contarDigitos() {
    let numero = parseInt(prompt("Ingrese un número"));
    let contador = 0;
     while (numero > 0) {
        numero = Math.floor(numero / 10);
        contador++;
    }   
    console.log("Cantidad de dígitos:", contador);
}

contarDigitos();
//8. Factorial de un número 
//Descripción: 
//Calcular el producto de todos los enteros desde 1 hasta n. 
//Proceso: 
//1. Iniciar fact = 1. 
//2. Multiplicar en cada paso fact = fact × i. 
//3. Repetir hasta i = n. 
//Ejemplo paso a paso: 
//5! = 5 × 4 × 3 × 2 × 1 = 120 
//Salida: 
//5! = 120
function factorialNumero() {
  let n = parseInt(prompt("Ingrese un número"));
  let factorial = 1;

  for (let cont = n; cont > 1; cont--) {
    factorial *= cont;
  }

  console.log("El factorial de", n, "es:", factorial);
}
factorialNumero();
//9. Sumas sucesivas 
//Descripción: 
//Realizar sumas sucesivas de un número. 
//Proceso: 
//1. Repetir una suma tantas veces como indique el usuario. 
//2. Acumular el resultado. 
//Ejemplo: 
//Número = 3, Veces = 4   
//3 + 3 + 3 + 3 = 12 
//Salida: 
//Resultado = 12 
function sumasSucesivas() {
  let numero = parseInt(prompt("Ingrese el número a sumar:"));
  let veces = parseInt(prompt("¿Cuántas veces desea sumarlo?"));
  let suma = 0;
  let contador = 1;
  while (contador <= veces) {
    suma = suma + numero;  
    contador++;           
  }
  console.log("Resultado =", suma);
}
sumasSucesivas();
//10. Restas sucesivas 
//Descripción: 
//Restar un número de manera repetitiva hasta llegar a 0 o menor. 
//Proceso: 
//1. Restar el valor dado en cada ciclo. 
//2. Contar el número de restas necesarias. 
//Ejemplo: 
//Número = 15, Valor = 4   
//15 − 4 − 4 − 4 = 3 
//Salida: 
//Resultado final: 3 
function restasSucesivas() {
  let numero = parseInt(prompt("Ingrese el número inicial:"));
  let valor = parseInt(prompt("Ingrese el valor a restar:"));
  let veces = parseInt(prompt("¿Cuántas veces desea restarlo?"));
  let contador = 1;
  while (contador <= veces) {
    numero = numero - valor;  
    contador++;
  }
  console.log("Resultado final:", numero);
}
restasSucesivas();
