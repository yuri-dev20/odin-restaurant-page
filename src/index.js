import "./styles.css";

import { loadHeaderLogo } from "./headerlogo.js";
import { loadHome } from "./home.js";

const content = document.querySelector("#content");
const navigation = document.querySelector("#navigation");

navigation.prepend(loadHeaderLogo());

content.innerHTML = "";
content.appendChild(loadHome());

const btnHome = document.querySelector("#btn-home");

btnHome.addEventListener("click", () => {
    content.innerHtml = "";
    content.appendChild(loadHome());
});