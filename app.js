const gravity = {
    mercury: 3.7,
    venus: 8.87,
    earth: 9.81,
    mars: 3.71,
    jupiter: 24.79,
    saturn: 10.44,
    uranus: 8.69,
    neptune: 11.15,
    moon: 1.62,
    pluto: 0.62,
};

const main = document.getElementById("main");

const input = document.getElementById("massa");
const select = document.getElementById("planets");
const btn = document.getElementById("btn");

btn.addEventListener("click", () => {
    main.textContent = "";
    const Imgdiv = document.createElement("div");
    Imgdiv.classList.add("img__div");

    const img = document.createElement("img");
    img.src = `img/${select.value}.png`;
    Imgdiv.appendChild(img);

    const result = document.createElement("p");
    result.classList.add("result");

    result.innerHTML = `${(input.value * gravity[select.value]).toFixed(2)}N`;

    main.appendChild(Imgdiv);
    main.appendChild(result);
});
