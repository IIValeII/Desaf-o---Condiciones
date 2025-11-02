// === Ejercicio 1: Imagen con borde ===
const foto = document.querySelector("#foto");
foto.addEventListener("click", () => {
  foto.classList.toggle("borde");
});

// === Ejercicio 2: Stickers ===
const s1 = document.querySelector("#s1");
const s2 = document.querySelector("#s2");
const s3 = document.querySelector("#s3");
const btnStickers = document.querySelector("#btn-stickers");
const resStickers = document.querySelector("#resultado-stickers");

btnStickers.addEventListener("click", () => {
  const total = Number(s1.value) + Number(s2.value) + Number(s3.value);
  if (total <= 10) {
    resStickers.textContent = `Llevas ${total} stickers`;
    resStickers.style.color = "green";
  } else {
    resStickers.textContent = "¡Llevas demasiados stickers!";
    resStickers.style.color = "red";
  }
});

// === Ejercicio 3: Password ===
const d1 = document.querySelector("#d1");
const d2 = document.querySelector("#d2");
const d3 = document.querySelector("#d3");
const btnPass = document.querySelector("#btn-password");
const resPass = document.querySelector("#resultado-password");

for (let i = 1; i <= 9; i++) {
  [d1, d2, d3].forEach(sel => {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = i;
    sel.appendChild(opt);
  });
}

btnPass.addEventListener("click", () => {
  const pass = d1.value + d2.value + d3.value;
  if (pass === "911") {
    resPass.textContent = "Password 1 correcto";
    resPass.style.color = "green";
  } else if (pass === "714") {
    resPass.textContent = "Password 2 correcto";
    resPass.style.color = "green";
  } else {
    resPass.textContent = "Password incorrecto";
    resPass.style.color = "red";
  }
});
