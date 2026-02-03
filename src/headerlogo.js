import odinImageLogo from "./odin-lined.png";

export function loadHeaderLogo() {
    const logoContainer = document.createElement("div");
    logoContainer.style.display = "flex";
    logoContainer.style.justifyContent = "center";
    logoContainer.style.alignItems = "center";

    const logo = document.createElement("img");
    logo.src = odinImageLogo;
    logo.style.width = "50px";
    logo.style.height = "50px";
    logo.style.padding = "10px";
    
    logoContainer.appendChild(logo);
    return logoContainer;
}