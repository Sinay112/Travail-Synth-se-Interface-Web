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
   // l'enregistrment des 5 meilleux scores

      //je recupere les scores
    //const scores = JSON.parse(localStorage.getItem("listeTop5")) || []
      // je trie les sccors du plus grand au plus petit
    //const copie = [...scores]; //je copie le tableau scores
    //const scoresTries = [];
    //while (copie.length > 0) { //tant qu'IL reste un element dans le tableau copie
         //let indexMax = 0;   //au depart ici je suppose que le plus grand score se trouve à la première position
         //for (let i = 1; i < copie.length; i++) {
              //if (copie[i].score > copie[indexMax].score) {
              //indexMax = i;
              //}
         //}
    //scoresTries.push(copie[indexMax]); //le plus grand élément restant a été trouvé on l'ajoute donc au scoresTrier
    //copie.splice(indexMax, 1); //je retire l'element a l'indexMax pour qu'il ne soit pas utiliser dans le prochaoinparcours du tableau 
   // }
      //je garde les 5 meilleux scores
      //listeScores.textContent="";
      //const top5 = scores.slice(0, 5);
      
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
