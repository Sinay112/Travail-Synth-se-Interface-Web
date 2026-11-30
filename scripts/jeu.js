function initialiser() {
  const nombre = document.querySelector("#nombre");
  const btnValider = document.querySelector("#btnValider");
  const nombreATrouve = Math.floor(Math.random() * (100 - 1 + 1) + 1);
  const indice = document.querySelector("#indice");
  const btnRejouer = document.querySelector("#btnRejouer");
  const nom = document.querySelector("#nom");

  const nomActuel = sessionStorage.getItem("nomJoueur");
  if(nomActuel != null){
    nom.textContent = nomActuel;
  }
  btnValider.addEventListener("click", () => {
    const nombreEntre = Number(nombre.value);
    if (nombreEntre < nombreATrouve) {
        indice.textContent = "Indice: Plus grand";
    }else{
        indice.textContent = "Indice: Plus petit";
    }
  });

  btnRejouer.addEventListener("click", () => {
   indice.textContent = "";
   nombre.textContent = "";
   
  });
}

initialiser();