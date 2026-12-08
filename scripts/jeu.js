function initialiser() {
  const nombre = document.querySelector("#nombre");
  const btnValider = document.querySelector("#btnValider");
  const indice = document.querySelector("#indice");
  const btnRejouer = document.querySelector("#btnRejouer");
  const nom = document.querySelector("#nom");
  const temps = document.querySelector("#temps");
  const essais = document.querySelector("#essais");
  const listeScores = document.querySelector("#listeScores");
  const votreScore = document.querySelector("#votreScore");
  let nombreATrouve = Math.floor(Math.random() * (100 - 1 + 1) + 1);
  let compteur = 45;
  let intervalId = null;
  let compteurEssais = 0;

  const nomActuel = sessionStorage.getItem("nomJoueur");
  if (nomActuel && nom) {
    nom.textContent = "Nom du joueur : " + nomActuel;
  }

  const scoresSauvegardes = JSON.parse(localStorage.getItem("meilleurTemps")) ?? [];

  for (let i = 0; i < scoresSauvegardes.length; i++) {
    const li = document.createElement("li");
    li.textContent = scoresSauvegardes[i] + " secondes";
    listeScores.append(li);
  }

  btnValider.addEventListener("click", () => {
    compteurEssais++;

    const nombreEntre = Number(nombre.value);
    if (nombreEntre < nombreATrouve) {
      indice.textContent = "Indice: Plus grand";
    } else if (nombreEntre > nombreATrouve) {
      indice.textContent = "Indice: Plus petit";
    } else {
      indice.textContent = "Bravo! Vous avez trouvé le nombre.";
      btnValider.disabled = true;

      const tempsPris = 45 - compteur;
      sessionStorage.setItem("tempsPris", tempsPris);

      sessionStorage.setItem("nbEssais", compteurEssais);

      votreScore.textContent = "Votre score pour cette partie: " + tempsPris;
      const meilleurTemps = JSON.parse(localStorage.getItem("meilleurTemps")) ?? [];

      let scorePlusPetit = 5;
      for (let i = 0; i < meilleurTemps.length; i++) {
        if (meilleurTemps[i] > tempsPris) {
          scorePlusPetit = i;
          break;
        }
      }

      localStorage.removeItem("meilleurTemps");

      meilleurTemps.splice(scorePlusPetit, 0, tempsPris);

      if (meilleurTemps.length > 5) {
        meilleurTemps.pop();
      }

      localStorage.setItem("meilleurTemps", JSON.stringify(meilleurTemps));

      listeScores.textContent = "";
      for (let i = 0; i < meilleurTemps.length; i++) {
        const li = document.createElement("li");
        li.textContent = meilleurTemps[i] + " secondes";
        listeScores.append(li);
      }
    }

    if (intervalId == null) {
      intervalId = setInterval(() => {
        compteur--;
        temps.textContent = "Temps restant: " + compteur + "s";
        if (compteur == 0) {
          clearInterval(intervalId);
          indice.textContent = "Vous avez perdu, veuillez relancer la partie";
          btnValider.disabled = true;
        } else if (nombreEntre == nombreATrouve) {
          clearInterval(intervalId);
        }
      }, 1000);
    }
    essais.textContent = "Nombre d'essais: " + compteurEssais;
    if (nombreEntre == nombreATrouve) {
      clearInterval(intervalId);
    }
  });

  btnRejouer.addEventListener("click", () => {
    indice.textContent = "Indice: ";
    nombre.value = 0;
    temps.textContent = "Temps restant: 45s";
    clearInterval(intervalId);
    intervalId = null;
    essais.textContent = "Nombre d'essais: 0";
    compteur = 45;
    nombreATrouve = Math.floor(Math.random() * (100 - 1 + 1) + 1); 
    btnValider.disabled = false;
  });
}

initialiser();
