function initialiser() {
    const scoreFinal = document.querySelector("#scoreFinal");
    const duree = document.querySelector("#tempsTotal");
    const nbrEssai = document.querySelector("#coupsJoues");
    const pourcentagePrecision = document.querySelector("#precisionTexte");
    const classement = document.querySelector("#classement");
    
    //je recupere les données sauvegarder dans jeux.index
    const meilleurTemps = JSON.parse(localStorage.getItem("meilleurTemps")) ?? [];
    const essais = JSON.parse(sessionStorage.getItem("nbEssais")) ?? [];
    const tempsTotal = JSON.parse(sessionStorage.getItem("tempsPris")) ?? [];
    
    //calcule de la precission
    let precision = 0; 
    if (essais > 0) { 
        precision = Math.round((1 / essais) * 100); 
    }

    //je fait le classement
    let text = "Non classé";

    for (let i = 0; i < meilleurTemps.length; i++) {
      if (meilleurTemps[i] === tempsTotal) {
         let position = i + 1;

         if (position === 1) {
            text = "1 er";
         } else {
            text = position + " ème";
         }

         break; //la boucle arrete apres avoir trouver la bonne reponse
       }
    }
    //j'affichage si des données existent

    if (scoreFinal) {
        scoreFinal.textContent = `Score final : ${tempsTotal} s`;
    }

    if (duree) {
        duree.textContent = `${tempsTotal} s`;
    }

    if (nbrEssai) {
        nbrEssai.textContent = `${essais} essais`;
    }

    if (pourcentagePrecision) {
        pourcentagePrecision.textContent = `${precision}%`;
    }

    if (classement) {
        classement.textContent = `Classement : ${text}`;
    }
}
initialiser();