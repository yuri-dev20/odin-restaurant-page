import odinImageLogo from "./odin-lined.png";

export function loadHome() {
    const restaurantContainer = document.createElement("div");
    restaurantContainer.style.display = "flex";
    restaurantContainer.style.flexDirection = "column";
    restaurantContainer.style.gap = "30px";

    const image = document.createElement("img");
    image.src = odinImageLogo;
    image.style.width = "200px";
    image.style.height = "200px";
    image.style.justifySelf = "center";

    const imageContainer = document.createElement("div");
    imageContainer.style.display = "flex";
    imageContainer.style.justifyContent = "center";
    imageContainer.style.alignItems = "center";
    imageContainer.appendChild(image);
    
    const descriptionText = document.createElement("p");
    descriptionText.textContent = "Welcome to our restaurant! We invite you to explore our menu.";
    descriptionText.style.fontSize = "1.6em";
    descriptionText.style.color = "#fff";

    restaurantContainer.appendChild(imageContainer);
    restaurantContainer.appendChild(descriptionText);


    return restaurantContainer;
}
