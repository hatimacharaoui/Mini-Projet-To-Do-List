const prompt = require("prompt-sync")();

function AficherTache(Tach) {
  for (const key in Tach) {
    let isdone;
    if (Tach[key].isDone == true) {
      isdone = "Terminée";
    } else {
      isdone = "En attente";
    }
    console.log(
      "tache: " +
        Tach[key].id +
        " ,Titre: " +
        Tach[key].Titre +
        " ,Description: " +
        Tach[key].Description +
        " ,statut: " +
        isdone
    );
  }
}

function RechercherTache(Tach) {
  let titre = prompt("entrer un titre : ");
  let tache = Tach.find((t) => t.Titre === titre);
  console.log(tache);
}

function ModifierTache(taches) {
  let id = prompt("entrer l'id : ");
  let tache = taches.find((t) => t.id == id);
  tache.Description = prompt("changer la description : ");
  console.log("description modifiée");
  return tache;
}

function SupprimerTache() {
  let id = prompt("entrer l'id : ");
  let index = taches.findIndex((t) => t.id == id);
  taches.splice(index, 1);
  console.log("tache supprimée");
  return taches;
}

function statutTache() {
  let id = prompt("entrer l'id : ");
  let tache = taches.find((t) => t.id == id);
  if (tache.isDone == false) {
    tache.isDone = true;
    console.log("la tâche est terminée");
  } else {
    tache.isDone = false;
    console.log("la tâche est en attente");
  }

  return tache;
}

function uniquementTache() {
  console.log("1. Afficher les tache terminer");
  console.log("2. Afficher les tache en attente");
  let Afficher = +prompt("Choisissez une option: ");
  if (Afficher == 1) {
    let terminer = taches.filter((t)  => t.isDone == true);
    terminer.forEach((taches) =>
      console.log(
        "Id: " +
          taches.id +
          " ,Titre: " +
          taches.Titre +
          " ,Description: " +
          taches.Description
      )
    );
  } else if (Afficher == 2) {
    let terminer = taches.filter((t)  => t.isDone == false);
    terminer.forEach((taches) =>
      console.log(
        "Id: " +
          taches.id +
          " ,Titre: " +
          taches.Titre +
          " ,Description: " +
          taches.Description
      )
    );
  }
}

function AjouterTache(Tach) {
  let titre = prompt("Entrer un titre: ");
  let description = prompt("Entrer une description: ");

  let tache1 = {};
  tache1.id = Tach.length + 1;
  tache1.Titre = titre;
  tache1.Description = description;
  tache1.isDone = false;

  Tach.push(tache1);
  return Tach;
}

let taches = [
  { id: 1, Titre: "111111", Description: "11111111", isDone: false },
  { id: 2, Titre: "22222", Description: "2222222", isDone: false },
  { id: 3, Titre: "3333", Description: "333333", isDone: true },
  { id: 4, Titre: "4444", Description: "444444", isDone: true },
];
function main() {
  let choix;
  do {
    let resulat;
    do {
      console.log("====== To-Do List ======");
      console.log("1. Afficher les tâches ");
      console.log("2. Ajouter une tâche ");
      console.log("3. Rechercher une tâche");
      console.log("4. Modifier une tâche");
      console.log("5. Supprimer une tâche ");
      console.log("6. Marquer une tâche comme terminée ");
      console.log("7. Afficher tâches terminées / en attente ");
      console.log("0. Quitter ");

      choix = +prompt("Choisissez une option: ");
    } while (choix < 0 || choix > 7);

    switch (choix) {
      case 0:
        console.log("Au revoir");
        break;
      case 1:
        AficherTache(taches);
        break;
      case 2:
        resulat = AjouterTache(taches);
        console.log(resulat);
        break;
      case 3:
        RechercherTache(taches);
        break;
      case 4:
        ModifierTache(taches);
        break;
      case 5:
        SupprimerTache(taches);
        break;
      case 6:
        resulat = statutTache(taches);
        console.log(resulat);
        break;
      case 7:
        uniquementTache(taches);
        break;
    }
  } while (choix !== 0);
}

main();

