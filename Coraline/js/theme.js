
// On récupère les boutons Dark Mode du site
let boutonsTheme = document.querySelectorAll(".theme-toggle");

// On récupère le body de la page
let page = document.querySelector("body");

// Pour chaque bouton, on ajoute un événement au clic
boutonsTheme.forEach(function(bouton) {

    bouton.addEventListener("click", function() {

        // On ajoute ou retire la classe light-mode
        page.classList.toggle("light-mode");

        // On change le texte du bouton
        if (page.classList.contains("light-mode")) {
            bouton.innerHTML = "Mode sombre";
        } else {
            bouton.innerHTML = "Mode clair";
        }

    });

});


// On récupère les 2 flèches
let fleches = document.querySelectorAll(".scroll-down");

// On ajoute un événement au clic
fleches.forEach(function(fleche) {

    fleche.addEventListener("click", function() {

        // On récupère la section correspondante
        let idSection = fleche.getAttribute("href");

        let section = document.querySelector(idSection);

        // On fait apparaître la section
        section.classList.add("visible");

    });

});
