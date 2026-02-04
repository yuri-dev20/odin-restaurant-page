import "./styles.css";

import { loadHeaderLogo } from "./headerlogo.js";
import { loadHome } from "./home.js";
import { loadMenu } from "./menu.js";
import { loadAbout } from "./about.js";

const content = document.querySelector("#content");
const navigation = document.querySelector("#navigation");

navigation.prepend(loadHeaderLogo());

content.innerHTML = "";
content.appendChild(loadHome());

const btnHome = document.querySelector("#btn-home");
const btnMenu = document.querySelector("#btn-menu");
const btnAbout = document.querySelector("#btn-about");

btnHome.addEventListener("click", () => {
    content.innerHTML = "";
    content.appendChild(loadHome());
});

btnMenu.addEventListener("click", () => {
    content.innerHTML = "";
    content.appendChild(loadMenu());
});

btnAbout.addEventListener("click", () => {
    content.innerHTML = "";
    content.appendChild(loadAbout());
});