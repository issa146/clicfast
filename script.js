// Une fois que le HTML ressemble à ce que vous voulez : 
// 1. Faire une variable count, qui stockera le nombre de clics
// 2. Faire un eventListener sur le bouton
console.log(11);

let count = 0;


let btn = document.getElementById("button-clicker");
let compteur = document.getElementById("compteur")

btn.addEventListener('click',() => {
    count++;
    // console.log(count);
    compteur.textContent = count;
})

































// let counts = 0;
// const button = document.getElementById("button-clicker");
// const result = document.getElementById("result");
// const reset = document.getElementById("reset");
// button.disabled = false;
// function timer() {
//   setTimeout(() => {
//     button.disabled = true;
//   }, 5000);
// }
 
// button.addEventListener("click", () => {
//   count++;
//   result.textContent = count;
//   timer();
// });
 
// reset.addEventListener("click", () => {
//   result.textContent = 0;
//   location.reload();
// });