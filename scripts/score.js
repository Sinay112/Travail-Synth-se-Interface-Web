function initialiser() {
    const scoreFinal = document.querySelector("#scoreFinal");
    const duree = document.querySelector("#tempsTotal");
    const nbrEssai = document.querySelector("#coupsJoues");
    const pourcentagePrecision = document.querySelector("#precisionTexte");
    const classement = document.querySelector("#classement");
    
    //je recupere les données sauvegarder dans jeux.index
    const partie = JSON.parse(sessionStorage.getItem("dernierePartie"));

    //j'affichage si des données existent

    if (partie) {
    scoreFinal.textContent = `Score final : ${partie.score}`;
    duree.textContent = `${partie.temps} s`;
    nbrEssai.textContent = partie.essais;
    pourcentagePrecision.textContent = `Précision : ${partie.precision}%`;
    classement.textContent = `Classement : ${partie.rang}`;
}
}