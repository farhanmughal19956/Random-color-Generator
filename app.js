let btn = document.querySelector("#btn");
let colorCode = document.querySelector("#color-code");

const getColor = () => {
  const randomColor = Math.floor(Math.random() * 16777215);
  const randomCod = "#" + randomColor.toString(16);
  colorCode.innerText = randomCod;
  btn.style.color = randomCod;
  document.body.style.backgroundColor = randomCod;
};

btn.addEventListener("click", () => {
  getColor();
});
