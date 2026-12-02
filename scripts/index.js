//Description de se que fait cette page

//  1.L'utilisateur entre son nom d'utilisateur dans le formulaire et cliquue sur le bouton suivant
//  2.Le nom de l'utilisateur est stocker queque part pour pourvoir l'utiliser dans 
//  les prochaines pages
//  3.Si le score est vide ou si il y a moins de 5 scores le score est ajouter dans le tableau et affiché



function initialiser() {
    //je recupere les elements DOM 
    const formJoueur = document.querySelector("#formJoueur");
    const inputNom = document.querySelector("#nomJoueur");
    const btnSuivant = document.querySelector("#btnSuivant");
    const listeTop5 = document.querySelector("#listeTop5");
    //J'enregistre les scores
    const scores = JSON.parse(localStorage.getItem("listeTop5")) || [];
    listeTop5.textContent = "";
    // d'abord je vais extraire les 5 premiers score de la liste
    const top5Scores = scores.slice(0,5);
    //je parcours les 5 premiers score extrait pour les afficher

    top5Scores.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = `${item.nom} - (${item.score} pts)`;
        listeTop5.appendChild(li);
    });
    
   // btnSuivant.addEventListener("click",() => {
    //       const nomSaisi = inputNom.value.trim();
    //       if(nomSaisi != ""){
     //      sessionStorage.setItem("nomJoueur", nomSaisi);
     //      }
      //  });
      formJoueur.addEventListener("submit", (event) => {
        event.preventDefault();
        const nomSaisi = inputNom.value.trim();
        if(nomSaisi != ""){
            sessionStorage.setItem("nomJoueur", nomSaisi);
            window.location.href = "regles.html";
        }
      });
 
}
initialiser();
