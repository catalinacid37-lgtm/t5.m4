// 1. REPETIR
document.getElementById("btnRepetir").onclick = function () {
  let palabra = document.getElementById("palabra").value;
  let veces = document.getElementById("veces").value;
  let resultado = "";

  for (let i = 0; i < veces; i++) {
    resultado += palabra + " ";
  }

  document.getElementById("r1").innerText = resultado;
};

// 2. APLICAR COLOR
document.getElementById("btnAplicar").onclick = function () {
  let color = document.getElementById("color").value;
  document.getElementById("texto").style.backgroundColor = color;
};

// 3. CALCULAR
document.getElementById("btnCalcular").onclick = function () {
  let a = Number(document.getElementById("n1").value);
  let b = Number(document.getElementById("n2").value);

  let suma = a + b;
  let resta = a - b;
  let multi = a * b;
  let div = a / b;
  let total = suma + resta + multi + div;

  document.getElementById("r3").innerText =
    a + " + " + b + " = " + suma + "\n" +
    a + " - " + b + " = " + resta + "\n" +
    a + " * " + b + " = " + multi + "\n" +
    a + " / " + b + " = " + div + "\n" +
    "La suma de los resultados es " + total;
};

// 4. INVERTIR
document.getElementById("btnInvertir").onclick = function () {
  let texto = document.getElementById("textoInv").value;
  let invertido = texto.split("").reverse().join("");
  document.getElementById("r4").innerText = invertido;
};
