import "./styles.css";
import odinImageLogo from "./odin-lined.png";

const header = document.querySelector("#navigation");

const image = document.createElement("img");
image.src = odinImageLogo;
image.style.width = "50px";
image.style.height = "50px";

const imageContainer = document.createElement("div");
imageContainer.style.padding = "10px";

imageContainer.appendChild(image);
header.prepend(imageContainer);

console.log("Hello, World!");