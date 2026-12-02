function initialiser() {
  const nombre = document.querySelector("#nombre");
  const btnValider = document.querySelector("#btnValider");
  const indice = document.querySelector("#indice");
  const btnRejouer = document.querySelector("#btnRejouer");
  const nom = document.querySelector("#nom");
  const temps = document.querySelector("#temps");
  const essais = document.querySelector("#essais");
  let nombreATrouve = Math.floor(Math.random() * (3 - 1 + 1) + 1); //Garder à 3 secondes pour les tests seulement
  let compteur = 45;
  let intervalId = null;
  let compteurEssais = 0;


  const nomActuel = sessionStorage.getItem("nomJoueur");
  if(nomActuel && nom){
    nom.textContent = "Nom du joueur : " + nomActuel;
  }

  btnValider.addEventListener("click", () => {
    compteurEssais++;
    
    const nombreEntre = Number(nombre.value);
    if (nombreEntre < nombreATrouve) {
        indice.textContent = "Indice: Plus grand";
    }else if(nombreEntre > nombreATrouve){
        indice.textContent = "Indice: Plus petit";
    }else{
      indice.textContent = "Bravo! Vous avez trouvé le nombre.";
    }

    if(intervalId == null){
            intervalId = setInterval(() => {
                compteur--;
                temps.textContent = "Temps restant: " + compteur + "s";
                if(compteur == 0){
                  clearInterval(intervalId);
                }else if(nombreEntre == nombreATrouve){
                  clearInterval(intervalId);
                }
            }, 1000);
        }
  essais.textContent ="Nombre d'essais: " + compteurEssais;
  if(nombreEntre == nombreATrouve){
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
   nombreATrouve = Math.floor(Math.random() * (3 - 1 + 1) + 1); //Garder à 3 secondes pour les tests seulement
  });
}

initialiser();