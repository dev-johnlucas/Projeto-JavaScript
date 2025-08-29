// Nome do Herói e a quantidade de XP que ele tem.

let Heroi = "John";
let XP = 7000;

if (XP < 1000) {
  console.log("Ferro");
} else if (XP >= 1001 && XP <= 2000) {
  console.log("Bronze");
} else if (XP >= 2001 && XP <= 5000) {
  console.log("Prata");
} else if (XP >= 5001 && XP <= 7000) {
  console.log("Ouro");
} else if (XP >= 7001 && XP <= 8000) {
  console.log("Platina");
} else if (XP >= 8001 && XP <= 9000) {
  console.log("Ascendente");
} else if (XP >= 9001 && XP <= 10000) {
  console.log("Imortal");
} else if (XP >= 10001) {
  console.log("Radiante");
} else {
  console.log("XP inválido");
}

console.log("O Herói de nome " + Heroi + " está no nível " + XP);
