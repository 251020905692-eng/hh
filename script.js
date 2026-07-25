function initialize() {
    console.log("Website Loaded");

    let images = document.querySelectorAll(".gallery img");

    for (let i = 0; i < images.length; i++) {

        images[i].setAttribute("tabindex", "0");

        images[i].addEventListener("mouseover", function () {
            console.log("Mouse Over");
        });

        images[i].addEventListener("mouseleave", function () {
            console.log("Mouse Leave");
        });

        images[i].addEventListener("focus", function () {
            console.log("Focus");
        });

        images[i].addEventListener("blur", function () {
            console.log("Blur");
        });
    }
}

window.onload = initialize;