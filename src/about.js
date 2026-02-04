export function loadAbout() {
    const aboutContainer = document.createElement("div");
    aboutContainer.classList.add("about-container");

    const aboutUsDescription = document.createElement("div");
    aboutUsDescription.classList.add("about-description");
    const aboutTitle = document.createElement("h1");
    aboutTitle.classList.add("about-title")
    aboutTitle.textContent = "About Us";

    const aboutInfo = document.createElement("p");
    aboutInfo.textContent = "We serve fresh and delicious meals, crafted with care and passion to bring joy to every table."
    aboutInfo.classList.add("about-info");

    aboutUsDescription.appendChild(aboutTitle);
    aboutUsDescription.appendChild(aboutInfo);

    const missionDescription = document.createElement("div");
    missionDescription.classList.add("about-description");
    const missionTitle = document.createElement("h1");
    missionTitle.classList.add("about-title")
    missionTitle.textContent = "Mission";

    const missionInfo = document.createElement("p");
    missionInfo.textContent = "Our mission is to deliver fresh, high-quality meals from our kitchen, prepared with care, passion, and attention to every detail, so that every bite brings comfort and joy."
    missionInfo.classList.add("about-info");

    missionDescription.appendChild(missionTitle);
    missionDescription.appendChild(missionInfo);

    aboutContainer.appendChild(aboutUsDescription);
    aboutContainer.appendChild(missionDescription);
    return aboutContainer;
}   