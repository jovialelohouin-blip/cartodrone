document.addEventListener("DOMContentLoaded", function () {
  // 1. MENU BURGER (FONCTIONNE SUR TOUTES LES PAGES)
  const boutonsMenu = document.querySelectorAll(".bouton-menu, .burger-btn");
  const menus = document.querySelectorAll(".menu-principal, .main-nav, .menu-reco");

  boutonsMenu.forEach(function (bouton) {
    bouton.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();

      menus.forEach(function (menu) {
        const estOuvert = menu.classList.toggle("ouvert");
        bouton.setAttribute("aria-expanded", estOuvert);
      });
    });
  });

  // Fermer le menu si on clique ailleurs sur l'écran
  document.addEventListener("click", function (e) {
    menus.forEach(function (menu) {
      if (!menu.contains(e.target)) {
        menu.classList.remove("ouvert");
      }
    });
    boutonsMenu.forEach(function (bouton) {
      bouton.setAttribute("aria-expanded", "false");
    });
  });

  // 2. PAGE FOSSE : AFFICHER / MASQUER LE TABLEAU DES HORIZONS
  const boutonDetails = document.querySelector('a[href="#details-horizons"]');
  const blocTableau = document.querySelector("#details-horizons");

  if (boutonDetails && blocTableau) {
    boutonDetails.addEventListener("click", function (e) {
      e.preventDefault();
      blocTableau.classList.toggle("visible");
      boutonDetails.textContent = blocTableau.classList.contains("visible")
        ? "Masquer les détails ↑"
        : "Voir les détails →";
    });
  }

  // 3. PAGE ANALYSES : SAUVEGARDE DU TABLEAU
  const cellulesSaisie = document.querySelectorAll(".cellule-saisie");
  cellulesSaisie.forEach(function (cellule, index) {
    const cle = "cartodrone_analyse_" + index;
    const sauvegarde = localStorage.getItem(cle);
    if (sauvegarde) {
      cellule.textContent = sauvegarde;
    }
    cellule.addEventListener("input", function () {
      localStorage.setItem(cle, cellule.textContent);
    });
  });

  // 4. PAGE CONTACT : ENVOI DU FORMULAIRE
  const formulaireContact = document.querySelector("#form-contact");
  const zoneRetour = document.querySelector("#retour-formulaire");

  if (formulaireContact && zoneRetour) {
    formulaireContact.addEventListener("submit", function (e) {
      e.preventDefault();
      zoneRetour.textContent = "Votre message a bien été envoyé à l'équipe CartoDrone !";
      formulaireContact.reset();
    });
  }

  // 5. PAGE RECOMMANDATION : FICHE PARCELLE ET CULTURES
  const champNom = document.querySelector("#nom-parcelle");
  const champVille = document.querySelector("#ville-parcelle");
  const champGps = document.querySelector("#gps-parcelle");
  const champSuperficie = document.querySelector("#superficie-parcelle");

  if (champNom) {
    champNom.addEventListener("input", function () {
      document.querySelector("#affichage-nom").textContent = champNom.value || "Non renseigné";
    });
  }

  if (champVille) {
  champVille.addEventListener("input", function () {
    document.querySelector("#affichage-ville").textContent =
      champVille.value || "Non renseignée";
  });
}


  if (champGps) {
    champGps.addEventListener("input", function () {
      document.querySelector("#affichage-gps").textContent = champGps.value || "Non renseignées";
    });
  }

  if (champSuperficie) {
    champSuperficie.addEventListener("input", function () {
      document.querySelector("#affichage-superficie").textContent = champSuperficie.value || "Non renseignée";
    });
  }

  const boutonLocaliser = document.querySelector("#bouton-localiser");
  if (boutonLocaliser && champGps) {
    boutonLocaliser.addEventListener("click", function () {
      if ("geolocation" in navigator) {
        boutonLocaliser.textContent = "Recherche...";
        navigator.geolocation.getCurrentPosition(
          function (pos) {
            const coords = pos.coords.latitude.toFixed(4) + ", " + pos.coords.longitude.toFixed(4);
            champGps.value = coords;
            document.querySelector("#affichage-gps").textContent = coords;
            boutonLocaliser.textContent = "Me localiser";
          },
          function () {
            alert("Impossible d'accéder à la position GPS.");
            boutonLocaliser.textContent = "Me localiser";
          }
        );
      }
    });
  }

  const donneesCultures = {
    mais: {
      nom: "Maïs",
      image: "../images/culture-mais.jpg",
      desc: "Une culture vivrière très productive, adaptée à de nombreux sols.",
      score: 92,
      verdict: "Votre sol est très adapté au maïs !",
      conseilVerdict: "Vous pouvez cultiver cette culture avec de bonnes conditions de croissance.",
      ameliorer: "+ Augmenter légèrement le phosphore"
    },
    riz: {
      nom: "Riz",
      image: "../images/culture-riz.jpg",
      desc: "Culture céréalière appréciant les sols retenant bien l'eau et riches en matière organique.",
      score: 88,
      verdict: "Votre sol est bien adapté au riz !",
      conseilVerdict: "Veillez à maintenir un bon niveau d'humidité durant le cycle.",
      ameliorer: "+ Aménager une légère rétention d'eau"
    },
    manioc: {
      nom: "Manioc",
      image: "../images/culture-manioc.jpg",
      desc: "Plante à tubercules robuste, tolérante aux sols légèrement acides et peu exigeante.",
      score: 95,
      verdict: "Votre sol est idéal pour le manioc !",
      conseilVerdict: "La texture et le pH de votre parcelle favorisent un bon développement des racines.",
      ameliorer: "+ Éviter les zones stagnantes en eau"
    },
    arachide: {
      nom: "Arachide",
      image: "../images/culture-arachide.jpg",
      desc: "Légumineuse enrichissant naturellement le sol en azote, idéale sur sol meuble.",
      score: 84,
      verdict: "Votre sol convient bien à l'arachide.",
      conseilVerdict: "Un bon ameublissement facilitera la formation des gousses.",
      ameliorer: "+ Alléger la couche superficielle"
    },
    soja: {
      nom: "Soja",
      image: "../images/culture-soja.jpg",
      desc: "Culture riche en protéines qui améliore la fertilité azotée des parcelles.",
      score: 89,
      verdict: "Votre sol est favorable au soja !",
      conseilVerdict: "Le pH et la matière organique soutiennent bien la fixation d'azote.",
      ameliorer: "+ Apporter un peu de phosphore au semis"
    },
    igname: {
      nom: "Igname",
      image: "../images/culture-igname.jpg",
      desc: "Culture traditionnelle exigeant un sol profond, meuble et riche en humus.",
      score: 90,
      verdict: "Votre sol est très adapté à l'igname !",
      conseilVerdict: "Confectionnez des buttes hautes pour favoriser le grossissement des tubercules.",
      ameliorer: "+ Maintenir la couverture organique"
    },
    tomate: {
      nom: "Tomate",
      image: "../images/culture-tomate.jpg",
      desc: "Culture maraîchère rentable demandant un sol bien drainé et équilibré en nutriments.",
      score: 81,
      verdict: "Votre sol est adapté à la tomate.",
      conseilVerdict: "Un arrosage régulier et un apport en potassium amélioreront la récolte.",
      ameliorer: "+ Renforcer le drainage et le potassium"
    },
    piment: {
      nom: "Piment",
      image: "../images/culture-piment.jpg",
      desc: "Culture maraîchère appréciant les sols riches en matière organique et bien aérés.",
      score: 85,
      verdict: "Votre sol est bien adapté au piment !",
      conseilVerdict: "Assurez un bon paillage pour conserver la fraîcheur au pied des plants.",
      ameliorer: "+ Surveiller l'apport en matière organique"
    },
    banane: {
      nom: "Banane plantain",
      image: "../images/culture-banane.jpg",
      desc: "Culture pérenne exigeante en matière organique, potassium et humidité régulière.",
      score: 87,
      verdict: "Votre sol convient bien à la banane plantain !",
      conseilVerdict: "La richesse en matière organique de la parcelle est un atout majeur.",
      ameliorer: "+ Compléter avec du compost riche en potassium"
    }
  };

  function afficherCulture(cle) {
    const info = donneesCultures[cle];
    if (!info) return;

    const selecteur = document.querySelector("#selecteur-culture");
    if (selecteur) selecteur.value = cle;

    document.querySelector("#titre-culture-active").textContent = info.nom;
    document.querySelector("#description-culture-active").textContent = info.desc;
    document.querySelector("#image-culture-active").src = info.image;
    document.querySelector("#image-culture-active").alt = info.nom;

    document.querySelector("#valeur-score").textContent = info.score + "%";
    document.querySelector("#cercle-score").style.background =
      "conic-gradient(#4ea832 0% " + info.score + "%, #e5e7eb " + info.score + "% 100%)";
    document.querySelector("#titre-verdict").textContent = info.verdict;
    document.querySelector("#texte-verdict").textContent = info.conseilVerdict;
    document.querySelector("#texte-ameliorer").textContent = info.ameliorer;
  }

  const selecteurCulture = document.querySelector("#selecteur-culture");
  if (selecteurCulture) {
    selecteurCulture.addEventListener("change", function () {
      afficherCulture(this.value);
    });
  }

  const vignettes = document.querySelectorAll(".vignette-culture");
  vignettes.forEach(function (vignette) {
    vignette.addEventListener("click", function () {
      afficherCulture(this.dataset.culture);
    });
  });
});
