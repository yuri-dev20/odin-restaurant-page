import "./styles.css";

import { loadHeaderLogo } from "./headerlogo.js";
import { loadHome } from "./home.js";
import { loadMenu } from "./menu.js";

const content = document.querySelector("#content");
const navigation = document.querySelector("#navigation");

navigation.prepend(loadHeaderLogo());

content.innerHTML = "";
content.appendChild(loadHome());

const btnHome = document.querySelector("#btn-home");
const btnMenu = document.querySelector("#btn-menu");

btnHome.addEventListener("click", () => {
    content.innerHTML = "";
    content.appendChild(loadHome());
});

btnMenu.addEventListener("click", () => {
    content.innerHTML = "";
    content.appendChild(loadMenu());
});