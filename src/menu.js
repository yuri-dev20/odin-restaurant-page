import hamburguer from "./hamburguer.jpg";
import pizza from "./pizza.jpg";
import lasagna from "./lasagna.jpg";

export function loadMenu() {
    const menuContainer = document.createElement("div");
    menuContainer.classList.add("menu-container");

    const title = document.createElement("h2");
    title.textContent = "MENU";
    title.classList.add("menu-title");

    const foodContainer = document.createElement("div");
    foodContainer.classList.add("food-container");

    const hamburguerDiv = document.createElement("div");
    hamburguerDiv.classList.add("food-description");
    const hamburguerImg = document.createElement("img");
    hamburguerImg.src = hamburguer;
    hamburguerImg.classList.add("food-img");
    const hamburguerDescription = document.createElement("div");
    hamburguerDescription.textContent = "Grilled beef patty with fresh ingredients.";
    hamburguerDescription.classList.add("food-info");
    hamburguerDiv.appendChild(hamburguerImg);
    hamburguerDiv.appendChild(hamburguerDescription);
    
    const pizzaDiv = document.createElement("div");
    pizzaDiv.classList.add("food-description");
    const pizzaImg = document.createElement("img");
    pizzaImg.src = pizza;
    pizzaImg.classList.add("food-img");
    const pizzaDescription = document.createElement("div");
    pizzaDescription.textContent = "Freshly baked pizza with quality ingredients.";
    pizzaDescription.classList.add("food-info");
    pizzaDiv.appendChild(pizzaImg);
    pizzaDiv.appendChild(pizzaDescription);

    const lasagnaDiv = document.createElement("div");
    lasagnaDiv.classList.add("food-description");
    const lasagnaImg = document.createElement("img");
    lasagnaImg.src = lasagna;
    lasagnaImg.classList.add("food-img");
    const lasagnaDescription = document.createElement("div");
    lasagnaDescription.textContent = "Freshly baked lasagna with quality ingredients.";
    lasagnaDescription.classList.add("food-info");
    lasagnaDiv.appendChild(lasagnaImg);
    lasagnaDiv.appendChild(lasagnaDescription);

    foodContainer.appendChild(hamburguerDiv);
    foodContainer.appendChild(pizzaDiv);
    foodContainer.appendChild(lasagnaDiv);

    menuContainer.appendChild(title);
    menuContainer.appendChild(foodContainer);

    return menuContainer;
}  