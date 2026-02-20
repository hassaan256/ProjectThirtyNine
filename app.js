const btn = document.querySelector("button");
const para = document.querySelector("p");
para.style.fontSize = "20px"

function changeColor() {
    const red = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);

    let rgbColor = `rgb(${red}, ${blue}, ${green})`;

    document.body.style.backgroundColor = rgbColor;
    para.innerText = rgbColor;
}
btn.addEventListener("click", changeColor)
