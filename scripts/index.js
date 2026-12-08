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
    const listeScores = document.querySelector("#listeScores");
   

      
    const meilleurTemps = JSON.parse(localStorage.getItem("meilleurTemps")) ?? [];

    for (let i = 0; i < meilleurTemps.length; i++) {
      const li = document.createElement("li");
      li.textContent = meilleurTemps[i] + " secondes";
      listeScores.append(li);
    }

    top5.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = `${item.nom} - (${item.score} pts)`;
        top5.appendChild(li);
    });
    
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
